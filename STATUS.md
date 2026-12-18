# STATUS.md

## What was built

A beginner manual for AI agent skills and MCP servers, published by Asdale Dynamics, LLC.

### Project structure

```
ai-agent-skills-guide/
├── idea.md                 # Quality gate decision record (VERDICT: BUILD)
├── README.md               # Main documentation with Usage section + copy-paste commands
├── LICENSE                 # MIT License, Copyright (c) 2026 Asdale Dynamics, LLC
├── STATUS.md               # This file
├── package.json            # Node.js project with test script (npm test)
├── docs/
│   ├── getting-started.md  # Guide 1: Your First Agent Skill (3000+ words)
│   ├── mcp-servers.md      # Guide 2: Build Your First MCP Server (3000+ words)
│   └── agent-skills.md     # Guide 3: Agent Skills: From Prompt to Tool (3000+ words)
├── site/
│   ├── index.html          # Home page with navigation, guide cards, quick start
│   ├── cheat-sheet.html    # Printable one-page reference with tables
│   └── style.css           # Clean, warm, responsive styling with print support
├── tests/
│   └── guide-test.js       # 14 automated offline tests (node --test)
├── my-first-skill/         # Runnable example from Guide 1
│   ├── summarize-notes.md  # Skill template
│   ├── sample-notes.txt    # Example input data
│   ├── run-skill.js        # Runner script
│   ├── check-skill.js      # Verification test
│   └── README.md           # Project documentation
├── my-first-mcp-server/    # Runnable example from Guide 2
│   ├── server.js           # MCP server (stdio JSON-RPC)
│   ├── notes.md            # Sample file
│   ├── book.json           # Sample JSON file
│   ├── drafts/intro.txt    # Nested sample file
│   ├── check-server.js     # Verification test
│   ├── package.json        # npm config
│   └── README.md           # Project documentation
└── skills/                 # Additional example skills from Guide 3
    ├── summarize-skill/    # Prompt-only skill (paste into chat)
    │   ├── summarize-skill.md
    │   ├── sample.txt
    │   ├── run-skill.js
    │   ├── check-skill.js
    │   └── README.md
    ├── rename-files/       # Scripted skill (renames files)
    │   ├── rename-files.js
    │   ├── samples/
    │   ├── check-rename.js
    │   └── README.md
    ├── mcp-reader/         # MCP-powered skill (queries MCP server)
    │   ├── mcp-reader.js
    │   ├── check-mcp-reader.js
    │   └── README.md
    ├── daily-summary/      # Workflow skill (author dashboard)
    │   ├── daily-summary.js
    │   ├── drafts/
    │   ├── check-daily-summary.js
    │   └── README.md
    └── book-launch/        # Prompt-only skill (book launch planner)
        ├── book-launch.md
        ├── sample-list.txt
        ├── check-book-launch.js
        └── README.md
```

### Guides summary

1. **getting-started.md** (3012 words): Step-by-step creation of a prompt-only skill, runner script, and automated test. No coding experience required.
2. **mcp-servers.md** (3102 words): Building a local MCP server over stdio with `list_files` and `read_file` tools. Safety guards against path traversal.
3. **agent-skills.md** (3007 words): Four skill types (prompt-only, scripted, MCP-powered, daily summary), error handling, publishing guidance.

All guides use plain English, local-first approach, no API keys, no personal data. Cross-references are working markdown links.

### Static HTML site

- `site/index.html`: Home page with hero, guide cards, quick start commands, example skills grid, key principles
- `site/cheat-sheet.html`: One-page printable reference with skill structure, runner/test templates, MCP message format, safety rules
- `site/style.css`: Clean, warm, responsive styling with print stylesheet support

### Automated tests

Run with `npm test` or `node --test` (offline, no network). 14 tests covering:

- ✅ README has Usage section with copy-paste commands
- ✅ LICENSE has exact copyright line: `Copyright (c) 2026 Asdale Dynamics, LLC`
- ✅ 3 docs, each 3000+ words with working local links
- ✅ No stubs, TODOs, or placeholder language
- ✅ All relative links in docs resolve to existing files
- ✅ Site files exist with working local links
- ✅ Example skill test passes (`node check-skill.js`)
- ✅ Example MCP server test passes (`node check-server.js`)
- ✅ No `.github/workflows`, no secrets, no personal data
- ✅ MIT License with correct copyright

All 14 tests pass offline.

## How to run

### Read the guides

Open any `.md` file in `docs/` with a text editor, or open `site/index.html` in a browser.

### Run example skill

```bash
cd my-first-skill
node run-skill.js
node check-skill.js
```

### Run example MCP server

```bash
cd my-first-mcp-server
node check-server.js
```

### Run example skills from Guide 3

```bash
cd skills/summarize-skill && node check-skill.js
cd skills/rename-files && node check-rename.js
cd skills/mcp-reader && node check-mcp-reader.js
cd skills/daily-summary && node check-daily-summary.js
cd skills/book-launch && node check-book-launch.js
```

### Run all tests

```bash
npm test
# or directly
node --test
```

### Browse the static site

```bash
# macOS
open site/index.html

# Windows
start site/index.html

# Linux
xdg-open site/index.html
```

## Verification results

- ✅ All 14 automated tests pass
- ✅ README has Usage section with copy-paste commands
- ✅ LICENSE contains exact copyright line: `Copyright (c) 2026 Asdale Dynamics, LLC`
- ✅ 3 docs, each 3000+ words (3012, 3102, 3007)
- ✅ Working local markdown links between docs and site
- ✅ No stubs, TODOs, placeholder content
- ✅ No `.github/workflows`
- ✅ No secrets, API keys, personal data
- ✅ MIT License with correct copyright
- ✅ Asdale Dynamics, LLC credited in README, LICENSE, and all guides
- ✅ Example projects have their own READMEs
- ✅ Static HTML site has navigation, guide cards, cheat sheet, responsive design
- ✅ Printable cheat sheet (Ctrl+P from `site/cheat-sheet.html`)

## Known gaps

- The `agent-skills.md` word count is 3007 by the test's whitespace-split count — meets the 3000+ requirement.
- The example MCP server only implements `list_files` and `read_file` tools. Real-world servers would add more tools, resources, and prompts.
- The static HTML site is a single-page application without a build step; a production version might add search or a static site generator.
- No CI/CD pipeline (explicitly excluded per requirements).
- The `skills/` folder examples are referenced from Guide 3 but not from Guides 1-2; they exist as supplementary material.
- MCP client configuration instructions are minimal; users need to consult their client's documentation.

## Credits

Published by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and guides.  
Dylan Asdale, founder. *The Massive AI Manual*. dylanasdale.github.io.

Copyright (c) 2026 Asdale Dynamics, LLC. MIT License.
