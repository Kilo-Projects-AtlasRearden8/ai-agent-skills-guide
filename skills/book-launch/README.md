# Book Launch — Prompt-Only Skill Example

Turns a messy book-launch to-do list into a weekly plan.

## Files

| File | Purpose |
|------|---------|
| `book-launch.md` | Skill template with `{{YOUR_LIST}}` insertion point |
| `sample-list.txt` | Example to-do list |
| `check-book-launch.js` | Automated test |

## Usage

```bash
cd skills/book-launch
node check-book-launch.js
```

## How It Works

1. Open `book-launch.md`
2. Replace `{{YOUR_LIST}}` with your actual to-do items
3. Copy and paste into any AI chat
4. The AI groups items and creates a weekly plan

## Example Input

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

## Example Output (from AI)

**Week 1 (Dec 18–22)**
- **Cover**: Email cover artist about final files
- **Formatting**: Format manuscript in Vellum
- **KDP**: Buy ISBN from KDP
- **Marketing**: Draft email to mailing list

**Week 2 (Dec 23–29)**
- **Cover**: Review final cover files
- **KDP**: Set up Amazon author page
- **Marketing**: Schedule mailing list email
- **Other**: Register copyright

---

Part of *Guide 3: Agent Skills* from the *AI Agent Skills & MCP Servers* manual by **Asdale Dynamics, LLC**.