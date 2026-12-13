/* TikTok Pixel — يعمل فقط على الدومين الرسمي */
(function (window, document) {
  const allowedHosts = ["yusrstore-ksa.com", "www.yusrstore-ksa.com"];
  if (!allowedHosts.includes(window.location.hostname)) return;

  const pixelId = "DBSCR0JC77U7CBT61M90";
  const scriptUrl = "https://analytics.tiktok.com/i18n/pixel/events.js";

  window.TiktokAnalyticsObject = "ttq";
  const ttq = window.ttq = window.ttq || [];

  ttq.methods = [
    "page", "track", "identify", "instances", "debug", "on", "off",
    "once", "ready", "alias", "group", "enableCookie", "disableCookie",
    "holdConsent", "revokeConsent", "grantConsent"
  ];

  ttq.setAndDefer = function (queue, method) {
    if (typeof queue[method] === "function") return;
    queue[method] = function (...args) {
      queue.push([method, ...args]);
    };
  };

  ttq.methods.forEach(method => ttq.setAndDefer(ttq, method));

  ttq._i = ttq._i || {};
  ttq._t = ttq._t || {};
  ttq._o = ttq._o || {};
  if (ttq._i[pixelId]) return;

  ttq.instance = function (id) {
    const queue = ttq._i[id] || [];
    ttq.methods.forEach(method => ttq.setAndDefer(queue, method));
    return queue;
  };

  ttq._i[pixelId] = [];
  ttq._i[pixelId]._u = scriptUrl;
  ttq._t[pixelId] = Date.now();
  ttq._o[pixelId] = {};

  const script = document.createElement("script");
  script.async = true;
  script.src = `${scriptUrl}?sdkid=${encodeURIComponent(pixelId)}&lib=ttq`;
  document.head.appendChild(script);

  ttq.page();

  /* حدث "Contact" عند الضغط على أي زر واتساب */
  document.addEventListener("click", function (e) {
    const a = e.target.closest && e.target.closest('a[href*="wa.me"]');
    if (a) ttq.track("Contact", { content_name: (a.textContent || "").trim().slice(0, 60) });
  }, true);
})(window, document);


/* Snap Pixel — يعمل فقط على الدومين الرسمي */
(function (e, t, n) {
  if (!["yusrstore-ksa.com", "www.yusrstore-ksa.com"].includes(e.location.hostname)) return;
  if (e.snaptr) return;
  var a = e.snaptr = function () { a.handleRequest ? a.handleRequest.apply(a, arguments) : a.queue.push(arguments); };
  a.queue = [];
  var r = t.createElement("script"); r.async = true; r.src = n;
  var u = t.getElementsByTagName("script")[0]; u.parentNode.insertBefore(r, u);

  snaptr("init", "44da769c-354a-4692-93bf-da66e3e98b6a", {});
  snaptr("track", "PAGE_VIEW");

  /* كل ضغطة على زر واتساب = حدث SIGN_UP (عميل محتمل) في سناب */
  t.addEventListener("click", function (ev) {
    var link = ev.target.closest && ev.target.closest('a[href*="wa.me"]');
    if (link) snaptr("track", "SIGN_UP", { sign_up_method: "whatsapp", description: (link.textContent || "").trim().slice(0, 60) });
  }, true);
})(window, document, "https://sc-static.net/scevent.min.js");
