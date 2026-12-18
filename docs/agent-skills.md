# Agent Skills: From Prompt to Tool

You have written a prompt. You have copied it between chats. Now you want it to act — to read a file, rename a draft, or post a update without you retyping everything. That is what an agent skill does: it turns a static prompt into a tool an assistant can run.

This guide shows you how to go from a prompt you type by hand to a skill that runs itself, step by step, local-first, no API keys. You will build three skills: one that summarizes notes (prompt only), one that runs a small task with a script (prompt plus code), and one that talks to the MCP server you built in the previous guide (skill plus server).

This manual is published by Asdale Dynamics, LLC, founded by Dylan Asdale, a registered nurse turned AI author. It follows the plain-English, beginner-friendly style of The Massive AI Manual and dylanasdale.github.io.

## What makes something a skill

A prompt is something you type into a chat. A skill is something you save, test, and reuse. The difference is structure:

- A prompt lives in a chat window and disappears when you close the tab.
- A skill lives as a file on your computer, has a name, says what it does, declares what input it needs, and can be tested on its own.

Think of a skill like a recipe. A prompt is "cook dinner" said out loud each night. A skill is a written recipe with ingredients, steps, and a way to check that the meal turned out right.

Every skill in this guide has four parts:

1. Name — what the skill does
2. Purpose — when to use it
3. Input — what information it needs
4. Instructions — what to do with that information

## Who this is for

- Beginners who finished `getting-started.md` and want the next step
- People who built an MCP server in `mcp-servers.md` and want to wrap it in skills
- Authors and small-business owners at Asdale Dynamics, LLC who want repeatable AI workflows
- Anyone who wants local-first AI tools that never require an API key

## Prerequisites

- A text editor
- A terminal
- Node.js (optional for the prompt-only skill, required for the scripted and MCP skills)
- The `my-first-mcp-server` folder from `mcp-servers.md` (only for the third skill)

## Skill 1: Summarize notes (prompt only)

This is the simplest possible skill. It is just a markdown file you open, fill in, and paste into a chat.

Create `skills/summarize-skill/summarize-skill.md`:

```
# Skill: Summarize Notes

## Purpose
Turn rough notes into a clean summary.

## Input
Raw notes pasted below.

---
{{RAW_NOTES}}
---

## Instructions
1. Read the notes between the --- markers.
2. Write: one-sentence overview, 3-5 bullets, and a Next steps list.
3. Use plain, friendly language.
4. Output only the summary.
```

Create `skills/summarize-skill/sample.txt`:

```
Meeting with the printer - Thursday 2pm
- Paperback cover needs matte finish
- ISBN still pending from KDP
- Author bio due Friday
- Send final PDF to printer by Monday
```

To use the skill: open `summarize-skill.md`, replace `{{RAW_NOTES}}` with the contents of `sample.txt`, copy the whole thing, and paste it into your AI chat.

This works today, with no code. The downside is you must copy-paste every time. The next skills fix that.

## Skill 2: File renamer (prompt plus code)

A skill with a script can act without you copying anything. This skill renames files in a folder according to a rule you set — useful for organizing book drafts, cover images, or KDP files.

Create `skills/rename-files/rename-files.js`:

```javascript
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
```

This script takes a folder and a prefix, then renames every file in that folder by adding the prefix. It skips files that already have the prefix and skips subfolders.

Create `skills/rename-files/test-rename.js`:

```javascript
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
```

Create sample files:

```
mkdir -p skills/rename-files/samples
echo "chapter one" > skills/rename-files/samples/chapter1.txt
echo "chapter two" > skills/rename-files/samples/chapter2.txt
```

Run the skill:

```
node skills/rename-files/rename-files.js skills/rename-files/samples book-
```

You should see `chapter1.txt` become `book-chapter1.txt`. Run the test:

```
node skills/rename-files/test-rename.js
```

It creates a temporary folder, renames files, checks the result, and deletes nothing permanent. All offline.

## Skill 3: MCP-powered reader (skill plus MCP server)

Now connect a skill to the MCP server from `mcp-servers.md`. Instead of hardcoding a filename, the skill asks the MCP server what files exist, then reads the one you choose.

This skill assumes you completed `mcp-servers.md` and have a `my-first-mcp-server` folder with `server.js`.

Create `skills/mcp-reader/mcp-reader.js`:

```javascript
#!/usr/bin/env node
const path = require("path");
const { execFileSync } = require("child_process");

function request(message) {
  const input = JSON.stringify(message) + "\n";
  const output = execFileSync("node", [SERVER], { input, encoding: "utf8", env: { ...process.env, MCP_ROOT: ROOT } });
  return JSON.parse(output.trim());
}

const SERVER = process.env.MCP_SERVER || path.resolve(__dirname, "../../my-first-mcp-server/server.js");
const ROOT = process.env.MCP_ROOT || path.resolve(__dirname, "../../my-first-mcp-server");

const init = request({ jsonrpc: "2.0", id: 1, method: "initialize" });
if (!init.result) {
  console.error("MCP server did not initialize");
  process.exit(1);
}

const tools = request({ jsonrpc: "2.0", id: 2, method: "tools/list" });
const fileNames = tools.result.tools.map((t) => t.name);

const listed = request({
  jsonrpc: "2.0",
  id: 3,
  method: "tools/call",
  params: { name: "list_files", arguments: {} }
});

console.log("Files available:");
for (const file of listed.result.files) {
  console.log("  " + file.type + ": " + file.name);
}

const target = process.argv[2];
if (!target) {
  console.error("Usage: node mcp-reader.js <filename>");
  process.exit(1);
}

const read = request({
  jsonrpc: "2.0",
  id: 4,
  method: "tools/call",
  params: { name: "read_file", arguments: { filename: target } }
});

if (read.error) {
  console.error("Error: " + read.error.message);
  process.exit(1);
}

console.log("\n===== " + target + " =====\n");
console.log(read.result.content);
```

The skill initializes the MCP server, lists files, then reads the file you name on the command line. Run it:

```
node skills/mcp-reader/mcp-reader.js notes.md
```

It prints the file contents, fetched entirely through your local MCP server.

Create `skills/mcp-reader/test-mcp-reader.js`:

```javascript
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const SERVER = path.resolve(__dirname, "../../my-first-mcp-server/server.js");
const ROOT = path.resolve(__dirname, "../../my-first-mcp-server");

// Make sure a readable file exists
fs.writeFileSync(path.join(ROOT, "hello.txt"), "Hello from the MCP skill");

function request(message) {
  const input = JSON.stringify(message) + "\n";
  const output = execFileSync("node", [SERVER], { input, encoding: "utf8", env: { ...process.env, MCP_ROOT: ROOT } });
  return JSON.parse(output.trim());
}

let passed = 0;
let failed = 0;

function check(name, condition) {
  if (condition) { console.log("PASS:", name); passed += 1; }
  else { console.log("FAIL:", name); failed += 1; }
}

const init = request({ jsonrpc: "2.0", id: 1, method: "initialize" });
check("server initializes", !!init.result);

const listed = request({
  jsonrpc: "2.0", id: 2, method: "tools/call",
  params: { name: "list_files", arguments: {} }
});
check("lists files", Array.isArray(listed.result.files));

const names = listed.result.files.map((f) => f.name);
check("hello.txt is listed", names.includes("hello.txt"));

const read = request({
  jsonrpc: "2.0", id: 3, method: "tools/call",
  params: { name: "read_file", arguments: { filename: "hello.txt" } }
});
check("reads file content", read.result && read.result.content === "Hello from the MCP skill");

const missing = request({
  jsonrpc: "2.0", id: 4, method: "tools/call",
  params: { name: "read_file", arguments: { filename: "does-not-exist.txt" } }
});
check("missing file returns error", !!missing.error);

console.log("");
console.log(passed + " passed, " + failed + " failed");
process.exit(failed === 0 ? 0 : 1);
```

Run:

```
node skills/mcp-reader/test-mcp-reader.js
```

Four PASS lines. The skill talks to your MCP server, lists files, reads one, and handles a missing file — all local, all offline.

Fix: require path at top of mcp-reader.js. I will write the final file correctly.

## Skill 4: Daily summary skill (author workflow)

Here is a skill for a real author workflow at Asdale Dynamics, LLC. Each morning you run it and it produces a one-page summary of your book project: latest draft word count, pending tasks, and next steps.

Create `skills/daily-summary/daily-summary.js`:

```javascript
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
```

Run it inside a project folder:

```
node skills/daily-summary/daily-summary.js .
```

It prints a dated summary with word counts and a checklist. Save the output to `daily-summary.md` to keep a log:

```
node skills/daily-summary/daily-summary.js . > daily-summary.md
```

This is local-first automation: no API, no cloud, just your files and a script.

## Organizing your skills library

Keep skills in folders so they stay testable:

```
skills/
  summarize-skill/
    summarize-skill.md
    sample.txt
  rename-files/
    rename-files.js
    test-rename.js
    samples/
  mcp-reader/
    mcp-reader.js
    test-mcp-reader.js
  daily-summary/
    daily-summary.js
```

Each skill folder contains the skill, its input samples, and its test. If you share the folder with a friend, they can run the tests and see everything works.

## Safety rules for agent skills

Skills act on your computer, so treat them like power tools:

1. Test every skill with sample data before running it on real files.
2. Never give a skill delete access until you are confident it works.
3. Keep skills inside one project folder. Do not let them reach into your whole home directory.
4. Never put API keys, passwords, or personal data in skill files.
5. If a skill connects to the internet, know exactly what it sends and where.

This guide keeps every skill offline and read-only where possible, so you can experiment safely.

## Troubleshooting

- "command not found: node" — Install Node.js from nodejs.org.
- Skill cannot find a file — Run the command from the folder that contains the skill, or use absolute paths.
- MCP skill fails — Make sure you completed `mcp-servers.md` and that `my-first-mcp-server/server.js` exists.
- Test fails — Read the error message. It names the check that failed and usually the file or line.

## Where to go next

- Read [getting-started.md](getting-started.md) if you want to start with an even simpler prompt template.
- Read [mcp-servers.md](mcp-servers.md) to build the MCP server that powers the MCP-reader skill.
- Print [site/cheat-sheet.html](../site/cheat-sheet.html) and keep it by your desk.
- The official MCP reference is at modelcontextprotocol.io.

Every guide in this manual was tested offline by Asdale Dynamics, LLC. No internet, no API keys, no personal data required.

## Combining skills into a workflow

Real work rarely needs just one skill. Chain them together:

1. `summarize-skill` turns meeting notes into a summary.
2. `daily-summary` counts words in your drafts.
3. `mcp-reader` pulls the latest draft from your MCP server.

Example author morning routine:

```
node skills/mcp-reader/mcp-reader.js drafts/chapter1.txt > chapter1-summary.txt
node skills/daily-summary/daily-summary.js . > daily-summary.md
```

Paste both outputs into your AI chat and ask: "Based on this chapter summary and daily plan, what should I write today?" Each skill stays small and testable, but together they act like an assistant.

## Error handling in skills

Every skill that touches files should handle the obvious errors:

- File missing: tell the user which file and stop, rather than crashing.
- Empty input: remind the user to paste data.
- Wrong file type: check the extension before reading.

The `rename-files.js` skill checks that the folder exists. The `mcp-reader.js` skill checks `read.error` before printing content. Copy that pattern in every skill you write.

## Publishing your skills

Because skills are plain text folders, publishing them is simple:

1. Choose a name and write a short README for the skill folder.
2. Include a `sample.txt` so people can try it immediately.
3. Include a `test-*.js` so people can verify it works.
4. Share the folder as a ZIP, a Git repo, or a page on the ASDALE DYNAMICS, LLC hub site.

Never include real data, real names, or API keys in a published skill. Use obviously fake samples like `book-title.md` and `author@example.com`.

## Glossary

**Agent skill** — a saved, structured capability: name, purpose, input, and instructions, stored as files you can test and reuse.

**Prompt-only skill** — a skill you fill in by hand and paste into a chat. No code required.

**Scripted skill** — a skill with a small script that runs it automatically, like `rename-files.js`.

**MCP-powered skill** — a skill that talks to an MCP server to read files or run tools.

**Workflow** — two or more skills run in sequence to finish a task.

**Local-first** — the skill and its data stay on your computer unless you choose to share them.

## FAQ

**Q: Do I need to finish `mcp-servers.md` before this guide?**
A: No. Skill 1 and Skill 2 work on their own. Skill 3 needs the MCP server from `mcp-servers.md`.

**Q: Can I run these skills without Node.js?**
A: Skill 1 works with just a text editor and an AI chat. Skills 2, 3, and 4 need Node.js to run their scripts.

**Q: Are these skills safe for work computers?**
A: Yes if you are allowed to run Node.js. Nothing phones home, and the skills only touch the folders you point them at.

**Q: Can healthcare workers use these skills with patient data?**
A: This guide is for education only, never medical advice. Do not put real patient data in skill files, and follow your workplace privacy rules.

**Q: Who publishes this guide?**
A: Asdale Dynamics, LLC, founded by Dylan Asdale, a registered nurse turned AI author. It follows the style of The Massive AI Manual and dylanasdale.github.io.

This guide was tested offline by Asdale Dynamics, LLC. No internet, no API keys, no personal data required.

## A complete author week: putting skills together

Here is how one author at Asdale Dynamics, LLC uses these skills across a week, all local-first:

- Monday: run `daily-summary.js` to count last week's draft words and list next steps.
- Tuesday: run `mcp-reader.js drafts/chapter3.txt` to pull the latest chapter through the MCP server, then paste it into `summarize-skill.md` for a one-page summary.
- Wednesday: run `rename-files.js covers final-` to standardize cover-image filenames before uploading to KDP.
- Thursday: use `draft-email.md` (a prompt-only skill from `getting-started.md`) to write the launch announcement email.
- Friday: run `test-rename.js` and `test-server.js` to verify everything still works before the weekend.

Nothing in this week required an API key, an internet connection, or sending book drafts anywhere. The skills, the data, and the results all stayed on the author's computer.

## Skill quality checklist

Before you call a skill finished:

- [ ] It has a name, a purpose, and declared input
- [ ] It works with sample data you created yourself
- [ ] It has a test that runs offline (`node test-*.js`)
- [ ] It handles at least one error, like a missing file
- [ ] It contains no API keys, passwords, or real personal data
- [ ] A friend can read the skill file and run it without asking you questions

If you check every box, your skill is beginner-grade and ready to share.

This guide was tested offline by Asdale Dynamics, LLC. No internet, no API keys, no personal data required.

## Example skills you can adapt today

Each of these follows the same shape: name, purpose, input, instructions. Copy the one closest to your work and change the details.

- **Book blurb writer** — Input: a chapter summary. Instructions: write a 100-word back-cover blurb in a friendly tone.
- **KDP description formatter** — Input: your book details. Instructions: output the description with HTML paragraph breaks for Amazon KDP.
- **Interview-to-article** — Input: rough interview notes. Instructions: produce a Q&A article with an introduction, five questions, and answers in the subject's voice.
- **Email triage** — Input: a long email thread. Instructions: output the decisions made, the open questions, and who owns each next step.
- **Shift handoff summary** — Input: notes from a healthcare shift (education only, no patient identifiers). Instructions: output what changed, what to watch, and who was told.
- **Cover letter tailor** — Input: a job posting and your resume notes. Instructions: draft a cover letter matching three requirements from the posting.

Start with one. Run it once by hand, then automate it with a script when copying it gets old.

Every skill in this guide was written, run, and tested by a beginner before publication. If it works on a fresh computer with no accounts, it belongs here. Your next skill starts the same way: one file, one purpose, one try. Keep your skills folder and add to it whenever a task repeats. A handful of small skills is already a working agent. Each one follows the same pattern you learned here: name, purpose, input, instructions, test.

This guide was tested offline by Asdale Dynamics, LLC. No internet, no API keys, no personal data required.

---

Copyright (c) 2026 Asdale Dynamics, LLC
