import asyncio
import hashlib
import json
import mimetypes
from pathlib import Path
from urllib.parse import urlparse

from playwright.async_api import async_playwright

URL = "https://www.arsincolendi.com"
OUTPUT = Path("arsincolendi_extracted")

RESOURCE_TYPES = {
    "stylesheet": "css",
    "script": "js",
    "image": "images",
    "font": "fonts",
    "media": "media",
}

saved = {}
tasks = []


def get_filename(url, content_type):
    parsed = urlparse(url)
    name = Path(parsed.path).name

    if not name or "." not in name:
        ext = mimetypes.guess_extension(
            content_type.split(";")[0]
        ) or ".bin"
        name = "resource" + ext

    digest = hashlib.sha256(url.encode()).hexdigest()[:12]
    return f"{digest}_{name}"


async def save_response(response):
    request = response.request
    resource_type = request.resource_type

    try:
        headers = await response.all_headers()
        content_type = headers.get("content-type", "")

        # Save visual and frontend resources.
        folder = RESOURCE_TYPES.get(resource_type)

        # Also capture JSON responses from fetch/XHR.
        if resource_type in ("xhr", "fetch"):
            if "json" in content_type.lower():
                folder = "data"

        if not folder:
            return

        if not response.ok:
            return

        body = await response.body()

        if len(body) > 25 * 1024 * 1024:
            return

        filename = get_filename(response.url, content_type)
        destination = OUTPUT / folder / filename
        destination.parent.mkdir(parents=True, exist_ok=True)

        destination.write_bytes(body)

        saved[response.url] = {
            "file": str(destination),
            "type": resource_type,
            "content_type": content_type,
            "size": len(body),
            "status": response.status,
        }

    except Exception as error:
        print("Resource error:", response.url, error)


async def main():
    OUTPUT.mkdir(exist_ok=True)

    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)

        page = await browser.new_page(
            viewport={"width": 1440, "height": 1000},
            device_scale_factor=1,
        )

        page.on(
            "response",
            lambda response: tasks.append(
                asyncio.create_task(save_response(response))
            )
        )

        print("Opening website...")

        try:
            await page.goto(
                URL,
                wait_until="networkidle",
                timeout=60000,
            )
        except Exception:
            print("Navigation timeout; continuing with loaded content.")

        # Trigger lazy-loaded images.
        print("Scrolling through website...")

        previous_height = 0

        for _ in range(30):
            height = await page.evaluate(
                "() => document.body.scrollHeight"
            )

            if height == previous_height:
                break

            previous_height = height

            await page.evaluate(
                "() => window.scrollTo(0, document.body.scrollHeight)"
            )

            await page.wait_for_timeout(1200)

        await page.evaluate("() => window.scrollTo(0, 0)")
        await page.wait_for_timeout(2000)

        # Save rendered HTML.
        html = await page.content()
        (OUTPUT / "index.html").write_text(
            html, encoding="utf-8"
        )

        # Extract computed styles.
        styles = await page.locator("body *").evaluate_all("""
            elements => elements.map(el => {
                const s = getComputedStyle(el);

                return {
                    tag: el.tagName,
                    id: el.id,
                    classes: [...el.classList],
                    text: el.innerText?.slice(0, 200),
                    styles: {
                        display: s.display,
                        position: s.position,
                        width: s.width,
                        height: s.height,
                        margin: s.margin,
                        padding: s.padding,
                        color: s.color,
                        background: s.background,
                        fontFamily: s.fontFamily,
                        fontSize: s.fontSize,
                        fontWeight: s.fontWeight,
                        lineHeight: s.lineHeight,
                        letterSpacing: s.letterSpacing,
                        border: s.border,
                        transform: s.transform,
                        opacity: s.opacity
                    }
                };
            })
        """)

        (OUTPUT / "computed_styles.json").write_text(
            json.dumps(styles, indent=2),
            encoding="utf-8",
        )

        # Save screenshot.
        await page.screenshot(
            path=str(OUTPUT / "full_page.png"),
            full_page=True,
        )

        # Wait for captured network resources to finish.
        await asyncio.gather(*tasks, return_exceptions=True)

        # Save resource manifest.
        (OUTPUT / "manifest.json").write_text(
            json.dumps(saved, indent=2),
            encoding="utf-8",
        )

        print("Extraction complete!")
        print("Resources captured:", len(saved))
        print("Output:", OUTPUT.resolve())

        await browser.close()


asyncio.run(main())
