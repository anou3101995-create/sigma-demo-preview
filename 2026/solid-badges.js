/* ==========================================================================
   Solid status badges (Owner, 2026-12-05)
   The app renders some chips with inline colours instead of a class, so a
   stylesheet cannot reach them. This small layer rewrites only chip-shaped
   elements that still carry an inline style: solid fill, bold white text,
   8px radius, no border. Colours follow the same meaning map as color-r4.css.
   It never touches the bundle and skips every class that CSS already owns.
   ========================================================================== */
(function () {
  var COLORS = {
    green: '#15803d',
    amber: '#b45309',
    red: '#b91c1c',
    blue: '#1d4ed8',
    slate: '#475569'
  };

  /* meaning map: first match wins, checked against text + class name */
  var RULES = [
    [/preview only|no payment|not connected|sample data|ໂຕຢ່າງ|ບໍ່ເຊື່ອມຕໍ່/i, 'amber'],
    [/cancel|reject|expired|failed|error|out of stock|unpaid|overdue|ຍົກເລີກ|ປະຕິເສດ|ໝົດອາຍຸ|ຜິດພາດ|ບໍ່ສຳເລັດ|ຄ້າງຊຳລະ|ໝົດສະຕັອກ/i, 'red'],
    [/pending|waiting|await|low|soon|due|draft|hold|ລໍຖ້າ|ຄ້າງ|ໃກ້ໝົດ|ຄົບກຳນົດ|ຮ່າງ|ຢຸດຊົ່ວຄາວ/i, 'amber'],
    [/paid|complete|success|done|active|online|verified|approved|in stock|delivered|ສຳເລັດ|ຢືນຢັນ|ອອນລາຍ|ພ້ອມ|ມີໃນສາງ|ຊຳລະແລ້ວ|ສົ່ງແລ້ວ|ປົກກະຕິ/i, 'green'],
    [/admin|system|info|new|preview|super|ລະບົບ|ຜູ້ດູແລ|ໃໝ່|ເບິ່ງ/i, 'blue']
  ];

  /* classes whose look color-r4.css already decides */
  var OWNED = /(^|[\s_-])(pill|sys-status|status-chip|status-badge|order-status|chip|badge|m-badge|stock-qty-badge|nav-badge|sigma-demo-badge|mode-switcher-btn|category-pill|filter-pill|role-option|stock-in-section-number|desktop-user-info)([\s_-]|$)/;

  /* a bare coloured status word (no fill, no border) gets the same badge
     treatment as the reference bar: solid fill, bold white text, 8px radius */
  var STATUS_WORD = /^(ລໍຖ້າ|ລໍຖ້າຈັດສົ່ງ|ລໍຖ້າແພັກ|ລໍຖ້າຊຳລະ|ລໍຖ້າກວດ|ສົ່ງແລ້ວ|ຈັດສົ່ງແລ້ວ|ສຳເລັດ|ສຳເລັດແລ້ວ|ຍົກເລີກ|ຍົກເລີກແລ້ວ|ຊຳລະແລ້ວ|ຄ້າງຊຳລະ|ໝົດອາຍຸ|ໝົດສະຕັອກ|ໃກ້ໝົດ|ມີໃນສາງ|ປົກກະຕິ|ອອນລາຍ|ອອບໄລນ໌|ປິດອໍເດີ|ຢືນຢັນແລ້ວ|pending|paid|unpaid|cancelled|completed|shipped|delivered|active|inactive|online|offline|draft|expired)$/i;

  var SKIP_TAGS = /^(BUTTON|INPUT|SELECT|TEXTAREA|OPTION|LABEL|I|IMG|SVG|PATH|CANVAS|A)$/;

  function parseColor(v) {
    var m = /rgba?\(([^)]+)\)/.exec(v || '');
    if (!m) return null;
    var p = m[1].split(',').map(Number);
    return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
  }

  function lum(c) {
    var f = function (x) { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); };
    return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
  }

  function pickColor(el, text) {
    var hay = String(el.className || '') + ' ' + text;
    for (var i = 0; i < RULES.length; i++) if (RULES[i][0].test(hay)) return COLORS[RULES[i][1]];
    return COLORS.slate;
  }

  function isChip(el) {
    if (el.nodeType !== 1 || SKIP_TAGS.test(el.tagName)) return false;
    if (OWNED.test(String(el.className || ''))) return false;
    if (el.closest('button, a, input, select, textarea, #sigma-demo-banner')) return false;
    var cs = getComputedStyle(el);
    var disp = cs.display;
    if (disp !== 'inline-flex' && disp !== 'inline-block' && disp !== 'flex') {
      /* a one-line notice box (short, no children) reads as a badge too */
      if (disp !== 'block' || el.children.length > 0) return false;
      if (el.getBoundingClientRect().height > 46) return false;
    }
    var fs = parseFloat(cs.fontSize) || 0;
    if (fs > (disp === 'block' ? 14 : 12.6)) return false;
    var br = parseFloat(cs.borderTopLeftRadius) || 0;
    if (br < 4 || br > 999) return false;
    var bw = parseFloat(cs.borderTopWidth) || 0;
    var bg = parseColor(cs.backgroundColor);
    var a = bg ? bg.a : 0;
    if (bw < 1 && a < 0.05) return false;
    var t = (el.textContent || '').trim();
    if (!t || t.length > 40) return false;
    if (el.children.length > 2) return false;
    return true;
  }

  function contrastWhite(c) {
    var l = lum(c);
    return (1.05) / (l + 0.05);
  }

  function paint(el) {
    if (!isChip(el)) return;    var cs = getComputedStyle(el);
    var bg = parseColor(cs.backgroundColor);
    var solid = bg && bg.a >= 0.9 && lum(bg) < 0.72;
    el.style.setProperty('border', '0', 'important');
    el.style.setProperty('box-shadow', 'none', 'important');
    el.style.setProperty('border-radius', '8px', 'important');
    el.style.setProperty('font-weight', '700', 'important');
    if (!solid || (el.closest && el.closest('.admin-portal'))) {
      el.style.setProperty('background', pickColor(el, (el.textContent || '').trim()), 'important');
    } else if (contrastWhite(bg) < 4.5) {
      /* keep the app's colour but darken it until white text is readable */
      var k = 0.88, c = bg;
      while (contrastWhite(c) < 4.5 && k > 0.4) {
        c = { r: Math.round(bg.r * k), g: Math.round(bg.g * k), b: Math.round(bg.b * k), a: 1 };
        k -= 0.06;
      }
      el.style.setProperty('background', 'rgb(' + c.r + ',' + c.g + ',' + c.b + ')', 'important');
    }
    el.style.setProperty('color', '#fff', 'important');
    var kids = el.querySelectorAll('i, span, strong, b');
    for (var i = 0; i < kids.length; i++) kids[i].style.setProperty('color', '#fff', 'important');
  }

  function paintPlain(el) {
    if (el.nodeType !== 1) return;
    var t = (el.textContent || '').trim();
    if (!t || t.length > 24 || !STATUS_WORD.test(t)) return;
    if (el.children.length > 1) return;
    if (el.closest('button, a, input, select, textarea, #sigma-demo-banner, .pill, .badge')) return;
    if (OWNED.test(String(el.className || ''))) return;
    var cs = getComputedStyle(el);
    if (cs.display === 'none' || el.offsetParent === null) return;
    if ((parseFloat(cs.fontSize) || 0) > 13) return;
    if ((parseInt(cs.fontWeight, 10) || 400) < 600) return;
    var bg = parseColor(cs.backgroundColor);
    if (bg && bg.a > 0.05) return;            /* already has a fill */
    if ((parseFloat(cs.borderTopWidth) || 0) > 0) return;
    var fg = parseColor(cs.color);
    if (!fg || lum(fg) > 0.6) return;         /* needs a semantic colour */
    el.style.setProperty('display', 'inline-flex', 'important');
    el.style.setProperty('align-items', 'center', 'important');
    el.style.setProperty('padding', '2px 8px', 'important');
    el.style.setProperty('border-radius', '8px', 'important');
    el.style.setProperty('background', pickColor(el, t), 'important');
    el.style.setProperty('color', '#fff', 'important');
    el.style.setProperty('font-weight', '700', 'important');
  }

  var pending = false;
  function sweep() {
    pending = false;
    var nodes = document.querySelectorAll('[style]');
    for (var i = 0; i < nodes.length; i++) paint(nodes[i]);
    var plain = document.querySelectorAll('span, div, strong, b');
    for (var j = 0; j < plain.length; j++) paintPlain(plain[j]);
  }
  function schedule() {
    if (pending) return;
    pending = true;
    window.setTimeout(sweep, 250);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule);
  } else {
    schedule();
  }
  window.addEventListener('load', schedule);
  window.setTimeout(schedule, 1500);
  window.setTimeout(schedule, 4000);
  document.addEventListener('click', schedule, true);
  new MutationObserver(schedule).observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();
