"""Run with Python and Playwright. Serve the repository locally on port 8021."""
from datetime import datetime
from shutil import which

from playwright.sync_api import sync_playwright


def check_layout(page, width, height, names):
    page.set_viewport_size({"width": width, "height": height})
    page.locator("#sprig").tap()
    for name in names:
        issues = page.evaluate("""() => {
            const errors = [];
            const bounds = document.querySelector("article").getBoundingClientRect();
            if (bounds.top < 0 || bounds.bottom > innerHeight) errors.push("article clipped");
            const title = document.querySelector('#word');
            const box = title.getBoundingClientRect();
            if (title.getClientRects().length !== 1 || box.left < 0 || box.right > innerWidth)
                errors.push("title clipped or wrapped");
            if (document.documentElement.scrollHeight > innerHeight + 1)
                errors.push("page too tall");
            for (const el of document.querySelectorAll('article p, h1, h2')) {
                if (el.scrollWidth > el.clientWidth + 1) errors.push(el.id + " overflows");
                if (el.getBoundingClientRect().bottom > document.querySelector('nav').getBoundingClientRect().top)
                    errors.push("navigation covers text");
            }
            return errors;
        }""")
        assert page.locator("#word").inner_text() == name
        assert not issues, (width, height, name, issues)
        page.locator("#next").tap()
    assert page.locator("#word").inner_text() == names[0]
    page.locator("#previous").tap()
    assert page.locator("#word").inner_text() == names[-1]
    page.locator("#today").tap()
    assert page.locator("#word").inner_text() == names[0]
    assert page.locator("#controls").is_hidden()
    print(f"{width} × {height}: {len(names)} entries fit, navigation passed")


def check_themes(page, width, height):
    page.set_viewport_size({"width": width, "height": height})
    page.locator("#sprig").tap()
    menu = page.locator("#theme")
    themes = menu.locator("option").evaluate_all("options => options.map(o => o.value)")
    assert len(set(themes)) == len(themes) >= 12
    before = page.locator("article").bounding_box()
    for name in themes:
        menu.select_option(name)
        assert page.locator("html").get_attribute("data-theme") == name
        assert page.locator("article").bounding_box() == before
        # Verify that the selected theme supplies two decodable illustrations.
        page.evaluate("""async name => {
            const style = getComputedStyle(document.documentElement);
            const main = document.querySelector("main");
            for (const side of ["::before", "::after"]) {
                const corner = getComputedStyle(main, side);
                const offset = new DOMMatrix(corner.transform).m42;
                const top = parseFloat(corner.top) + offset;
                const bottom = top + parseFloat(corner.height);
                if (top < -0.5 || bottom > main.clientHeight + 0.5)
                    throw Error(name + side + " extends beyond the vertical edge");
            }
            for (const prop of ["--branch", "--sprig"]) {
                const image = new Image();
                image.src = style.getPropertyValue(prop).split('"')[1];
                if (!image.src.includes('/assets/' + name + '/')) throw Error(image.src);
                await image.decode();
            }
        }""", name)
    page.locator("#next").tap()
    assert menu.input_value() == themes[-1]
    page.locator("#today").tap()
    assert menu.input_value() == themes[0]
    print(f"{width} × {height}: {len(themes)} themes loaded and reset to today")


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(executable_path=which("chromium"))
    page = browser.new_page(has_touch=True, timezone_id="America/Chicago")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.on("requestfailed", lambda request: errors.append(request.url))
    page.clock.install(time=datetime.fromisoformat("2026-12-28T23:59:30-06:00"))
    page.clock.pause_at(datetime.fromisoformat("2026-12-28T23:59:59-06:00"))
    page.goto("http://127.0.0.1:8021/")
    page.evaluate("document.fonts.ready")
    entries = page.evaluate("words")
    names = [entry["word"] for entry in entries]
    assert len(set(names)) == len(entries) >= 30
    for entry in entries:
        for field in ("word", "part", "pronunciation", "definition", "example", "origin"):
            assert entry[field].strip()
        assert entry["origin"].count("*") % 2 == 0
    for viewport in [(768, 1024), (1024, 768)]:
        check_layout(page, *viewport, names)
        check_themes(page, *viewport)

    # Exercise the iPadOS 15 line wrapping fallback with browser chrome visible.
    page.add_style_tag(content="p { text-wrap: wrap !important }")
    page.evaluate("() => { CSS.supports = () => false; }")
    for viewport in [(768, 900), (1024, 650)]:
        check_layout(page, *viewport, names)

    page.locator("#sprig").tap()
    page.locator("#theme").select_option("winter")
    page.clock.run_for(1100)
    assert page.locator("#controls").is_hidden()
    assert page.locator("html").get_attribute("data-theme") == "lavender"
    assert page.locator("#word").inner_text() == names[1]
    page.keyboard.press("ArrowRight")
    assert page.locator("#word").inner_text() == names[2]
    page.keyboard.press("Escape")
    assert page.locator("#word").inner_text() == names[1]
    page.clock.set_system_time(datetime.fromisoformat("2026-12-31T10:00:00-06:00"))
    page.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
    assert page.locator("#word").inner_text() == names[3]
    assert page.locator("html").get_attribute("data-theme") == "coastal"
    for day in ["2027-03-14", "2027-11-07"]:
        assert page.evaluate("""day => {
            const before = new Date(day + 'T00:00:00');
            const after = new Date(before);
            after.setDate(after.getDate() + 1);
            return dayNumber(after) - dayNumber(before);
        }""", day) == 1
    assert not errors, errors
    print("Local midnight, keyboard, wake, and daylight saving checks passed")
    browser.close()
