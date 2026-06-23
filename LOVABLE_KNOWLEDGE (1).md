# CPAL Design System — Lovable Knowledge Base
# Place this file at the project root as LOVABLE_KNOWLEDGE.md
# It will be injected into every Lovable prompt automatically.

## Brand

This project belongs to the Child Poverty Action Lab (CPAL), a nonprofit that uses neighborhood-level data analytics to improve resource allocation for children in poverty. The brand concept is The Kaleidoscope: hex tiles, light, and angles. Teal is aspirational. Coral highlights the issue under discussion.

## Font

Use DM Sans from Google Fonts. Load in index.html:
```html
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,400&display=swap" rel="stylesheet">
```

Font stack: `'DM Sans', -apple-system, 'Segoe UI', sans-serif`

Three weights only: 300 (wordmark), 400 (regular body), 500 (medium headings). Never use 600, 700, or bold.

## Colors

```css
--t50: #E8F4F6;   /* aspirational, lightest, alt table rows */
--t100: #C4E5EA;  /* light fills */
--t200: #88BECA;  /* borders, map palette light */
--t300: #58A3B4;  /* accent strokes */
--t400: #28889E;  /* H2 headers, accent lines */
--t500: #006878;  /* header/footer bars, primary accent */
--t600: #004855;  /* H1 headers, title text, table headers */
--t700: #002D38;  /* darkest, opportunity on maps */
--coral: #E86A50; /* storytelling thread (use sparingly) */
--sage: #5A8A6F;  /* sparingly */
--slate: #5C6B73; /* page numbers, captions, metadata */
--warm: #9BA8AB;  /* footer text */
--neutral: #E8ECEE; /* light background fill */
--black: #1A1A1A; /* body text */
```

Color philosophy: Teal is aspirational (light = healthy, dark = where CPAL focuses). Coral is the storytelling thread that highlights the specific issue being discussed. Use coral for maximum 1-2 elements per page. Everything else is teal.

## Type Scale

Leading (line-height) aligns to 8px grid. Font sizes are free.

| Style | Size | Leading | Weight | Usage |
|---|---|---|---|---|
| Display | 40px | 48px | 500 | Hero numbers, landing headlines |
| H1 | 28px | 40px | 500 | Page titles, report titles |
| H2 | 22px | 32px | 500 | Section headers |
| H3 | 18px | 24px | 500 | Card headers, subsections |
| H4 | 15px | 24px | 500 | Table group headers |
| Body Large | 16px | 24px | 400 | Lead paragraphs |
| Body | 14px | 24px | 400 | Standard body text |
| Body Small | 13px | 24px | 400 | Secondary body |
| Caption | 12px | 16px | 400 | Map captions, source lines |
| Label | 11px | 16px | 500 | Form labels, metadata (letter-spacing: 0.04em) |
| Overline | 11px | 16px | 500 | Category labels (uppercase, letter-spacing: 0.08em) |
| Data | 14px | 24px | 400 | Table cells (use font-variant-numeric: tabular-nums) |
| Stat | 32px | 40px | 500 | Stat card numbers |
| Wordmark | 14px | 16px | 300 | CPAL wordmark (letter-spacing: 0.38em) |

## Spacing

Golden ratio grid, 8px base, Fibonacci multipliers. Use only these values for all padding, margin, and gap:

| Multiplier | Pixels | Usage |
|---|---|---|
| x1 | 8px | Base unit, between cards, table cell vertical padding |
| x2 | 16px | Standard element padding, between paragraphs |
| x3 | 24px | Large element padding, left padding on stroked elements |
| x5 | 40px | Page side padding |
| x8 | 64px | Section gaps, page top/bottom padding |
| x13 | 104px | Small component width |
| x21 | 168px | Medium component width |
| x34 | 272px | CHAMFER BREAKPOINT, narrow column width |
| x55 | 440px | Standard column width |
| x89 | 712px | Container narrow |
| x144 | 1152px | Container wide, page max-width |

### Padding Rules

Small elements (under 272px): `padding: 16px 16px 16px 24px` (extra left padding clears the 8px stroke).
Large elements (272px or wider): `padding: 24px`.
Stat cards: `padding: 16px 8px`.
Table cells: `padding: 8px 16px`.

No arbitrary spacing values. Every padding, margin, and gap must use a value from the grid.

## Chamfered Hex Corners

CRITICAL: Never use border-radius. All corners use chamfered hex clip-paths. Two sizes only, both square cuts:

### 8px chamfer (elements under 272px in either dimension):
```css
clip-path: polygon(
  8px 0%, calc(100% - 8px) 0%,
  100% 8px, 100% calc(100% - 8px),
  calc(100% - 8px) 100%, 8px 100%,
  0% calc(100% - 8px), 0% 8px
);
```

Use on: stat cards, table headers, callout cards, badges, buttons, small inputs, links boxes.

### 16px chamfer (elements 272px or wider/taller):
```css
clip-path: polygon(
  16px 0%, calc(100% - 16px) 0%,
  100% 16px, 100% calc(100% - 16px),
  calc(100% - 16px) 100%, 16px 100%,
  0% calc(100% - 16px), 0% 16px
);
```

Use on: map containers, hero bars, persona cards, full-width panels, large cards.

### Table header (16px chamfer on top corners only):
```css
clip-path: polygon(
  16px 0%, calc(100% - 16px) 0%,
  100% 16px, 100% 100%,
  0% 100%, 0% 16px
);
```

## 8px Stroke Treatment

Callout blocks, quote blocks, and finding cards use an 8px inset left stroke that follows the chamfer geometry:

### Teal (default):
```css
box-shadow: inset 8px 0 0 0 #006878;
background: rgba(0, 72, 85, 0.08);
clip-path: /* 8px chamfer from above */;
```

### Coral (storytelling thread, max 1-2 per page):
```css
box-shadow: inset 8px 0 0 0 #E86A50;
background: rgba(232, 106, 80, 0.08);
clip-path: /* 8px chamfer from above */;
```

## Section Headers

All H2 section headers use a coral accent underline:
```css
position: relative;
padding-bottom: 8px;
```
```css
/* ::after pseudo-element */
width: 40px;
height: 2px;
background: #E86A50;
position: absolute;
bottom: 0;
left: 0;
```

## Tables

- Header row: background #004855 (T600), white text, 16px chamfer on top corners
- Data rows: alternating white and #E8F4F6 (T50)
- Cell text: 14px, tabular-nums for number columns
- No visible borders. Alternating fills provide separation.
- Coral thread rows: add a 4px left border in #E86A50 to highlight the key row

## Stat Cards

```css
background: #004855;
clip-path: /* 8px chamfer */;
padding: 16px 8px;
text-align: center;
```
Value: 32px/40px, weight 500, white.
Label: 12px/16px, weight 400, #88BECA (T200).

## Vocabulary

Always use these terms in UI copy:
- Tile (not cell, hex, or grid unit)
- Mosaic (not grid)
- View (not report or briefing)
- Explorer (not dashboard)
- Observatory (not hub or portal)
- Stuck (not disadvantaged or underserved)
- Barrier (not impediment)
- Bright Spot (not coolspot)
- Meaningful (not statistically significant)

## Writing Rules

- Use standard punctuation only: commas, periods, colons, question marks
- Keep sentences complete and self-contained
- Write in active voice
- Drive one decision per View
- Choose clarity over cleverness
