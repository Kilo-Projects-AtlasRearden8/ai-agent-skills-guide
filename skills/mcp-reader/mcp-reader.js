#!/usr/bin/env node
const path = require("path");
const { execFileSync } = require("child_process");

const SERVER = process.env.MCP_SERVER || path.resolve(__dirname, "../../my-first-mcp-server/server.js");
const ROOT = process.env.MCP_ROOT || path.resolve(__dirname, "../../my-first-mcp-server");

function request(message) {
  const input = JSON.stringify(message) + "\n";
  const output = execFileSync("node", [SERVER], { input, encoding: "utf8", env: { ...process.env, MCP_ROOT: ROOT } });
  return JSON.parse(output.trim());
}

const init = request({ jsonrpc: "2.0", id: 1, method: "initialize" });
if (!init.result) {
  console.error("MCP server did not initialize");
  process.exit(1);
}

const tools = request({ jsonrpc: "2.0", id: 2, method: "tools/list" });
const fileNames = tools.result.tools.map((t) => t.name);

const listed = request({
  jsonrpc: "2.0",
  id: 3,
  method: "tools/call",
  params: { name: "list_files", arguments: {} }
});

console.log("Files available:");
for (const file of listed.result.files) {
  console.log("  " + file.type + ": " + file.name);
}

const target = process.argv[2];
if (!target) {
  console.error("Usage: node mcp-reader.js <filename>");
  process.exit(1);
}

const read = request({
  jsonrpc: "2.0",
  id: 4,
  method: "tools/call",
  params: { name: "read_file", arguments: { filename: target } }
});

if (read.error) {
  console.error("Error: " + read.error.message);
  process.exit(1);
}

console.log("\n===== " + target + " =====\n");
console.log(read.result.result.content);
