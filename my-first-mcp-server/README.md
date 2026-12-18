# My First MCP Server — Runnable Example

This folder contains the runnable example from **Guide 2: Build Your First MCP Server**.

## Files

| File | Purpose |
|------|---------|
| `server.js` | MCP server (stdio JSON-RPC) with `list_files` and `read_file` tools |
| `notes.md` | Sample markdown file to read |
| `book.json` | Sample JSON file |
| `drafts/intro.txt` | Nested sample file |
| `check-server.js` | Automated test verifying the server works |
| `package.json` | npm config with test script |

## Quick Start

```bash
cd my-first-mcp-server
npm test
# or directly:
node check-server.js
```

## How It Works

The server implements the **Model Context Protocol (MCP)** over stdio:

1. **Initialize** — Client sends `initialize`, server responds with capabilities
2. **Tools/List** — Client asks for available tools
3. **Tools/Call** — Client invokes `list_files` or `read_file`

### Example Requests

```bash
# Initialize
echo '{"jsonrpc":"2.0","id":1,"method":"initialize"}' | node server.js

# List tools
echo '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' | node server.js

# List files
echo '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"list_files","arguments":{}}}' | node server.js

# Read a file
echo '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"read_file","arguments":{"filename":"notes.md"}}}' | node server.js
```

## Safety Features

- **Path traversal blocked** — Requests for `../` paths are rejected
- **Read-only tools** — No delete, write, or network operations
- **Scoped to folder** — Server only accesses files within its directory (`MCP_ROOT`)

## Connect to MCP Clients

Add to your MCP client config (Claude Desktop, Cursor, etc.):

```json
{
  "mcpServers": {
    "my-first-mcp-server": {
      "command": "node",
      "args": ["/absolute/path/to/my-first-mcp-server/server.js"],
      "env": { "MCP_ROOT": "/absolute/path/to/my-first-mcp-server" }
    }
  }
}
```

## No API Keys, No Network

Everything runs locally over stdio. Your files never leave your computer.

---

Part of the *AI Agent Skills & MCP Servers* beginner manual by **Asdale Dynamics, LLC**.  
See the full guide at `../docs/mcp-servers.md` or browse `../site/index.html`.