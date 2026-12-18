const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");

const SERVER = path.resolve(__dirname, "../../my-first-mcp-server/server.js");
const ROOT = path.resolve(__dirname, "../../my-first-mcp-server");

fs.writeFileSync(path.join(ROOT, "hello.txt"), "Hello from the MCP skill");

function request(message) {
  const input = JSON.stringify(message) + "\n";
  const output = execFileSync("node", [SERVER], { input, encoding: "utf8", env: { ...process.env, MCP_ROOT: ROOT } });
  return JSON.parse(output.trim());
}

let passed = 0;
let failed = 0;

function check(name, condition) {
  if (condition) { console.log("PASS:", name); passed += 1; }
  else { console.log("FAIL:", name); failed += 1; }
}

const init = request({ jsonrpc: "2.0", id: 1, method: "initialize" });
check("server initializes", !!init.result);

const listed = request({
  jsonrpc: "2.0", id: 2, method: "tools/call",
  params: { name: "list_files", arguments: {} }
});
check("lists files", Array.isArray(listed.result.result.files));

const names = listed.result.result.files.map((f) => f.name);
check("hello.txt is listed", names.includes("hello.txt"));

const read = request({
  jsonrpc: "2.0", id: 3, method: "tools/call",
  params: { name: "read_file", arguments: { filename: "hello.txt" } }
});
check("reads file content", read.result.result && read.result.result.content === "Hello from the MCP skill");

const missing = request({
  jsonrpc: "2.0", id: 4, method: "tools/call",
  params: { name: "read_file", arguments: { filename: "does-not-exist.txt" } }
});
check("missing file returns error", !!missing.result.error);

console.log("");
console.log(passed + " passed, " + failed + " failed");
process.exit(failed === 0 ? 0 : 1);
