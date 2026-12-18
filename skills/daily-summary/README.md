# Daily Summary — Workflow Skill Example

Generates a daily author dashboard: word counts, notes, and next steps.

## Files

| File | Purpose |
|------|---------|
| `daily-summary.js` | Scans drafts folder, counts words, prints summary |
| `drafts/` | Sample draft files |
| `check-daily-summary.js` | Automated test using temp directory |

## Usage

```bash
cd skills/daily-summary
# Run on current directory
node daily-summary.js
# Or specify a project folder
node daily-summary.js /path/to/book-project
# Run automated test
node check-daily-summary.js
```

## Output Example

```
# Daily Summary - Mon Dec 18 2026

## Drafts
3 files, about 1,247 words.

## Notes
- Buy ISBN from KDP
- Email cover artist about final files

## Next steps
- [ ] Write today's section
- [ ] Review yesterday's draft
- [ ] Back up your project
```

## How It Works

- Counts words in all files under `drafts/`
- Reads `notes.md` if present
- Outputs a markdown summary with checkboxes

## Customization

Edit `daily-summary.js` to change:
- The `drafts` folder name
- The next-steps checklist
- The output format

---

Part of *Guide 3: Agent Skills* from the *AI Agent Skills & MCP Servers* manual by **Asdale Dynamics, LLC**.