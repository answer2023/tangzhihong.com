#!/usr/bin/env node
// 把 _site/ 同步到仓库根目录（GitHub Pages 从 main 根目录发布）。先删根目录里上次生成的文件，再整份拷贝。
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "..");
const KEEP = new Set([".git", "src", "tools", "node_modules", "_site", "package.json", "package-lock.json",
  ".eleventy.js", ".gitignore", "README.md", "docs", ".DS_Store"]);
for (const name of fs.readdirSync(root)) {
  if (!KEEP.has(name)) fs.rmSync(path.join(root, name), { recursive: true, force: true });
}
fs.cpSync(path.join(root, "_site"), root, { recursive: true });
console.log("已同步 _site/ 到仓库根目录。现在 git add -A && git commit && git push 即可上线。");
