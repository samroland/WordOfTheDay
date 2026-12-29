# Word of the Day

A daily word for a wall-mounted iPad. Each entry has a pronunciation, part of speech, definition, example, and word origin. The Eucalyptus theme uses local watercolor artwork and fonts.

## Run it

From the repository root, start a local server with Python 3.

```sh
python3 -m http.server 8021 --bind 127.0.0.1
```

Open `http://127.0.0.1:8021/` on that computer. No build, API key, or external runtime service is required.

For GitHub Pages, open **Settings → Pages**, select **Deploy from a branch**, choose `main` and `/(root)`, and select **Save**. GitHub will publish changes pushed to that branch. The Pages build excludes the README and tests. For a Raspberry Pi, copy `index.html`, `style.css`, `app.js`, `words.js`, and `assets/` into a static web server's document root. All paths are relative so the site can also live under a subdirectory.

On the iPad, open the hosted address in Safari. Use **Share → Add to Home Screen** and launch from the new icon for a standalone view. For continuous display while plugged in, set **Settings → Display & Brightness → Auto-Lock → Never** if available. The page can keep rotating while loaded without a network connection. Reloading requires access to the host.

## Browse and return to today

Tap the small sprig between the definition and the example, then use the arrows. Tap **Today** or the sprig again to return to the daily word and hide the controls. On a keyboard, use the left and right arrows and Escape.

The word changes at local midnight. The page also checks the date on returning from the background. The first entry is anchored to December 28, 2026, and the list cycles every 30 days. Devices on the same local date with the same list show the same word.

## Edit the collection or theme

- Add an object to `words.js` using the same six fields. Capitalize the stressed syllable and wrap italicized terms in the origin in single asterisks. Leave quotation marks off the example. Changing the list length or order can change the word assigned to a date.
- The entries use original wording. Reference checks included WordNet 3.1, the CMU Pronouncing Dictionary, and the etymology data in `etymolo`. Coverage varies by word. The pronunciations are approximate American English respellings.
- To add a theme, copy the Eucalyptus variable block in `style.css`, give it a new theme name, and set `data-theme` in `index.html` to match. Keep the branch, divider, and texture separate from the layout.
- Playfair Display and Source Serif 4 are bundled from Fontsource under the SIL Open Font License. See `assets/fonts/` for the licenses.

## Check the display

With the server running, use a Python environment with Playwright and Chromium installed. These tools are only needed for testing.

```sh
python3 -m pip install 'playwright>=1.45'
python3 -m playwright install chromium
python3 tests/check.py
```

The checks cover the collection, navigation, both iPad orientations with and without space reserved for browser controls, fallback line wrapping, local midnight, daylight saving transitions, and waking after a date change. Chromium emulation cannot confirm the exact rendering on iPadOS 15.
