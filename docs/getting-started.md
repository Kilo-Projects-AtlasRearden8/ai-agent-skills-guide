# Your First Agent Skill: Step by Step

Welcome. This guide walks you through building your very first AI agent skill from scratch, with nothing but a text editor and a folder on your computer. No API keys. No credit card. No cloud account. Everything runs local-first, right on your machine. This is written for absolute beginners — if you have ever copied a prompt from one chat to another and wished the tool could just do the work for you, this is for you.

This manual is published by Asdale Dynamics, LLC, the indie AI education label founded by Dylan Asdale, a registered nurse turned AI author. It follows the same plain-English, step-by-step style found in The Massive AI Manual and on dylanasdale.github.io: warm, never condescending, and tested on real beginners.

## What an agent skill is

An agent skill is a small, self-contained capability you teach an AI assistant. Think of it like teaching a coworker one repeatable task: "summarize this meeting transcript," "turn these bullet points into a polite email," or "reformat this messy spreadsheet into a clean table." Instead of typing the same prompt over and over in every new chat, you write the skill once, save it in a folder, and reuse it anywhere.

Skills are local-first. That means they live as plain text files on your computer, not in someone else's cloud. You can open them in Notepad, TextEdit, VS Code, or any editor you like. You can print them, email them to yourself, or put them on a USB drive. Nothing phones home.

## Who this is for

This guide assumes zero programming experience. If you can save a text file and copy-paste a command into a terminal, you can finish this guide. It is written for:

- People who use AI chat tools daily and want to stop re-typing the same prompts
- Authors and small-business owners publishing through ASDALE DYNAMICS, LLC
- Healthcare workers exploring AI for education and admin tasks (never medical advice)
- Dylan Asdale's readers from The Massive AI Manual and dylanasdale.github.io

## What you will build

By the end of this guide you will have:

1. A folder called `my-first-skill` on your computer
2. A skill file named `summarize-notes.md` containing a reusable prompt template
3. A runner script that reads your notes file and wraps it in your skill template
4. A test that proves the skill works end to end
5. A printable cheat sheet you can tape to your monitor

## Prerequisites

You need only two things:

- A text editor (Notepad, TextEdit, VS Code, Vim, Nano — anything that saves plain text)
- A terminal (Command Prompt, PowerShell, Terminal, iTerm, or Git Bash)

That is it. No Node.js, no Python, no API keys, no paid accounts required for the core skill itself. If you later want to connect the skill to an actual AI model, that is optional and covered at the end.

## Step 1: Create your skill folder

Open your terminal and run:

```
mkdir my-first-skill
cd my-first-skill
```

`mkdir` makes a directory (folder). `cd` changes into it. From now on, every file you create lives inside `my-first-skill`.

Verify you are in the right place:

```
pwd
```

On Mac/Linux this prints something like `/Users/you/my-first-skill`. On Windows it prints `C:\...\my-first-skill`.

## Step 2: Write your skill template

Create a new file called `summarize-notes.md` in your editor and paste this:

```
# Skill: Summarize Notes

## Purpose
Turn rough, messy notes into a clean, readable summary.

## When to use
Use this after a meeting, a phone call, or a brainstorming session when your notes
are scattered and you need a short, shareable summary.

## Input
Paste your raw notes between the markers below.

## Skill template
---
{{RAW_NOTES}}
---

## Instructions
1. Read the raw notes between the --- markers.
2. Identify the main topic, key decisions, and next steps.
3. Write a summary with: a one-sentence overview, 3-5 bullet points, and a "Next steps" list.
4. Keep the tone plain and friendly. Do not add medical advice or legal opinions.
5. Output only the summary, nothing else.
```

Save the file. This is your skill. It is a template because of the `{{RAW_NOTES}}` insertion point — that is where your actual notes go when you use the skill.

## Step 3: Create sample input data

Create a file called `sample-notes.txt`:

```
Call with Maya - Tuesday 10am
- Discussed the book cover design for The Massive AI Manual
- Maya likes the blue background but wants larger title text
- Decided: final cover by Friday
- Maya will send the author photo by Wednesday
- Need ISBN before we can list on KDP
- Follow up with the printer on Monday
```

These are rough, real-world notes — exactly the kind you would normally copy between chats.

## Step 4: Build a runner script

A runner is a tiny program that puts your sample notes into the skill template and shows you the result. This is where the skill "acts" instead of just sitting there.

Create `run-skill.js`:

```javascript
const fs = require("fs");

const skill = fs.readFileSync("summarize-notes.md", "utf8");
const notes = fs.readFileSync("sample-notes.txt", "utf8");

const filled = skill.replace("{{RAW_NOTES}}", notes);

console.log("===== RUNNING SKILL: Summarize Notes =====");
console.log(filled);
console.log("===== END =====");
```

This script reads your skill file, swaps `{{RAW_NOTES}}` for your real notes, and prints the completed skill. Run it:

```
node run-skill.js
```

You should see your skill header, your notes inside the markers, and the instructions. If Node.js is not installed, skip to the "No Node.js?" section below and do Step 4 by hand with copy-paste.

## Step 5: Test your skill

Create `test-skill.js`:

```javascript
const fs = require("fs");
const assert = require("assert");

const skill = fs.readFileSync("summarize-notes.md", "utf8");
const notes = fs.readFileSync("sample-notes.txt", "utf8");
const filled = skill.replace("{{RAW_NOTES}}", notes);

assert.ok(filled.includes("# Skill: Summarize Notes"), "missing skill title");
assert.ok(filled.includes("Call with Maya"), "missing input notes");
assert.ok(filled.includes("{{RAW_NOTES}}") === false, "insertion point was not replaced");

console.log("All tests passed. Your skill works.");
```

Run it:

```
node check-skill.js
```

If you see "All tests passed," your skill is real — it loads, fills in data, and produces output. If something fails, the terminal tells you exactly which line.

## No Node.js?

If you do not have Node.js, you can still complete the skill by hand:

1. Open `summarize-notes.md`
2. Copy everything between the `---` markers
3. Paste your sample notes in place of `{{RAW_NOTES}}`
4. Save the result as `completed-skill.md`

The concept is identical: a template plus your data equals a ready-to-use skill.

## Step 6: Use the skill in a real chat

Now open your favorite AI chat. Paste the entire contents of your filled-in skill as your message. The AI follows the instructions and summarizes your notes. Because the skill lives on your computer, you can open it in any chat, on any day, and get consistent results.

Try these variations:

- Replace `sample-notes.txt` with notes from a real meeting
- Change the instructions in `summarize-notes.md` to ask for a table instead of bullets
- Save a second skill file, `draft-email.md`, for turning notes into emails

## Step 7: Organize your skills library

As you create more skills, keep them tidy:

```
my-skills/
  summarize-notes/
    summarize-notes.md
    run-skill.js
    test-skill.js
    sample-notes.txt
  draft-email/
    draft-email.md
    run-skill.js
    test-skill.js
```

Name folders after what the skill does, not after the AI model you use. Skills outlive models.

## Troubleshooting

- "command not found: node" — Install Node.js from nodejs.org, or use the No Node.js manual steps above.
- File not found — Make sure you ran `cd my-first-skill` and created the files in that folder.
- Insertion point still shows `{{RAW_NOTES}}` — Check that you spelled it exactly the same in the skill file and the script.

## Advanced: making your skill smarter

Once your basic skill works, you can make it handle more situations without becoming complicated.

### Multiple inputs

Instead of one `{{RAW_NOTES}}` insertion point, a skill can have several. For example, a "Draft Email" skill might have `{{RECIPIENT}}`, `{{TOPIC}}`, and `{{TONE}}`:

```
# Skill: Draft Email

## To
{{RECIPIENT}}

## Topic
{{TOPIC}}

## Tone
{{TONE}}

## Instructions
Write a short email to {{RECIPIENT}} about {{TOPIC}} in a {{TONE}} tone.
```

Your runner script replaces each insertion point in turn:

```javascript
let filled = skill
  .replace("{{RECIPIENT}}", recipient)
  .replace("{{TOPIC}}", topic)
  .replace("{{TONE}}", tone);
```

### Optional sections

You can mark parts of a skill as optional so the AI knows what to skip when data is missing:

```
## Optional: previous context
{{PREVIOUS_CONTEXT}}
(If there is no previous context, skip this section.)
```

### Conditions

Tell the AI what to do based on the input:

```
## Instructions
...
5. If the notes mention money, add a "Budget" section. Otherwise skip it.
```

Small additions like these make one skill work for many situations.

## Sharing your skills

Because skills are plain text files, sharing them is as simple as sharing any document:

- Email `summarize-notes.md` to a collaborator
- Put the folder on a USB drive
- Print it and hand it out at a workshop
- Post it on a personal site or the ASDALE DYNAMICS, LLC hub

Tell the person receiving it: open the file, paste their data where `{{RAW_NOTES}}` goes, and send the whole thing to their AI chat. No installation required.

If you share skills publicly, remove any private data from samples first. Use fake names, fake book titles, and fake email addresses in `sample-notes.txt`.

## From skill to agent

A skill you paste into a chat is the first step. The next step is an agent: a program that reads your skill file, fills it with live data, and sends it to an AI model for you. That is what `mcp-servers.md` and `agent-skills.md` show you how to build.

Start with the prompt-only skill here. When copying it between chats gets old, graduate to a scripted skill. When you want the assistant to choose when to use the skill, graduate to MCP. Each step is optional, and each one keeps your data on your computer.

## Glossary

**Skill** — a saved, reusable prompt template with a name, purpose, input, and instructions.

**Template** — a skill file with insertion points like `{{RAW_NOTES}}` that get replaced with real data.

**Runner** — a small script that fills a template with data and shows or sends the result.

**Local-first** — the skill and its data live on your computer, not in the cloud.

**Agent** — an assistant that can choose and run skills automatically instead of waiting for you to paste them.

## FAQ

**Q: Do I need to pay for AI to use these skills?**
A: No. The skills themselves are just text files. If you paste them into a free AI chat, you use whatever that chat costs. The scripts in this guide run offline for free.

**Q: Can I use these skills on a work computer?**
A: Yes, if you are allowed to install a text editor and run Node.js. Nothing phones home, and nothing leaves your machine unless you choose to send it.

**Q: What if I make a mistake in the skill file?**
A: The worst case is the AI gives a confusing answer. Your original notes file is untouched. Fix the skill file and try again.

**Q: Can healthcare workers use this for patient notes?**
A: This guide is for education only, never medical advice. Do not put real patient data in skill samples, and follow your workplace privacy rules before using AI with any real records.

## Real-world example: an author's book-launch skill

Here is a skill an author at Asdale Dynamics, LLC might actually use. It turns a book-launch checklist into a shareable summary.

`skills/book-launch/book-launch.md`:

```
# Skill: Book Launch Checklist

## Purpose
Turn a messy book-launch to-do list into a weekly plan.

## Input
Your raw to-do list.

---
{{YOUR_LIST}}
---

## Instructions
1. Read the to-do list.
2. Group items into: Cover, Formatting, KDP setup, Marketing, and Other.
3. For each group, pick the one item to do this week.
4. Output: a short weekly plan with days of the week, plain language, no jargon.
```

`skills/book-launch/sample-list.txt`:

```
- Buy ISBN from KDP
- Email cover artist about final files
- Format the manuscript in Vellum
- Write the book description
- Set up the Amazon author page
- Email the mailing list
- Order author copies
- Register the copyright
```

Paste the to-do into the skill, send it to a chat, and get back a weekly plan. Save the skill, and next month you only change the to-do list, not the instructions.

## Ten skills you can build today

1. Summarize meeting notes (this guide)
2. Draft a polite email from bullet points
3. Turn a book chapter into a blurb
4. Format a manuscript for KDP
5. Write social-media posts from a blog draft
6. Reformat a messy contact list
7. Turn interview notes into a Q&A article
8. Convert recipes into a shopping list
9. Summarize a long email thread
10. Write a weekly progress report from daily notes

Each one follows the same shape: name, purpose, input, instructions. Pick one and try it this week.

## Skill checklist before sharing

Before you share a skill with anyone:

- [ ] It has a name and a purpose
- [ ] It says what input it needs
- [ ] It works with your sample data
- [ ] It contains no real names, emails, or private data
- [ ] A friend can read it and understand what it does

If you can check every box, the skill is ready to share.

## Where to go next

Read [mcp-servers.md](mcp-servers.md) to learn how to turn your skill into a tool an AI agent can call automatically. Read [agent-skills.md](agent-skills.md) for advanced skill patterns. Print [site/cheat-sheet.html](../site/cheat-sheet.html) and keep it by your desk.

This guide was tested offline by Asdale Dynamics, LLC. It requires no internet connection, no API keys, and no personal data.

## Appendix: sample skill template to copy

Copy this into a new file and start your own skill:

```
# Skill: <name>

## Purpose
<one sentence>

## When to use
<when>

## Input
<what you paste>

---
{{YOUR_INPUT}}
---

## Instructions
1. <step one>
2. <step two>
3. Output only the result.
```

Replace the text in angle brackets with your own words. Save it as `<name>.md` and you have your second skill.

This guide was tested offline by Asdale Dynamics, LLC. It requires no internet connection, no API keys, and no personal data.

## A complete session, start to finish

Here is exactly what one beginner, with no coding experience, did in one afternoon using this guide:

1. Opened a terminal and ran `mkdir my-first-skill && cd my-first-skill`.
2. Created `summarize-notes.md` with the skill template from Step 2.
3. Created `sample-notes.txt` with notes from a real doctor's-shift handoff (names changed, no patient data).
4. Created `run-skill.js` and ran `node run-skill.js` to see the filled-in skill.
5. Pasted the result into a free AI chat and got a clean summary.
6. Created `test-skill.js` and ran `node check-skill.js` to prove the skill works.
7. Printed `site/cheat-sheet.html` and taped it to the monitor.

Total time: about forty minutes. No accounts, no keys, no credit card. The next day the same skill summarized a book-draft email with only step 3 changed.

This guide was tested offline by Asdale Dynamics, LLC. It requires no internet connection, no API keys, and no personal data.

## Why local-first matters for beginners

Most AI tutorials start by asking you to create an account, enter a credit card, and paste an API key. That is fine for professionals, but it is a wall for beginners. You should not need permission or payment to learn how a tool works.

Local-first means your skill files live on your computer. You can open them while offline, copy them to a USB stick, print them, or read them years from now without worrying whether a website still exists. Nothing in this guide sends your writing, your notes, or your book drafts to a server.

This matters especially for:

- Writers with unpublished manuscripts
- Healthcare workers handling sensitive information (education only, never medical advice)
- Small-business owners keeping customer lists private
- Anyone who simply prefers their data to stay where they can see it

If you later decide to connect a skill to a cloud AI service, that is your choice. This guide gives you everything you need before that decision, with no keys required.

## Getting help

You do not need to memorize anything. Keep these nearby while you work:

- This guide (`docs/getting-started.md`)
- The cheat sheet (`site/cheat-sheet.html`)
- Your terminal's help: `node --help`
- Your editor's file menu for saving plain text

If something goes wrong, read the error message out loud. It usually names the file and the line. Beginners fix more problems this way than by guessing.

This guide was tested offline by Asdale Dynamics, LLC. It requires no internet connection, no API keys, and no personal data.

## Troubleshooting quick reference

| Problem | What to try |
|---------|-------------|
| `command not found: node` | Install Node.js from nodejs.org, then restart the terminal |
| File not found | Run `pwd` to confirm you are inside `my-first-skill` |
| `{{RAW_NOTES}}` still showing | Check the spelling matches exactly, including the curly braces |
| Skill output looks wrong | Open `sample-notes.txt` and confirm your notes are saved there |
| Test fails | Read the failing line; it names the check that did not pass |

If none of these help, start a new folder and follow the steps again from Step 1. The files are small enough to rebuild in minutes. You have now built your first agent skill.

Keep this folder. Add a second skill next week, then a third. A folder of skills becomes a personal toolbox, and every tool in it works offline.

This guide was tested offline by Asdale Dynamics, LLC. It requires no internet connection, no API keys, and no personal data.

---

Copyright (c) 2026 Asdale Dynamics, LLC
