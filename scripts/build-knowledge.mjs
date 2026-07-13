import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const knowledgeDir = path.join(root, "knowledge");
const manifest = JSON.parse(fs.readFileSync(path.join(knowledgeDir, "article-manifest.json"), "utf8"));

function cleanMarkdown(value) {
  return value
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/^>\s?/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function sectionChunks(text, meta, maxLength = 1400) {
  const blocks = cleanMarkdown(text).split(/\n(?=##?\s)|\n\n+/).map((part) => part.trim()).filter(Boolean);
  const chunks = [];
  let heading = meta.title;
  let buffer = "";
  for (const block of blocks) {
    if (/^#{1,3}\s/.test(block)) {
      if (buffer) chunks.push({ ...meta, section: heading, text: buffer.trim() });
      heading = block.replace(/^#{1,3}\s*/, "").trim();
      buffer = block;
      continue;
    }
    if (buffer && buffer.length + block.length + 2 > maxLength) {
      chunks.push({ ...meta, section: heading, text: buffer.trim() });
      buffer = "";
    }
    buffer += (buffer ? "\n\n" : "") + block;
  }
  if (buffer) chunks.push({ ...meta, section: heading, text: buffer.trim() });
  return chunks;
}

const chunks = [];
for (const file of ["resume.md", "projects.md"]) {
  const text = fs.readFileSync(path.join(knowledgeDir, file), "utf8");
  chunks.push(...sectionChunks(text, {
    id: file.replace(".md", ""),
    type: file === "resume.md" ? "resume" : "project",
    title: file === "resume.md" ? "张若磐个人简历" : "项目经历",
    url: file === "resume.md" ? "#experience" : "#projects"
  }));
}

for (const article of manifest) {
  const articlePath = path.join(knowledgeDir, "articles", article.file);
  if (!fs.existsSync(articlePath)) {
    console.warn(`Missing article: ${article.file}`);
    continue;
  }
  const text = fs.readFileSync(articlePath, "utf8");
  chunks.push(...sectionChunks(text, {
    id: article.file.replace(/\.md$/, ""),
    type: "article",
    title: article.title,
    url: article.url,
    platform: article.platform
  }));
}

const output = {
  version: 1,
  generatedAt: new Date().toISOString(),
  stats: {
    chunks: chunks.length,
    articles: manifest.length
  },
  chunks
};

fs.writeFileSync(path.join(knowledgeDir, "knowledge.json"), JSON.stringify(output, null, 2) + "\n");
console.log(`Built ${chunks.length} chunks from 2 profile files and ${manifest.length} articles.`);
