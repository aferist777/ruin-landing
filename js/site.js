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
  // Send the signup to Kit in the background and answer on the page; if that fails, post the form normally.
  if (form) {
    form.addEventListener("submit", function (e) {
      if (!window.fetch) return;
      e.preventDefault();
      var btn = form.querySelector("button");
      btn.disabled = true;
      msg.textContent = "Sending...";
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if (d && d.status === "success") {
            msg.textContent = "Done. Check your inbox and confirm your email; the chapters and the PDF come right after.";
            form.reset();
          } else { throw new Error("signup"); }
        })
        .catch(function () { form.submit(); })
        .then(function () { btn.disabled = false; });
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
