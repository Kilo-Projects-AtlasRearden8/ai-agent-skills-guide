const fs = require("fs");
const assert = require("assert");

const skill = fs.readFileSync("summarize-notes.md", "utf8");
const notes = fs.readFileSync("sample-notes.txt", "utf8");
const filled = skill.replace("{{RAW_NOTES}}", notes);

assert.ok(filled.includes("# Skill: Summarize Notes"), "missing skill title");
assert.ok(filled.includes("Call with Maya"), "missing input notes");
assert.ok(filled.includes("{{RAW_NOTES}}") === false, "insertion point was not replaced");

console.log("All tests passed. Your skill works.");
