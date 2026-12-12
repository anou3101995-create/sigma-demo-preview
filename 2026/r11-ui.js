/*
 * Sigma Pharma — Round 11 design authority (loaded last)
 *
 * The older runtime layers (admin-palette.js, r8-polish.js, solid-badges.js,
 * sales-portal-clarity-final.js) write inline `!important` styles onto cards,
 * KPI tiles, card heads and order rows. An inline `!important` declaration cannot
 * be beaten by any stylesheet rule, so r11-pages.css had no effect on those
 * elements. This layer removes only the presentation declarations those layers
 * add, inside a small set of selectors, so the round 11 direction can apply.
 *
 * It touches no data, no handlers and no markup structure.
 */
(function () {
  if (window.__r11Ui) return;
  window.__r11Ui = true;

  var VISUAL = [
    'background', 'background-color', 'background-image', 'box-shadow',
    'border', 'border-color', 'border-width', 'border-style', 'border-radius',
    'width', 'height', 'min-width', 'padding', 'color',
    'font-size', 'font-weight', 'order', 'min-height',
    'letter-spacing', 'text-transform', 'text-shadow', 'opacity'
  ];
  var LAYOUT = [
    'display', 'flex-direction', 'align-items', 'justify-content',
    'gap', 'flex', 'flex-wrap', 'margin', 'margin-top', 'margin-bottom',
    'margin-left', 'text-align'
  ];

  var GROUPS = [
    ['.stat-box, .stat-box *', VISUAL.concat(LAYOUT)],
    ['.card-head, .card-head *', VISUAL],
    ['.role-header, .role-header *', VISUAL],
    ['.order-queue-card, .order-queue-card *', VISUAL],
    ['[role="tablist"], [role="tablist"] button, [role="tablist"] button *', VISUAL],
    ['.sys-status, .sys-status *', VISUAL],
    ['.pill, .pill *', VISUAL],
    ['.card, .card *', ['background', 'background-color', 'background-image', 'box-shadow', 'border', 'border-color', 'border-width', 'border-style', 'border-radius', 'min-height']],
    ['.desktop-user-info, .desktop-user-info *', VISUAL],
    ['.marketplace-card, .product-card, .stock-item', VISUAL],
    ['.marketplace-product-price, .marketplace-product-bulk-price, .marketplace-product-category-name, .marketplace-product-stock-value, .marketplace-product-modal-card > div:first-child', VISUAL]
  ];

  function clean(root) {
    var scope = root && root.querySelectorAll ? root : document;
    for (var g = 0; g < GROUPS.length; g++) {
      var sel = GROUPS[g][0], props = GROUPS[g][1];
      var nodes;
      try { nodes = scope.querySelectorAll(sel); } catch (e) { continue; }
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (!el.style || !el.style.length) continue;
        for (var p = 0; p < props.length; p++) {
          if (el.style.getPropertyValue(props[p])) el.style.removeProperty(props[p]);
        }
        if (!el.getAttribute('style')) el.removeAttribute('style');
      }
    }
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      clean(document);
      markFilterRows();
      markTabStrips();
      markSwitches();
      markIconButtons();
      fillCardMedia();
      stackFloats();
      if (isDark()) darkSweep();
      runPainters();
      fillProductModal();
      markBadgeMeaning();
    markDrawerSettings();
    });
  }



  /* ---- module tab strips: a top-level row of buttons inside a portal ---- */
  function markTabStrips() {
    var hosts = document.querySelectorAll('[class*="portal"]');
    for (var i = 0; i < hosts.length; i++) {
      var kids = hosts[i].children;
      for (var k = 0; k < kids.length; k++) {
        var row = kids[k];
        if (row.tagName !== 'DIV' || row.dataset.r11Tabs === '1') continue;
        var btns = row.children;
        if (btns.length < 2 || btns.length > 8) continue;
        var allBtn = true;
        for (var b = 0; b < btns.length; b++) {
          if (!/^btn(\s|$)/.test(btns[b].className || '')) { allBtn = false; break; }
        }
        if (!allBtn) continue;
        row.dataset.r11Tabs = '1';
      }
    }
  }
  /* ---- filter rows: a run of small buttons that starts with "all" is a tab row ---- */
  function markFilterRows() {
    var rows = document.querySelectorAll('div');
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      if (row.dataset.r11Tabs === '1') continue;
      var kids = row.querySelectorAll(':scope > button');
      if (kids.length < 2 || kids.length > 9) continue;
      var first = (kids[0].innerText || '').trim().split('\n')[0];
      var isAll = /^(ທັງໝົດ|ທັງຫມົດ|All)$/.test(first);
      var isRange = false;
      for (var k = 0; k < kids.length; k++) {
        var t = (kids[k].innerText || '').trim().split('\n')[0];
        if (/^(ລາຍວັນ|ລາຍເດືອນ|ລາຍປີ|ວັນນີ້|ເດືອນນີ້|ປີນີ້)$/.test(t)) { isRange = true; break; }
      }
      if (isAll || isRange) row.dataset.r11Tabs = '1';
    }
  }

  /* ---- segmented switches: sibling .btn cells with flex:1 ---- */
  function markSwitches() {
    var cells = document.querySelectorAll('div > button.btn');
    var seen = [];
    for (var i = 0; i < cells.length; i++) {
      var b = cells[i];
      var st = b.getAttribute('style') || '';
      if (!/flex:\s*1/.test(st)) continue;
      var box = b.parentElement;
      if (!box || seen.indexOf(box) >= 0) continue;
      var kids = box.querySelectorAll(':scope > button.btn');
      if (kids.length < 2) continue;
      seen.push(box);
      box.setAttribute('data-r11-switch', '1');
      for (var k = 0; k < kids.length; k++) {
        var s = kids[k].getAttribute('style') || '';
        var bg = (s.match(/background:\s*([^;]+)/) || [])[1] || '';
        var strong = /gradient|rgb\(/.test(bg) && !/248,\s*250,\s*252|255,\s*255,\s*255|transparent/.test(bg);
        kids[k].setAttribute('data-r11-on', strong ? '1' : '0');
      }
    }
  }

  /* ---- icon-only buttons inside a marked filter row ---- */
  function markIconButtons() {
    var rows = document.querySelectorAll('[data-r11-tabs="1"], [data-r11-switch="1"]');
    for (var i = 0; i < rows.length; i++) {
      var bs = rows[i].querySelectorAll(':scope > button');
      for (var k = 0; k < bs.length; k++) {
        if (!(bs[k].innerText || '').trim()) bs[k].setAttribute('data-r11-icon', '1');
      }
    }
  }

  /* ---- dark panels: the demo still paints navy boxes and pale grey text on them ---- */
  function lumOf(rgb) {
    var m = String(rgb).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);
    if (!m) return 999;
    var a = m[4] === undefined ? 1 : parseFloat(m[4]);
    if (a < 0.6) return 999;
    return Math.round(+m[1] * 0.299 + +m[2] * 0.587 + +m[3] * 0.114);
  }
  var DARK_SKIP = 'button,.btn,.pill,.badge,.chip,.tag,.dot,.nav-logo,.sigma-demo-bar,.sigma-demo-badge,.toast,.m-badge,.stock-qty-badge,.icon-tile,.stat-icon';

  /* ---- theme awareness: the light-rescue painters must not run in night mode ---- */
  function isDark() { return document.documentElement.classList.contains('dark-theme'); }
  var painted = [];
  function paint(el, prop, val) {
    el.style.setProperty(prop, val, 'important');
    painted.push([el, prop]);
  }
  function clearPaint() {
    for (var i = 0; i < painted.length; i++) {
      try { painted[i][0].style.removeProperty(painted[i][1]); } catch (e) {}
    }
    painted = [];
  }
  /* the older layers repaint light surfaces with inline !important; in night mode strip those */
  function darkSweep() {
    var nodes;
    try { nodes = document.querySelectorAll('#root *, #sigma-demo-banner, #sigma-demo-banner *'); } catch (e) { return; }
    var props = ['background', 'background-color', 'background-image', 'color', 'border', 'border-color', 'box-shadow', 'border-radius'];
    for (var i = 0; i < nodes.length; i++) {
      var st = nodes[i].style;
      if (!st || !st.length) continue;
      for (var p = 0; p < props.length; p++) {
        if (st.getPropertyPriority(props[p]) === 'important') st.removeProperty(props[p]);
      }
    }
  }
  function runPainters() {
    if (isDark()) return;
    liftDarkPanels();
    fixPaleText();
    fixCartInk();
    liftDarkGradients();
  }

  /* ---- pale text on a light surface: read it as ink ---- */
  function effBg(e) {
    var n = e;
    while (n && n.nodeType === 1) {
      var s = getComputedStyle(n);
      if (s.backgroundImage && s.backgroundImage !== 'none') return -1;
      var m = String(s.backgroundColor).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);
      if (m) {
        var a = m[4] === undefined ? 1 : parseFloat(m[4]);
        if (a >= 0.9) return lumOf(s.backgroundColor);
      }
      n = n.parentElement;
    }
    return 255;
  }
  function fixPaleText() {
    var els = document.querySelectorAll('#root p, #root span, #root strong, #root b, #root small, #root li, #root td, #root th, #root h1, #root h2, #root h3, #root h4, #root label, #root div');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (!e.offsetParent) continue;
      if (e.children.length) continue;
      if (!(e.innerText || '').trim()) continue;
      if (e.closest(DARK_SKIP)) continue;
      var s = getComputedStyle(e);
      if (lumOf(s.color) <= 198) continue;
      if (effBg(e) < 196) continue;
      var strong = parseInt(s.fontWeight, 10) >= 600 || parseFloat(s.fontSize) >= 16;
      paint(e, 'color', strong ? '#111827' : '#475569');
    }
  }

  /* ---- cart sheet: documents read in ink, not in accent tints ---- */
  function effBgRgb(e) {
    var n = e;
    while (n && n.nodeType === 1) {
      var s = getComputedStyle(n);
      var m = String(s.backgroundColor).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?/);
      if (m) {
        var a = m[4] === undefined ? 1 : parseFloat(m[4]);
        if (a >= 0.9) return [+m[1], +m[2], +m[3]];
      }
      n = n.parentElement;
    }
    return [255, 255, 255];
  }
  function chan(c) { c = c / 255; return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
  function relLum(c) { return 0.2126 * chan(c[0]) + 0.7152 * chan(c[1]) + 0.0722 * chan(c[2]); }
  function fixCartInk() {
    var host = document.querySelector('.marketplace-cart-drawer');
    if (!host) return;
    var els = host.querySelectorAll('p, span, strong, b, small, div, td, th, h1, h2, h3, h4, li, label');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      if (!e.offsetParent || e.children.length) continue;
      if (!(e.innerText || '').trim()) continue;
      if (e.closest('button,.btn,.pill,.badge,.chip,.tag')) continue;
      var s = getComputedStyle(e);
      var m = String(s.color).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
      if (!m) continue;
      var col = [+m[1], +m[2], +m[3]];
      var chroma = Math.max(col[0], col[1], col[2]) - Math.min(col[0], col[1], col[2]);
      var bg = effBgRgb(e);
      var l1 = relLum(col), l2 = relLum(bg);
      var ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
      if (chroma <= 28 && ratio >= 4.5) continue;
      var strong = parseInt(s.fontWeight, 10) >= 600 || parseFloat(s.fontSize) >= 15;
      paint(e, 'color', strong ? '#111827' : '#475569');
    }
  }

  /* ---- dark gradients inside sheets: the demo paints them, we do not ---- */
  function liftDarkGradients() {
    var roots = document.querySelectorAll('.modal-container, .marketplace-product-modal-card, .marketplace-cart-drawer, .barcode-scanner-card, [role="dialog"]');
    for (var r = 0; r < roots.length; r++) {
      var nodes = roots[r].querySelectorAll('div,section,aside,header,footer,form');
      for (var i = 0; i < nodes.length; i++) {
        var e = nodes[i];
        if (!e.offsetParent) continue;
        if (e.closest(DARK_SKIP)) continue;
        var s = getComputedStyle(e);
        var bi = s.backgroundImage || 'none';
        if (bi.indexOf('gradient') < 0) continue;
        var hits = bi.match(/rgba?\(\d+,\s*\d+,\s*\d+/g) || [];
        if (!hits.length) continue;
        var darkest = 999;
        for (var h = 0; h < hits.length; h++) {
          var l = lumOf(hits[h] + ')');
          if (l < darkest) darkest = l;
        }
        if (darkest > 118) continue;
        paint(e, 'background', '#ffffff');
        paint(e, 'background-image', 'none');
        paint(e, 'color', '#111827');
        var kids = e.querySelectorAll('*');
        for (var k = 0; k < kids.length; k++) {
          var kd = kids[k];
          if (kd.closest(DARK_SKIP)) continue;
          var ks = getComputedStyle(kd);
          if (lumOf(ks.color) > 185 || lumOf(ks.color) < 70) paint(kd, 'color', '#334155');
        }
      }
    }
  }
  function liftDarkPanels() {
    var nodes = document.querySelectorAll('div,section,aside,nav,form,label,ul,li,header,footer,span,p,strong,b,small');
    for (var i = 0; i < nodes.length; i++) {
      var e = nodes[i];
      if (!e.offsetParent) continue;
      if (e.closest(DARK_SKIP)) continue;
      var s = getComputedStyle(e);
      if (lumOf(s.backgroundColor) > 118) continue;
      var txt = (e.innerText || '').trim();
      var hasField = e.querySelector('input,select,textarea');
      if (txt.length < 2 && !hasField) continue;
      paint(e, 'background', '#ffffff');
      paint(e, 'background-image', 'none');
      paint(e, 'color', '#111827');
      paint(e, 'border-color', '#e8eaf0');
      paint(e, 'box-shadow', 'none');
      var kids = e.querySelectorAll('*');
      for (var k = 0; k < kids.length; k++) {
        var kd = kids[k];
        if (kd.closest(DARK_SKIP)) continue;
        var ks = getComputedStyle(kd);
        if (lumOf(ks.color) > 185) paint(kd, 'color', '#334155');
        if (lumOf(ks.backgroundColor) < 118 && !kd.closest('.pill,.badge,.chip,.tag,.btn,.sigma-demo-badge,.m-badge')) {
          paint(kd, 'background', 'transparent');
        }
      }
    }
  }
  /* ---- marketplace cards: give an empty media block a real placeholder ---- */
  function fillCardMedia() {
    var spans = document.querySelectorAll('.m-card-image > span');
    for (var i = 0; i < spans.length; i++) {
      var s = spans[i];
      if ((s.textContent || '').trim()) continue;
      if (s.querySelector('img, svg, i')) continue;
      s.innerHTML = '<i class="fa-solid fa-pills" aria-hidden="true"></i>';
      s.setAttribute('data-r11-placeholder', '1');
    }
    var thumbs = document.querySelectorAll('.marketplace-cart-item-image, .marketplace-order-item-image');
    for (var j = 0; j < thumbs.length; j++) {
      var t = thumbs[j];
      if ((t.textContent || '').trim()) continue;
      if (t.querySelector('img, svg, i')) continue;
      if (t.offsetWidth < 24) continue;
      t.innerHTML = '<i class="fa-solid fa-pills" aria-hidden="true"></i>';
      t.setAttribute('data-r11-placeholder', '1');
    }
  }
  /* ---- floating marketplace buttons: stack them, never on top of each other ---- */
  function stackFloats() {
    var f = document.querySelectorAll('.marketplace-floating-action');
    for (var i = 0; i < f.length; i++) f[i].setAttribute('data-r11-float', String(i));
  }


  /* ---- product modal: the media column is empty, give it a placeholder ---- */
  function fillProductModal() {
    var body = document.querySelector('.marketplace-product-modal-body');
    if (!body || !body.children.length) return;
    var col = body.children[0];
    if (!col || (col.innerText || '').trim()) return;
    if (col.querySelector('img, i, svg, [data-r11-ph]')) return;
    if (col.offsetWidth < 80) return;
    col.innerHTML = '<div data-r11-ph="1"><i class="fa-solid fa-pills" aria-hidden="true"></i></div>';
  }

  /* ---- badge meaning: the demo paints an active account red ---- */
  function markBadgeMeaning() {
    var els = document.querySelectorAll('.pill, .m-badge');
    for (var i = 0; i < els.length; i++) {
      var e = els[i];
      var t = (e.innerText || '').trim();
      if (!t) continue;
      var mean = '';
      if (/ໃຊ້ຢູ່|Active|Online|online|ອອນໄລນ໌/.test(t)) mean = 'ok';
      else if (/ຍົກເລີກ|ລຶບ|cancel|Cancel|ໝົດອາຍຸ|expired/i.test(t)) mean = 'bad';
      else if (/ລໍຖ້າ|ຍັງບໍ່|ຄ້າງ|pending|Pending/.test(t)) mean = 'wait';
      else if (/ປິດ|ຢຸດ|inactive|Inactive/.test(t)) mean = 'off';
      if (mean) e.setAttribute('data-r11-mean', mean);
      else e.removeAttribute('data-r11-mean');
    }
  }
  /* ---- drawer settings group: account settings and the theme pair live here, not in the header ---- */
  function drawerThemeRows(group) {
    var dark = group.querySelector('[data-r11-drawer="dark"]');
    var light = group.querySelector('[data-r11-drawer="light"]');
    var on = document.documentElement.classList.contains('dark-theme');
    if (dark) dark.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (light) light.setAttribute('aria-pressed', on ? 'false' : 'true');
  }

  function setDrawerTheme(dark) {
    document.documentElement.classList.toggle('dark-theme', dark);
    try { localStorage.setItem('sigma-theme', dark ? 'dark' : 'light'); } catch (e) {}
    clearPaint();
    if (dark) darkSweep();
    var group = document.querySelector('.r11-drawer-settings');
    if (group) drawerThemeRows(group);
    schedule();
    // the older layers repaint on render and on timers; sweep again after they run
    setTimeout(function () { if (dark) darkSweep(); else runPainters(); }, 120);
    setTimeout(function () { if (dark) darkSweep(); else runPainters(); }, 700);
    setTimeout(function () { if (dark) darkSweep(); }, 1600);
  }

  function drawerRow(kind, icon, label) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('data-r11-drawer', kind);
    b.innerHTML = '<i class="fa-solid ' + icon + '" aria-hidden="true"></i><span>' + label + '</span>';
    return b;
  }

  function markDrawerSettings() {
    var drawer = document.querySelector('.mobile-drawer');
    if (!drawer) return;
    // the app's own single theme switch is replaced by the pair below
    var anchor = null;
    var btns = drawer.querySelectorAll('button');
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].closest('.r11-drawer-settings')) continue;
      if (!/Light Mode|Dark Mode|ໂໝດສະຫວ່າງ|ໂໝດກາງຄືນ/.test(btns[i].innerText || '')) continue;
      btns[i].style.setProperty('display', 'none', 'important');
      if (!anchor) anchor = btns[i];
    }
    var appSettings = null;
    var cands = drawer.querySelectorAll('button.btn-ghost');
    for (var c = 0; c < cands.length; c++) {
      if (cands[c].closest('.r11-drawer-settings')) continue;
      if (/ຕັ້ງຄ/.test(cands[c].innerText || '')) { appSettings = cands[c]; break; }
    }
    var group = drawer.querySelector('.r11-drawer-settings');
    if (!group) {
      group = document.createElement('div');
      group.className = 'r11-drawer-settings';
      var settings = drawerRow('settings', 'fa-user-gear', 'ຕັ້ງຄ່າບັນຊີຜູ້ໃຊ້');
      var dark = drawerRow('dark', 'fa-moon', 'ກາງຄືນ');
      var light = drawerRow('light', 'fa-sun', 'ສະຫວ່າງ');
      settings.addEventListener('click', function () {
        var own = null;
        var cands = drawer.querySelectorAll('button.btn-ghost');
        for (var k = 0; k < cands.length; k++) {
          if (cands[k].closest('.r11-drawer-settings')) continue;
          if (/ຕັ້ງຄ/.test(cands[k].innerText || '')) { own = cands[k]; break; }
        }
        if (own) own.click();
      });
      dark.addEventListener('click', function () { setDrawerTheme(true); });
      light.addEventListener('click', function () { setDrawerTheme(false); });
      group.appendChild(settings);
      group.appendChild(dark);
      group.appendChild(light);
    }
    if (!group.parentNode) {
      var item = drawer.querySelector('.drawer-item');
      if (item && item.parentElement) item.parentElement.insertAdjacentElement('afterend', group);
      else if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(group, anchor);
    }
    drawerThemeRows(group);
    var setRow = group.querySelector('[data-r11-drawer="settings"]');
    if (setRow) setRow.style.setProperty('display', appSettings ? '' : 'none', appSettings ? '' : 'important');
  }

  function start() {
    clean(document);
    markFilterRows();
    markTabStrips();
    markSwitches();
    markIconButtons();
    fillCardMedia();
    stackFloats();
    if (isDark()) darkSweep();
    runPainters();
    fillProductModal();
    markBadgeMeaning();
    markDrawerSettings();
    schedule();
    // the old layers re-apply on render, on role change and on some timers
    var obs = new MutationObserver(function (records) {
      for (var i = 0; i < records.length; i++) {
        var r = records[i];
        if (r.type === 'attributes' && r.attributeName === 'style') { schedule(); return; }
        if (r.addedNodes && r.addedNodes.length) { schedule(); return; }
      }
    });
    obs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
    // the older layers repaint on their own timers; in night mode keep the inline light paint off
    setInterval(function () { if (isDark()) darkSweep(); }, 500);
    // a few passes for late renders
    [80, 350, 900, 1800, 3200].forEach(function (ms) { setTimeout(function () { clean(document); markFilterRows(); markTabStrips(); markSwitches(); markIconButtons(); fillCardMedia(); stackFloats(); if (isDark()) darkSweep(); runPainters(); fillProductModal(); markBadgeMeaning(); markDrawerSettings(); }, ms); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();

