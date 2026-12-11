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
    ['.marketplace-card, .product-card, .stock-item', VISUAL]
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
      markSwitches();
      markIconButtons();
      fillCardMedia();
      stackFloats();
    });
  }


  /* ---- filter rows: a run of small buttons that starts with "all" is a tab row ---- */
  function markFilterRows() {
    var buttons = document.querySelectorAll('.sales-portal button, .pos-sell button');
    for (var i = 0; i < buttons.length; i++) {
      var b = buttons[i];
      var txt = (b.innerText || '').trim();
      if (!/^(ທັງໝົດ|ທັງຫມົດ|All)$/.test(txt.split('\n')[0])) continue;
      var row = b.parentElement;
      if (!row || row.dataset.r11Tabs === '1') continue;
      var small = row.querySelectorAll(':scope > button');
      if (small.length < 3) continue;
      row.dataset.r11Tabs = '1';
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
  }
  /* ---- floating marketplace buttons: stack them, never on top of each other ---- */
  function stackFloats() {
    var f = document.querySelectorAll('.marketplace-floating-action');
    for (var i = 0; i < f.length; i++) f[i].setAttribute('data-r11-float', String(i));
  }

  function start() {
    clean(document);
    stackFloats();
    markFilterRows();
    markSwitches();
    markIconButtons();
    fillCardMedia();
    stackFloats();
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
    // a few passes for late renders
    [80, 350, 900, 1800, 3200].forEach(function (ms) { setTimeout(function () { clean(document); markFilterRows(); markSwitches(); markIconButtons(); fillCardMedia(); stackFloats(); }, ms); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
