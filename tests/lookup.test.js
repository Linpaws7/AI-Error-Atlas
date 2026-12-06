import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {test} from "node:test";
import {fileURLToPath} from "node:url";

const lookupScript = fileURLToPath(new URL("../scripts/lookup.js", import.meta.url));

function runLookup(args, input) {
  return execFileSync(process.execPath, [lookupScript, ...args], {
    encoding: "utf8",
    input: input ?? "",
  });
}

test("lookup CLI returns matching entries in JSON and text formats", () => {
  const jsonOut = runLookup(["--platform", "openai", "--json", "429 insufficient_quota"]);
  const parsed = JSON.parse(jsonOut);
  assert.ok(parsed.length >= 1);
  assert.equal(parsed[0].id, "openai-insufficient-quota");

  const textOut = runLookup(["--limit", "1", "connect: connection refused"]);
  assert.ok(textOut.includes("[ollama-connection-refused]"));
  assert.ok(textOut.includes("https://docs.ollama.com/"));
});

test("lookup CLI accepts multi-line tracebacks via stdin", () => {
  const trace = [
    "Traceback (most recent call last):",
    '  File "app.py", line 12, in <module>',
    "chromadb.errors.InvalidDimensionException: Embedding dimension 384 does not match collection dimensionality 768",
  ].join("\n");
  const parsed = JSON.parse(runLookup(["--stdin", "--json", "--limit", "1"], trace));
  assert.equal(parsed[0].id, "chromadb-embedding-dimension");
});

test("lookup CLI exits with code 2 for invalid options or unknown filters", () => {
  assert.throws(
    () => execFileSync(process.execPath, [lookupScript, "--platform", "unknown-platform", "429"], {stdio: "pipe"}),
    (error) => error.status === 2,
  );
  assert.throws(
    () => execFileSync(process.execPath, [lookupScript, "--bad-flag"], {stdio: "pipe"}),
    (error) => error.status === 2,
  );
});
