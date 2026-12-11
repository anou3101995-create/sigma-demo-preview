# R11 design spec — one source of truth for every account

Live: https://anou3101995-create.github.io/sigma-demo-preview/2026/

Every lane builds to this file. No lane invents its own look, and no lane may
override another lane's module. Layers load in this order:

1. `2026/r11-refresh.css` — tokens and base direction
2. `2026/r11-fix.css` — holds the direction against the runtime style layers
3. lane CSS (one file per lane, own module only)
4. `2026/r11-pages.css` — the page layer (chips, fields, filters, tables, print)
5. `2026/r11-ui.js` — removes the old inline `!important` styles, runs last

## Tokens

| token | value |
| --- | --- |
| page background | `#f6f7fb` |
| surface | `#ffffff` |
| hairline | `#e8eaf0` |
| ink | `#111827` |
| muted ink | `#64748b` |
| card radius | `16px` |
| field / button radius | `9–10px` |
| card shadow | `0 1px 2px rgba(16,24,40,.04), 0 8px 20px rgba(16,24,40,.03)` |
| body line-height | `1.65` (title 1.45, big number 1.2) |

Module accent (`--r8-accent`): Super Admin `#2563eb`, Admin `#0f766e`,
Dispatch `#1d4ed8`, Sales `#15803d`, Stock `#0f766e`, IT `#3f4a5a`,
Marketplace `#b45309`.

## Layout rules

- Tabs and filters: plain text, no border, no box, no radius. Active = ink text
  + 2px accent underline only.
- One solid accent primary action per screen, 9px radius.
- Icon tiles: 40px (KPI) or 34px (card head), soft tint, accent ink, 1em icon.
  Never a solid dark tile, never a 52px block.
- Status chips only: solid fill, bold white text, 8–9px radius, colour by
  meaning (admin/online blue, success green, pending amber, cancelled red,
  neutral slate). Not rows of chips, not tabs.
- No dark panels, no gradients, no glow shadows, no dark card headers.
- No fixed heights on chips or buttons; Lao marks must never clip.
- Tables: quiet header (`#f8fafc`, slate, no uppercase), 12px 14px cells,
  hairline row borders.
- Print: A4, chrome hidden, white sheet, no colour fills.

## Typography

`Phetsarath` first (the font the app ships), then `"Phetsarath OT"`,
`"Noto Sans Lao"`, `Sora`, system-ui. Never force a font that is not shipped —
Lao marks fall apart. No letter-spacing, no uppercase on Lao.

## What a lane may touch

- its own `2026/r11-<lane>.css` file and its branch only
- module-specific selectors only (`.<role>-portal …`)
- no `index.html`, no bundle, no `version.json`, no other lane's file
- never merge or deploy

## Report format for a lane

1. what changed (one line per rule group)
2. files touched
3. 1440 and 390 screenshots
4. defects found that are outside its module (page, control, symptom, expected)
