// ─────────────────────────────────────────────────────────────────────────
// "Same Time, Different Odds" — category charts.
// Five categories, switchable via sub-tabs. Each is written to be readable at
// a glance (even for a middle-schooler): plain-language explainer, a
// hover/focus tooltip ("the whole spiel"), a higher/lower-is-better badge, and
// bars colored coral when an area is HARDER than the Dallas average, teal when
// it's BETTER. Pure DOM/CSS, no chart library. Reads AREA_DATA + BASELINES
// (data.js) and LOCATIONS (app.js).
// ─────────────────────────────────────────────────────────────────────────

function neighborhoodRows() {
  return LOCATIONS
    .map((loc) => ({ label: loc.label, ...AREA_DATA[loc.label] }))
    .filter((d) => d && d.kind === "neighborhood");
}

const niceMax = (v, step) => Math.ceil(v / step) * step;

// better: "high" = a bigger number is good (income); "low" = smaller is good (everything else)
const CATEGORIES = [
  {
    key: "income", tab: "Money", better: "high",
    title: "What a family earns in a year",
    metricLabel: "Median household income",
    value: (d) => d.income, baseline: (b) => b.income,
    format: (n) => "$" + Math.round(n).toLocaleString("en-US"),
    step: 10000,
    plain: "This is what a typical family in the area makes in one year. When this number is low, families have less money for rent, food, and everything kids need.",
    tip: "Median household income is the middle family salary here — half earn more, half earn less. A taller bar means more money to live on.",
  },
  {
    key: "childPoverty", tab: "Kid Poverty", better: "low",
    title: "Kids growing up poor",
    metricLabel: "Child poverty rate",
    value: (d) => d.childPoverty, baseline: (b) => b.childPoverty,
    format: (n) => n.toFixed(1) + "%", step: 5,
    plain: "Out of every 100 kids, this is how many live in a family that doesn't have enough money for basics like food, rent, and clothes.",
    tip: "The child poverty rate is the share of kids under 18 living below the poverty line — the income the government says is the bare minimum to get by. A shorter bar is better.",
  },
  {
    key: "housingBurden", tab: "Rent", better: "low",
    title: "Families squeezed by rent",
    metricLabel: "Renters who spend 30%+ of their pay on rent",
    value: (d) => d.housingBurden, baseline: (b) => b.housingBurden,
    format: (n) => n.toFixed(1) + "%", step: 10,
    plain: "Out of every 100 renting families, this is how many spend more than a third of their money just on rent — leaving little for anything else.",
    tip: "Experts say housing should cost less than 30% of your income. This shows how many renters blow past that, so money runs out fast. A shorter bar is better.",
  },
  {
    key: "noDiploma", tab: "School", better: "low",
    title: "Grown-ups who didn't finish high school",
    metricLabel: "Adults 25+ with no high-school diploma",
    value: (d) => d.noDiploma, baseline: (b) => b.noDiploma,
    format: (n) => n.toFixed(1) + "%", step: 10,
    plain: "Out of every 100 adults, this is how many never finished high school. Less schooling usually means lower-paying jobs are all that's available.",
    tip: "The share of adults 25 and older who didn't graduate high school. It shapes the kinds of jobs and pay a neighborhood can reach. A shorter bar is better.",
  },
  {
    key: "uninsured", tab: "Health", better: "low",
    title: "People with no health insurance",
    metricLabel: "Uninsured rate",
    value: (d) => d.uninsured, baseline: (b) => b.uninsured,
    format: (n) => n.toFixed(1) + "%", step: 10,
    plain: "Out of every 100 people, this is how many have no health insurance — so seeing a doctor can cost a scary amount of money.",
    tip: "Health insurance helps pay doctor and hospital bills. This shows how many people have none, so a check-up or emergency can be very expensive. A shorter bar is better.",
  },
];

let activeCat = CATEGORIES[0].key;

// Is this value worse than the Dallas average for this category?
const isWorse = (cat, v, dallasVal) =>
  cat.better === "high" ? v < dallasVal : v > dallasVal;

function renderCategory(cat) {
  const rows = neighborhoodRows();
  const dallasVal = cat.baseline(BASELINES.dallas);
  const usaVal = cat.baseline(BASELINES.usa);
  const max = niceMax(Math.max(...rows.map(cat.value), dallasVal, usaVal), cat.step);

  // Hardship on top: income sorts ascending (lowest first); rates sort descending.
  const sorted = [...rows].sort((a, b) =>
    cat.better === "high" ? cat.value(a) - cat.value(b) : cat.value(b) - cat.value(a)
  );

  const bars = sorted
    .map((d) => {
      const v = cat.value(d);
      const worse = isWorse(cat, v, dallasVal);
      const cls =
        "bar-row " + (worse ? "is-worse" : "is-better") +
        (d.confidence === "low" ? " is-flagged" : "");
      const warn = d.confidence === "low" ? " &#9888;" : "";
      const compare = worse
        ? "Tougher than the Dallas average"
        : "Better than the Dallas average";
      // Word cue so the harder/better meaning never relies on coral-vs-teal alone.
      const cueWord = worse ? "Harder" : "Better";
      const cueClass = worse ? "cue-worse" : "cue-better";
      const tip = `
        <div class="bar-tip">
          <div class="bar-tip-head">${d.label} <span>${d.area} &middot; ${d.zip}</span></div>
          <div class="bar-tip-stat">${cat.metricLabel}: <strong>${cat.format(v)}</strong>
            &mdash; ${compare} (${cat.format(dallasVal)}).</div>
          <div class="bar-tip-blurb">${d.blurb}</div>
        </div>`;
      // role="img" + aria-label gives screen readers one clean spoken summary per
      // bar (and keeps the visual tooltip from being read twice).
      const aria =
        `${d.label}: ${cat.metricLabel} ${cat.format(v)}. ${compare}, ` +
        `Dallas average ${cat.format(dallasVal)}.` +
        (d.confidence === "low" ? " Low-confidence ZIP estimate." : "");
      return `
        <div class="${cls}" tabindex="0" role="img" aria-label="${aria}">
          <div class="bar-label">${d.label}<span class="bar-zip">${d.zip}${warn}</span></div>
          <div class="bar-track">
            <div class="bar-fill" style="width:${(v / max) * 100}%"></div>
            <span class="bar-value">${cat.format(v)}</span>
            <span class="bar-cue ${cueClass}" aria-hidden="true">${cueWord}</span>
          </div>
          ${tip}
        </div>`;
    })
    .join("");

  const refs = `
    <div class="ref ref-dallas" style="left:${(dallasVal / max) * 100}%">
      <span class="ref-label">Dallas ${cat.format(dallasVal)}</span>
    </div>
    <div class="ref ref-usa" style="left:${(usaVal / max) * 100}%">
      <span class="ref-label">U.S. ${cat.format(usaVal)}</span>
    </div>`;

  const badge =
    cat.better === "high"
      ? `<span class="dir-badge dir-high">&#9650; Taller bar = better</span>`
      : `<span class="dir-badge dir-low">&#9660; Shorter bar = better</span>`;

  const panel = document.getElementById("catPanel");
  panel.innerHTML = `
    <div class="cat-head">
      <div class="overline">${cat.metricLabel}</div>
      <h3 class="chart-title">${cat.title}</h3>
      ${badge}
    </div>
    <div class="what-box"><strong>What this shows:</strong> ${cat.plain}</div>
    <div class="chart">
      <div class="chart-plot">
        <div class="chart-grid">${bars}</div>
        <div class="chart-refs">${refs}</div>
      </div>
    </div>
    <div class="legend">
      <span class="legend-item"><span class="bar-cue cue-worse">Harder</span> than the Dallas average</span>
      <span class="legend-item"><span class="bar-cue cue-better">Better</span> than the Dallas average</span>
      <span class="legend-item"><i class="sw sw-dallas"></i> Dallas average</span>
      <span class="legend-item"><i class="sw sw-usa"></i> U.S. average</span>
    </div>`;
}

function setCategory(key) {
  activeCat = key;
  document.querySelectorAll(".subtab").forEach((t) => {
    const active = t.dataset.cat === key;
    t.classList.toggle("is-active", active);
    t.setAttribute("aria-selected", active ? "true" : "false");
  });
  renderCategory(CATEGORIES.find((c) => c.key === key));
}

function renderCharts() {
  const nav = document.getElementById("subtabs");
  nav.innerHTML = CATEGORIES.map(
    (c) => `
    <button class="subtab${c.key === activeCat ? " is-active" : ""}" role="tab"
            data-cat="${c.key}" aria-selected="${c.key === activeCat}">
      ${c.tab}
      <span class="subtab-tip">${c.tip}</span>
    </button>`
  ).join("");
  nav.querySelectorAll(".subtab").forEach((t) =>
    t.addEventListener("click", () => setCategory(t.dataset.cat))
  );
  setCategory(activeCat);
}
