# Word of the Day

A daily word for a wall-mounted iPad. Each entry has a pronunciation, part of speech, definition, example, and word origin. Twelve themes pair watercolor illustrations with coordinated paper and ink colors. The layout and fonts stay the same.

## Run it

From the repository root, start a local server with Python 3.

```sh
python3 -m http.server 8021 --bind 127.0.0.1
```

Open `http://127.0.0.1:8021/` on that computer. No build, API key, or external runtime service is required.

For GitHub Pages, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, and select **Save**. GitHub will publish changes pushed to that branch. The Pages build excludes the README and tests. For a Raspberry Pi, copy `index.html`, `style.css`, `app.js`, `words.js`, and `assets/` into a static web server's document root. All paths are relative so the site can also live under a subdirectory.

On the iPad, open the hosted address in Safari. Use **Share → Add to Home Screen** and launch from the new icon for a standalone view. For continuous display while plugged in, set **Settings → Display & Brightness → Auto-Lock → Never** if available. Once loaded, words can rotate without a connection. New theme artwork and page reloads require access to the host.

## Browse and return to today

Tap the small illustration between the definition and the example. Use the arrows to browse words or tap the theme name to try another design. Tap **Today** or the illustration again to restore the daily word and theme. On a keyboard, use the left and right arrows and Escape outside the menu.

The word and theme change together at local midnight. The page also checks the date on returning from the background. The first entry is anchored to December 28, 2026, and the list cycles every 30 days. Devices on the same local date with the same list show the same word.

Themes cycle independently every 12 days in this order — Eucalyptus, Lavender, Autumn, Coastal, Cherry Blossom, Mediterranean, Wildflower, Woodland, Citrus, Winter, Desert, and Magnolia.

## Edit the collection or theme

- Add an object to `words.js` using the same six fields. Capitalize the stressed syllable and wrap italicized terms in the origin in single asterisks. Leave quotation marks off the example. Changing the list length or order can change the word assigned to a date.
- The entries use original wording. Reference checks included WordNet 3.1, the CMU Pronouncing Dictionary, and the etymology data in `etymolo`. Coverage varies by word. The pronunciations are approximate American English respellings.
- To add a theme, create an `assets/<name>/` folder with the corner and divider illustrations. Copy a theme block in `style.css`, update the colors and paths, then add an option to the theme menu in `index.html` with the same value as the CSS selector. The option order determines the rotation.
- Playfair Display and Source Serif 4 are bundled from Fontsource under the SIL Open Font License. See `assets/fonts/` for the licenses.

## Check the display

With the server running, use a Python environment with Playwright and Chromium installed. These tools are only needed for testing.

```sh
python3 -m pip install 'playwright>=1.45'
python3 -m playwright install chromium
python3 tests/check.py
```

The checks cover the collection, theme previews, navigation, both iPad orientations with and without space reserved for browser controls, fallback line wrapping, local midnight, daylight saving transitions, and waking after a date change. Chromium emulation cannot confirm the exact rendering on iPadOS 15.
