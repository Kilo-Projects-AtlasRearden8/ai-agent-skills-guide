const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const dir = fs.mkdtempSync(path.join(require("os").tmpdir(), "book-launch-test-"));
fs.writeFileSync(path.join(dir, "todo.txt"), fs.readFileSync(path.join(__dirname, "sample-list.txt"), "utf8"));

const skill = fs.readFileSync(path.join(__dirname, "book-launch.md"), "utf8");
const notes = fs.readFileSync(path.join(__dirname, "sample-list.txt"), "utf8");
const filled = skill.replace("{{YOUR_LIST}}", notes);

console.log("===== BOOK LAUNCH SKILL (filled) =====");
console.log(filled);
console.log("===== END =====");

const checks = [
  filled.includes("# Skill: Book Launch Checklist"),
  filled.includes("Buy ISBN"),
  filled.includes("{{YOUR_LIST}") === false,
];

const allPass = checks.every(Boolean);
console.log(allPass ? "All tests passed" : "Some tests failed");
process.exit(allPass ? 0 : 1);
