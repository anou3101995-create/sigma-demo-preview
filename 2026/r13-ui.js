/* r13: menu tidy + two asset fixes (demo only).
   The drawer lists the marketplace first and repeats the role name inside the
   home row ("Overview Super Admin"). Every role should read the same way, so the
   home row comes first and keeps the short name. Rows are recognised by their
   FontAwesome icon, which is ASCII and stable, so no Lao string matching. */
(function () {
  var BASEPATH = '/sigma-demo-preview/2026';
  var HOME_LABEL = ' \u0e9e\u0e32\u0e9a\u0e25\u0e27\u0e21'; /* ພາບລວມ */
  var HOME_ICONS = ['fa-crown', 'fa-gauge-high', 'fa-gauge', 'fa-chart-pie', 'fa-house'];

  function fixAssetPaths(root) {
    var imgs = (root || document).querySelectorAll('img[src^="/icons/"]');
    for (var i = 0; i < imgs.length; i++) {
      imgs[i].setAttribute('src', BASEPATH + imgs[i].getAttribute('src'));
    }
  }

  function hasIcon(el, names) {
    var i = el.querySelector('i');
    if (!i) return false;
    var cls = ' ' + (i.className || '') + ' ';
    for (var k = 0; k < names.length; k++) {
      if (cls.indexOf(' ' + names[k] + ' ') >= 0) return true;
    }
    return false;
  }

  function isHome(el) { return hasIcon(el, HOME_ICONS); }
  function isMarket(el) { return hasIcon(el, ['fa-store']); }

  function renameHome(el) {
    var nodes = el.childNodes;
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].nodeType === 3) {
        if (nodes[i].nodeValue !== HOME_LABEL) nodes[i].nodeValue = HOME_LABEL;
        return;
      }
    }
    el.appendChild(document.createTextNode(HOME_LABEL));
  }

  function tidyDrawer() {
    var drawers = document.querySelectorAll('.mobile-drawer');
    for (var d = 0; d < drawers.length; d++) {
      var box = drawers[d];
      var items = box.querySelectorAll('.drawer-item');
      if (items.length < 2) continue;
      var home = null, market = null;
      for (var i = 0; i < items.length; i++) {
        if (!home && isHome(items[i])) { home = items[i]; continue; }
        if (!market && isMarket(items[i])) { market = items[i]; }
      }
      if (!home) continue;
      renameHome(home);
      var host = home.parentElement;
      if (host.firstElementChild !== home) host.insertBefore(home, host.firstElementChild);
      if (market && home.nextElementSibling !== market) host.insertBefore(market, home.nextSibling);
    }
  }

  var timer = null;
  function schedule() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; tick(); }, 80);
  }

  function tick() {
    try { fixAssetPaths(); } catch (e) {}
    try { tidyDrawer(); } catch (e) {}
  }

  function start() {
    tick();
    [150, 400, 900, 1600, 2600].forEach(function (ms) { setTimeout(tick, ms); });
    try {
      new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
