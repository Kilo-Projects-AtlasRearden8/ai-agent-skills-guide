# AI Agent Skills & MCP Servers — Beginner Manual

A beginner-friendly manual for building your first AI agent skills and MCP servers. Step by step, local-first, no API keys required.

This manual is published by **Asdale Dynamics, LLC**, founded by Dylan Asdale, a registered nurse turned AI author. It follows the plain-English, step-by-step style of *The Massive AI Manual* and dylanasdale.github.io — written like a friend would explain it, never condescending.

## What's inside

- `docs/getting-started.md` — Your first agent skill, from template to working test (3000+ words)
- `docs/mcp-servers.md` — Build your first local MCP server over stdio (3000+ words)
- `docs/agent-skills.md` — Turn prompts into skills that act, including an MCP-powered skill (3000+ words)
- `site/` — Static HTML site: home page, cheat sheet, stylesheet
- `tests/` — Automated offline tests that verify the docs, links, and examples
- `LICENSE` — MIT License, Copyright (c) 2026 Asdale Dynamics, LLC

No account, no credit card, no API key, and nothing sends your data anywhere.

## Usage

Read the guides in order:

```bash
# Guide 1: build your first agent skill
# Open docs/getting-started.md in any text editor and follow the steps

# Guide 2: build your first MCP server
# Open docs/mcp-servers.md in any text editor and follow the steps

# Guide 3: skills that act
# Open docs/agent-skills.md in any text editor and follow the steps
```

Try the commands from Guide 1 in your terminal:

```bash
mkdir my-first-skill
cd my-first-skill
```

Create `summarize-notes.md` and `sample-notes.txt` as shown in the guide, then run:

```bash
node run-skill.js
node test-skill.js
```

Try the commands from Guide 2:

```bash
mkdir my-first-mcp-server
cd my-first-mcp-server
npm init -y
```

Create `server.js` as shown in the guide, then test it:

```bash
echo '{"jsonrpc":"2.0","id":1,"method":"initialize"}' | node server.js
echo '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' | node server.js
node test-server.js
```

Read the guides in the `site/` folder:

```bash
# Open in your browser
open site/index.html        # macOS
start site/index.html       # Windows
xdg-open site/index.html    # Linux
```

Or open `site/index.html` directly in any browser. The cheat sheet is at `site/cheat-sheet.html`.

## Run the automated tests

All tests run offline with Node.js, no network required:

```bash
npm test
```

Or directly:

```bash
node --test
```

## Requirements

- A text editor (Notepad, TextEdit, VS Code, Vim, Nano)
- A terminal
- Node.js 18+ (optional for reading the guides, required to run the code examples and tests). Install from https://nodejs.org

## Credit

Published by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and guides.  
Dylan Asdale, founder. *The Massive AI Manual*. dylanasdale.github.io.

This guide is for education only and is never medical advice.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See `LICENSE`.
