export const platforms = {
  openai: "OpenAI",
  gemini: "Gemini",
  anthropic: "Anthropic",
  ollama: "Ollama",
  huggingface: "Hugging Face",
  pytorch: "PyTorch",
  cuda: "CUDA",
  langchain: "LangChain",
  chromadb: "ChromaDB",
};

export const topics = {
  authentication: "Authentication & access",
  configuration: "Configuration",
  inputs: "Inputs & output",
  limits: "Limits & capacity",
  connectivity: "Connectivity",
  hardware: "Hardware & memory",
  compatibility: "Version compatibility",
};

const ignored = new Set("a an and at by for from in is it of on or the to was were with".split(" "));
const browseOrder = new Map([
  "openai-insufficient-quota", "pytorch-cuda-out-of-memory", "chromadb-embedding-dimension",
  "gemini-quota-exhausted", "ollama-connection-refused", "anthropic-overloaded",
  "huggingface-gated-repository", "langchain-invalid-prompt-input", "cuda-insufficient-driver",
].map((id, position) => [id, position]));
const platformOrder = Object.keys(platforms);

export function normalize(value) {
  return String(value).normalize("NFKD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

function tokens(value) {
  return [...new Set(value.split(" ").filter((word) => word.length > 1 && !ignored.has(word)))];
}

function containsPhrase(haystack, needle) {
  return ` ${haystack} `.includes(` ${needle} `);
}

export function buildIndex(cards) {
  return cards.map((card) => {
    const signature = normalize(card.message);
    const title = normalize(card.title);
    const domain = normalize(platforms[card.platform]);
    const aliases = card.aliases.map(normalize);
    const core = new Set(tokens([signature, title, domain, ...aliases].join(" ")));
    const full = new Set([
      ...core,
      ...tokens(normalize([card.scope, ...card.causes, ...card.solutions, topics[card.topic]].join(" "))),
    ]);
    return {card, signature, title, domain, aliases, core, full};
  });
}

function score(row, query, words, isTrace) {
  if (query === row.signature) return 500;
  if (query === row.title || row.aliases.includes(query)) return 450;
  if (containsPhrase(row.signature, query)) return 400;
  if (containsPhrase(row.title, query)) return 350;
  if (row.aliases.some((alias) => containsPhrase(alias, query))) return 300;
  const matches = words.filter((word) => row.full.has(word));
  const coreHits = matches.filter((word) => row.core.has(word)).length;
  if (words.length && matches.length === words.length) return 160 + coreHits * 4;
  if (isTrace) {
    const extracted = [row.signature, ...row.aliases].filter((phrase) =>
      phrase.length >= 5 && /\p{L}/u.test(phrase) && containsPhrase(query, phrase),
    );
    if (extracted.length) return 200 + Math.min(70, Math.max(...extracted.map((phrase) => phrase.length)));
    if (coreHits >= 3) return coreHits * 5;
  }
  return 0;
}

export function findErrors(index, {query = "", platform = "", topic = ""} = {}) {
  const text = normalize(query);
  if (query.trim() && !text) return [];
  const words = tokens(text).slice(-96);
  const isTrace = words.length >= 9 || /[\r\n]/.test(query);
  return index
    .filter(({card}) => (!platform || card.platform === platform) && (!topic || card.topic === topic))
    .map((row) => ({
      card: row.card,
      score: text ? score(row, text, words, isTrace) : 1,
      browseRank: !text && !platform && !topic
        ? browseOrder.get(row.card.id) ?? browseOrder.size + platformOrder.indexOf(row.card.platform)
        : 0,
    }))
    .filter((match) => match.score > 0)
    .sort((left, right) => right.score - left.score || left.browseRank - right.browseRank ||
      left.card.title.localeCompare(right.card.title, "en"))
    .map(({card}) => card);
}

export function formatSolution(card) {
  return [
    card.title,
    card.message,
    `Applies to: ${card.scope}`,
    "",
    ...card.solutions.map((step, index) => `${index + 1}. ${step}`),
    "",
    `Confirm: ${card.confirm}`,
    ...(card.example ? ["", `Example (${card.example.language}):`, card.example.code] : []),
    "",
    ...card.sources.map(({label, url}) => `${label}: ${url}`),
  ].join("\n");
}
