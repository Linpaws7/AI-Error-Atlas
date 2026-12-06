# Contributing to AI Error Atlas

## Report an error or correction

Search for the error first. If an existing entry has the same cause and fix, suggest an alias or scope correction. If the same status code leads to a different repair, document the discriminating signal, such as the provider's error code or the package version.

Include a sanitized message or official identifier, package and runtime versions, the failed operation, and a first-party source. Remove API keys, account IDs, private hostnames, customer content, and personal paths from logs before posting. If possible, share a minimal reproducer and how you confirmed the fix.

## Edit the catalog

Update [site/data/errors.js](site/data/errors.js) in the relevant platform block. Keep existing IDs stable so shared links continue to work.

| Field | What to write |
| --- | --- |
| `id` | Stable lowercase slug prefixed by platform, such as `chromadb-embedding-dimension` |
| `platform`, `topic` | One key from [site/assets/search.js](site/assets/search.js) |
| `signatureType`, `message` | Use `excerpt` for a recognizable wording fragment, `status` for HTTP status and error type, or `identifier` for a named exception or response field. Use angle brackets for variable text. |
| `title`, `scope` | A plain-language symptom and the product surface or versions where it applies |
| `causes`, `solutions` | Arrays of probable causes and ordered repair steps. Start with a check or reversible change. |
| `confirm` | An observable result readers can use to test the fix |
| `sources` | One or more first-party links, each with `label` and HTTPS `url` |
| `aliases` | Alternative error fragments, identifiers, or diagnostic terms that produce the same decision |
| `example` | Optional `language` and `code` for a short, original example. Supported languages are `python`, `shell`, `json`, and `cpp`. Explain required context within the snippet. |

Prefer the exact upstream page or source file that supports the entry. Keep quoted error text short and write explanations and examples in your own words. If you ran a reproduction, describe the environment and observed behavior in the pull request. For entries supported by documentation, use a check the reader can run rather than claiming a reproduction.

Run `npm test` and `npm run test:examples`. Test the entry in the browser and verify its source links. Update the README count for additions. Keep changes focused so the editor can verify them quickly.
