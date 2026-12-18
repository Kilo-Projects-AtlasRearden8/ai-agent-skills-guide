const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const dir = fs.mkdtempSync(path.join(require("os").tmpdir(), "daily-summary-test-"));
fs.mkdirSync(path.join(dir, "drafts"));
fs.writeFileSync(path.join(dir, "drafts", "ch1.txt"), "hello world test");
fs.writeFileSync(path.join(dir, "notes.md"), "My project notes");

const output = execFileSync("node", [path.join(__dirname, "daily-summary.js"), dir], { encoding: "utf8" });

const checks = [
  output.includes("Daily Summary"),
  output.includes("2 files"),
  output.includes("hello world test"),
  output.includes("My project notes"),
  output.includes("Next steps"),
];

const allPass = checks.every(Boolean);
console.log(allPass ? "All tests passed" : "Some tests failed");
console.log(output);
process.exit(allPass ? 0 : 1);
