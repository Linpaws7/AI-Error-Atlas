#!/usr/bin/env node
/** Local error lookup CLI reusing the site search index and catalog. */
import {readFileSync} from "node:fs";
import cards from "../site/data/errors.js";
import {buildIndex, findErrors, formatSolution, platforms, topics} from "../site/assets/search.js";

function usage() {
  return [
    "Usage: node scripts/lookup.js [options] [query...]",
    "",
    "Options:",
    "  --platform <id>   Filter by platform (" + Object.keys(platforms).join(", ") + ")",
    "  --topic <id>      Filter by topic (" + Object.keys(topics).join(", ") + ")",
    "  --limit <n>       Maximum results to show (default: 5; use 0 for all)",
    "  --json            Emit matching entries as JSON",
    "  --stdin           Read query or traceback from standard input",
    "  -h, --help        Show this help message",
  ].join("\n");
}

function parseArgs(argv) {
  const opts = {platform: "", topic: "", limit: 5, json: false, stdin: false, help: false, queryParts: []};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "-h" || arg === "--help") {
      opts.help = true;
    } else if (arg === "--json") {
      opts.json = true;
    } else if (arg === "--stdin") {
      opts.stdin = true;
    } else if (arg === "--platform" || arg === "--topic" || arg === "--limit") {
      const value = argv[++i];
      if (value === undefined) throw new Error(`Missing value for ${arg}`);
      if (arg === "--limit") {
        const parsed = Number(value);
        if (!Number.isInteger(parsed) || parsed < 0) throw new Error(`Invalid limit: ${value}`);
        opts.limit = parsed;
      } else {
        opts[arg.slice(2)] = value;
      }
    } else if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    } else {
      opts.queryParts.push(arg);
    }
  }
  if (opts.platform && !Object.hasOwn(platforms, opts.platform)) {
    throw new Error(`Unknown platform: ${opts.platform}`);
  }
  if (opts.topic && !Object.hasOwn(topics, opts.topic)) {
    throw new Error(`Unknown topic: ${opts.topic}`);
  }
  return opts;
}

let opts;
try {
  opts = parseArgs(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  console.error("Run with --help for usage.");
  process.exit(2);
}

if (opts.help) {
  console.log(usage());
  process.exit(0);
}

let query = opts.queryParts.join(" ");
if (opts.stdin || (!query && !process.stdin.isTTY)) {
  const piped = readFileSync(0, "utf8");
  query = query ? `${query}\n${piped}` : piped;
}

const matches = findErrors(buildIndex(cards), {
  query,
  platform: opts.platform,
  topic: opts.topic,
});
const results = opts.limit === 0 ? matches : matches.slice(0, opts.limit);

if (opts.json) {
  console.log(JSON.stringify(results, null, 2));
} else if (results.length === 0) {
  console.log("No matching errors.");
} else {
  console.log(results.map((card) => `[${card.id}] (${platforms[card.platform]})\n${formatSolution(card)}`).join("\n\n---\n\n"));
}
