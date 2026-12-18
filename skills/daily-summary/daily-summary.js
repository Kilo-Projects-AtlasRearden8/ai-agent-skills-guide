#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const PROJECT = process.argv[2] || ".";
let output = "# Daily Summary - " + new Date().toDateString() + "\n";

const drafts = path.join(PROJECT, "drafts");
if (fs.existsSync(drafts)) {
  const files = fs.readdirSync(drafts);
  let words = 0;
  for (const file of files) {
    const full = path.join(drafts, file);
    if (!fs.statSync(full).isFile()) continue;
    const text = fs.readFileSync(full, "utf8");
    words += text.split(/\s+/).filter(Boolean).length;
  }
  output += "\n## Drafts\n" + files.length + " files, about " + words + " words.\n";
} else {
  output += "\n## Drafts\nNo drafts folder yet.\n";
}

const notes = path.join(PROJECT, "notes.md");
if (fs.existsSync(notes)) {
  output += "\n## Notes\n" + fs.readFileSync(notes, "utf8") + "\n";
}

output += "\n## Next steps\n- [ ] Write today's section\n- [ ] Review yesterday's draft\n- [ ] Back up your project\n";

console.log(output);
