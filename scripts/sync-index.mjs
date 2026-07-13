import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
fs.copyFileSync(
  path.join(root, "首页 v2（浅色）.dc.html"),
  path.join(root, "index.html")
);
console.log("Synced portfolio page to index.html for Vercel.");
