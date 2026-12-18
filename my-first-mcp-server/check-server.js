const { execFileSync } = require("child_process");

function request(message) {
  const input = JSON.stringify(message) + "\n";
  const output = execFileSync("node", ["server.js"], {
    cwd: process.cwd(),
    input,
    encoding: "utf8",
    env: { ...process.env, MCP_ROOT: process.cwd() }
  });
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
check("list_files returns files", Array.isArray(listed.result.result.files) && listed.result.result.files.length > 0);

const read = request({
  jsonrpc: "2.0",
  id: 4,
  method: "tools/call",
  params: { name: "read_file", arguments: { filename: "notes.md" } }
});
check("read_file returns notes content", typeof read.result.result.content === "string" && read.result.result.content.includes("My Book Notes"));

const blocked = request({
  jsonrpc: "2.0",
  id: 5,
  method: "tools/call",
  params: { name: "read_file", arguments: { filename: "../package.json" } }
});
check("path traversal is blocked", blocked.result.error && blocked.result.error.code === -32602);

console.log("");
console.log(passed + " passed, " + failed + " failed");
process.exit(failed === 0 ? 0 : 1);
