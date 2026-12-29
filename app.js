"use strict";

const byId = id => document.getElementById(id);
const article = document.querySelector("article");
const word = byId("word");
const controls = byId("controls");
const theme = byId("theme");
let index;
let currentDay;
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

function applyTheme() {
  document.documentElement.dataset.theme = theme.value;
}

function setBrowsing(open) {
  controls.hidden = !open;
  byId("sprig").setAttribute("aria-expanded", String(open));
  if (!open) {
    // Cycle through the menu in order, independently of the word list.
    const count = theme.options.length;
    theme.selectedIndex = (currentDay % count + count) % count;
    applyTheme();
    render(currentDay);
  }
}

function syncDate() {
  clearTimeout(timer);
  const now = new Date();
  const day = dayNumber(now);
  if (day !== currentDay) {
    currentDay = day;
    setBrowsing(false);
  }
  const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
  // Also catch time zone and clock changes while the display stays awake.
  timer = setTimeout(syncDate, Math.min(midnight - now, 60000));
}

byId("sprig").onclick = () => setBrowsing(controls.hidden);
byId("previous").onclick = () => render(index - 1);
byId("next").onclick = () => render(index + 1);
byId("today").onclick = () => setBrowsing(false);
theme.onchange = applyTheme;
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
