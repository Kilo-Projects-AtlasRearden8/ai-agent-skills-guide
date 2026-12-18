const test = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const ROOT = process.cwd();

function read(file) {
  return fs.readFileSync(path.join(ROOT, file), "utf8");
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

test("README.md exists", () => {
  assert.ok(fs.existsSync(path.join(ROOT, "README.md")));
});

test("README has a Usage section", () => {
  const readme = read("README.md");
  assert.ok(/^#+\s*Usage$/m.test(readme), "README must contain a Usage heading");
});

test("README contains copy-paste command blocks", () => {
  const readme = read("README.md");
  const blocks = readme.match(/```[\s\S]*?```/g) || [];
  assert.ok(blocks.length >= 3, "README should contain multiple code blocks");
  const joined = blocks.join("\n");
  assert.ok(/mkdir/.test(joined), "Usage block should include mkdir");
  assert.ok(/node /.test(joined), "Usage block should include node commands");
});

test("README credits Asdale Dynamics, LLC", () => {
  const readme = read("README.md");
  assert.ok(readme.includes("Asdale Dynamics, LLC"));
});

test("LICENSE exists with exact copyright line", () => {
  const license = read("LICENSE");
  assert.ok(license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"));
});

test("docs contains at least three markdown guides", () => {
  const docs = fs.readdirSync(path.join(ROOT, "docs")).filter((f) => f.endsWith(".md"));
  assert.ok(docs.length >= 3, `expected at least 3 docs, found ${docs.length}`);
});

test("each doc has 3000+ words", () => {
  const docs = fs.readdirSync(path.join(ROOT, "docs")).filter((f) => f.endsWith(".md"));
  for (const doc of docs) {
    const count = wordCount(read(path.join("docs", doc)));
    assert.ok(count >= 3000, `${doc} has ${count} words, needs 3000+`);
  }
});

test("no stub, TODO, or placeholder language in docs", () => {
  const docs = fs.readdirSync(path.join(ROOT, "docs")).filter((f) => f.endsWith(".md"));
  const forbidden = /TODO|FIXME|placeholder|XXX|Lorem ipsum/gi;
  for (const doc of docs) {
    const text = read(path.join("docs", doc));
    assert.ok(!forbidden.test(text), `${doc} contains stub/placeholder language`);
  }
});

test("all relative links inside docs resolve to existing files", () => {
  const docs = fs.readdirSync(path.join(ROOT, "docs")).filter((f) => f.endsWith(".md"));
  const linkRe = /\]\(([^)#\s]+)\)/g;
  let checked = 0;
  for (const doc of docs) {
    const docDir = path.join(ROOT, "docs");
    const text = read(path.join("docs", doc));
    let match;
    while ((match = linkRe.exec(text)) !== null) {
      const link = match[1];
      if (/^https?:\/\//.test(link) || link.startsWith("mailto:")) continue;
      const resolved = path.normalize(path.join(docDir, link));
      assert.ok(fs.existsSync(resolved), `${doc}: broken link ${link} -> ${resolved}`);
      checked += 1;
    }
  }
  assert.ok(checked > 0);
});

test("site index.html and cheat sheet exist", () => {
  assert.ok(fs.existsSync(path.join(ROOT, "site", "index.html")));
  assert.ok(fs.existsSync(path.join(ROOT, "site", "cheat-sheet.html")));
});

test("site links resolve locally", () => {
  const siteDir = path.join(ROOT, "site");
  for (const file of ["index.html", "cheat-sheet.html"]) {
    const text = read(path.join("site", file));
    const hrefRe = /href="([^"]+)"/g;
    let match;
    while ((match = hrefRe.exec(text)) !== null) {
      const link = match[1];
      if (/^https?:\/\//.test(link)) continue;
      const resolved = path.normalize(path.join(siteDir, link));
      assert.ok(fs.existsSync(resolved), `${file}: broken link ${link} -> ${resolved}`);
    }
  }
});

test("no .github/workflows directory", () => {
  assert.ok(!fs.existsSync(path.join(ROOT, ".github", "workflows")));
});

test("example skill test passes offline", () => {
  const output = execFileSync("node", ["check-skill.js"], {
    cwd: path.join(ROOT, "my-first-skill"),
    encoding: "utf8"
  });
  assert.ok(output.includes("All tests passed"));
});

test("example MCP server test passes offline", () => {
  const output = execFileSync("node", ["check-server.js"], {
    cwd: path.join(ROOT, "my-first-mcp-server"),
    encoding: "utf8"
  });
  assert.ok(output.includes("passed, 0 failed"));
});
