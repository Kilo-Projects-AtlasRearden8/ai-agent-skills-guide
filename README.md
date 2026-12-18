# AI Agent Skills & MCP Servers — Beginner Manual

> **A beginner-friendly manual for building your first AI agent skills and MCP servers.**  
> Step by step • Local-first • No API keys • No cloud accounts • Printable cheat sheet included

---

## 🎯 Who This Is For

This manual is for **absolute beginners** who:
- Use AI chat tools daily and copy the same prompts between chats
- Want their prompts to **act** — read files, organize drafts, automate repetitive tasks
- Prefer **local-first** tools that keep data on their own computer
- Have **zero coding experience** but can save a text file and run a terminal command

> Published by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and guides.  
> Founded by **Dylan Asdale**, registered nurse turned AI author of *The Massive AI Manual* (dylanasdale.github.io).  
> Written in plain English, step by step, never condescending.

---

## 📚 What You'll Build

| Guide | What You'll Create | Time |
|-------|-------------------|------|
| **1. Getting Started** | A reusable prompt template (skill) that summarizes notes, with a runner script and automated test | ~30 min |
| **2. MCP Server** | A local Model Context Protocol server that lists and reads your files over stdio | ~45 min |
| **3. Agent Skills** | Skills that run themselves — including one that talks to your MCP server | ~45 min |

**All guides:** 3,000+ words each • Working local links • No API keys • Tested offline

---

## Usage

## 📖 Usage

Read the guides in order, or jump to the quick start below.

### Read the Guides

```bash
# Guide 1: build your first agent skill
# Open docs/getting-started.md in any text editor and follow the steps

# Guide 2: build your first MCP server
# Open docs/mcp-servers.md in any text editor and follow the steps

# Guide 3: skills that act
# Open docs/agent-skills.md in any text editor and follow the steps
```

### Quick Start (5 Minutes)

**Prerequisites:** Text editor + terminal + [Node.js 18+](https://nodejs.org) (for code examples)

#### Guide 1: Your First Agent Skill
```bash
mkdir my-first-skill && cd my-first-skill
```
1. Create `summarize-notes.md` with the skill template from the guide
2. Create `sample-notes.txt` with your notes
3. Run the skill:
   ```bash
   node run-skill.js      # Shows the filled-in skill
   node check-skill.js    # Runs automated test
   ```
4. Copy the output into any AI chat — it summarizes your notes instantly

#### Guide 2: Your First MCP Server
```bash
mkdir my-first-mcp-server && cd my-first-mcp-server && npm init -y
```
1. Create `server.js` from the guide (reads local files over stdio)
2. Test it:
   ```bash
   echo '{"jsonrpc":"2.0","id":1,"method":"initialize"}' | node server.js
   node check-server.js
   ```
3. The server lists/reads files in its folder — **zero network traffic**

#### Guide 3: Skills That Act
Combine skills with your MCP server:
- A prompt-only skill you paste into chat
- A scripted skill that renames files automatically
- An MCP-powered skill that queries your server for file contents
- A daily summary skill for author workflows

### Browse the Static HTML Site

Open in your browser:
```bash
# macOS
open site/index.html

# Windows
start site/index.html

# Linux
xdg-open site/index.html
```
The site includes a **printable cheat sheet** at `site/cheat-sheet.html`.

---

## 🚀 Quick Start (5 Minutes)

### Option A: Read the Guides Online
Open the static HTML site in your browser:
```bash
# macOS
open site/index.html

# Windows
start site/index.html

# Linux
xdg-open site/index.html
```
The site includes a **printable cheat sheet** at `site/cheat-sheet.html`.

### Option B: Follow Along in Your Terminal

**Prerequisites:** Text editor + terminal + [Node.js 18+](https://nodejs.org) (for code examples)

#### Guide 1: Your First Agent Skill
```bash
mkdir my-first-skill && cd my-first-skill
```
1. Create `summarize-notes.md` with the skill template from the guide
2. Create `sample-notes.txt` with your notes
3. Run the skill:
   ```bash
   node run-skill.js      # Shows the filled-in skill
   node check-skill.js    # Runs automated test
   ```
4. Copy the output into any AI chat — it summarizes your notes instantly

#### Guide 2: Your First MCP Server
```bash
mkdir my-first-mcp-server && cd my-first-mcp-server && npm init -y
```
1. Create `server.js` from the guide (reads local files over stdio)
2. Test it:
   ```bash
   echo '{"jsonrpc":"2.0","id":1,"method":"initialize"}' | node server.js
   node check-server.js
   ```
3. The server lists/reads files in its folder — **zero network traffic**

#### Guide 3: Skills That Act
Combine skills with your MCP server:
- A prompt-only skill you paste into chat
- A scripted skill that renames files automatically
- An MCP-powered skill that queries your server for file contents
- A daily summary skill for author workflows

---

## 📁 Project Structure

```
ai-agent-skills-guide/
├── idea.md                 # Quality gate decision (VERDICT: BUILD)
├── README.md               # This file
├── LICENSE                 # MIT License
├── STATUS.md               # Build verification report
├── package.json            # Test script (npm test)
├── docs/
│   ├── getting-started.md  # Guide 1: First agent skill (3000+ words)
│   ├── mcp-servers.md      # Guide 2: First MCP server (3000+ words)
│   └── agent-skills.md     # Guide 3: Skills that act (3000+ words)
├── site/
│   ├── index.html          # Home page with navigation
│   ├── cheat-sheet.html    # Printable one-page reference
│   └── style.css           # Clean, warm styling
├── tests/
│   └── guide-test.js       # 14 automated offline tests
├── my-first-skill/         # Runnable example from Guide 1
│   ├── summarize-notes.md  # Skill template
│   ├── sample-notes.txt    # Example input
│   ├── run-skill.js        # Fills template with your notes
│   └── check-skill.js      # Verifies it works
├── my-first-mcp-server/    # Runnable example from Guide 2
│   ├── server.js           # MCP server (stdio JSON-RPC)
│   ├── notes.md            # Sample file to read
│   ├── book.json           # Sample JSON file
│   ├── drafts/intro.txt    # Nested sample file
│   └── check-server.js     # Verifies server works
└── skills/                 # Additional example skills (Guide 3)
    ├── summarize-skill/    # Prompt-only skill
    ├── rename-files/       # Scripted skill (renames files)
    ├── mcp-reader/         # MCP-powered skill
    └── daily-summary/      # Author workflow skill
```

---

## 🧪 Run All Tests

```bash
npm test
# or directly
node --test
```

**14 tests verify:**
- ✅ README has Usage section with copy-paste commands
- ✅ LICENSE has exact copyright: `Copyright (c) 2026 Asdale Dynamics, LLC`
- ✅ 3 guides, each 3000+ words with working local links
- ✅ No stubs, TODOs, or placeholder content
- ✅ Static HTML site with working local links
- ✅ Example skill and MCP server tests pass offline
- ✅ No `.github/workflows`, no secrets, no personal data

---

## 🔑 Key Principles

| Principle | What It Means |
|-----------|---------------|
| **Local-first** | Your skills, notes, and drafts never leave your computer |
| **No API keys** | Nothing sends data to cloud services unless you choose to |
| **Step-by-step** | Every command explained; no "magic" leaps |
| **Tested offline** | All examples run without network access |
| **Beginner-friendly** | Plain English, no jargon without explanation |
| **Printable reference** | Cheat sheet fits on one page |

---

## 📖 Learning Path

```
docs/getting-started.md
    │
    ├── Learn what a "skill" is (prompt template + runner)
    ├── Build summarize-notes skill
    ├── Add runner script + automated test
    └── Use it in any AI chat
         │
         ▼
docs/mcp-servers.md
    │
    ├── Learn MCP (Model Context Protocol) basics
    ├── Build local server over stdio
    ├── Tools: list_files, read_file
    ├── Safety: path traversal protection
    └── Connect to MCP clients (Claude Desktop, Cursor, etc.)
         │
         ▼
docs/agent-skills.md
    │
    ├── Prompt-only skill (paste into chat)
    ├── Scripted skill (rename-files.js)
    ├── MCP-powered skill (queries your server)
    ├── Daily summary skill (author workflow)
    └── Combine skills into workflows
```

---

## 🛠️ Example Skills Included

The `skills/` folder contains ready-to-run examples from Guide 3:

| Skill | Type | Description |
|-------|------|-------------|
| `summarize-skill/` | Prompt-only | Paste into chat to summarize notes |
| `rename-files/` | Scripted | Renames files with a prefix (e.g., `book-`) |
| `mcp-reader/` | MCP-powered | Reads files via your local MCP server |
| `daily-summary/` | Workflow | Generates daily author dashboard |

Each skill has its own `run-*.js` and `check-*.js` for testing.

---

## ⚠️ Safety & Privacy

- **No network calls** in any example — all local stdio
- **Path traversal blocked** — MCP server rejects `../` paths
- **No delete/write tools** in examples — read-only by default
- **No API keys, secrets, or personal data** in any file
- **Healthcare disclaimer:** Educational only; never medical advice

---

## 📄 License

MIT License — see [LICENSE](LICENSE)

**Copyright (c) 2026 Asdale Dynamics, LLC**

---

## 🙏 Credit

**Published by Asdale Dynamics, LLC** — beginner-friendly AI education, books, and guides.  
Founded by **Dylan Asdale** (registered nurse → AI author).  
*The Massive AI Manual* • dylanasdale.github.io

This guide explains AI "like a friend would": plain English, step by step, never condescending.

---

*Questions? Open the guides in `docs/` or browse `site/index.html`. Every command is copy-pasteable and tested offline.*