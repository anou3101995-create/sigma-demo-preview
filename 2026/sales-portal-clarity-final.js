(() => {
  const style = document.createElement('style');
  style.dataset.sigmaSalesClarity = 'true';
  style.textContent = `
    /* High-contrast light palette: no pink accents in Sales Portal or marketplace. */
    .sales-portal {
      color: #0f172a;
      --accent-violet: #0f4c81 !important;
      --accent-violet-text: #0f4c81 !important;
      --accent-purple: #0f4c81 !important;
      --accent-green: #0f766e !important;
      --accent-green-text: #0f766e !important;
      --marketplace-contrast-text: #0f172a !important;
      --marketplace-contrast-muted: #475569 !important;
      --marketplace-contrast-border: #94a3b8 !important;
      --marketplace-contrast-surface: #f8fafc !important;
      --marketplace-contrast-violet: #0f4c81 !important;
      --marketplace-contrast-price: #0f766e !important;
    }
    .sales-portal h2, .sales-portal h3, .sales-portal .card-title,
    .sales-portal .section-label, .sales-portal label { color: #111827 !important; }
    .sales-portal p, .sales-portal .muted, .sales-portal .text-muted,
    .sales-portal .role-header p { color: #334155 !important; }
    .sales-portal input, .sales-portal select, .sales-portal textarea {
      color: #111827 !important; background: #ffffff !important; border-color: #64748b !important;
    }
    .sales-portal input::placeholder, .sales-portal textarea::placeholder { color: #64748b !important; opacity: 1; }
    .sales-portal .btn-ghost { color: #1e293b !important; border-color: #64748b !important; background: #ffffff !important; }
    .sales-portal .btn-super, .sales-portal .btn-primary { background: #0f4c81 !important; color: #ffffff !important; }
    .sales-portal .card { border-color: #e5e7eb !important; box-shadow: 0 2px 8px rgba(15,23,42,.08); }
    .sales-portal .card, .sales-portal .pos-invoice-card {
      background: #ffffff !important; color: #0f172a !important;
      border-color: #e5e7eb !important;
    }
    .sales-portal .card-head { background: #f8fafc !important; color: #0f172a !important; }
    .sales-portal .pill, .sales-portal .btn[style*="linear-gradient"],
    .sales-portal button[style*="linear-gradient"] {
      background: #0f4c81 !important; color: #ffffff !important;
      border-color: #0f4c81 !important;
    }
    .sales-portal .pos-invoice-card .card-head { border-bottom-color: #cbd5e1 !important; }
    .sales-portal [style*="rgba(124,58,237"], .sales-portal [style*="rgba(168,85,247"],
    .sales-portal [style*="rgba(236,72,153"], .sales-portal [style*="rgba(219,39,119"] {
      background: #eff6ff !important; border-color: #93c5fd !important; color: #0f4c81 !important;
    }
    .sales-portal [data-sigma-walkin-button] { min-height: 40px; font-weight: 800; letter-spacing: .01em; }

    /* Cart rows share this component across Customer / Marketplace, checkout, and Sales Portal. */
    .marketplace-cart-item-row {
      color: #0f172a !important;
      background: #f1f5f9 !important;
      border-bottom-color: #94a3b8 !important;
    }
    .marketplace-cart-item-row .marketplace-cart-item-details > div:first-child {
      color: #0f172a !important;
    }
    .marketplace-cart-item-row .marketplace-cart-item-meta,
    .marketplace-cart-item-row .marketplace-cart-item-list-price {
      color: #475569 !important;
    }
    .marketplace-cart-item-row .marketplace-cart-item-price {
      color: #047857 !important;
    }
    .marketplace-cart-item-row .marketplace-cart-quantity {
      background: #1f2937 !important;
      border-color: #475569 !important;
    }
    .marketplace-cart-item-row .marketplace-cart-quantity button {
      background: #1f2937 !important;
      border: 1px solid #475569 !important;
      color: #ffffff !important;
      border-radius: 5px !important;
    }
    .marketplace-cart-item-row .marketplace-cart-quantity input {
      color: #ffffff !important;
      background: #111827 !important;
      border-color: #64748b !important;
    }
    .marketplace-cart-item-row .marketplace-cart-item-remove {
      color: #b91c1c !important;
      opacity: 1 !important;
    }

    /* Professional POS invoice preview: white paper, clear hierarchy, no purple-on-grey text. */
    .sales-portal .pos-invoice-card {
      background: #ffffff !important;
      color: #0f172a !important;
      border: 1px solid #cbd5e1 !important;
      border-radius: 14px !important;
      box-shadow: 0 10px 28px rgba(15, 23, 42, .12) !important;
      /* The base bundle makes this card the scroll container (max-height + overflow-y:auto).
         Clipping it with overflow:hidden made the invoice bottom unreachable: clip x only. */
      overflow-x: hidden !important;
      overflow-y: auto !important;
      -webkit-overflow-scrolling: touch;
      overscroll-behavior-y: auto !important;
    }
    @media (min-width: 1051px) {
      /* Reserve the gutter so the paper does not shift when the scrollbar appears. */
      .sales-portal .pos-invoice-card { scrollbar-gutter: stable; }
    }
    .sales-portal .pos-invoice-card .card-head {
      background: #0f172a !important;
      color: #ffffff !important;
      border-bottom: 0 !important;
      padding: 14px 18px !important;
    }
    .sales-portal .pos-invoice-card .card-head [style*="color"],
    .sales-portal .pos-invoice-card .card-head .card-title {
      color: #ffffff !important;
    }
    .sales-portal .pos-invoice-card .card-head .head-icon {
      background: #334155 !important;
      border-color: #64748b !important;
      color: #ffffff !important;
    }
    .sales-portal .pos-invoice-card .card-head .pill,
    .sales-portal .pos-invoice-card .card-head .pill-violet {
      background: #e2e8f0 !important;
      border: 1px solid #cbd5e1 !important;
      color: #0f172a !important;
    }
    .sales-portal .pos-invoice-card .card-body {
      background: #ffffff !important;
      color: #0f172a !important;
      padding: 20px !important;
    }
    .sales-portal .pos-invoice-card .card-body [style*="color"]:not(.pill):not(.btn),
    .sales-portal .pos-invoice-card .section-label,
    .sales-portal .pos-invoice-card label,
    .sales-portal .pos-invoice-card span:not(.pill):not(.btn),
    .sales-portal .pos-invoice-card p {
      color: #0f172a !important;
    }
    .sales-portal .pos-invoice-card .card-body > div {
      background: #ffffff !important;
      border-color: #cbd5e1 !important;
    }
    .sales-portal .pos-invoice-card .pos-invoice-grid > div,
    .sales-portal .pos-invoice-card .pos-invoice-grid label {
      background: #f8fafc !important;
      border-color: #cbd5e1 !important;
    }
    .sales-portal .pos-invoice-card input,
    .sales-portal .pos-invoice-card select {
      background: #ffffff !important;
      border: 1px solid #64748b !important;
      color: #0f172a !important;
    }
    .sales-portal .pos-invoice-card .btn-ghost {
      background: #ffffff !important;
      border: 1px solid #64748b !important;
      color: #0f172a !important;
    }

    /* QR codes stay small and inside their box (POS invoice + cart/checkout previews). */
    .sales-portal .pos-invoice-card .card-body img,
    .marketplace-cart-qr img,
    .online-checkout-invoice img {
      max-width: min(140px, 45vw) !important;
      max-height: 192px !important;
      height: auto !important;
      aspect-ratio: 1 / 1;
      object-fit: contain;
      display: block;
    }
    .marketplace-cart-qr { max-width: 100%; }

    /* Keep the invoice preview readable on screen instead of relying on dim-on-dark inline colors. */
    .marketplace-cart-invoice,
    .online-checkout-invoice {
      color: #0f172a !important;
      background: #ffffff !important;
      border: 1px solid #64748b !important;
      box-shadow: 0 4px 14px rgba(15, 23, 42, .12) !important;
    }
    .marketplace-cart-invoice [style*="color"],
    .online-checkout-invoice [style*="color"] { color: #0f172a !important; }
    .marketplace-cart-invoice strong,
    .online-checkout-invoice strong { color: #0f172a !important; }
    .marketplace-cart-invoice .divider,
    .online-checkout-invoice .divider { background: #94a3b8 !important; }
    .marketplace-cart-invoice button,
    .online-checkout-invoice button { color: #0f172a !important; }
    .marketplace-cart-invoice [style*="color"],
    .marketplace-cart-footer [style*="color"],
    .online-checkout-invoice [style*="color"] { color: #0f172a !important; }
    .marketplace-cart-footer::before,
    .online-checkout-footer::before {
      content: "PREVIEW ONLY - NO PAYMENT";
      display: block;
      color: #0f172a !important;
      background: #fef3c7 !important;
      border: 1px solid #b45309 !important;
      border-radius: 8px;
      padding: 8px 10px;
      margin: 0 0 12px;
      font-size: 12px;
      font-weight: 800;
      text-align: center;
    }
    .marketplace-cart-footer .btn-super,
    .online-checkout-footer .btn-super {
      background: #64748b !important;
      border-color: #475569 !important;
      color: #ffffff !important;
      cursor: not-allowed !important;
      pointer-events: none !important;
      font-size: 0 !important;
      opacity: 1 !important;
    }
    .marketplace-cart-footer .btn-super::after,
    .online-checkout-footer .btn-super::after {
      content: "PREVIEW ONLY - NO PAYMENT";
      font-size: 14px;
    }
    .marketplace-cart-payment,
    .online-checkout-payment { display: none !important; }

    /* Print the open Sigma cart as a readable A4 sheet, not as a scaled full-app screenshot. */
    @page { size: A4 portrait; margin: 8mm 10mm; }
    @media print {
      html, body { width: 210mm !important; min-height: 297mm !important; background: #fff !important; }
      body { margin: 0 !important; padding: 0 !important; color: #111827 !important; }
      body > *:not(#root), #root > *:not(.marketplace-cart-overlay) { display: none !important; }
      .marketplace-cart-overlay {
        position: static !important; inset: auto !important; display: block !important;
        width: 190mm !important; min-height: 277mm !important; background: #fff !important;
        backdrop-filter: none !important; overflow: visible !important;
      }
      .marketplace-cart-drawer {
        width: 190mm !important; max-width: none !important; min-height: 277mm !important;
        height: auto !important; background: #fff !important; color: #111827 !important;
        border: 1px solid #cbd5e1 !important; box-shadow: none !important; animation: none !important;
      }
      .marketplace-cart-header { padding: 8mm !important; border-bottom: 2px solid #0f4c81 !important; }
      .marketplace-cart-title, .marketplace-cart-header-icon { color: #0f4c81 !important; }
      .marketplace-cart-items { overflow: visible !important; padding: 6mm 8mm !important; flex: none !important; }
      .marketplace-cart-item-row { border-bottom: 1px solid #cbd5e1 !important; break-inside: avoid; }
      .marketplace-cart-item-details > div, .marketplace-cart-item-meta { color: #334155 !important; }
      .marketplace-cart-invoice {
        background: #fff !important; color: #111827 !important; border: 1px solid #64748b !important;
        box-shadow: none !important; break-inside: avoid;
      }
      .marketplace-cart-invoice [style*="color"] { color: #111827 !important; }
      .marketplace-cart-invoice .marketplace-cart-payment { break-inside: avoid; }
      .marketplace-cart-invoice .marketplace-cart-qr img {
        width: 28mm !important; height: 28mm !important;
        max-width: 28mm !important; max-height: 28mm !important;
      }
      .marketplace-cart-footer { padding: 6mm 8mm !important; background: #f8fafc !important; border-top: 2px solid #94a3b8 !important; }
      .marketplace-cart-close, .marketplace-cart-item-controls, .marketplace-cart-footer button,
      .marketplace-cart-overlay button[aria-label], .marketplace-floating-action, .no-print { display: none !important; }
      .marketplace-cart-item-image { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
    }
  `;
  document.head.appendChild(style);
  document.addEventListener('click', (event) => {
    if (event.target.closest('.marketplace-cart-footer .btn-super, .online-checkout-footer .btn-super')) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
})();
