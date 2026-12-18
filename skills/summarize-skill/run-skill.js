const fs = require("fs");

const skill = fs.readFileSync("summarize-skill.md", "utf8");
const notes = fs.readFileSync("sample.txt", "utf8");

const filled = skill.replace("{{RAW_NOTES}}", notes);

console.log("===== RUNNING SKILL: Summarize Notes =====");
console.log(filled);
console.log("===== END =====");
