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
    try { styleStatBoxes(root === document.body ? document : root); } catch (e) {}
  }

  // KPI cards: the app paints the icon with an inline !important square and a
  // coloured bottom edge. Rewrite them as the reference tile: tinted 52px
  // rounded square, coloured glyph, big ink number.
  var TILES = {
    g: ["#dcfce7", "#15803d"],
    o: ["#fce7f3", "#be185d"],
    b: ["#cffafe", "#0e7490"],
    default: ["#ede9fe", "#7c3aed"]
  };

  function styleStatBoxes(root) {
    var boxes = root.querySelectorAll(".stat-box");
    for (var i = 0; i < boxes.length; i++) {
      var box = boxes[i];
      var key = "default";
      if (box.classList.contains("g")) key = "g";
      else if (box.classList.contains("o")) key = "o";
      else if (box.classList.contains("b")) key = "b";
      var tint = TILES[key];

      box.style.setProperty("border", "0", "important");
      box.style.setProperty("background", "#f4f8fc", "important");
      box.style.setProperty("border-radius", "18px", "important");
      box.style.setProperty("box-shadow", "0 6px 18px rgba(11,27,51,.07)", "important");
      box.style.setProperty("min-height", "132px", "important");
      box.style.setProperty("padding", "18px", "important");

      var icon = box.querySelector(".stat-icon");
      if (icon) {
        icon.style.setProperty("width", "52px", "important");
        icon.style.setProperty("height", "52px", "important");
        icon.style.setProperty("min-width", "52px", "important");
        icon.style.setProperty("border-radius", "14px", "important");
        icon.style.setProperty("background", tint[0], "important");
        icon.style.setProperty("color", tint[1], "important");
        icon.style.setProperty("display", "flex", "important");
        icon.style.setProperty("align-items", "center", "important");
        icon.style.setProperty("justify-content", "center", "important");
        icon.style.setProperty("font-size", "22px", "important");
        icon.style.setProperty("border", "0", "important");
        icon.style.setProperty("order", "1", "important");
        var glyph = icon.querySelector("i");
        if (glyph) glyph.style.setProperty("color", tint[1], "important");
      }
      var num = box.querySelector(".stat-num");
      if (num) {
        num.style.setProperty("color", "#0b1b33", "important");
        num.style.setProperty("font-size", "30px", "important");
        num.style.setProperty("font-weight", "800", "important");
        num.style.setProperty("order", "2", "important");
      }
      var first = box.firstElementChild;
      if (first) {
        first.style.setProperty("display", "flex", "important");
        first.style.setProperty("flex-direction", "row", "important");
        first.style.setProperty("align-items", "center", "important");
        first.style.setProperty("justify-content", "space-between", "important");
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
    try { fix(); } catch (e) {}
    try { styleStatBoxes(document); } catch (e) {}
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
