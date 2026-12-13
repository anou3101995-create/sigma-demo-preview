/* r15-ui.js - labels for screen readers, no visual change.
   Round 14 audit (IT Support lane): fields in the account sheet have a caption
   drawn next to them but nothing links the caption to the field, so a screen
   reader announces "edit text" with no name. This walker gives every field an
   id and an accessible name taken from its own caption or placeholder. */
(function () {
  var n = 0;

  function clean(s) {
    return (s || "").replace(/\s+/g, " ").trim();
  }

  function tableName(el) {
    var cell = el.closest("td");
    if (!cell) return "";
    var table = cell.closest("table");
    if (!table) return "";
    var row = cell.parentElement;
    var idx = 0;
    for (var c = row.firstElementChild; c && c !== cell; c = c.nextElementSibling) idx++;
    var head = table.querySelector("thead tr");
    var th = head ? head.children[idx] : null;
    var label = th ? clean(th.textContent) : "";
    var first = row.firstElementChild;
    var rowName = first && first !== cell ? clean(first.textContent) : "";
    if (label && rowName) return rowName + " - " + label;
    return label || rowName;
  }

  function captionFor(el) {
    var fromTable = tableName(el);
    if (fromTable) return fromTable;
    var box = el.closest("div");
    for (var i = 0; i < 4 && box; i++) {
      var lab = box.querySelector("label, .section-label, .field-label, span.label");
      if (lab && clean(lab.textContent) && !lab.contains(el)) return clean(lab.textContent);
      var prev = el.previousElementSibling;
      while (prev) {
        if (!prev.contains(el)) {
          var t = clean(prev.textContent);
          if (t && t.length < 70) return t;
        }
        prev = prev.previousElementSibling;
      }
      box = box.parentElement ? box.parentElement.closest("div") : null;
    }
    return "";
  }

  function nameOf(el) {
    if (el.getAttribute("aria-label") || el.getAttribute("aria-labelledby")) return "";
    if (el.id) {
      var l = document.querySelector('label[for="' + el.id + '"]');
      if (l && clean(l.textContent)) return "";
    }
    var own = el.getAttribute("placeholder") || el.getAttribute("title") || "";
    var name = captionFor(el) || clean(own);
    if (!name) {
      var t = el.getAttribute("type") || el.tagName.toLowerCase();
      name = t === "select" ? "ເລືອກ" : "ພິມຂໍ້ຄວາມ";
    }
    return name;
  }

  function patch(root) {
    var fields = (root || document).querySelectorAll("input, select, textarea");
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      var type = (el.getAttribute("type") || "").toLowerCase();
      if (type === "hidden" || type === "submit" || type === "button" || type === "file") continue;
      if (el.dataset.r15Labeled === "1") continue;
      var name = nameOf(el);
      el.dataset.r15Labeled = "1";
      if (!name) continue;
      if (!el.id) el.id = "sig-field-" + ++n;
      el.setAttribute("aria-label", name.slice(0, 70));
    }
  }

  function start() {
    patch(document);
    var root = document.getElementById("root");
    if (!root || !window.MutationObserver) return;
    var timer = null;
    new MutationObserver(function () {
      if (timer) return;
      timer = setTimeout(function () { timer = null; patch(root); }, 400);
    }).observe(root, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
