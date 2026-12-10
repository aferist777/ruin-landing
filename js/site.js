// How to Ruin Your Life — Responsibly: landing script.
// Everything works without it (popups use :target, FAQ uses <details>); this only adds comforts.
(function () {
  // Show a different book's problem and fix on each page load (without a script, the first one shows).
  var samples = document.querySelectorAll("[data-sample]");
  if (samples.length > 1) {
    var pick = Math.floor(Math.random() * samples.length);
    samples.forEach(function (s, i) { s.hidden = i !== pick; });
  }

  // Esc closes an open book popup and returns to the shelf.
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && location.hash.indexOf("#book-") === 0) location.hash = "books";
  });

  // Move focus into a popup when it opens, so keyboards and screen readers land in it.
  function focusPop() {
    var p = location.hash.indexOf("#book-") === 0 && document.getElementById(location.hash.slice(1));
    if (p) { var x = p.querySelector(".pop-x"); if (x) x.focus({ preventScroll: true }); }
  }
  window.addEventListener("hashchange", focusPop);
  focusPop();

  // "Read 3 chapters free" in a popup picks that book in the form.
  var select = document.getElementById("f-book");
  document.querySelectorAll("[data-book]").forEach(function (a) {
    a.addEventListener("click", function () { if (select) select.value = a.getAttribute("data-book"); });
  });

  // Until the mail service and the store are connected, say so instead of opening a broken link.
  var form = document.getElementById("capture");
  var msg = document.getElementById("form-msg");
  if (form && form.getAttribute("action").indexOf("{{") === 0) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      msg.textContent = "Preview: the signup isn't connected yet, so nothing was sent.";
    });
  }
  document.querySelectorAll("[data-placeholder]").forEach(function (a) {
    if (a.getAttribute("href").indexOf("{{") !== 0) return;
    a.addEventListener("click", function (e) {
      e.preventDefault();
      a.textContent = "Store opens soon";
    });
  });
})();
