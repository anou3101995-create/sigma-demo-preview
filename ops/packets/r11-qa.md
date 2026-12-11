# Round 11 — QA list (lead review, live v1.1.0 + fix layers)

Live: https://anou3101995-create.github.io/sigma-demo-preview/2026/

## Fixed and verified
1. Style direction was being overridden by runtime `<style>` layers (JS injected after the CSS).
   - cards 18px + tinted, icon tiles 52px with solid fill, POS invoice header dark navy,
     sales primary button dark blue, IT cards #f4f8fc, super admin primary button 0px radius.
   - `2026/r11-fix.css` (id-level prefix) now holds: white 16px cards, white card heads,
     42px soft tiles, 9px solid primary action, white print sheet.
   - Verified computed styles on all 5 roles: card 16px / #fff, icon 42px soft,
     button 9px with module accent (blue, teal, green, slate, amber).

## To check with the lanes
2. Admin queue: clicking `ຢືນຢັນຮັບເງິນ` on INV-DEMO-019 shows the success toast,
   but the queue still says 2 orders, the badge does not change and the confirm button
   stays. Ask the admin lane to confirm the whole confirm-receipt flow and report.
3. IT lane (#34): search fields are underline-only, which reads as an unfinished input.
   Underline is for filter tabs; a search box keeps a 1px field. Ask for the change.
4. Data consistency checks still open: KPI counts vs table rows on admin/sales/super
   after a status change, stock low-stock count vs product rows, cart total vs invoice
   total (cart verified once: 35,000 K, subtotal = total).

## Lane status
- L4 anou3. lo: PR #34 merged (file only) and wired in PR #35, live.
- L1, L2, L3, L5, L6: task running in Manus, no PR yet.
