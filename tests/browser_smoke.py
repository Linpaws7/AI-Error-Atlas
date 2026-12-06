"""Exercise the published static files under a GitHub Pages-style subdirectory."""
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import threading
from urllib.parse import urlsplit, urlunsplit

from playwright.sync_api import expect, sync_playwright

SITE = Path(__file__).resolve().parents[1] / "site"
PREFIX = "/ai-error-atlas"
CATALOG = (SITE / "data/errors.js").read_text(encoding="utf-8")
CARDS = json.loads(CATALOG.split("export default ", 1)[1].strip().removesuffix(";"))
TOTAL = len(CARDS)


class PagesHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        parsed = urlsplit(self.path)
        if not parsed.path.startswith(f"{PREFIX}/"):
            self.send_error(404)
            return
        self.path = urlunsplit(parsed._replace(path=parsed.path[len(PREFIX):]))
        super().do_GET()

    def log_message(self, *_args):
        pass


def run(browser, url):
    desktop = browser.new_context(
        viewport={"width": 1366, "height": 900},
        color_scheme="light",
        permissions=["clipboard-read", "clipboard-write"],
    )
    page = desktop.new_page()
    errors = []
    requests = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("request", lambda request: requests.append(request.url))
    page.goto(url)
    expect(page.get_by_role("heading", name="Find the fix for your AI error.")).to_be_visible()
    expect(page.locator("#count")).to_have_text(f"{TOTAL} entries")
    expect(page.locator("#results details")).to_have_count(12)
    page.get_by_role("button", name="Show 12 more").click()
    expect(page.locator("#results details")).to_have_count(24)
    expect(page.locator("#results details").nth(12).locator("summary")).to_be_focused()

    search = page.get_by_role("searchbox")
    page.get_by_role("heading", level=1).click()
    page.keyboard.press("/")
    expect(search).to_be_focused()
    search.fill("429 insufficient_quota")
    expect(page.locator("#results details").first).to_have_attribute("id", "openai-insufficient-quota")
    entry = page.locator("#openai-insufficient-quota")
    entry.locator("summary").click()
    expect(entry.get_by_role("heading", name="How to fix it")).to_be_visible()
    entry.get_by_role("button", name="Copy solution").click()
    expect(entry.get_by_role("button", name="Copied")).to_be_visible()
    assert "429 insufficient_quota" in page.evaluate("navigator.clipboard.readText()")
    entry.get_by_role("button", name="Copy link").click()
    permalink = page.evaluate("navigator.clipboard.readText()")
    assert permalink == f"{url}#openai-insufficient-quota"
    assert "insufficient_quota" not in urlsplit(page.url).query

    search.press("Escape")
    expect(search).to_have_value("")
    page.get_by_role("button", name="ChromaDB", exact=True).click()
    chroma_count = sum(card["platform"] == "chromadb" for card in CARDS)
    expect(page.locator("#count")).to_have_text(f"{chroma_count} of {TOTAL} entries")
    page.get_by_label("Issue type").select_option("inputs")
    search.fill("embedding dimension")
    expect(page.locator("#results details").first).to_have_attribute("id", "chromadb-embedding-dimension")
    search.fill("zzzz-no-such-error")
    expect(page.get_by_role("heading", name="No matching errors")).to_be_visible()
    page.get_by_role("button", name="Reset search and filters").click()
    expect(page.locator("#count")).to_have_text(f"{TOTAL} entries")
    expect(search).to_be_focused()
    search.evaluate(r"""element => {
        const clipboardData = new DataTransfer();
        clipboardData.setData("text/plain", 'Traceback (most recent call last):\n' +
            'File "test.py", line 42, in load\nchromadb.errors.InvalidDimensionException: ' +
            'Embedding dimension 384 does not match collection dimensionality 768');
        element.dispatchEvent(new ClipboardEvent("paste", {clipboardData, bubbles: true, cancelable: true}));
    }""")
    expect(page.locator("#results details").first).to_have_attribute("id", "chromadb-embedding-dimension")

    page.get_by_role("button", name="Dark mode").click()
    expect(page.locator("html")).to_have_attribute("data-theme", "dark")
    page.goto(permalink)
    expect(page.locator("#openai-insufficient-quota")).to_have_attribute("open", "")
    expect(page.locator("#openai-insufficient-quota summary")).to_be_focused()
    page.reload()
    expect(page.get_by_role("button", name="Dark mode")).to_have_attribute("aria-pressed", "true")
    page.get_by_role("button", name="Dark mode").click()
    expect(page.locator("html")).to_have_attribute("data-theme", "light")

    page.get_by_role("link", name="How fixes are reviewed").click()
    expect(page.get_by_role("heading", name="How fixes are reviewed")).to_be_visible()
    page.get_by_role("link", name="Search errors").click()
    expect(search).to_be_visible()
    assert all(request.startswith(url) for request in requests), requests
    assert not errors, errors
    desktop.close()

    mobile = browser.new_context(
        viewport={"width": 360, "height": 780},
        device_scale_factor=2,
        is_mobile=True,
        has_touch=True,
        color_scheme="dark",
    )
    page = mobile.new_page()
    page.goto(url)
    expect(page.get_by_role("button", name="Dark mode")).to_have_attribute("aria-pressed", "true")
    page.get_by_role("button", name="CUDA out of memory").tap()
    expect(page.locator("#pytorch-cuda-out-of-memory").first).to_be_visible()
    page.locator("#pytorch-cuda-out-of-memory summary").tap()
    expect(page.get_by_role("button", name="Copy example")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth === window.innerWidth")
    page.set_viewport_size({"width": 320, "height": 700})
    assert page.evaluate("document.documentElement.scrollWidth === window.innerWidth")
    mobile.close()

    page = browser.new_page()
    page.route("**/data/errors.js", lambda route: route.abort())
    page.goto(url)
    expect(page.get_by_role("status", name="").filter(has_text="Could not load the error catalog")).to_be_visible()
    page.close()


def main():
    handler = functools.partial(PagesHandler, directory=SITE)
    server = ThreadingHTTPServer(("127.0.0.1", 0), handler)
    worker = threading.Thread(target=server.serve_forever, daemon=True)
    worker.start()
    try:
        url = f"http://127.0.0.1:{server.server_port}{PREFIX}/"
        with sync_playwright() as playwright:
            executable = os.environ.get("ATLAS_CHROMIUM")
            options = {"executable_path": executable} if executable else {}
            with playwright.chromium.launch(**options) as browser:
                run(browser, url)
        print("Browser checks passed: desktop, mobile, filters, keyboard, copying, theme, deep links, privacy and load failure.")
    finally:
        server.shutdown()
        server.server_close()
        worker.join()


if __name__ == "__main__":
    main()
