import {buildIndex, findErrors, formatSolution, platforms, topics} from "./search.js";

const byId = (id) => document.getElementById(id);
const ui = Object.fromEntries([
  "search-form", "search", "clear-search", "shortcut", "examples", "coverage", "catalog",
  "count", "platforms", "topic", "results", "more-row", "more", "feedback", "load-status",
  "theme", "spotlight-link", "repo",
].map((id) => [id, byId(id)]));
const pageSize = 12;
let limit = pageSize;
let selectedPlatform = "";
let cards;
let index;

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content !== undefined) node.textContent = content;
  return node;
}

function effectiveDark() {
  return document.documentElement.dataset.theme === "dark" ||
    (!document.documentElement.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
}

function updateTheme() {
  ui.theme.setAttribute("aria-pressed", String(effectiveDark()));
}

ui.theme.addEventListener("click", () => {
  const next = effectiveDark() ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try {
    localStorage.setItem("atlas-theme", next);
  } catch {
    // The choice still applies to the current page.
  }
  updateTheme();
});
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", updateTheme);
updateTheme();
ui.theme.hidden = false;

if (location.hostname.endsWith(".github.io")) {
  const owner = location.hostname.split(".")[0];
  const repo = location.pathname.split("/").filter(Boolean)[0] || location.hostname;
  ui.repo.href = `https://github.com/${owner}/${repo}`;
  ui.repo.hidden = false;
}

function currentMatches() {
  return findErrors(index, {
    query: ui.search.value,
    platform: selectedPlatform,
    topic: ui.topic.value,
  });
}

function permalink(id) {
  const url = new URL(location.href);
  url.hash = id;
  url.search = "";
  return url.href;
}

async function copy(text, button, success) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const selection = document.activeElement;
    const field = element("textarea", "clipboard-fallback");
    field.value = text;
    field.setAttribute("aria-label", "Text to copy");
    document.body.append(field);
    field.select();
    let copied = false;
    try {
      copied = document.execCommand("copy");
    } catch {
      // Offer the selected text for manual copying.
    }
    if (!copied) {
      field.className = "clipboard-manual";
      field.addEventListener("blur", () => field.remove(), {once: true});
      ui.feedback.textContent = "Automatic copy unavailable. Copy the selected text manually.";
      return;
    }
    field.remove();
    selection?.focus();
  }
  ui.feedback.textContent = success;
  clearTimeout(button.copyTimer);
  const label = button.dataset.label || button.textContent;
  button.dataset.label = label;
  button.textContent = "Copied";
  button.copyTimer = setTimeout(() => { button.textContent = label; }, 1600);
}

function action(text, content, success) {
  const button = element("button", "copy-button", text);
  button.type = "button";
  button.addEventListener("click", () => copy(content(), button, success));
  return button;
}

function rule(title, values, ordered = false) {
  const section = element("section", "rule");
  const list = element(ordered ? "ol" : "ul");
  for (const line of values) list.append(element("li", "", line));
  section.append(element("h4", "", title), list);
  return section;
}

function renderCard(card, active) {
  const detail = element("details", "entry");
  detail.id = card.id;
  detail.open = card.id === active;
  const summary = element("summary", "entry-head");
  const heading = element("h3", "entry-heading");
  const content = element("span", "entry-content");
  const meta = element("span", "entry-meta");
  meta.append(element("span", "tag", platforms[card.platform]), element("span", "issue", topics[card.topic]));
  const marker = element("span", "marker", "+");
  marker.setAttribute("aria-hidden", "true");
  const signature = element("code", "signature", card.message);
  content.append(meta, element("span", "entry-title", card.title), signature);
  heading.append(content, marker);
  summary.append(heading);

  const body = element("div", "entry-body");
  const signatureLabels = {excerpt: "Message excerpt", status: "HTTP status / error type", identifier: "Error or response identifier"};
  body.append(
    element("p", "scope", `${signatureLabels[card.signatureType]} · ${card.scope}`),
    rule("Probable causes", card.causes),
    rule("How to fix it", card.solutions, true),
  );
  const check = element("p", "check");
  check.append(element("strong", "", "Confirm the fix"), document.createTextNode(` ${card.confirm}`));
  body.append(check);
  if (card.example) {
    const wrapper = element("div", "code-example");
    const header = element("div", "code-head");
    header.append(element("span", "", card.example.language),
      action("Copy example", () => card.example.code, "Example copied."));
    const pre = element("pre");
    pre.tabIndex = 0;
    pre.append(element("code", "", card.example.code));
    wrapper.append(header, pre);
    body.append(wrapper);
  }
  const links = element("ul", "sources");
  for (const source of card.sources) {
    const item = element("li");
    const link = element("a", "text-link", source.label);
    link.href = source.url;
    item.append(link);
    links.append(item);
  }
  const actions = element("div", "entry-actions");
  actions.append(
    action("Copy solution", () => formatSolution(card), "Solution copied."),
    action("Copy link", () => permalink(card.id), "Link copied."),
  );
  body.append(element("h4", "", "Official sources"), links, actions);
  detail.append(summary, body);
  return detail;
}

function updateFilters() {
  for (const chip of ui.platforms.querySelectorAll("button")) {
    chip.setAttribute("aria-pressed", String(chip.dataset.platform === selectedPlatform));
  }
}

function resetFilters() {
  selectedPlatform = "";
  ui.topic.value = "";
  ui.search.value = "";
  refresh();
}

function refresh(active = "", focusMore = false) {
  const matches = currentMatches();
  const rank = matches.findIndex(({id}) => id === active);
  if (rank >= limit) limit = Math.ceil((rank + 1) / pageSize) * pageSize;
  const visible = matches.slice(0, limit);
  ui.count.textContent = matches.length === cards.length
    ? `${cards.length} entries`
    : `${matches.length} of ${cards.length} entries`;
  ui["clear-search"].hidden = !ui.search.value;
  ui.shortcut.hidden = Boolean(ui.search.value);
  updateFilters();

  const start = focusMore ? ui.results.children.length : 0;
  const rendered = visible.slice(start).map((card) => renderCard(card, active));
  if (focusMore) ui.results.append(...rendered);
  else ui.results.replaceChildren(...rendered);
  if (!matches.length) {
    const empty = element("div", "empty");
    const reset = element("button", "copy-button", "Reset search and filters");
    reset.type = "button";
    reset.addEventListener("click", () => {
      resetFilters();
      ui.search.focus();
    });
    empty.append(element("h3", "", "No matching errors"),
      element("p", "", "Try an exception name, a short message fragment, or a different platform."), reset);
    ui.results.append(empty);
  }
  ui["more-row"].hidden = matches.length <= limit;
  ui.more.textContent = `Show ${Math.min(pageSize, matches.length - visible.length)} more`;
  if (focusMore) rendered[0]?.querySelector("summary").focus();
}

function resetPage() {
  limit = pageSize;
  refresh();
}

function visitHash() {
  const key = location.hash.slice(1);
  if (!cards.some((card) => card.id === key)) return;
  // Make a shared entry reachable even after a different search or filter.
  selectedPlatform = "";
  ui.topic.value = "";
  ui.search.value = "";
  limit = pageSize;
  refresh(key);
  const entry = byId(key);
  entry.scrollIntoView({block: "start"});
  entry.querySelector("summary").focus({preventScroll: true});
}

function setup() {
  for (const [key, label] of [["", "All"], ...Object.entries(platforms)]) {
    const chip = element("button", "chip", label);
    chip.type = "button";
    chip.dataset.platform = key;
    chip.addEventListener("click", () => {
      selectedPlatform = key;
      resetPage();
    });
    ui.platforms.append(chip);
  }
  for (const [key, label] of [["", "Any issue type"], ...Object.entries(topics)]) {
    const option = element("option", "", label);
    option.value = key;
    ui.topic.append(option);
  }
  ui.topic.addEventListener("change", resetPage);
  ui.search.addEventListener("input", resetPage);
  ui.search.addEventListener("paste", (event) => {
    const text = event.clipboardData?.getData("text/plain") ?? "";
    if (!/[\r\n]/.test(text)) return;
    event.preventDefault();
    // A search input strips line breaks. Preserve a word boundary on each line.
    ui.search.value = text.replace(/\s+/g, " ").trim();
    resetPage();
  });
  ui["search-form"].addEventListener("submit", (event) => event.preventDefault());
  ui["clear-search"].addEventListener("click", () => {
    ui.search.value = "";
    resetPage();
    ui.search.focus();
  });
  for (const example of ui.examples.querySelectorAll("button")) {
    example.addEventListener("click", () => {
      selectedPlatform = "";
      ui.topic.value = "";
      ui.search.value = example.dataset.query;
      resetPage();
      ui.search.focus();
    });
  }
  ui.more.addEventListener("click", () => {
    limit += pageSize;
    refresh("", true);
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !event.altKey && !event.ctrlKey && !event.metaKey &&
        !(event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]"))) {
      event.preventDefault();
      ui.search.focus();
    }
    if (event.key === "Escape" && event.target === ui.search && ui.search.value) {
      ui.search.value = "";
      resetPage();
    }
  });
  ui["spotlight-link"].addEventListener("click", (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    history.pushState(null, "", ui["spotlight-link"].hash);
    visitHash();
  });
  window.addEventListener("hashchange", visitHash);
  ui.coverage.textContent = `${cards.length} documented entries · ${Object.keys(platforms).length} platforms`;
  for (const id of ["search-form", "examples", "catalog"]) ui[id].hidden = false;
  ui["spotlight-link"].closest("aside").hidden = false;
  ui["load-status"].remove();
  refresh();
  visitHash();
}

try {
  ({default: cards} = await import("../data/errors.js"));
  index = buildIndex(cards);
  setup();
} catch (error) {
  ui["load-status"].textContent = "Could not load the error catalog. Reload or check that the site files were uploaded together.";
  console.error(error);
}
