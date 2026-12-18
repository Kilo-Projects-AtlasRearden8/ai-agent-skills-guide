#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const FOLDER = process.argv[2];
const PREFIX = process.argv[3] || "book-";

if (!FOLDER) {
  console.error("Usage: node rename-files.js <folder> [prefix]");
  process.exit(1);
}

if (!fs.existsSync(FOLDER)) {
  console.error("Folder not found: " + FOLDER);
  process.exit(1);
}

const files = fs.readdirSync(FOLDER);
let renamed = 0;

for (const file of files) {
  const fullPath = path.join(FOLDER, file);
  if (!fs.statSync(fullPath).isFile()) continue;
  if (file.startsWith(PREFIX)) continue;

  const newName = PREFIX + file;
  const newPath = path.join(FOLDER, newName);
  fs.renameSync(fullPath, newPath);
  console.log("Renamed: " + file + " -> " + newName);
  renamed += 1;
}

console.log("Done. Renamed " + renamed + " files.");
