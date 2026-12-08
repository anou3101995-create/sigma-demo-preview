/* Admin palette normaliser (round 8)
   The demo stacks several colour layers that use !important, and the bundle
   writes some action colours inline. This layer re-applies the Admin palette
   after each render, scoped to the admin shell only.

   Admin module owns blue #1d4ed8. Teal / indigo / violet primaries are retired.
   Semantics: green success, amber pending, red danger, slate neutral. */
(function () {
  if (window.__adminPaletteBound) return;
  window.__adminPaletteBound = true;

  var C = {
    accent: '#1d4ed8',
    accentDark: '#1e40af',
    ok: '#15803d',
    warn: '#b45309',
    danger: '#b91c1c',
    neutral: '#475569',
    ink: '#0f172a'
  };

  var RE_RED = /ຍົກເລີກ|ໝົດອາຍຸ|ຜິດພາດ|ລົ້ມເຫຼວ|ຄ້າງຊຳລະ/;
  var RE_OK = /ປົກກະຕິ|ສຳເລັດ|ຢືນຢັນແລ້ວ|ພ້ອມຂາຍ|ມີໃນສາງ|ຊຳລະແລ້ວ/;
  var RE_ACCENT = /Online|Admin|ອໍເດີ|ຄິວ|ລະບົບ|ໃໝ່|POS|ຜູ້ດູແລ/;
  var RE_WARN = /ລໍ|ໃກ້ໝົດ|ຄ້າງ|ຍັງບໍ່/;
  var RE_PRIMARY = /ຢືນຢັນຮັບເງິນ|ຢືນຢັນ|ອະນຸມັດ|ສົ່ງມອບ|ບັນທຶກ|ຢືນຢັນຕົວຕົນ/;
  var RE_VIEW = /ເບິ່ງບິນ|ເບິ່ງ/;

  function text(el) {
    return (el && el.innerText ? el.innerText : '').replace(/\s+/g, ' ').trim();
  }

  // The browser normalises hex to rgb(), so comparing against the raw value made
  // every pass write again. Remember what we applied per element instead, and
  // rewrite only when the value changes or React has replaced the inline style.
  var applied = new WeakMap();
  function set(el, prop, val) {
    var st = el.style;
    var rec = applied.get(el);
    if (!rec) { rec = {}; applied.set(el, rec); }
    if (rec[prop] === val && st.getPropertyPriority(prop) === 'important' && st.getPropertyValue(prop) !== '') return;
    st.setProperty(prop, val, 'important');
    rec[prop] = val;
  }

  function paint(el, bg, fg) {
    if (!el) return;
    set(el, 'background', bg);
    set(el, 'background-image', 'none');
    set(el, 'color', fg || '#fff');
    set(el, 'border', '0');
    set(el, 'box-shadow', 'none');
  }

  function clear(el) {
    set(el, 'background', 'transparent');
    set(el, 'background-image', 'none');
    set(el, 'color', C.ink);
    set(el, 'border', '0');
    set(el, 'box-shadow', 'none');
  }

  function pillColor(t) {
    if (RE_RED.test(t)) return C.danger;
    if (RE_OK.test(t)) return C.ok;
    if (RE_ACCENT.test(t)) return C.accent;
    if (RE_WARN.test(t)) return C.warn;
    return C.neutral;
  }

  function statHost(icon) {
    var el = icon.parentElement;
    for (var i = 0; i < 4 && el; i++) {
      if (text(el).length > 3) return el;
      el = el.parentElement;
    }
    return null;
  }

  function run() {
    var portal = document.querySelector('.admin-portal');
    if (!portal) return;

    // 1. Solid pills follow one semantic set.
    var pills = portal.querySelectorAll('.pill');
    for (var i = 0; i < pills.length; i++) {
      var p = pills[i];
      var t = text(p);
      if (!t) continue;
      paint(p, pillColor(t));
      set(p, 'border-radius', '9px');
      set(p, 'font-weight', '700');
    }

    // 2. Primary buttons inside the admin shell.
    var primaries = portal.querySelectorAll('.btn-admin, .btn-super, .btn-primary');
    for (var j = 0; j < primaries.length; j++) {
      paint(primaries[j], C.accent);
      set(primaries[j], 'border-radius', '10px');
    }

    // 3. Stat tiles: one shape, colour by meaning.
    var icons = portal.querySelectorAll('.stat-icon');
    for (var k = 0; k < icons.length; k++) {
      var icon = icons[k];
      var hostText = text(statHost(icon));
      var color = C.accent;
      if (RE_WARN.test(hostText)) color = C.warn;
      else if (RE_OK.test(hostText)) color = C.ok;
      paint(icon, color);
    }

    // 4. One solid action per order card, the rest plain text.
    //    Prefer confirm/approve; otherwise the view-bill action; otherwise the
    //    first visible button, so an order card is never left without a primary.
    function onePrimary(scope) {
      var buttons = [].filter.call(scope.querySelectorAll('button'), function (b) {
        return b.offsetParent !== null;
      });
      if (!buttons.length) return;
      var chosen = null;
      for (var n = 0; n < buttons.length; n++) {
        if (RE_PRIMARY.test(text(buttons[n]))) { chosen = buttons[n]; break; }
      }
      if (!chosen) {
        for (var v = 0; v < buttons.length && !chosen; v++) {
          if (RE_VIEW.test(text(buttons[v]))) chosen = buttons[v];
        }
      }
      if (!chosen) chosen = buttons[0];
      for (var q = 0; q < buttons.length; q++) {
        if (buttons[q] === chosen) continue;
        if (buttons[q].classList.contains('btn-admin') || buttons[q].classList.contains('btn-super')) continue;
        clear(buttons[q]);
        set(buttons[q], 'font-weight', '600');
      }
      paint(chosen, C.accent);
      set(chosen, 'border-radius', '8px');
      set(chosen, 'font-weight', '700');
    }

    // Each order row is its own card; the queue wrapper holds several of them.
    var orderCards = portal.querySelectorAll('.order-queue-card');
    for (var o = 0; o < orderCards.length; o++) onePrimary(orderCards[o]);

    // Other admin cards (stock, heartbeat) keep their own single primary.
    var cards = portal.querySelectorAll('.card');
    for (var m = 0; m < cards.length; m++) {
      if (cards[m].querySelector('.order-queue-card')) continue;
      onePrimary(cards[m]);
    }
  }

  // Demo role strip: its active chip was green, the success hue, on an admin
  // page whose accent is blue. Keep it neutral so colour carries meaning only.
  function paintDemoStrip() {
    var chips = document.querySelectorAll('#sigma-demo-banner .sigma-demo-actions button');
    for (var i = 0; i < chips.length; i++) {
      var bg = getComputedStyle(chips[i]).backgroundColor;
      if (bg === 'rgba(0, 0, 0, 0)' || bg === 'transparent') continue;
      set(chips[i], 'background', C.neutral);
      set(chips[i], 'color', '#ffffff');
      set(chips[i], 'border-color', C.neutral);
    }
  }

  var pending = null;
  function schedule() {
    if (pending) return;
    pending = setTimeout(function () { pending = null; run(); }, 200);
  }

  function start() {
    run();
    paintDemoStrip();
    schedule();
  }

  if (document.readyState !== 'loading') start();
  document.addEventListener('DOMContentLoaded', start);
  window.addEventListener('load', function () { start(); setTimeout(run, 600); setTimeout(run, 1800); });
  // Re-renders replace nodes; observing childList catches them without
  // reacting to the style attributes this layer writes itself.
  new MutationObserver(schedule).observe(document.documentElement, { childList: true, subtree: true });
})();
