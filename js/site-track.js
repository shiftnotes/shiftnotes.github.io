(function () {
  try {
    var script = document.currentScript;
    var page = script && script.getAttribute("data-page");
    if (!page) return;
    var EP = "https://shiftnotes-links-track.shiftnotes.workers.dev/e";
    var sid;
    try {
      sid = sessionStorage.getItem("sn");
      if (!sid) {
        sid = Math.random().toString(36).slice(2, 12) + Date.now().toString(36);
        sessionStorage.setItem("sn", sid);
      }
    } catch (e) {}
    function send(o) {
      try {
        if (sid) o.sid = sid;
        var d = JSON.stringify(o);
        try { if (navigator.sendBeacon && navigator.sendBeacon(EP, d)) return; } catch (e) {}
        try { fetch(EP, { method: "POST", body: d, keepalive: true, mode: "cors", credentials: "omit" }).catch(function () {}); } catch (e) {}
      } catch (e) {}
    }
    send({ type: "view", link: page, ref: document.referrer || "" });
    if (page === "site:home") {
      function tap(e) {
        try {
          if (e.type === "auxclick" && e.button !== 1) return;
          var a = e.target && e.target.closest && e.target.closest("a[href]");
          if (!a) return;
          var buy = a.getAttribute("data-ecpay");
          var key = null;
          if (buy === "notes") key = "site:home:buy-notes";
          else if (buy === "coaching") key = "site:home:buy-coaching";
          else if (a.href === "https://line.me/R/ti/p/@shiftnotes") key = "site:home:line";
          if (key) send({ type: "click", link: key });
        } catch (err) {}
      }
      document.addEventListener("click", tap, true);
      document.addEventListener("auxclick", tap, true);
    }
  } catch (e) {}
})();
