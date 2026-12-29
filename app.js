"use strict";

const byId = id => document.getElementById(id);
const article = document.querySelector("article");
const word = byId("word");
const controls = byId("controls");
const fullscreen = byId("fullscreen");
const fullscreenMessage = byId("fullscreen-message");
const theme = byId("theme");
const themeNames = new Map(Array.from(theme.options, option => [option.value, option.text]));
const overrides = new Map();
const minute = 60000;
let index;
let scheduledPosition;
let testRun;
let timer;

// Use local date components, counting calendar days even across 23/25-hour days.
function dayNumber(date) {
  const dateOnly = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate());
  return (dateOnly - Date.UTC(2026, 11, 28)) / 86400000;
}

// iPadOS 15 lacks text-wrap: balance. Narrow each paragraph as far as
// possible without adding a line, then leave it centered at that width.
function balanceLines(paragraph) {
  const height = paragraph.offsetHeight;
  let high = paragraph.getBoundingClientRect().width;
  let low = high / 2;
  while (high - low > 2) {
    const mid = (low + high) / 2;
    paragraph.style.width = mid + "px";
    if (paragraph.offsetHeight > height) low = mid;
    else high = mid;
  }
  paragraph.style.width = high + "px";
}

function fit() {
  // Safari 15's 100vh can extend behind the browser toolbar.
  const height = window.innerHeight;
  document.documentElement.style.setProperty("--height", height + "px");
  article.style.fontSize = "";
  word.style.fontSize = "";

  const paragraphs = article.querySelectorAll("#definition, .example, #origin");
  paragraphs.forEach(p => p.style.width = "");

  const portrait = window.innerWidth < height;
  const available = height * (portrait ? .75 : .82);
  const base = parseFloat(getComputedStyle(article).fontSize);
  // Remeasure after wrapping changes. Keep text readable on very small screens.
  for (let size = base; size > 16 && article.offsetHeight > available;) {
    size = Math.max(16, Math.floor(size * .97));
    article.style.fontSize = size + "px";
  }

  if (!CSS.supports("text-wrap", "balance")) paragraphs.forEach(balanceLines);

  // In landscape the title sits closer to the top corner illustration.
  const limit = article.clientWidth * (portrait ? .98 : .90);
  const width = word.getBoundingClientRect().width;
  if (width > limit) word.style.fontSize = limit / width + "em";
}

function render(position) {
  index = (position % words.length + words.length) % words.length;
  const entry = words[index];
  showTheme(entry);
  for (const field of ["word", "part", "pronunciation", "definition", "example"]) {
    byId(field).textContent = entry[field];
  }

  const origin = byId("origin");
  origin.textContent = "";
  entry.origin.split("*").forEach((text, i) => {
    if (i % 2) {
      const term = document.createElement("em");
      term.textContent = text;
      origin.append(term);
    } else {
      origin.append(text);
    }
  });
  document.title = entry.word + " · Word of the Day";
  byId("position").textContent = (index + 1) + " / " + words.length;
  fit();
}

function showTheme(entry) {
  const key = "daily-word:theme:" + entry.word;
  if (!overrides.has(key)) {
    try {
      overrides.set(key, localStorage.getItem(key));
    } catch {
      // Safari may block storage. Keep changes in memory for this session.
      overrides.set(key, null);
    }
  }
  const saved = overrides.get(key);
  for (const option of theme.options) {
    option.text = themeNames.get(option.value) + (option.value === entry.theme ? " (default)" : "");
  }
  theme.value = themeNames.has(saved) ? saved : entry.theme;
  document.documentElement.dataset.theme = theme.value;
}

function changeTheme() {
  const entry = words[index];
  const key = "daily-word:theme:" + entry.word;
  const selected = theme.value === entry.theme ? null : theme.value;
  overrides.set(key, selected);
  document.documentElement.dataset.theme = theme.value;
  try {
    if (selected) localStorage.setItem(key, selected);
    else localStorage.removeItem(key);
  } catch {
    // The in-memory choice still applies until the page is reloaded.
  }
}

function setBrowsing(open) {
  controls.hidden = !open;
  fullscreenMessage.textContent = "";
  byId("stop").hidden = open || !testRun;
  byId("sprig").setAttribute("aria-expanded", String(open));
  if (!open) render(scheduledPosition);
}

function isFullscreen() {
  return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
}

function fullscreenChanged() {
  const active = isFullscreen();
  fullscreen.classList.toggle("active", active);
  fullscreen.title = active ? "Exit full screen" : "Enter full screen";
  fullscreen.setAttribute("aria-label", fullscreen.title);
  if (active && !controls.hidden) setBrowsing(false);
  else fit();
}

function fullscreenFailed() {
  fullscreenMessage.textContent = isFullscreen()
    ? "Use the system controls to exit full screen."
    : "Full screen is unavailable in this view.";
}

async function toggleFullscreen() {
  const root = document.documentElement;
  fullscreenMessage.textContent = "";
  // iPadOS 15 uses the prefixed methods and reports errors through events.
  try {
    if (isFullscreen()) {
      if (document.exitFullscreen) await document.exitFullscreen();
      else if (document.webkitExitFullscreen) await document.webkitExitFullscreen();
      else fullscreenFailed();
    } else if (root.requestFullscreen) {
      await root.requestFullscreen({ navigationUI: "hide" });
    } else if (root.webkitRequestFullscreen) {
      await root.webkitRequestFullscreen();
    } else {
      fullscreenFailed();
    }
  } catch {
    fullscreenFailed();
  }
}

function syncDate() {
  clearTimeout(timer);
  const now = new Date();
  let position, delay;
  if (testRun) {
    // Count elapsed minutes so waking from sleep catches up without timer drift.
    const elapsed = Math.max(0, now - testRun.start);
    position = testRun.position + Math.floor(elapsed / minute);
    delay = minute - elapsed % minute;
  } else {
    position = dayNumber(now);
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    // Also catch time zone and clock changes while the display stays awake.
    delay = Math.min(midnight - now, minute);
  }
  if (position !== scheduledPosition) {
    scheduledPosition = position;
    setBrowsing(false);
  }
  timer = setTimeout(syncDate, delay);
}

function setTestMode(enabled) {
  testRun = enabled ? { start: Date.now(), position: index } : null;
  byId("test").textContent = enabled ? "Stop test" : "1 min test";
  scheduledPosition = undefined;
  syncDate();
}

byId("sprig").onclick = () => setBrowsing(controls.hidden);
byId("previous").onclick = () => render(index - 1);
byId("next").onclick = () => render(index + 1);
byId("today").onclick = byId("stop").onclick = () => setTestMode(false);
byId("test").onclick = () => setTestMode(!testRun);
byId("refresh").onclick = () => window.location.reload();
fullscreen.onclick = toggleFullscreen;
document.addEventListener("fullscreenchange", fullscreenChanged);
document.addEventListener("webkitfullscreenchange", fullscreenChanged);
document.addEventListener("fullscreenerror", fullscreenFailed);
document.addEventListener("webkitfullscreenerror", fullscreenFailed);
theme.onchange = changeTheme;
document.addEventListener("keydown", event => {
  if (event.target === theme || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "Escape") setBrowsing(false);
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    setBrowsing(true);
    render(index + (event.key === "ArrowLeft" ? -1 : 1));
  }
});

syncDate();
window.addEventListener("pageshow", syncDate);
document.addEventListener("visibilitychange", syncDate);
window.addEventListener("resize", fit);
document.fonts.ready.then(fit);
