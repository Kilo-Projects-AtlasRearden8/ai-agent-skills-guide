const fs = require("fs");
const os = require("os");
const path = require("path");
const { execFileSync } = require("child_process");

const dir = fs.mkdtempSync(path.join(os.tmpdir(), "rename-test-"));
fs.writeFileSync(path.join(dir, "draft.txt"), "hello");
fs.writeFileSync(path.join(dir, "notes.md"), "notes");
fs.writeFileSync(path.join(dir, "book-cover.png"), "image");

execFileSync("node", [path.join(__dirname, "rename-files.js"), dir, "book-"]);

const after = fs.readdirSync(dir).sort();
console.log("Files after rename:", after);

const checks = [
  after.includes("book-draft.txt"),
  after.includes("book-notes.md"),
  after.includes("book-cover.png"),
  !after.includes("draft.txt")
];

const allPass = checks.every(Boolean);
console.log(allPass ? "All tests passed" : "Some tests failed");
process.exit(allPass ? 0 : 1);
