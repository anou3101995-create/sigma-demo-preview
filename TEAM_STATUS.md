# Sigma Pharma Demo — Team Status

Updated: 2026-11-26

## Live demo

Main public demo for real tracking:

https://anou3101995-create.github.io/sigma-demo-preview/2026/

Repository:

https://github.com/anou3101995-create/sigma-demo-preview

## Latest Sales Portal update

The public `/2026/` Sales Portal now has clearer light-theme text and borders in the POS screen, plus a direct `ເລືອກ ລູກຄ້າທົ່ວໄປ (Walk-in)` action in POS Walk-in step 2. The action uses the existing customer state and updates the Invoice Preview to `ລູກຄ້າທົ່ວໄປ (Walk-in)` with `#WALK-IN`; it does not create a production customer or payment.

- `51a10b7` — improve Sales Portal readability and add direct Walk-in selection.
- `9480ed0` — refresh the public bundle asset so Pages clients receive the updated UI.
- `f6eb8a3` — replace the remaining pink Sales Portal/cart accents with navy/teal, strengthen text/card/input/button contrast, and add an A4 print stylesheet for the open Sigma cart.
- `a26243d` — publish a fresh navy/teal bundle with purple accent literals removed.
- `1eb72fe` — add stronger light-surface and inline-button overrides.
- `e3090f9` — publish `sales-portal-clarity-final.js` to bypass the cached clarity stylesheet.
- Successful Pages run: `45790170382` — https://github.com/anou3101995-create/sigma-demo-preview/actions/runs/45790170382

- Successful Pages run for `f6eb8a3`: `45793515281` — https://github.com/anou3101995-create/sigma-demo-preview/actions/runs/45793515281
- Successful Pages run for final cache-busted commit `e3090f9`: `46391996553` — https://github.com/anou3101995-create/sigma-demo-preview/actions/runs/46391996553

Live verification confirmed the button is visible, clicking it selects Walk-in, and the Invoice Preview updates.

Live verification for `f6eb8a3` confirmed the deployed HTML references `assets/index-sales-contrast-a4.js`, the deployed bundle has no remaining primary pink literals, and the cart print adapter is present with A4 portrait, 190mm content width, and 277mm minimum page content. The Customer / Marketplace cart rendered with a synthetic item and its `Export PDF` control remained available. The page still shows `PREVIEW ONLY - NO PAYMENT`.

## Current public-demo state

The `/2026/` demo is the verified Sales Portal build from `feat/professional-sales-portal @ a348159753a9d3208023a88bd44309cc7cf0b0c1`, restored from the earlier public-demo state at `c00088d1d8aa112855b418f91af887f3b1c6912a` and then carrying two team fixes:

- `3dbd73b` — remove the duplicate role bar in the 2026 preview.
- `3878eef` — fix demo-banner width behavior on desktop while keeping the mobile max width.

The current public `main` also contains the verified demo-only Contact Admin settings adapter:

- `8806966` — add a WhatsApp Contact Admin field inside the existing Super Admin company receiving-payment settings page.
- `d82870a` — make the adapter detect the existing settings heading when it includes an icon.

No force-push was used. The successful Pages run for the latest commit is `45777754136`:
https://github.com/anou3101995-create/sigma-demo-preview/actions/runs/45777754136

## What the demo contains

The live preview has the DEMO/PREVIEW safety banner, browser-local mock data, five role controls, and the Sales Portal with POS Walk-in, online-sales mode, and Invoice Preview. The existing Super Admin company-settings entry is `ຕັ້ງຄ່າບັນຊີບໍລິສັດ`; its receiving-payment section contains company name, BCEL One account, address, company phone, QR upload, Save Settings, and the new `WhatsApp Contact Admin (International)` field. The customer payment preview is marked `PREVIEW ONLY - NO PAYMENT`.

The WhatsApp value is intentionally blank by default and is stored only in this browser demo's localStorage. When configured, the existing Contact Admin modal keeps the company phone for the phone action and uses the configured WhatsApp number for its WhatsApp link. When blank, the WhatsApp action does not use the old fake fallback number and instead asks the demo user to configure it.

## Verification status

Verified live after Pages run `45777754136`:

- Existing Super Admin company receiving-payment settings page shows the new WhatsApp field; no second settings page or new floating control was added.
- A demo-only configured value `8562099999999` was used for functional verification; it produced `https://wa.me/8562099999999` in the existing Contact Admin modal. No real company contact value was committed.
- Existing Customer / Marketplace Contact Admin control and modal remain in place.
- The full five-role, mobile-width, console, and network action-item audit remains a separate verification task; report each role and viewport result only after it is actually checked.

## Scope and safety

This is a synthetic browser demo only. No production Workers, D1, real customer records, bank connection, or payment processing was changed. The existing Super Admin company-settings page is the source of truth; do not add another floating settings/contact overlay, and do not invent real bank, account, QR, phone, or WhatsApp values. Never force-push `main`.

## Copy-ready team/T12 note

> Public demo live: https://anou3101995-create.github.io/sigma-demo-preview/2026/ . Latest Sales Portal release commit `e3090f9` publishes `index-sales-final-a4.js` and the cache-busted `sales-portal-clarity-final.js`; remaining purple/pink primary accents are removed, light surfaces are white/navy, and the open Sigma cart prints as a readable A4 portrait sheet. Pages run: https://github.com/anou3101995-create/sigma-demo-preview/actions/runs/46391996553 . Existing Walk-in behavior and `PREVIEW ONLY - NO PAYMENT` remain intact; no production/customer/payment data was created or changed. The WhatsApp Contact Admin work remains in commits `8806966` and `d82870a`. Full five-role, mobile-width, console, and network audit is pending/being tracked separately.

## Team Board
| Task ID | Branch | PR | Status |
|---|---|---|---|
| T6 | `fix/cart-invoice-a4-contrast` | [#9](https://github.com/anou3101995-create/sigma-demo-preview/pull/9) | PR open — not merged; not deployed |
