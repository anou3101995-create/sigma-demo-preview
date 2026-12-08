# Changelog

All notable changes to the Sigma Pharma demo preview.
The demo itself lives at https://anou3101995-create.github.io/sigma-demo-preview/2026/ .
Version `1.0.0` is the first frozen release of that demo.

## 1.0.0 - 2026-12-08

First versioned release of the demo. State of the site at this tag:

- Invoice preview scrolls: the card is capped to the screen and its content scrolls to the last line, the QR stays 140px and never covers the totals, the print layout is untouched.
- Colour by module: each portal has one accent (Admin blue `#1d4ed8`, green kept for success, amber for pending, red for danger, slate for neutral). Teal, indigo and violet primary buttons are gone.
- Status badges and chips are solid fill with bold white text and a small radius, coloured by meaning; no outlines, no ghost chips.
- Tabs are plain text with a 2px accent underline; the old boxed tabs and the solid tab pill are gone.
- One primary action per card and per order row; every other action is plain text or ghost, so no row of equally loud coloured buttons.
- Stat icon tiles share one tonal weight and take their colour from meaning, not from a random hue.
- Lao action labels stay on one line and keep 44px tap targets down to 360px wide screens.
- Both use cases of the demo are checked at 1440 and 390 wide: no horizontal overflow, no gradients, no glow shadows.

## Earlier rounds (before versioning)

- Round 4: colour per module, solid badges, plain tabs.
- Round 3: neutral tabs and chips, Lao label sizing.
- Round 2: professional demo strip, single role indicator, card and table header cleanup, spacing scale.
- Invoice preview: layout polish, clear non-payment wording, A4 print contrast.
- Sales Portal: light navy theme, contrast fixes for cart rows, Lao font loading fix.
