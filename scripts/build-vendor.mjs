import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const vendorDir = path.join(root, "vendor");

fs.mkdirSync(vendorDir, { recursive: true });
fs.copyFileSync(
  path.join(root, "node_modules/react/umd/react.production.min.js"),
  path.join(vendorDir, "react.production.min.js")
);
fs.copyFileSync(
  path.join(root, "node_modules/react-dom/umd/react-dom.production.min.js"),
  path.join(vendorDir, "react-dom.production.min.js")
);

console.log("Built local React runtime assets.");
