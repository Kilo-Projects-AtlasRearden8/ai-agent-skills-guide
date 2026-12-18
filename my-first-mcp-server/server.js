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
