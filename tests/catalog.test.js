import assert from "node:assert/strict";
import {test} from "node:test";
import {access, readFile} from "node:fs/promises";
import {join} from "node:path";
import cards from "../site/data/errors.js";
import {platforms, topics, normalize, buildIndex, findErrors} from "../site/assets/search.js";

const allowed = {
  openai: ["developers.openai.com", "platform.openai.com", "github.com/openai/", "raw.githubusercontent.com/openai/"],
  gemini: ["ai.google.dev", "aistudio.google.com", "github.com/googleapis/"],
  anthropic: ["platform.claude.com", "docs.anthropic.com", "github.com/anthropics/"],
  ollama: ["docs.ollama.com", "github.com/ollama/"],
  huggingface: ["huggingface.co", "github.com/huggingface/"],
  pytorch: ["docs.pytorch.org", "pytorch.org", "github.com/pytorch/"],
  cuda: ["docs.nvidia.com", "developer.nvidia.com"],
  langchain: ["docs.langchain.com", "reference.langchain.com", "github.com/langchain-ai/"],
  chromadb: ["docs.trychroma.com", "cookbook.chromadb.dev", "github.com/chroma-core/"],
};

function validateString(value, minimum, context) {
  assert.equal(typeof value, "string", context);
  assert.equal(value, value.trim(), context);
  assert.ok(value.length >= minimum, context);
}

test("catalog has at least 100 records and meaningful coverage for all nine platforms", () => {
  assert.ok(cards.length >= 100);
  assert.equal(Object.keys(platforms).length, 9);
  for (const platform of Object.keys(platforms)) {
    assert.ok(cards.filter((card) => card.platform === platform).length >= 8, platform);
  }
});

test("catalog entries use stable IDs, distinct signatures and complete editorial fields", () => {
  const ids = new Set();
  const signatures = new Set();
  const allowedFields = new Set([
    "id", "platform", "topic", "signatureType", "title", "message", "scope",
    "causes", "solutions", "confirm", "sources", "aliases", "example",
  ]);
  for (const card of cards) {
    assert.ok(Object.hasOwn(platforms, card.platform), card.id);
    assert.ok(Object.hasOwn(topics, card.topic), card.id);
    assert.match(card.id, /^[a-z0-9]+(?:-[a-z0-9]+)+$/);
    assert.ok(card.id.startsWith(`${card.platform}-`), card.id);
    assert.ok(!ids.has(card.id), card.id);
    ids.add(card.id);
    const signature = `${card.platform}:${normalize(card.message)}`;
    assert.ok(!signatures.has(signature), signature);
    signatures.add(signature);
    assert.ok(["excerpt", "identifier", "status"].includes(card.signatureType), card.id);
    assert.ok(Object.keys(card).every((key) => allowedFields.has(key)), card.id);
    for (const [name, min] of [["title", 11], ["message", 3], ["scope", 12], ["confirm", 20]]) {
      validateString(card[name], min, `${card.id}:${name}`);
    }
    for (const name of ["causes", "solutions", "aliases"]) {
      assert.ok(Array.isArray(card[name]) && card[name].length >= 1, `${card.id}:${name}`);
      assert.equal(new Set(card[name]).size, card[name].length, `${card.id}:${name}`);
      for (const item of card[name]) validateString(item, name === "aliases" ? 2 : 18, card.id);
    }
    if (card.example) {
      assert.ok(["python", "shell", "json", "cpp"].includes(card.example.language), card.id);
      validateString(card.example.code, 10, card.id);
      if (card.example.language === "json") JSON.parse(card.example.code);
    }
  }
});

test("every record links to permitted first-party sources without URL credentials", () => {
  for (const card of cards) {
    assert.ok(Array.isArray(card.sources) && card.sources.length > 0, card.id);
    assert.equal(new Set(card.sources.map(({url}) => url)).size, card.sources.length, card.id);
    for (const source of card.sources) {
      validateString(source.label, 8, card.id);
      const url = new URL(source.url);
      assert.equal(url.protocol, "https:", card.id);
      assert.ok(!url.username && !url.password && !url.port, source.url);
      assert.ok(allowed[card.platform].some((pattern) => {
        const boundary = pattern.indexOf("/");
        return boundary === -1
          ? url.hostname === pattern
          : url.hostname === pattern.slice(0, boundary) && url.pathname.startsWith(pattern.slice(boundary));
      }), source.url);
    }
  }
});

test("every exact error signature is the first result within its platform", () => {
  const index = buildIndex(cards);
  for (const card of cards) {
    const result = findErrors(index, {query: card.message, platform: card.platform});
    assert.equal(result[0]?.id, card.id);
  }
});

test("catalog file parses cleanly as a JSON array", async () => {
  const raw = await readFile(new URL("../site/data/errors.js", import.meta.url), "utf8");
  const marker = "export default ";
  const start = raw.indexOf(marker);
  assert.notEqual(start, -1);
  const jsonText = raw.slice(start + marker.length).trim().replace(/;$/, "");
  const parsed = JSON.parse(jsonText);
  assert.equal(parsed.length, cards.length);
  assert.deepEqual(parsed, cards);
});

test("static pages reference present local assets using relative paths", async () => {
  const base = new URL("../site/", import.meta.url);
  for (const page of ["index.html", "about.html"]) {
    const html = await readFile(new URL(page, base), "utf8");
    const matches = [...html.matchAll(/(?:href|src)="([^"]+)"/g)];
    for (const [, path] of matches) {
      if (path.startsWith("#")) continue;
      assert.ok(path.startsWith("./"), `${page}:${path}`);
      if (path !== "./") await access(new URL(join(".", path), base));
    }
  }
});
