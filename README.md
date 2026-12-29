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

Tap the small illustration between the definition and the example. Use the arrows to browse words. Tap **Today** or the illustration again to return to the daily word and hide the controls. On a keyboard, use the left and right arrows and Escape outside the menu.

The page shows the next word with its own theme at local midnight. The page also checks the date on returning from the background. The first entry is anchored to December 28, 2026, and the list cycles every 365 days. Devices on the same local date with the same list show the same word.

## Try full screen

Tap the illustration, then the four-corner icon at the far right. If the browser allows full screen, the controls close. Tap the illustration again and use the inward-facing corners to exit. The browser and iPadOS decide which system bars are hidden. If the Home Screen app reports that full screen is unavailable, try opening the same page in Safari. After a reload, entering full screen requires another tap.

## Refresh or test the display

Tap the illustration to open the controls. The circular arrow reloads the page using the browser's normal cache rules. It keeps saved theme choices.

Tap **1 min test** to advance from the displayed word every 60 seconds. Keep the page visible and the iPad awake to watch it change. If the browser pauses the page, it catches up when you return. Tap **Stop 1 min test** to return to today's word and the usual local midnight schedule. **Today** and refreshing the page also end the test. Test mode only applies to the open page.

## Choose a theme for a word

Tap the theme name in the controls to change the design for the displayed word. The browser saves that choice locally, including when you return to today. To undo it, choose the theme marked **(default)**. If browser storage is unavailable, choices last until the page reloads. Other devices or browsers keep their own preferences.

Each word has a default theme in `words.js`. Some were chosen for the word, such as Winter for Apricity and Coastal for Spindrift. The remaining defaults were drawn at random once, balancing all twelve themes and avoiding consecutive repeats across the cycle. This keeps the same defaults across devices and reloads.

## Edit the collection or theme

- Add an object to `words.js` using the same seven fields. Use a theme value from the menu in `index.html`, such as `winter`, for the `theme` field. Capitalize the stressed syllable and wrap italicized terms in the origin in single asterisks. Leave quotation marks off the example. Changing the list length or order can change the word assigned to a date.
- The entries use original wording. Reference checks included WordNet 3.1, the CMU Pronouncing Dictionary, and the etymology data in `etymolo`. Coverage varies by word. The pronunciations are approximate American English respellings.
- To add a theme, create an `assets/<name>/` folder with the corner and divider illustrations. Copy a theme block in `style.css`, update the colors and paths, then add an option to the theme menu in `index.html` with the same value as the CSS selector.
- Playfair Display and Source Serif 4 are bundled from Fontsource under the SIL Open Font License. See `assets/fonts/` for the licenses.

## Check the display

With the server running, use a Python environment with Playwright and Chromium installed. These tools are only needed for testing.

```sh
python3 -m pip install 'playwright>=1.45'
python3 -m playwright install chromium
python3 tests/check.py
```

The checks cover the collection, per-word defaults, saving and resetting themes, navigation, both iPad orientations with and without space reserved for browser controls, fallback line wrapping, local midnight, daylight saving transitions, and waking after a date change. Chromium emulation cannot confirm the exact rendering on iPadOS 15.
