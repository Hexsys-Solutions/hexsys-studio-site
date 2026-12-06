// Counts visits to this website for the studio's own dashboard. No cookies, nothing stored in the browser,
// no name or address kept: only the page, the site you came from, your country, and phone/tablet/computer.
// Browsers that ask not to be tracked are not counted. See kosher-man/privacy.html.
(function () {
  var TO = "https://kosher-man-stats.eladz.workers.dev/w";
  if (navigator.doNotTrack === "1" || navigator.globalPrivacyControl || /bot|crawl|spider|headless/i.test(navigator.userAgent)) return;
  function send(kind) {
    try {
      fetch(TO, { method: "POST", mode: "no-cors", keepalive: true,
        body: JSON.stringify({ k: kind, p: location.pathname, r: document.referrer, l: navigator.language || "" }) });
    } catch (e) {}
  }
  send("view");
  setInterval(function () { if (document.visibilityState === "visible") send("ping"); }, 30000);
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible") send("ping"); });
})();
