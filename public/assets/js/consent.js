/* Allgemeine Cookie-Einwilligung für alle einwilligungspflichtigen Dienste (aktuell: Calendly-Kalender).
   Neue Dienste: Datenschutzerklärung ergänzen und VERSION erhöhen, dann fragt das Banner alle Besucher erneut.
   Die Entscheidung wird nur lokal im Browser gespeichert (localStorage). */
(function () {
  var VERSION = "1";
  var KEY = "fb-consent-v" + VERSION;
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function fire(v) { window.dispatchEvent(new CustomEvent("fb-consent", { detail: v })); }
  var banner;
  function close() { if (banner) { banner.remove(); banner = null; } }
  function decide(v) { set(v); close(); fire(v); }
  function show() {
    if (banner) return;
    banner = document.createElement("div");
    banner.className = "cc-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Cookie-Einstellungen");
    setTimeout(function () { if (banner) banner.classList.add("cc-in"); }, 600);
    banner.innerHTML =
      '<p class="cc-text">Ich nutze Cookies, damit zum Beispiel die Terminbuchung funktioniert. ' +
      'Mehr in der <a href="datenschutz.html">Datenschutzerklärung</a>.</p>' +
      '<div class="cc-actions"><button type="button" class="cc-btn cc-no">Ablehnen</button>' +
      '<button type="button" class="cc-btn cc-yes">Einverstanden</button></div>';
    document.body.appendChild(banner);
    banner.querySelector(".cc-yes").addEventListener("click", function () { decide("yes"); });
    banner.querySelector(".cc-no").addEventListener("click", function () { decide("no"); });
  }
  window.fbConsent = { get: get, accept: function () { decide("yes"); }, open: show };
  document.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-cookie-settings]");
    if (t) { e.preventDefault(); show(); }
  });
  if (!get()) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", show); else show();
  }
})();
