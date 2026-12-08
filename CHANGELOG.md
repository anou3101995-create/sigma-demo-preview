# Changelog

All notable changes to the Sigma Pharma demo preview (single demo, `/2026/`).
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); the demo is versioned by label + `2026/version.json`, never by a second copy of the site.

Live: https://anou3101995-create.github.io/sigma-demo-preview/2026/

## [Unreleased]

Nothing pending.

## [1.0.0] - 2026-12-08

First version the owner can point at: the demo as it stands today, cut with a version label, a machine-readable version file and this changelog.

### Added
- Version `v1.0.0` (2026-12-08) shown as a small muted text label in the demo strip, plus `2026/version.json` so any tool can read the current version.
- `CHANGELOG.md` at the repo root recording the rounds that produced this version.

### Changed
- Admin screens are coloured per module around one blue accent; status chips carry meaning by colour (blue online, green success, amber pending, red cancelled, slate neutral) as solid fills with bold white text.
- Filters are plain text tabs: no border, no box, no radius — the active tab is ink text with a 2px accent underline.
- Each card has a single solid primary action; secondary actions stay quiet text so the page no longer looks like a wall of buttons.
- Lao button and tab labels are sized for narrow widths (390/360px), with 44px tap targets kept in the role strip.

### Fixed
- POS invoice preview scrolls again: the wheel/touch moves the document content from top to max instead of being trapped by an inner pane.
- The invoice QR is capped at a fixed size so it can no longer stretch the preview or push the page into a scroll lock.
- No gradients and no coloured glow shadows remain in the demo chrome.

## [0.4.0] - 2026-12-08

### Changed
- Admin order management got its own palette: one blue accent for selection and primary actions, semantic status colours, and no second hue competing with it. (PR #22, `ef92d86`)

## [0.3.2] - 2026-12-08

### Fixed
- Invoice preview scrolling restored and QR size capped, so the preview is readable on a laptop screen and does not swallow the wheel. (PR #21, `18abcd0`)

## [0.3.1] - 2026-12-07

### Changed
- Round 4 design pass: colour by module instead of one hue everywhere, solid status badges with bold white text, plain text tabs with an accent underline, no boxed chips and no dark panels. (PR #20, `21767f5`)

## [0.3.0] - 2026-12-04

### Changed
- Round 3: purple fills removed from tabs and chips, replaced by neutral borders and an underline for the active state. (PR #17, `ad0bac0`)

## [0.2.0] - 2026-12-04

### Fixed
- Round 2 polish: demo banner full width, Lao font loaded before PDF export, broken camera glyph removed from the cart/scan labels, role strip given 44px tap targets and a readable 13px label. (PR #16, `2dbeacc`)

## [0.1.0] - 2026-11-30

### Added
- Sales Portal light navy theme with a cache-busted clarity stylesheet, clearer cart row contrast and an A4-safe invoice print layout. (PR #9–#11)
- Invoice preview clearly marked as non-payment, with its own layout and controls.
