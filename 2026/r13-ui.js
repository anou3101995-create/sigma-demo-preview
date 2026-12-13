/* r13: menu tidy + two asset fixes (demo only).
   The drawer lists the marketplace first and repeats the role name inside the
   home row ("Overview Super Admin"). Every role should read the same way, so the
   home row comes first and keeps the short name. Rows are recognised by their
   FontAwesome icon, which is ASCII and stable, so no Lao string matching. */
(function () {
  var BASEPATH = '/sigma-demo-preview/2026';
  var HOME_LABEL = ' \u0e9e\u0eb2\u0e9a\u0ea5\u0ea7\u0ea1'; /* ພາບລວມ */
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

  /* The first page tab of a role is its own overview. It repeated the role name
     ("Overview Super Admin"); the drawer already calls that page "Overview", so
     the tab uses the same short name. Other tabs keep their role suffix. */
  var HOME_CPS = [0x0e9e, 0x0eb2, 0x0e9a, 0x0ea5, 0x0ea7, 0x0ea1];

  function startsWithHome(str) {
    if (str.length < HOME_CPS.length) return false;
    for (var i = 0; i < HOME_CPS.length; i++) {
      if (str.charCodeAt(i) !== HOME_CPS[i]) return false;
    }
    return true;
  }

  function tidyTabs() {
    var strips = document.querySelectorAll('.page-wrapper > div');
    for (var s = 0; s < strips.length; s++) {
      var tabs = strips[s].children;
      var first = null;
      for (var t = 0; t < tabs.length; t++) {
        if (tabs[t].tagName === 'BUTTON' && tabs[t].className.indexOf('btn') >= 0) { first = tabs[t]; break; }
      }
      if (!first) continue;
      var textNode = null;
      for (var i = 0; i < first.childNodes.length; i++) {
        var n = first.childNodes[i];
        if (n.nodeType === 3 && n.nodeValue.trim().length > 3) { textNode = n; break; }
      }
      if (!textNode) continue;
      var label = textNode.nodeValue.trim();
      if (!startsWithHome(label) || label.length <= HOME_CPS.length) continue;
      textNode.nodeValue = ' ' + String.fromCharCode.apply(null, HOME_CPS);
    }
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
    try { tidyTabs(); } catch (e) {}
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
