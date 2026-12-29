"""Run with Python and Playwright. Serve the repository locally on port 8021."""
from datetime import datetime
from shutil import which

from playwright.sync_api import sync_playwright


def check_layout(page, width, height, names):
    page.set_viewport_size({"width": width, "height": height})
    page.locator("#sprig").tap()
    issues = page.evaluate("""() => {
        const failures = [];
        for (const entry of words) {
            const errors = [];
            const bounds = document.querySelector("article").getBoundingClientRect();
            if (bounds.top < 0 || bounds.bottom > innerHeight) errors.push("article clipped");
            const title = document.querySelector('#word');
            if (title.textContent !== entry.word || document.documentElement.dataset.theme !== entry.theme)
                errors.push("wrong word or default theme");
            const menu = document.querySelector("#theme");
            const defaults = [...menu.options].filter(option => option.text.endsWith(" (default)"));
            if (defaults.length !== 1 || defaults[0].value !== entry.theme || menu.value !== entry.theme)
                errors.push("wrong theme menu");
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
            if (errors.length) failures.push([entry.word, errors]);
            document.getElementById("next").click();
        }
        return failures;
    }""")
    assert not issues, (width, height, issues[:5])
    assert page.locator("#word").inner_text() == names[0]
    page.locator("#previous").tap()
    assert page.locator("#word").inner_text() == names[-1]
    page.locator("#today").tap()
    assert page.locator("#word").inner_text() == names[0]
    assert page.locator("#controls").is_hidden()
    print(f"{width} × {height}: {len(names)} entries fit, navigation passed")


def check_themes(page, width, height, entries):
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
    menu.select_option("magnolia")
    page.locator("#next").tap()
    assert menu.input_value() == entries[1]["theme"]
    page.locator("#previous").tap()
    assert menu.input_value() == "magnolia"
    page.locator("#today").tap()
    assert page.locator("html").get_attribute("data-theme") == "magnolia"
    page.reload()
    assert menu.input_value() == "magnolia"
    page.locator("#sprig").tap()
    menu.select_option(label="Winter (default)")
    page.reload()
    page.evaluate("document.fonts.ready")
    assert page.locator("html").get_attribute("data-theme") == "winter"
    print(f"{width} × {height}: {len(themes)} themes, saved choices and reset passed")


def check_fullscreen(page):
    sprig = page.locator("#sprig")
    button = page.locator("#fullscreen")
    message = page.locator("#fullscreen-message")
    sprig.tap()
    button.tap()
    page.wait_for_function("document.fullscreenElement === document.documentElement")
    page.get_by_role("button", name="Exit full screen", include_hidden=True).wait_for(state="attached")
    assert page.locator("#controls").is_hidden()
    sprig.tap()
    button.tap()
    page.get_by_role("button", name="Enter full screen").wait_for()
    assert page.evaluate("!document.fullscreenElement")

    # Simulate iPadOS 15's event-based WebKit API without a returned promise.
    page.evaluate("""() => {
        const root = document.documentElement;
        root.requestFullscreen = undefined;
        document.exitFullscreen = undefined;
        Object.defineProperty(document, "webkitFullscreenElement", {value: null, writable: true});
        root.webkitRequestFullscreen = () => {
            document.webkitFullscreenElement = root;
            document.dispatchEvent(new Event("webkitfullscreenchange"));
        };
        document.webkitExitFullscreen = () => {
            document.webkitFullscreenElement = null;
            document.dispatchEvent(new Event("webkitfullscreenchange"));
        };
    }""")
    button.tap()
    assert button.get_attribute("aria-label") == "Exit full screen"
    sprig.tap()
    button.tap()
    assert button.get_attribute("aria-label") == "Enter full screen"
    page.evaluate("""() => {
        document.documentElement.webkitRequestFullscreen = () =>
            document.dispatchEvent(new Event("webkitfullscreenerror"));
    }""")
    button.tap()
    assert "unavailable" in message.inner_text()
    page.evaluate("document.documentElement.webkitRequestFullscreen = undefined")
    button.tap()
    assert "unavailable" in message.inner_text()
    page.evaluate("() => { document.documentElement.requestFullscreen = () => Promise.reject(); }")
    button.tap()
    assert "unavailable" in message.inner_text()
    assert page.locator("#controls").is_visible()
    page.reload()
    page.evaluate("document.fonts.ready")
    print("Native full screen, simulated WebKit and unavailable mode passed")


def check_rotation(page, entries):
    word = page.locator("#word")
    stop = page.locator("#stop")
    page.locator("#sprig").tap()
    page.locator("#previous").tap()
    page.locator("#test").tap()
    assert stop.is_visible() and page.locator("#controls").is_hidden()
    page.clock.run_for(59999)
    assert word.inner_text() == entries[-1]["word"]
    page.clock.run_for(1)
    assert word.inner_text() == entries[0]["word"]
    assert page.locator("#theme").input_value() == "coastal"
    page.clock.run_for(60000)
    assert word.inner_text() == entries[1]["word"]
    assert page.locator("#theme").input_value() == entries[1]["theme"]

    # Waking between ticks should preserve the original minute boundaries.
    page.clock.set_system_time(datetime.fromisoformat("2027-12-28T10:05:40-06:00"))
    page.evaluate("window.dispatchEvent(new Event('pageshow'))")
    assert word.inner_text() == entries[4]["word"]
    page.clock.run_for(20000)
    assert word.inner_text() == entries[5]["word"]
    stop.tap()
    assert stop.is_hidden()
    page.clock.run_for(61000)
    assert word.inner_text() == entries[0]["word"]

    page.locator("#sprig").tap()
    page.locator("#test").tap()
    page.clock.run_for(60000)
    page.locator("#sprig").tap()
    assert page.locator("#test").inner_text() == "Stop test"
    with page.expect_navigation(url=page.url) as reload:
        page.locator("#refresh").tap()
    assert reload.value.ok
    assert word.inner_text() == entries[0]["word"] and stop.is_hidden()
    assert page.locator("#theme").input_value() == "coastal"
    page.clock.run_for(61000)
    assert word.inner_text() == entries[0]["word"]
    print("One-minute rotation, wraparound, wake, stop and page refresh passed")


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
    page.set_viewport_size({"width": 768, "height": 1004})
    check_fullscreen(page)
    entries = page.evaluate("words")
    names = [entry["word"] for entry in entries]
    assert len(set(name.casefold() for name in names)) == len(entries) == 365
    assert names[0] == "Apricity" and entries[0]["theme"] == "winter"
    themes = page.locator("#theme option").evaluate_all("options => options.map(o => o.value)")
    for i, entry in enumerate(entries):
        assert entry["theme"] in themes and entry["theme"] != entries[i-1]["theme"]
        assert entry["word"].casefold() in entry["example"].casefold(), entry["word"]
        for field in ("word", "part", "pronunciation", "definition", "example", "origin"):
            assert entry[field].strip()
        assert entry["origin"].count("*") % 2 == 0
    for viewport in [(768, 1024), (1024, 768)]:
        check_layout(page, *viewport, names)
        check_themes(page, *viewport, entries)

    # Exercise the iPadOS 15 line wrapping fallback with browser chrome visible.
    page.add_style_tag(content="p { text-wrap: wrap !important }")
    page.evaluate("() => { CSS.supports = () => false; }")
    for viewport in [(768, 900), (1024, 650)]:
        check_layout(page, *viewport, names)

    page.locator("#sprig").tap()
    page.locator("#theme").select_option("coastal")
    page.clock.run_for(1100)
    assert page.locator("#controls").is_hidden()
    assert page.locator("html").get_attribute("data-theme") == entries[1]["theme"]
    assert page.locator("#word").inner_text() == names[1]
    page.keyboard.press("ArrowRight")
    assert page.locator("#word").inner_text() == names[2]
    page.keyboard.press("Escape")
    assert page.locator("#word").inner_text() == names[1]
    page.clock.set_system_time(datetime.fromisoformat("2026-12-31T10:00:00-06:00"))
    page.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
    assert page.locator("#word").inner_text() == names[3]
    assert page.locator("html").get_attribute("data-theme") == entries[3]["theme"]
    for day in ["2027-03-14", "2027-11-07"]:
        assert page.evaluate("""day => {
            const before = new Date(day + 'T00:00:00');
            const after = new Date(before);
            after.setDate(after.getDate() + 1);
            return dayNumber(after) - dayNumber(before);
        }""", day) == 1
    page.clock.set_system_time(datetime.fromisoformat("2027-12-28T10:00:00-06:00"))
    page.evaluate("document.dispatchEvent(new Event('visibilitychange'))")
    assert page.locator("#word").inner_text() == "Apricity"
    assert page.locator("html").get_attribute("data-theme") == "coastal"
    check_rotation(page, entries)

    # A browser with storage disabled still remembers choices while the page is open.
    page.add_init_script("""Object.defineProperty(window, "localStorage", {
        get() { throw new Error("Storage disabled"); }
    })""")
    page.reload()
    page.locator("#sprig").tap()
    menu = page.locator("#theme")
    assert menu.input_value() == "winter"
    menu.select_option("citrus")
    page.locator("#next").tap()
    assert menu.input_value() == entries[1]["theme"]
    page.locator("#previous").tap()
    assert menu.input_value() == "citrus"
    assert not errors, errors[:5]
    print("Local midnight, keyboard, wake, and daylight saving checks passed")
    browser.close()
