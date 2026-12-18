# Rename Files — Scripted Skill Example

A scripted skill that renames files in a folder with a given prefix.

## Files

| File | Purpose |
|------|---------|
| `rename-files.js` | Renames files with a prefix (default: `book-`) |
| `samples/` | Sample files to test with |
| `check-rename.js` | Automated test using a temp directory |

## Usage

```bash
cd skills/rename-files
# Test with built-in samples
node rename-files.js samples book-
# Run automated test
node check-rename.js
```

## How It Works

- Takes a folder path and optional prefix (default: `book-`)
- Skips files already starting with the prefix
- Skips directories
- Renames each file by prepending the prefix

## Example

```
Before: cover-v1.png, manuscript.docx
After:  book-cover-v1.png, book-manuscript.docx
```

---

Part of *Guide 3: Agent Skills* from the *AI Agent Skills & MCP Servers* manual by **Asdale Dynamics, LLC**.