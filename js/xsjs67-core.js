/* ============================================================
   xsjs-core67.com.cn — 夏时加速器
   弹窗 / 交互脚本
   说明：广告层不做任何持久化记录，每次加载或刷新均重新弹出。
   ============================================================ */
(function () {
  "use strict";

  var DOC = document;
  var BODY = DOC.body;

  /* ---------- 广告弹窗 ---------- */
  function mountAd() {
    var host = DOC.getElementById("xsjs67-ad-host");
    if (!host) {
      host = DOC.createElement("div");
      host.id = "xsjs67-ad-host";
      BODY.appendChild(host);
    }

    var overlay = DOC.createElement("div");
    overlay.className = "popup-overlay";
    overlay.id = "xsjs67-ad-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "popup-title");

    overlay.innerHTML =
      '<div class="popup-content" role="document">' +
        '<button class="popup-close" type="button" aria-label="关闭广告">\u00d7</button>' +
        '<span class="popup-ad-label">\u5e7f\u544a</span>' +
        '<div class="popup-stack">' +
          '<a class="popup-link" href="https://189.24.66" target="_blank" rel="sponsored noopener noreferrer">' +
            '<p class="popup-title" id="popup-title">Clash \u673a\u573a\u63a8\u8350</p>' +
            '<img width="1200" height="300" class="popup-image" src="./assets/ad-popup.png" alt="Clash \u673a\u573a\u63a8\u8350\u5e7f\u544a" loading="lazy" referrerpolicy="no-referrer" data-fb="1">' +
          '</a>' +
          '<div class="popup-shop-wrap">' +
            '<a class="popup-shop-btn" href="https://189.24.66" target="_blank" rel="sponsored noopener noreferrer" aria-label="\u6253\u5f00\u52a0\u901f\u5668\u4e0b\u8f7d\u9875\u9762">\u52a0\u901f\u5668\u4e0b\u8f7d</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    host.appendChild(overlay);
    BODY.classList.add("xsjs67-locked");

    var closeBtn = overlay.querySelector(".popup-close");
    var img = overlay.querySelector(".popup-image");
    var lastFocus = DOC.activeElement;

    /* 图片兜底：本地文件缺失时用内联矢量图，避免裂图 */
    if (img) {
      img.addEventListener("error", function () {
        var svg =
          '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="300" viewBox="0 0 1200 300">' +
          '<rect width="1200" height="300" fill="#0b0e10"/>' +
          '<g stroke="#1b2426" stroke-width="1">' +
          '<path d="M0 50h1200M0 100h1200M0 150h1200M0 200h1200M0 250h1200"/>' +
          '<path d="M100 0v300M200 0v300M300 0v300M400 0v300M500 0v300M600 0v300M700 0v300M800 0v300M900 0v300M1000 0v300M1100 0v300"/>' +
          '</g>' +
          '<text x="60" y="86" fill="#34e2a8" font-family="monospace" font-size="24">$ xsjs-core67 --probe iplc</text>' +
          '<text x="60" y="150" fill="#e9f0ee" font-family="sans-serif" font-size="58" font-weight="bold">\u590f\u65f6\u52a0\u901f\u5668</text>' +
          '<text x="60" y="200" fill="#34e2a8" font-family="sans-serif" font-size="30" font-weight="bold">IEPL \u4e13\u7ebf \u00b7 Clash \u8ba2\u9605 \u00b7 \u665a\u9ad8\u5cf0\u5b9e\u6d4b</text>' +
          '<text x="60" y="246" fill="#8ba09b" font-family="monospace" font-size="22">RTT 38ms  |  \u4e22\u5305 0.00%  |  4K 8K \u6ee1\u901f</text>' +
          '<g fill="#34e2a8"><rect x="760" y="150" width="16" height="80"/><rect x="820" y="120" width="16" height="110"/><rect x="910" y="140" width="16" height="90"/><rect x="1000" y="105" width="16" height="125"/><rect x="1090" y="130" width="16" height="100"/></g>' +
          '<g fill="#ffa84c"><rect x="790" y="172" width="16" height="58"/><rect x="880" y="160" width="16" height="70"/><rect x="970" y="132" width="16" height="98"/><rect x="1060" y="168" width="16" height="62"/></g>' +
          '</svg>';
        img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
      }, { once: true });
    }

    function shutdown() {
      if (overlay && overlay.parentNode) {
        overlay.parentNode.removeChild(overlay);
      }
      BODY.classList.remove("xsjs67-locked");
      DOC.removeEventListener("keydown", onKey, false);
      if (lastFocus && typeof lastFocus.focus === "function") {
        try { lastFocus.focus(); } catch (e) { /* 忽略 */ }
      }
    }

    function onKey(ev) {
      if (ev.key === "Escape" || ev.keyCode === 27) {
        shutdown();
      }
    }

    closeBtn.addEventListener("click", function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      shutdown();
    }, false);

    /* 点遮罩空白处也能关，降低跳出率 */
    overlay.addEventListener("click", function (ev) {
      if (ev.target === overlay) {
        shutdown();
      }
    }, false);

    DOC.addEventListener("keydown", onKey, false);

    overlay.addEventListener("click", function (ev) {
      var t = ev.target;
      if (t && (t.className === "popup-link" || t.className === "popup-image" || t.className === "popup-title" ||
          t.className === "popup-shop-btn")) {
        /* 站外跳转，本站不做拦截，仅关闭遮罩保持浏览体验 */
        setTimeout(shutdown, 120);
      }
    }, false);

    try { closeBtn.focus({ preventScroll: true }); } catch (e2) { /* 忽略 */ }
  }

  /* ---------- 延迟指标小动画（纯展示） ---------- */
  function pulseLatency() {
    var cells = DOC.querySelectorAll("[data-xsjs67-live]");
    if (!cells.length) { return; }
    var base = [];
    for (var i = 0; i < cells.length; i++) {
      base.push(parseFloat(cells[i].getAttribute("data-base")) || 0);
    }
    setInterval(function () {
      for (var j = 0; j < cells.length; j++) {
        var drift = (Math.random() * 3 - 1.5);
        var v = base[j] + drift;
        var el = cells[j];
        if (!el) { continue; }
        var suffix = el.getAttribute("data-suffix") || "";
        el.textContent = (Math.round(v * 10) / 10).toFixed(0) + suffix;
      }
    }, 2600);
  }

  /* ---------- 目录平滑跳转补偿（固定无头栏，无需偏移） ---------- */
  function tocJump() {
    var links = DOC.querySelectorAll('a[href^="#"]');
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function (ev) {
        var id = this.getAttribute("href").slice(1);
        if (!id) { return; }
        var target = DOC.getElementById(id);
        if (!target) { return; }
        ev.preventDefault();
        var top = target.getBoundingClientRect().top + window.pageYOffset - 18;
        window.scrollTo({ top: top, behavior: "smooth" });
        if (history.replaceState) {
          history.replaceState(null, "", "#" + id);
        }
      }, false);
    }
  }

  function boot() {
    mountAd();
    pulseLatency();
    tocJump();
  }

  if (DOC.readyState === "loading") {
    DOC.addEventListener("DOMContentLoaded", boot, false);
  } else {
    boot();
  }
})();
