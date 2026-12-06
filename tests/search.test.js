import assert from "node:assert/strict";
import {test} from "node:test";
import cards from "../site/data/errors.js";
import {buildIndex, findErrors, formatSolution, normalize} from "../site/assets/search.js";

const index = buildIndex(cards);
const search = (query, options) => findErrors(index, {query, ...options});

test("search ranks HTTP codes and discriminates exhausted quota from transient throttling", () => {
  assert.equal(search("429 insufficient-quota")[0].id, "openai-insufficient-quota");
  assert.equal(search("rate_limit_exceeded", {platform: "openai"})[0].id, "openai-request-rate-limit");
  const matchingPlatforms = new Set(search("429").map((card) => card.platform));
  for (const platform of ["openai", "gemini", "anthropic"]) assert.ok(matchingPlatforms.has(platform));
});

test("pasted traceback scores the error signature above incidental words", () => {
  const trace = `Traceback (most recent call last):
  File "/work/rag/main.py", line 8, in ingest
    collection.add(embeddings=vectors)
chromadb.errors.InvalidDimensionException: Embedding dimension 384 does not match collection dimensionality 768`;
  assert.equal(search(trace)[0].id, "chromadb-embedding-dimension");
  assert.equal(search("torch.OutOfMemoryError: CUDA out of memory. Tried to allocate 256.00 MiB")[0].id, "pytorch-cuda-out-of-memory");
});

test("filters compose and clear independently", () => {
  assert.equal(search("").length, cards.length);
  assert.equal(search("", {platform: "openai"}).length, 14);
  assert.ok(search("", {platform: "openai", topic: "connectivity"})
    .every(({platform, topic}) => platform === "openai" && topic === "connectivity"));
  assert.deepEqual(search("429", {platform: "pytorch"}), []);
});

test("normalization ignores accents, capitalization and separators", () => {
  assert.equal(normalize("Pérmission_DENIED!"), "permission denied");
  assert.equal(search("invalid_prompt_input")[0].id, "langchain-invalid-prompt-input");
  assert.deepEqual(search("zzzznevermatches"), []);
  assert.deepEqual(search("???"), []);
});

test("copied solution includes actionable steps, verification, example and official links", () => {
  const card = cards.find(({id}) => id === "ollama-connection-refused");
  const output = formatSolution(card);
  assert.ok(output.includes(card.solutions[0]));
  assert.ok(output.includes(card.confirm));
  assert.ok(output.includes(card.example.code));
  assert.ok(output.includes(card.sources[0].url));
});
