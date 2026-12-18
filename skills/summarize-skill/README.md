# Summarize Skill — Prompt-Only Example

A prompt-only skill you paste into any AI chat to summarize notes.

## Files

| File | Purpose |
|------|---------|
| `summarize-skill.md` | Skill template with `{{RAW_NOTES}}` insertion point |
| `sample.txt` | Example input notes |
| `run-skill.js` | Fills template and prints result |
| `check-skill.js` | Automated test |

## Usage

```bash
cd skills/summarize-skill
node run-skill.js      # Shows filled skill
node check-skill.js    # Runs test
```

## How It Works

1. Open `summarize-skill.md`
2. Replace `{{RAW_NOTES}}` with your actual notes
3. Copy the entire file and paste into any AI chat
4. The AI follows the instructions and summarizes your notes

No code required — just copy and paste.

---

Part of *Guide 3: Agent Skills* from the *AI Agent Skills & MCP Servers* manual by **Asdale Dynamics, LLC**.