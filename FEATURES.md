# One City, One Time — Features & Changes

A single-page CPAL site for Dallas. Two views, no framework, no build step —
just `index.html`, `styles.css`, and three small scripts. Open `index.html`
in any browser.

---

## The two views

### 1. The Clock Wall  *(unchanged original)*
Fourteen analog clocks — Dallas neighborhoods and partner institutions — all
ticking the **same** time, above the "same time, different odds" essay. The
metaphor: every place shares the same minute but not the same chances.

### 2. Same Time, Different Odds  *(new data view)*
Turns the metaphor into real, sourced numbers comparing the areas.

---

## What's unique to this program

- **Tab switch with zero cost to the clocks.** The data view's charts are
  built *lazily* — only the first time you open the tab — so all fourteen
  clocks keep animating smoothly via `requestAnimationFrame` regardless.

- **Five categories on sub-tabs:** Money, Kid Poverty, Rent, School, Health.
  One click swaps the whole chart; no page reload.

- **Hover a sub-tab → "the whole spiel."** Each topic has a plain-language
  tooltip explaining what the metric actually means (also shows on keyboard
  focus, for accessibility).

- **Hover (or focus) any bar → a neighborhood overview card.** Shows the area,
  its ZIP, the exact figure, whether it's tougher or better than the Dallas
  average, and a one-line description of the place.

- **Color *is* the story.** Every bar is **coral** when the area has it harder
  than the Dallas average and **teal** when it's doing better — so you read the
  inequality at a glance, before you read a single number.

- **Built for a middle-school reading level.** Each chart carries an
  always-visible "What this shows" sentence (works on phones where hover
  doesn't), a "▲ taller = better" / "▼ shorter = better" badge so direction is
  never ambiguous, and a plain-English legend.

- **Hardship sorts to the top** of every chart, and dashed reference lines mark
  both the **Dallas** and **U.S.** averages.

- **Honest about its own data.** Low-confidence areas are flagged with a ⚠ and
  a striped (not solid) bar, and the tooltip explains *why* the number is shaky
  — see Jubilee Park below.

- **CPAL design language throughout.** The teal/coral palette, the chamfered
  panels, DM Sans, and the coral "storytelling thread" all carry from the clock
  wall into the charts. The charts are hand-built in CSS/SVG — no chart library,
  no dependencies.

---

## The data

Source: **U.S. Census Bureau, American Community Survey (ACS) 2020–2024 5-year
estimates**, via [Census Reporter](https://censusreporter.org/).

| Category    | Measure                                          | ACS table |
|-------------|--------------------------------------------------|-----------|
| Money       | Median household income                          | B19013    |
| Kid Poverty | Share of people under 18 below the poverty line  | B17001    |
| Rent        | Renters spending 30%+ of income on rent          | B25070    |
| School      | Adults 25+ with no high-school diploma           | B15003    |
| Health      | People with no health insurance (uninsured rate) | B27001    |

Baselines: **Dallas (citywide)** and the **United States** for every category.

All figures live in **`data.js`** — fully editable, with a source URL and a
confidence note on every area. Change a number there and the charts update
automatically.

### Things to know / verify before publishing
- **ZIP ≠ neighborhood.** Figures are reported at the ZIP-code (ZCTA) level as a
  proxy; ZIPs are larger than neighborhood cores and blend in nearby blocks.
- **Jubilee Park (⚠).** Uses ZIP 75223, which also covers affluent Lakewood, so
  its money/poverty bars look rosier than the actual Jubilee Park community —
  notice its school/health bars are much harder. Kept on its true ZIP and
  flagged (rather than swapped) so the page stays accurate *and* teaches why the
  number is shaky.
- **Shared ZIPs.** Mill City and Forest Forward share ZIP 75215, so their bars
  are identical — a real limitation of ZIP-level data, noted in their tooltips.
- **Citywide institutions.** DART, Parkland, Dallas City Hall, and DHA are not
  neighborhoods, so they have no neighborhood numbers. They're explained in a
  dedicated card and anchored to the Dallas-wide figures.
- **Vintage.** The data is the ACS 2020–2024 5-year release — newer than a
  typical 2022/2023 citation. Confirm that vintage suits your needs.

---

## Files

| File          | Role                                                          |
|---------------|---------------------------------------------------------------|
| `index.html`  | Both views + tab/sub-tab markup                               |
| `styles.css`  | All styling (clocks, tabs, charts, tooltips, color-coding)    |
| `app.js`      | Clock rendering + the main tab switch (lazy chart init)       |
| `data.js`     | All socioeconomic data + citations + neighborhood blurbs      |
| `charts.js`   | Category config, sub-tabs, bar charts, tooltips               |
| `cpal-logo.svg` | CPAL wordmark on the center welcome panel                   |

---

## Ideas not yet built (easy adds)
- Link each clock on the wall to its bar in the data view.
- A sixth category (e.g., food access or life expectancy).
- A small ZIP-on-a-map thumbnail in each bar tooltip.
- Swap Jubilee Park to ZIP 75210 if you'd prefer the lower-income proxy.
