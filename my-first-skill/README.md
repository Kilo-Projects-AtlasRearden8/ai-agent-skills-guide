# My First Skill — Runnable Example

This folder contains the runnable example from **Guide 1: Your First Agent Skill**.

## Files

| File | Purpose |
|------|---------|
| `summarize-notes.md` | Skill template with `{{RAW_NOTES}}` insertion point |
| `sample-notes.txt` | Example input data (meeting notes) |
| `run-skill.js` | Fills template with your notes and prints result |
| `check-skill.js` | Automated test verifying the skill works |

## Quick Start

```bash
cd my-first-skill
node run-skill.js      # Shows the filled-in skill
node check-skill.js    # Runs test (should print "All tests passed")
```

## How It Works

1. **Skill template** (`summarize-notes.md`) defines the prompt structure with a placeholder `{{RAW_NOTES}}`
2. **Sample data** (`sample-notes.txt`) contains your raw notes
3. **Runner** (`run-skill.js`) reads both files, replaces the placeholder, prints the complete skill
4. **Test** (`check-skill.js`) verifies the replacement worked correctly

## Use in AI Chat

Copy the output from `node run-skill.js` and paste it into any AI chat. The AI will follow the instructions and summarize your notes.

## No API Keys Required

This runs entirely on your computer. Nothing sends your data anywhere.

---

Part of the *AI Agent Skills & MCP Servers* beginner manual by **Asdale Dynamics, LLC**.  
See the full guide at `../docs/getting-started.md` or browse `../site/index.html`.