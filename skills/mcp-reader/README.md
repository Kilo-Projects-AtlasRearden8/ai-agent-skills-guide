# MCP Reader — MCP-Powered Skill Example

A skill that queries your local MCP server to read files.

## Files

| File | Purpose |
|------|---------|
| `mcp-reader.js` | Lists files via MCP, then reads the one you specify |
| `check-mcp-reader.js` | Automated test (starts its own server) |

## Prerequisites

Requires the MCP server from Guide 2 (`../my-first-mcp-server/server.js`).

## Usage

```bash
cd skills/mcp-reader
# Start by listing available files
node mcp-reader.js
# Then read a specific file
node mcp-reader.js notes.md
# Run automated test
node check-mcp-reader.js
```

## How It Works

1. Connects to MCP server via stdio (spawns `node server.js`)
2. Initializes MCP session
3. Calls `tools/list` to see available tools
4. Calls `list_files` to show available files
5. Calls `read_file` with your requested filename
6. Prints the file contents

## Safety

- Only reads files within the MCP server's `MCP_ROOT` folder
- Path traversal (`../`) blocked by server
- No write/delete operations

---

Part of *Guide 3: Agent Skills* from the *AI Agent Skills & MCP Servers* manual by **Asdale Dynamics, LLC**.