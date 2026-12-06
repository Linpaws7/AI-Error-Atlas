# AI Error Atlas

A free, searchable troubleshooting reference for AI, ML, LLM, and RAG developers. Paste an error or traceback, filter by platform and issue type, and open a fix with probable causes, a way to confirm it, and official sources.

## What you can look up

| Platform | Entries | Example |
| --- | ---: | --- |
| OpenAI | 14 | Distinguish `429 insufficient_quota` from burst rate limits |
| Gemini | 12 | Diagnose `RESOURCE_EXHAUSTED` or handle `MAX_TOKENS` |
| Anthropic | 12 | Recover from `529 overloaded_error` or correct tool-result ordering |
| Ollama | 10 | Find a missing local model or handle an error inside an NDJSON stream |
| Hugging Face | 11 | Distinguish a gated model from a missing cached file |
| PyTorch | 15 | Diagnose a CUDA OOM, mismatched tensors, or a freed autograd graph |
| CUDA | 12 | Distinguish a driver mismatch from an unsupported kernel image |
| LangChain | 11 | Fix a malformed prompt or a concurrent LangGraph state update |
| ChromaDB | 11 | Diagnose mismatched embeddings or duplicate record IDs |
| **Total** | **108** | |

Search accepts error codes, exception names, symptoms, and pasted tracebacks. Press **/** to focus search. Expand a result to copy the solution, code example when available, or a direct link. Searches stay in the browser. The theme follows your system until you choose a mode.

The atlas pairs evidence from upstream docs or source code with a practical first check and a confirmation step. Message labels distinguish excerpts from identifiers and HTTP statuses because runtimes and releases can render the same failure differently. The [comparison notes](docs/landscape.md) explain how this differs from the references reviewed.

## Run locally

From the unzipped repository folder, serve the static files with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). On Windows, use `py -3` in place of `python3` if needed. Use a local HTTP server so browsers can load the JavaScript modules. The site has no build step, runtime dependencies, backend, accounts, API calls, or analytics.

## Local CLI lookup

Query the catalog directly from a terminal or coding agent with Node.js:

```sh
node scripts/lookup.js "429 insufficient_quota"
node scripts/lookup.js --platform pytorch --json "CUDA out of memory"
```

Pass `--stdin` to pipe multi-line tracebacks, and `--help` for all options.

## Publish on GitHub Pages

1. Create a public repository named `ai-error-atlas`. Push the contents of this folder to `main`, including `.github`.
2. Open **Settings → Pages** and choose **GitHub Actions** as the source.
3. Open **Actions → Validate and publish** and run the workflow on `main` if the first push ran before Pages was enabled.
4. Copy the deployment URL from the workflow run. For a standard project site the URL follows `https://<owner>.github.io/ai-error-atlas/`.

The workflow validates pull requests and deploys the contents of `site/` after validation on `main`. Relative asset paths support GitHub Pages project URLs. Any static host can serve the same directory. [GitHub Pages publishing instructions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Validate changes

Use Node.js 22 or newer and Python 3.12 or newer for the full check suite. Bash is used to syntax-check shell snippets.

```sh
npm test
npm run test:examples
python3 -m pip install -r tests/requirements.txt
python3 -m playwright install chromium
npm run test:browser
npm run links
```

- **Catalog and search** checks required fields, distinct IDs and signatures, official domains, ranking, filters, copy formatting, and relative assets.
- **Example syntax** parses Python, JSON, and shell snippets. The C++ snippets illustrate CUDA Runtime call sites. API responses and GPU behavior are documented from upstream sources and require the corresponding provider or hardware to reproduce.
- **Browser** uses Chromium to test desktop and mobile layouts, keyboard navigation, clipboard, theme persistence, permalinks, local-only search, and catalog load failures. Set `ATLAS_CHROMIUM` to use an existing executable.
- **Source audit** makes live requests to the unique documentation URLs. It is optional for local development and can run from the **Audit official source links** workflow.

## Contribute

A well-scoped missing error, version correction, or improved source is welcome. Report the exact error excerpt or identifier, package versions, a minimal sanitized reproducer if available, and the relevant official link. [Contribution guide](CONTRIBUTING.md)

The maintained catalog lives in [site/data/errors.js](site/data/errors.js). Its contents are a plain JSON array exported as a JavaScript module, so static hosting and local tooling use the same file.

## Licence

Original code, examples, and editorial text are available under the [MIT License](LICENSE). Short error identifiers and excerpts are attributed through the linked sources. Third-party documentation, branding, and software remain with their respective rights holders.
