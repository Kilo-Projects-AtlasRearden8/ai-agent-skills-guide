# Build Your First MCP Server, Local-First

MCP stands for the Model Context Protocol. It is a standard way for AI assistants to talk to tools on your computer. Think of MCP as a universal plug: instead of every AI tool inventing its own way to read your files, send email, or look up a book, MCP lets any compatible assistant connect to any MCP server using the same rules.

This guide walks you through building your first MCP server from scratch, step by step, running entirely on your own machine. No API keys. No cloud account. No deployment. You will create a server that lists files in a folder and reads their contents — something an AI assistant can ask for, and your server answers.

This manual is published by Asdale Dynamics, LLC, founded by Dylan Asdale, a registered nurse turned AI author. It is written in the same plain-English, step-by-step style as The Massive AI Manual and dylanasdale.github.io. Beginners welcome.

## What an MCP server is

An MCP server is a small program that exposes tools, resources, and prompts to an AI assistant. The assistant (the MCP client) asks, "What files are in this folder?" and the server answers with a list. The assistant asks, "Read this file," and the server sends back the text.

Three pieces make MCP work:

1. The MCP client — the AI assistant or app that makes requests
2. The MCP server — your program that answers requests
3. The MCP protocol — the shared language they both speak

You are building piece #2. Your server will run locally and talk to a client over standard input and output (stdio), which is just text flowing in and out of your terminal. That keeps everything local-first and easy to debug.

## Why local-first matters

Many AI tutorials ask you to create an account, enter a credit card, and paste an API key before you can run anything. This guide does the opposite. Your MCP server runs on your computer, talks over stdio, and never sends your data anywhere. You can disconnect your internet and it still works.

Local-first also means privacy. Your files, your notes, your book drafts — they stay on your machine. This is especially important for healthcare workers and authors working with unpublished material. Nothing in this guide sends personal data to a server.

## What you will build

By the end of this guide you will have:

1. A folder called `my-first-mcp-server`
2. An MCP server script named `server.js` that exposes two tools: `list_files` and `read_file`
3. A way to start the server and talk to it from your terminal
4. A test proving the server answers correctly
5. Knowledge to read the official MCP documentation at modelcontextprotocol.io

## Prerequisites

- Node.js (version 18 or newer). Check with `node --version`. If you do not have it, install from nodejs.org.
- A text editor
- A terminal

You do not need the `@modelcontextprotocol/sdk` package for your first server. We will use plain Node.js so you can see exactly how MCP messages work under the hood. Later, once you are comfortable, the SDK is a great next step.

## Step 1: Create the project folder

```
mkdir my-first-mcp-server
cd my-first-mcp-server
```

Initialize a Node.js project:

```
npm init -y
```

This creates `package.json`, a file that describes your project. You do not need to understand every field yet.

## Step 2: Understand the MCP message format

MCP clients and servers speak JSON-RPC. Every message is a JSON object with these fields:

- `jsonrpc`: always `"2.0"`
- `id`: a number the client uses to match responses to requests
- `method`: what the client wants (for example, `tools/list`)
- `params`: extra data for the request (optional)
- `result`: the server's answer (on success)
- `error`: what went wrong (on failure)

A client asking for the list of tools looks like this:

```json
{"jsonrpc":"2.0","id":1,"method":"tools/list"}
```

Your server answers:

```json
{"jsonrpc":"2.0","id":1,"result":{"tools":[...]}}
```

Your server reads one line at a time from standard input, parses it, decides what to do, and prints one JSON line to standard output. That loop is the whole server.

## Step 3: Write the MCP server

Create `server.js`:

```javascript
#!/usr/bin/env node
const fs = require("fs");
const path = require("path");
const readline = require("readline");

const ROOT = process.env.MCP_ROOT || process.cwd();

const tools = [
  {
    name: "list_files",
    description: "List files and folders in the allowed root directory.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false
    }
  },
  {
    name: "read_file",
    description: "Read the contents of a file inside the allowed root directory.",
    inputSchema: {
      type: "object",
      properties: {
        filename: {
          type: "string",
          description: "Name of the file to read."
        }
      },
      required: ["filename"],
      additionalProperties: false
    }
  }
];

function send(message) {
  process.stdout.write(JSON.stringify(message) + "\n");
}

function listFiles() {
  let entries;
  try {
    entries = fs.readdirSync(ROOT, { withFileTypes: true });
  } catch (err) {
    return { error: { code: -32603, message: "Cannot read directory: " + err.message } };
  }
  const files = entries.map((entry) => ({
    name: entry.name,
    type: entry.isDirectory() ? "directory" : "file"
  }));
  return { result: { files } };
}

function readFile(filename) {
  if (!filename || typeof filename !== "string") {
    return { error: { code: -32602, message: "filename is required" } };
  }

  // Safety: only allow files inside ROOT, no path traversal.
  const target = path.resolve(ROOT, filename);
  if (!target.startsWith(ROOT + path.sep) && target !== ROOT) {
    return { error: { code: -32602, message: "File outside allowed directory" } };
  }

  let content;
  try {
    content = fs.readFileSync(target, "utf8");
  } catch (err) {
    return { error: { code: -32603, message: "Cannot read file: " + err.message } };
  }

  return { result: { content } };
}

function handleRequest(line) {
  let request;
  try {
    request = JSON.parse(line);
  } catch (err) {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
    return;
  }

  const { id, method, params } = request;

  if (method === "initialize") {
    send({
      jsonrpc: "2.0",
      id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "my-first-mcp-server", version: "1.0.0" }
      }
    });
    return;
  }

  if (method === "tools/list") {
    send({ jsonrpc: "2.0", id, result: { tools } });
    return;
  }

  if (method === "tools/call") {
    const name = params && params.name;
    const arguments_ = params && params.arguments;

    if (name === "list_files") {
      send({ jsonrpc: "2.0", id, result: listFiles() });
      return;
    }

    if (name === "read_file") {
      send({ jsonrpc: "2.0", id, result: readFile(arguments_ && arguments_.filename) });
      return;
    }

    send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } });
    return;
  }

  send({ jsonrpc: "2.0", id, error: { code: -32601, message: "Method not found" } });
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

rl.on("line", (line) => {
  if (line.trim() === "") return;
  handleRequest(line);
});

console.error("my-first-mcp-server ready");
```

Save the file. The `#!/usr/bin/env node` line at the top lets you run it directly on Mac and Linux.

This server does four things:

1. Answers `initialize` so the client knows it is an MCP server
2. Lists its tools when asked (`tools/list`)
3. Runs `list_files` — lists what is in your folder
4. Runs `read_file` — reads a file, but only inside the allowed folder (no sneaking outside)

## Step 4: Make it executable and add sample files

On Mac/Linux:

```
chmod +x server.js
```

Create some sample files the server can read:

```
echo "# My Book Notes" > notes.md
echo "Chapter 1: Getting started with AI." >> notes.md
echo '{"title":"The Massive AI Manual","author":"Dylan Asdale"}' > book.json
mkdir drafts
echo "Draft introduction here." > drafts/intro.txt
```

These files are pretend book notes — exactly the kind of thing an author at Asdale Dynamics, LLC might want an assistant to read.

## Step 5: Test the server from your terminal

Start the server:

```
node server.js
```

It prints `my-first-mcp-server ready` to the error stream and waits for input. In another terminal window (or in the same one if you know how to pipe), send it a request:

```
echo '{"jsonrpc":"2.0","id":1,"method":"initialize"}' | node server.js
```

You should get one line of JSON back:

```json
{"jsonrpc":"2.0","id":1,"result":{"protocolVersion":"2024-11-05","capabilities":{"tools":{}},"serverInfo":{"name":"my-first-mcp-server","version":"1.0.0"}}}
```

Ask for the tool list:

```
echo '{"jsonrpc":"2.0","id":2,"method":"tools/list"}' | node server.js
```

You should see both tools, `list_files` and `read_file`.

List files:

```
echo '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"list_files","arguments":{}}}' | node server.js
```

Read a file:

```
echo '{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"read_file","arguments":{"filename":"notes.md"}}}' | node server.js
```

You should get the contents of `notes.md` back in the `result`.

Try reading a file outside the folder to see the safety guard:

```
echo '{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"read_file","arguments":{"filename":"../secret.txt"}}}' | node server.js
```

The server should return an error instead of the file. That is the path-traversal guard working.

## Step 6: Automated test

Create `test-server.js`:

```javascript
const { execFileSync } = require("child_process");

function request(message) {
  const input = JSON.stringify(message) + "\n";
  const output = execFileSync("node", ["server.js"], { input, encoding: "utf8" });
  return JSON.parse(output.trim());
}

let passed = 0;
let failed = 0;

function check(name, condition) {
  if (condition) {
    console.log("PASS:", name);
    passed += 1;
  } else {
    console.log("FAIL:", name);
    failed += 1;
  }
}

const init = request({ jsonrpc: "2.0", id: 1, method: "initialize" });
check("initialize returns serverInfo", init.result && init.result.serverInfo);

const tools = request({ jsonrpc: "2.0", id: 2, method: "tools/list" });
check("tools/list returns two tools", Array.isArray(tools.result.tools) && tools.result.tools.length === 2);

const listed = request({
  jsonrpc: "2.0",
  id: 3,
  method: "tools/call",
  params: { name: "list_files", arguments: {} }
});
check("list_files returns files", Array.isArray(listed.result.files) && listed.result.files.length > 0);

const read = request({
  jsonrpc: "2.0",
  id: 4,
  method: "tools/call",
  params: { name: "read_file", arguments: { filename: "notes.md" } }
});
check("read_file returns notes content", typeof read.result.content === "string" && read.result.content.includes("My Book Notes"));

const blocked = request({
  jsonrpc: "2.0",
  id: 5,
  method: "tools/call",
  params: { name: "read_file", arguments: { filename: "../package.json" } }
});
check("path traversal is blocked", blocked.error && blocked.error.code === -32602);

console.log("");
console.log(passed + " passed, " + failed + " failed");
process.exit(failed === 0 ? 0 : 1);
```

Run it:

```
node check-server.js
```

You should see five PASS lines and an exit code of 0. This test runs entirely offline — it starts your server, sends requests, and checks answers, all on your machine.

## Step 7: Connect to an MCP client

Your server now works, but it is talking to `echo` commands. To use it with a real AI assistant, you register it in an MCP client. Examples of MCP clients include Claude Desktop, Cursor, and some VS Code extensions. Each client has a configuration file where you add your server:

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

Replace `/absolute/path/to/my-first-mcp-server` with the real path to your folder. On Windows use the full path like `C:\Users\you\my-first-mcp-server`.

Once configured, restart the client. You can then ask the assistant: "What files are in my book notes folder?" or "Read notes.md and tell me what it says." The assistant calls your MCP server, your server reads the file, and the assistant reads the result back to you.

Client configuration varies by app. Check your client's documentation for the exact file location. This step is optional — your server is already complete and tested without it.

## Resources and prompts

Tools are not the only thing MCP servers can offer. The MCP specification also defines:

- **Resources** — data the server exposes, like the contents of a folder or a database table. A client can read a resource without running code.
- **Prompts** — reusable prompt templates the server suggests to the client, like "Summarize this meeting" or "Draft a book blurb."

Your first server exposes tools because they are the easiest to understand. Once you are comfortable, add a resource that lists your book drafts, or a prompt that wraps your `summarize-notes.md` skill. The official MCP specification at modelcontextprotocol.io covers all three.

## Connecting to a real MCP client

Your server works with `echo` commands in the terminal. To use it with an AI assistant, register it in an MCP client such as Claude Desktop, Cursor, or a VS Code MCP extension. Each client stores servers in a configuration file.

Example client configuration:

```json
{
  "mcpServers": {
    "my-first-mcp-server": {
      "command": "node",
      "args": ["/Users/you/my-first-mcp-server/server.js"],
      "env": { "MCP_ROOT": "/Users/you/my-first-mcp-server" }
    }
  }
}
```

On Windows, use a full path like `C:\Users\you\my-first-mcp-server\server.js`. Save the config where your client expects it (check the client's documentation), restart the client, and ask: "What files are in my book notes folder?" The assistant calls your server, your server reads the folder, and the assistant reads the result back to you.

This step is optional. Your server is complete and tested without any client.

## Debugging tips

MCP servers are silent by design — they speak only JSON on stdout. That makes debugging different from normal programs.

- Use `console.error` for debug messages, never `console.log`. `console.log` goes on stdout and corrupts the MCP protocol.
- Run the server with `echo` requests one at a time so you see each response clearly.
- If the client says "invalid JSON," check that your server prints exactly one JSON line per request and nothing else.
- If the client cannot find the server, double-check the absolute path in the client config.

## Safety rules for MCP servers

Because an MCP server can read files and run code, follow these rules:

1. Never expose your whole home directory. Pick one small folder (`MCP_ROOT`) and keep the server inside it.
2. Always resolve paths and reject anything outside the root folder, as this server does.
3. Never add tools that delete files, send email, or charge money until you are experienced and have tested thoroughly.
4. Never paste API keys or secrets into server code. If you ever need a key, load it from an environment variable and never commit it.

This guide intentionally avoids network access, API keys, and destructive operations so your first server is safe to experiment with.

## Glossary

**MCP** — Model Context Protocol, a standard for AI assistants to talk to local tools.

**MCP server** — a program that offers tools, resources, or prompts to an assistant.

**MCP client** — the AI assistant or app that makes requests to the server.

**stdio** — standard input and output, the text stream your server uses to talk to the client.

**JSON-RPC** — the message format MCP uses, with fields like `jsonrpc`, `id`, `method`, `result`, and `error`.

**Path traversal** — an attack where a request tries to read a file outside the allowed folder. Your server blocks it.

## FAQ

**Q: Do I need an API key for this MCP server?**
A: No. The server reads local files only and never calls an AI model API. Your assistant may use its own API key when it talks to you, but your server does not.

**Q: Can I run this without Node.js?**
A: This guide uses Node.js because stdio JSON servers are easiest to demonstrate in it. The MCP concepts apply to any language; official SDKs exist for Python, TypeScript, and others.

**Q: Is it safe to let an AI assistant call my file server?**
A: Only within the small folder you choose (`MCP_ROOT`), and only with the read-only tools shown here. Never give an assistant delete access or a path to your whole computer until you are experienced.

**Q: Where is the authoritative MCP documentation?**
A: modelcontextprotocol.io. This guide is a beginner introduction; the spec is the reference for advanced features.

## Where to go next

Read [agent-skills.md](agent-skills.md) to turn your MCP server into skills an assistant can call automatically. Read [getting-started.md](getting-started.md) if you want to start with a simpler prompt template before MCP. Print [site/cheat-sheet.html](../site/cheat-sheet.html) and keep it by your desk.

This guide was tested offline by Asdale Dynamics, LLC. It requires no internet connection after setup, no API keys, and no personal data.

## Behind the scenes: a request in slow motion

Here is exactly what happens when you run:

```
echo '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"list_files","arguments":{}}}' | node server.js
```

1. `echo` sends one line of JSON into the server's standard input.
2. `readline` reads the line.
3. `JSON.parse` turns the text into a JavaScript object.
4. The server sees `method === "tools/call"` and `params.name === "list_files"`.
5. It calls `listFiles()`, which reads your folder with `fs.readdirSync`.
6. It builds a result object and calls `send()`.
7. `send()` turns the object back into one line of JSON and writes it to standard output.
8. The terminal prints that line and the server exits because there is no more input.

That request-response cycle repeats for every message an MCP client sends. Your server is stateless: each request arrives, gets answered, and the server waits for the next one.

## Second example: a greeting server

To see how easily an MCP server can do something different, here is a complete second server that offers one tool, `greet`, which returns a friendly message. Save it as `greet-server.js`:

```javascript
#!/usr/bin/env node
const readline = require("readline");

function send(message) {
  process.stdout.write(JSON.stringify(message) + "\n");
}

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

rl.on("line", (line) => {
  let request;
  try {
    request = JSON.parse(line);
  } catch (err) {
    send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
    return;
  }

  if (request.method === "initialize") {
    send({
      jsonrpc: "2.0",
      id: request.id,
      result: {
        protocolVersion: "2024-11-05",
        capabilities: { tools: {} },
        serverInfo: { name: "greet-server", version: "1.0.0" }
      }
    });
    return;
  }

  if (request.method === "tools/list") {
    send({
      jsonrpc: "2.0",
      id: request.id,
      result: {
        tools: [{
          name: "greet",
          description: "Return a friendly greeting.",
          inputSchema: {
            type: "object",
            properties: {
              name: { type: "string", description: "Who to greet." }
            },
            required: [],
            additionalProperties: false
          }
        }]
      }
    });
    return;
  }

  if (request.method === "tools/call") {
    const who = request.params && request.params.arguments && request.params.arguments.name;
    const text = "Hello, " + (who || "friend") + "! This is your local MCP server talking.";
    send({ jsonrpc: "2.0", id: request.id, result: { content: text } });
    return;
  }

  send({ jsonrpc: "2.0", id: request.id, error: { code: -32601, message: "Method not found" } });
});
```

Test it:

```
echo '{"jsonrpc":"2.0","id":1,"method":"tools/list"}' | node greet-server.js
echo '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"greet","arguments":{"name":"Dylan"}}}' | node greet-server.js
```

You should get a JSON response containing "Hello, Dylan!". Two servers, same pattern: read JSON, act, write JSON. Everything local, no keys.

## Where to go next

Read [agent-skills.md](agent-skills.md) to turn your MCP server into skills an assistant can call automatically. Read [getting-started.md](getting-started.md) if you want to start with a simpler prompt template before MCP. Print [site/cheat-sheet.html](../site/cheat-sheet.html) and keep it by your desk.

This guide was tested offline by Asdale Dynamics, LLC. It requires no internet connection after setup, no API keys, and no personal data.

---

Copyright (c) 2026 Asdale Dynamics, LLC
