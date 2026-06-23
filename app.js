// Dallas neighborhoods / partner orgs — in reading order, flowing around the
// center welcome sign which sits in row 3, column 3. Each `place` is the search
// term used to link the label to that location on Google Maps.
const LOCATIONS = [
  // Row 1
  { label: "HARMONY CDC",           place: "Harmony CDC Dallas TX" },
  { label: "JUBILEE PARK",          place: "Jubilee Park & Community Center, Dallas TX" },
  { label: "FOREST FORWARD",        place: "Forest Forward, Forest Theater, Dallas TX" },
  { label: "BACHMAN LAKE TOGETHER", place: "Bachman Lake Together, Dallas TX" },
  { label: "FRAZIER REVITALIZATION",place: "Frazier neighborhood, Dallas TX" },
  // Row 2
  { label: "RED BIRD",              place: "Red Bird, Dallas TX" },
  { label: "PLEASANT GROVE",        place: "Pleasant Grove, Dallas TX" },
  { label: "SOUTH OAK CLIFF",       place: "South Oak Cliff, Dallas TX" },
  { label: "VICKERY MEADOW",        place: "Vickery Meadow, Dallas TX" },
  { label: "MILL CITY",             place: "Mill City, Dallas TX" },
  // Row 3 (sign occupies the middle cell)
  { label: "DART",                  place: "DART Dallas Area Rapid Transit, Dallas TX" },
  { label: "PARKLAND",              place: "Parkland Health, Dallas TX" },
  { label: "DALLAS CITY HALL",      place: "Dallas City Hall, Dallas TX" },
  { label: "DHA",                   place: "Dallas Housing Authority, Dallas TX" },
];

const mapsUrl = (place) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(place);

const CPAL_URL = "https://childpovertyactionlab.org/";

const grid = document.getElementById("grid");
const clocks = [];

function buildClock(loc) {
  const unit = document.createElement("div");
  unit.className = "unit";

  const clock = document.createElement("div");
  clock.className = "clock";

  const face = document.createElement("div");
  face.className = "face";

  // Numbers 1..12
  const numbers = document.createElement("div");
  numbers.className = "numbers";
  const r = 40; // % radius for number placement
  for (let n = 1; n <= 12; n++) {
    const ang = (n / 12) * Math.PI * 2 - Math.PI / 2;
    const x = 50 + r * Math.cos(ang);
    const y = 50 + r * Math.sin(ang);
    const el = document.createElement("span");
    el.className = "num";
    el.style.left = x + "%";
    el.style.top = y + "%";
    el.textContent = n;
    numbers.appendChild(el);
  }

  // Minute ticks
  const ticks = document.createElement("div");
  ticks.className = "ticks";
  for (let i = 0; i < 60; i++) {
    const t = document.createElement("div");
    t.className = "tick" + (i % 5 === 0 ? " major" : "");
    t.style.transform = `rotate(${i * 6}deg)`;
    ticks.appendChild(t);
  }

  const brand = document.createElement("a");
  brand.className = "brandmark cpal-link";
  brand.textContent = "CPAL";
  brand.href = CPAL_URL;
  brand.target = "_blank";
  brand.rel = "noopener";
  brand.title = "Child Poverty Action Lab";

  // Hands
  const hands = document.createElement("div");
  hands.className = "hands";
  const hour = document.createElement("div");
  hour.className = "hand hour";
  const minute = document.createElement("div");
  minute.className = "hand minute";
  const second = document.createElement("div");
  second.className = "hand second";
  const cap = document.createElement("div");
  cap.className = "cap";
  hands.append(hour, minute, second);

  face.append(ticks, numbers, brand, hands, cap);
  clock.appendChild(face);

  const plate = document.createElement("a");
  plate.className = "plate";
  plate.textContent = loc.label;
  plate.href = mapsUrl(loc.place);
  plate.target = "_blank";
  plate.rel = "noopener";
  plate.title = "View " + loc.label + " on the map";

  // The clock face itself is now a click target for its area — same destination
  // as the label plate below it. (The plate stays the keyboard/screen-reader
  // route; the clock is a pointer convenience, so we don't add a duplicate tab
  // stop.) Clicks on the small on-face CPAL brandmark still go to CPAL.
  clock.style.cursor = "pointer";
  clock.title = "View " + loc.label + " on the map";
  clock.addEventListener("click", (e) => {
    if (e.target.closest(".brandmark")) return;
    window.open(mapsUrl(loc.place), "_blank", "noopener");
  });

  unit.append(clock, plate);
  grid.appendChild(unit);

  clocks.push({ hour, minute, second });
}



function buildSign() {
  const sign = document.createElement("div");
  sign.className = "sign";
  sign.innerHTML = `
    <div class="overline">WELCOME TO</div>
    <a class="cpal-logo" href="${CPAL_URL}" target="_blank" rel="noopener" aria-label="Child Poverty Action Lab website">
      <img src="cpal-logo.svg" alt="Child Poverty Action Lab" />
    </a>
    <div class="signtext">
      <a class="cpal-link" href="${CPAL_URL}" target="_blank" rel="noopener">Child Poverty Action Lab</a>
      has an evolving calendar of connection &amp; education.
    </div>`;
  grid.appendChild(sign);
}

LOCATIONS.forEach(buildClock);
buildSign();

const clockNow = document.getElementById("clockNow");
const pad = (n) => String(n).padStart(2, "0");

// Every clock shows the SAME time — they all run on one clock.
function tick() {
  const now = new Date();
  const ms = now.getMilliseconds();
  const s = now.getSeconds() + ms / 1000;
  const m = now.getMinutes() + s / 60;
  const h = (now.getHours() % 12) + m / 60;

  if (clockNow) {
    const hr = now.getHours();
    const h12 = hr % 12 || 12;
    const ampm = hr < 12 ? "AM" : "PM";
    clockNow.textContent =
      pad(h12) + ":" + pad(now.getMinutes()) + ":" + pad(now.getSeconds()) + " " + ampm;
  }

  const hourDeg = h * 30;
  const minDeg = m * 6;
  const secDeg = s * 6;

  for (const c of clocks) {
    c.hour.style.transform = `rotate(${hourDeg}deg)`;
    c.minute.style.transform = `rotate(${minDeg}deg)`;
    c.second.style.transform = `rotate(${secDeg}deg)`;
  }
  requestAnimationFrame(tick);
}
tick();

// ---- Tab switching: Clock Wall <-> Same Time, Different Odds ----
const tabs = document.querySelectorAll(".tab");
const views = {
  clocks: document.getElementById("view-clocks"),
  data: document.getElementById("view-data"),
};
let chartsDrawn = false;

function showView(name) {
  tabs.forEach((t) => {
    const active = t.dataset.view === name;
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", active ? "true" : "false");
  });
  for (const [key, el] of Object.entries(views)) {
    const active = key === name;
    el.classList.toggle("is-active", active);
    el.hidden = !active;
  }
  // Draw charts lazily, the first time the data view is opened.
  if (name === "data" && !chartsDrawn && typeof renderCharts === "function") {
    renderCharts();
    chartsDrawn = true;
  }
}

tabs.forEach((t) => t.addEventListener("click", () => showView(t.dataset.view)));

// ---- Settings: theme + accessibility ----
// Initial values are applied in <head> before paint; here we wire the panel
// controls, persist choices, and keep each control's state in sync.
const docEl = document.documentElement;
const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };

const settingsBtn = document.getElementById("settingsBtn");
const settingsPanel = document.getElementById("settingsPanel");
const segBtns = document.querySelectorAll(".seg-btn");
const contrastToggle = document.getElementById("contrastToggle");
const textRange = document.getElementById("textRange");
const textSizeOut = document.getElementById("textSizeOut");

// Reflect the current document state onto the theme + contrast controls.
function syncControls() {
  const theme = docEl.getAttribute("data-theme") === "dark" ? "dark" : "light";
  segBtns.forEach((b) => {
    const active = b.dataset.themeChoice === theme;
    b.classList.toggle("is-active", active);
    b.setAttribute("aria-pressed", active ? "true" : "false");
  });
  const hc = docEl.getAttribute("data-contrast") === "on";
  contrastToggle.setAttribute("aria-checked", hc ? "true" : "false");
  contrastToggle.textContent = hc ? "On" : "Off";
}
syncControls();

// Theme (segmented light / dark)
segBtns.forEach((b) =>
  b.addEventListener("click", () => {
    docEl.setAttribute("data-theme", b.dataset.themeChoice);
    save("theme", b.dataset.themeChoice);
    syncControls();
  })
);

// High contrast
contrastToggle.addEventListener("click", () => {
  const on = docEl.getAttribute("data-contrast") === "on";
  if (on) { docEl.removeAttribute("data-contrast"); save("contrast", "off"); }
  else { docEl.setAttribute("data-contrast", "on"); save("contrast", "on"); }
  syncControls();
});

// Text size (slider): four levels from Small to Extra large.
const TEXT_LEVELS = [
  { attr: "sm", label: "Small" },
  { attr: null, label: "Default" },
  { attr: "lg", label: "Large" },
  { attr: "xl", label: "Extra large" },
];
function applyTextLevel(i, persist) {
  const lvl = TEXT_LEVELS[i] || TEXT_LEVELS[1];
  if (lvl.attr) docEl.setAttribute("data-textsize", lvl.attr);
  else docEl.removeAttribute("data-textsize");
  textRange.value = String(i);
  textRange.setAttribute("aria-valuetext", lvl.label);
  if (textSizeOut) textSizeOut.textContent = lvl.label;
  if (persist) save("textsize", lvl.attr || "md");
}
// Initialise the slider from whatever the <head> script already applied.
const startLevel = TEXT_LEVELS.findIndex(
  (l) => l.attr === docEl.getAttribute("data-textsize")
);
applyTextLevel(startLevel >= 0 ? startLevel : 1, false);
textRange.addEventListener("input", () =>
  applyTextLevel(parseInt(textRange.value, 10), true)
);

// Open / close the settings panel
function openSettings() {
  settingsPanel.hidden = false;
  settingsBtn.setAttribute("aria-expanded", "true");
}
function closeSettings() {
  settingsPanel.hidden = true;
  settingsBtn.setAttribute("aria-expanded", "false");
}
settingsBtn.addEventListener("click", () => {
  if (settingsPanel.hidden) openSettings();
  else closeSettings();
});
document.addEventListener("click", (e) => {
  if (!settingsPanel.hidden &&
      !settingsPanel.contains(e.target) &&
      !settingsBtn.contains(e.target)) {
    closeSettings();
  }
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !settingsPanel.hidden) {
    closeSettings();
    settingsBtn.focus();
  }
});

// ---- First-visit explainer ----
const introOverlay = document.getElementById("introOverlay");
const introClose = document.getElementById("introClose");
const replayIntro = document.getElementById("replayIntro");
let introReturnFocus = null;

function showIntro(returnTo) {
  introReturnFocus = returnTo || null;
  introOverlay.hidden = false;
  if (introClose) introClose.focus();
}
function hideIntro() {
  introOverlay.hidden = true;
  if (introReturnFocus && typeof introReturnFocus.focus === "function") {
    introReturnFocus.focus();
  }
}
if (introClose) introClose.addEventListener("click", hideIntro);
if (introOverlay) {
  introOverlay.addEventListener("click", (e) => {
    if (e.target === introOverlay) hideIntro(); // click the backdrop, not the card
  });
}
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && introOverlay && !introOverlay.hidden) hideIntro();
});
if (replayIntro) {
  replayIntro.addEventListener("click", () => {
    closeSettings();
    showIntro(replayIntro);
  });
}

// Show the explainer automatically the first time someone visits.
try {
  if (!localStorage.getItem("seenIntro")) {
    showIntro();
    localStorage.setItem("seenIntro", "1");
  }
} catch (e) {}
