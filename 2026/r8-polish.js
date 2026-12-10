/* r8 polish: some demo layers paint inline purple gradients or navy panels with
   !important, which a stylesheet cannot beat. This helper runs after render and
   normalises those surfaces to the day palette. Demo only, no bundle changes. */
(function () {
  var LIGHT = "#f8fafc";
  var SOFT = "#eff6ff";
  var ACCENT = "#1d4ed8";
  var runs = 0;

  function lum(c) {
    return 0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2];
  }
  function parse(rgb) {
    var m = /^rgba?\((\d+),\s*(\d+),\s*(\d+)/.exec(rgb || "");
    return m ? [+m[1], +m[2], +m[3]] : null;
  }

  function fix() {
    if (runs > 40) return;
    runs++;
    var root = document.querySelector(".page-wrapper") || document.body;
    var nodes = root.querySelectorAll("*");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!(el instanceof HTMLElement)) continue;
      var cs = getComputedStyle(el);
      var rect = el.getBoundingClientRect();
      var area = rect.width * rect.height;
      if (area === 0) continue;

      var bg = parse(cs.backgroundColor);
      var isGradient = /gradient/.test(cs.backgroundImage || "");
      var isDark = bg && lum(bg) < 95;
      var isPurple = bg && bg[2] > bg[0] + 35 && bg[0] > bg[1] + 15;

      if (!isGradient && !isDark && !isPurple) continue;

      var isPanel = area > 20000;
      if (isGradient || isPurple) {
        el.style.setProperty("background-image", "none", "important");
        el.style.setProperty("background", isPanel ? LIGHT : SOFT, "important");
        el.style.setProperty("color", isPanel ? "#0f172a" : ACCENT, "important");
      } else if (isDark && isPanel) {
        el.style.setProperty("background", LIGHT, "important");
        el.style.setProperty("color", "#0f172a", "important");
      }
      if (el.classList.contains("pill-violet") || el.classList.contains("pill-purple")) {
        el.style.setProperty("background", ACCENT, "important");
        el.style.setProperty("color", "#fff", "important");
      }
      if (isDark && /pill|badge/.test(el.className || "") && area < 20000) {
        el.style.setProperty("background", ACCENT, "important");
        el.style.setProperty("color", "#fff", "important");
      }
    }
    // invoice preview header must stay a light surface
    var heads = root.querySelectorAll(".pos-invoice-card .card-head, .card-head");
    for (var h = 0; h < heads.length; h++) {
      var c = parse(getComputedStyle(heads[h]).backgroundColor);
      if (c && lum(c) < 95) {
        heads[h].style.setProperty("background", LIGHT, "important");
        heads[h].style.setProperty("color", "#0f172a", "important");
      }
    }
  }

  function schedule() {
    if (window.__r8Timer) return;
    window.__r8Timer = setTimeout(function () {
      window.__r8Timer = null;
      try { fix(); } catch (e) {}
    }, 250);
  }

  function start() {
    fix();
    schedule();
    try {
      new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
  window.addEventListener("load", function () { setTimeout(fix, 400); });
})();
