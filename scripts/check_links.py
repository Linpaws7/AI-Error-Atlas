"""Probe unique official sources without sending catalog search terms or credentials."""
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import sys
from urllib.request import Request, urlopen


def probe(url):
    try:
        request = Request(url, headers={"User-Agent": "Mozilla/5.0 AIErrorAtlasLinkCheck/1.0"})
        with urlopen(request, timeout=18) as response:
            return response.status, response.geturl()
    except (OSError, ValueError) as error:
        return None, str(error)


def main():
    catalog = Path(__file__).resolve().parents[1] / "site/data/errors.js"
    cards = json.loads(catalog.read_text(encoding="utf-8").split("export default ", 1)[1].strip().removesuffix(";"))
    urls = sorted({source["url"] for card in cards for source in card["sources"]})
    failed = 0
    with ThreadPoolExecutor(max_workers=8) as pool:
        for url, (status, detail) in zip(urls, pool.map(probe, urls), strict=True):
            if status is None or not 200 <= status < 300:
                failed += 1
                print(f"FAIL {url} ({detail})")
            else:
                suffix = f" → {detail}" if detail != url else ""
                print(f"{status} {url}{suffix}")
    print(f"{len(urls) - failed}/{len(urls)} source URLs returned HTTP 2xx")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
