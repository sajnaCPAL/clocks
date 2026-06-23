// ─────────────────────────────────────────────────────────────────────────
// Socioeconomic data for "Same Time, Different Odds"
//
// SOURCE: U.S. Census Bureau, American Community Survey (ACS) 2020–2024
// 5-year estimates, served via Census Reporter (censusreporter.org).
//   • Median household income — table B19013
//   • Overall poverty rate    — table B17001 / profile page
//   • Child poverty rate      — derived from table B17001 (people under 18
//     below poverty ÷ total under-18 population for whom poverty is
//     determined). Census Reporter does not publish a single "under 18 %",
//     so this is computed from the official ACS cell counts.
//
// IMPORTANT, please verify before publishing:
//   1. Every figure is ZIP-level (ZCTA), used as a proxy for the neighborhood.
//      ZCTAs are larger than neighborhood cores, so they blend in surrounding
//      areas. Confidence is noted per area.
//   2. Jubilee Park (75223) is flagged LOW confidence: that ZCTA also covers
//      affluent Lakewood, so its averages look far better than the actual
//      Jubilee Park pocket. Consider swapping to ZIP 75210.
//   3. The four agencies (DART, Parkland, Dallas City Hall, DHA) are CITYWIDE
//      institutions — they have no neighborhood numbers, so they are anchored
//      to the Dallas citywide baseline.
// ─────────────────────────────────────────────────────────────────────────

// Citywide + national reference points (ACS 2024).
//   housingBurden = % of RENTER households spending 30%+ of income on rent (B25070)
//   noDiploma     = % of adults 25+ without a high-school diploma (B15003)
//   uninsured     = % of people with no health insurance (B27001)
const BASELINES = {
  dallas: {
    label: "Dallas (citywide)",
    income: 74323,
    childPoverty: 18.7,
    overallPoverty: 13.9,
    housingBurden: 51.7,
    noDiploma: 18.9,
    uninsured: 22.8,
    source: "https://censusreporter.org/profiles/16000US4819000-dallas-tx/",
  },
  usa: {
    label: "United States",
    income: 81604,
    childPoverty: 15.5,
    housingBurden: 51.1,
    noDiploma: 10.4,
    uninsured: 8.4,
    source: "https://api.censusreporter.org/1.0/data/show/latest?table_ids=B17001&geo_ids=01000US",
  },
};

// Keyed by the clock label used in app.js (LOCATIONS[].label).
// kind: "neighborhood" = real ZCTA data | "citywide" = agency, uses Dallas baseline
const AREA_DATA = {
  "HARMONY CDC": {
    kind: "neighborhood", zip: "75237", area: "South Oak Cliff / southern sector",
    blurb: "Harmony CDC builds affordable housing and financial stability across southern Dallas, anchored in the South Oak Cliff area.",
    income: 44318, childPoverty: 35.5, overallPoverty: 26.1,
    housingBurden: 66.6, noDiploma: 18.8, uninsured: 23.9, confidence: "medium",
    note: "Harmony CDC serves 6 ZIPs; 75237 is its home base.",
    source: "https://censusreporter.org/profiles/86000US75237-75237/",
  },
  "JUBILEE PARK": {
    kind: "neighborhood", zip: "75223", area: "East Dallas",
    blurb: "A historically underserved East Dallas community around the Jubilee Park & Community Center. Heads up: ZIP 75223 also covers affluent Lakewood, so the money and poverty bars look rosier than the Jubilee Park pocket really is — notice how the school and health bars tell a much harder story.",
    income: 73318, childPoverty: 6.3, overallPoverty: 11.1,
    housingBurden: 40.6, noDiploma: 37.0, uninsured: 31.2, confidence: "low",
    note: "ZCTA 75223 also covers affluent Lakewood, so these averages overstate well-being for the Jubilee Park pocket itself. Treat with caution / consider ZIP 75210.",
    source: "https://censusreporter.org/profiles/86000US75223-75223/",
  },
  "FOREST FORWARD": {
    kind: "neighborhood", zip: "75215", area: "South Dallas (Forest District)",
    blurb: "Forest Forward is restoring the historic Forest Theater and the surrounding South Dallas community along MLK Jr. Blvd.",
    income: 45557, childPoverty: 25.7, overallPoverty: 26.2,
    housingBurden: 57.0, noDiploma: 27.3, uninsured: 28.2, confidence: "medium",
    note: "Anchored on the Forest Theater ZIP (75215); income MOE is large.",
    source: "https://censusreporter.org/profiles/86000US75215-75215/",
  },
  "BACHMAN LAKE TOGETHER": {
    kind: "neighborhood", zip: "75220", area: "Northwest Dallas",
    blurb: "A dense, largely immigrant neighborhood around Bachman Lake in northwest Dallas, home to many young families and children.",
    income: 69843, childPoverty: 31.3, overallPoverty: 18.7,
    housingBurden: 48.3, noDiploma: 37.1, uninsured: 46.0, confidence: "high",
    note: "Higher median income but high child poverty — a sharp gap.",
    source: "https://censusreporter.org/profiles/86000US75220-75220/",
  },
  "FRAZIER REVITALIZATION": {
    kind: "neighborhood", zip: "75210", area: "South Dallas (Frazier)",
    blurb: "The Frazier neighborhood in South Dallas — one of the city's lowest-income areas — focused on housing and economic revitalization.",
    income: 33712, childPoverty: 23.2, overallPoverty: 21.6,
    housingBurden: 57.2, noDiploma: 30.0, uninsured: 38.4, confidence: "low",
    note: "Smallest ZCTA (~7,600 people); large margins of error.",
    source: "https://censusreporter.org/profiles/86000US75210-75210/",
  },
  "RED BIRD": {
    kind: "neighborhood", zip: "75232", area: "Southern Dallas",
    blurb: "A southern Dallas hub (also spelled Redbird) seeing major mixed-use redevelopment around the former Red Bird Mall.",
    income: 61847, childPoverty: 29.0, overallPoverty: 20.6,
    housingBurden: 56.3, noDiploma: 20.2, uninsured: 21.8, confidence: "high",
    source: "https://censusreporter.org/profiles/86000US75232-75232/",
  },
  "PLEASANT GROVE": {
    kind: "neighborhood", zip: "75217", area: "Southeast Dallas",
    blurb: "A large, diverse, working-class community in southeast Dallas — one of the city's most populous neighborhoods.",
    income: 55723, childPoverty: 35.1, overallPoverty: 24.2,
    housingBurden: 57.6, noDiploma: 38.4, uninsured: 33.4, confidence: "high",
    note: "Large ZCTA (~84k people); covers more than Pleasant Grove alone.",
    source: "https://censusreporter.org/profiles/86000US75217-75217/",
  },
  "SOUTH OAK CLIFF": {
    kind: "neighborhood", zip: "75216", area: "Southern Dallas",
    blurb: "A predominantly Black neighborhood in southern Dallas with deep community roots and a long history of disinvestment.",
    income: 41386, childPoverty: 36.8, overallPoverty: 29.8,
    housingBurden: 60.3, noDiploma: 31.6, uninsured: 27.2, confidence: "high",
    source: "https://censusreporter.org/profiles/86000US75216-75216/",
  },
  "VICKERY MEADOW": {
    kind: "neighborhood", zip: "75231", area: "Northeast Dallas",
    blurb: "One of Dallas's densest, most diverse areas — a major arrival neighborhood for refugees and immigrants in northeast Dallas.",
    income: 58540, childPoverty: 31.8, overallPoverty: 20.6,
    housingBurden: 52.8, noDiploma: 16.8, uninsured: 26.7, confidence: "high",
    source: "https://censusreporter.org/profiles/86000US75231-75231/",
  },
  "MILL CITY": {
    kind: "neighborhood", zip: "75215", area: "South Dallas",
    blurb: "A small South Dallas neighborhood near Fair Park (it shares ZIP 75215 with the Forest District, so the bars match Forest Forward).",
    income: 45557, childPoverty: 25.7, overallPoverty: 26.2,
    housingBurden: 57.0, noDiploma: 27.3, uninsured: 28.2, confidence: "medium",
    note: "Shares ZIP 75215 with the Forest District, so figures match Forest Forward.",
    source: "https://censusreporter.org/profiles/86000US75215-75215/",
  },

  // ── Citywide institutions — anchored to the Dallas baseline ──
  "DART": {
    kind: "citywide", area: "Serves all of Dallas",
    note: "Dallas Area Rapid Transit serves the whole city — shown at the citywide figure.",
  },
  "PARKLAND": {
    kind: "citywide", area: "Serves all of Dallas County",
    note: "Parkland Health is the county public hospital — shown at the citywide figure.",
  },
  "DALLAS CITY HALL": {
    kind: "citywide", area: "Serves all of Dallas",
    note: "City government — shown at the citywide figure.",
  },
  "DHA": {
    kind: "citywide", area: "Serves all of Dallas",
    note: "Dallas Housing Authority serves the whole city — shown at the citywide figure.",
  },
};
