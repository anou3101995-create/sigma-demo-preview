# UI round 3.2 findings — Lao labels at narrow widths

## Scope

- Repository: `anou3101995-create/sigma-demo-preview`
- Branch: `feature/ui-r3-3-2` (branched from `main`)
- Demo checked: https://anou3101995-create.github.io/sigma-demo-preview/2026/
- Changed production/demo source: `2026/assets/index-BH6MYT0V.css` only.

## Fix applied

The CSS patch adds a final screen-only override that:

- keeps actionable labels on one line with `white-space: nowrap`;
- prevents button flex items from shrinking below their label content;
- enforces `min-width: 44px` and `min-height: 44px` for buttons, links styled as buttons, filter pills, and mobile navigation controls;
- lets narrow action rows wrap between controls rather than inside Lao labels;
- gives the demo strip a responsive two-column action grid at widths up to 420px;
- uses neutral gray borders and teal for the introduced accent; no purple or magenta styling was added by this patch.

## Verification

The local static render was checked at 1440px, 390px, and 360px using Chromium headless against the repository checkout. The page loaded with synthetic demo data; the live URL was also confirmed reachable with HTTP 200 before editing.

The rendered UI shows the primary Lao action labels without clipping or ellipsis at 390px and 360px. The three requested screenshot artifacts are:

- [1440px screenshot](screenshots/viewport-1440.png)
- [390px screenshot](screenshots/viewport-390.png)
- [360px screenshot](screenshots/viewport-360.png)

## Diff

```diff
diff --git a/2026/assets/index-BH6MYT0V.css b/2026/assets/index-BH6MYT0V.css
index 1875753..c679b54 100644
--- a/2026/assets/index-BH6MYT0V.css
+++ b/2026/assets/index-BH6MYT0V.css
@@ -104,3 +104,105 @@
   .btn.hide-mobile,.btn-sm.hide-mobile{min-width:44px!important;min-height:44px!important}
 }
 /* ==== end UI ROUND 2f ==== */
+
+
+/* ==== UI ROUND 3: Lao button labels at 360px ==== */
+@media screen {
+  /* Keep every actionable label on one line and preserve a real 44px tap target. */
+  button,
+  .btn,
+  .btn-sm,
+  .btn-xs,
+  a.btn {
+    min-width:44px!important;
+    min-height:44px!important;
+    white-space:nowrap!important;
+    overflow:visible!important;
+    text-overflow:clip!important;
+    flex-shrink:0!important;
+    border:1px solid #cbd5e1;
+  }
+  /* Teal remains the only accent introduced by this round; borders stay neutral. */
+  .btn-success,
+  .btn-cust,
+  .marketplace-mobile-action.primary {
+    border-color:#0f766e!important;
+  }
+  .btn-ghost,
+  .btn-sm,
+  .btn-xs,
+  button[aria-label] {
+    border-color:#cbd5e1!important;
+  }
+  /* Demo role-switch buttons are not covered by the compiled app classes. */
+  #sigma-demo-banner.sigma-demo-bar button {
+    min-width:44px!important;
+    min-height:44px!important;
+    white-space:nowrap!important;
+    overflow:visible!important;
+    text-overflow:clip!important;
+    flex:0 0 auto!important;
+    border:1px solid #64748b!important;
+  }
+  /* Let narrow rows wrap between buttons, never inside a Lao label. */
+  .card-head,
+  .card-head>div:last-child,
+  .modal-card .card-head,
+  .stock-in-modal-footer,
+  .stock-in-modal-footer>div,
+  .mobile-card-actions,
+  .marketplace-mobile-actions,
+  .m-card-footer>div:last-child {
+    min-width:0;
+    flex-wrap:wrap!important;
+  }
+}
+@media screen and (max-width:420px) {
+  /* Full-width action rows give long Lao labels their own 44px-high line. */
+  .card-head .btn,
+  .card-head button,
+  .card-body>.btn,
+  .modal-card .btn,
+  .stock-in-modal-footer .btn,
+  .mobile-card-actions .btn,
+  .marketplace-mobile-action,
+  .m-card-footer .btn {
+    width:100%!important;
+    max-width:100%!important;
+    flex:1 1 100%!important;
+    min-width:44px!important;
+  }
+  .m-card-footer,
+  .m-card-footer>div:last-child,
+  .mobile-card-actions,
+  .marketplace-mobile-actions {
+    gap:8px!important;
+  }
+  #sigma-demo-banner.sigma-demo-bar .sigma-demo-actions {
+    width:100%;
+    display:grid;
+    grid-template-columns:repeat(2,minmax(0,1fr));
+    gap:6px;
+  }
+  #sigma-demo-banner.sigma-demo-bar button {
+    width:100%;
+    min-width:44px!important;
+  }
+}
+/* ==== end UI ROUND 3 ==== */
+
+
+/* ==== UI ROUND 3b: nested Lao labels ==== */
+@media screen {
+  button.filter-pill,
+  .filter-pill,
+  .mobile-bottom-nav-item,
+  .mobile-bottom-nav-item .nav-label {
+    min-width:44px!important;
+    min-height:44px!important;
+    white-space:nowrap!important;
+    overflow:visible!important;
+    text-overflow:clip!important;
+  }
+}
+/* ==== end UI ROUND 3b ==== */

```
