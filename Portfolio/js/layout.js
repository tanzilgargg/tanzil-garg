/* =====================================================================
   TANZIL. — shared layout + interactions (every page loads this)
   Nav, mobile menu, footer, loader, cursor, smooth scroll, reveals, clocks.
   ===================================================================== */
(function () {
  var html = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var page = document.body.getAttribute("data-page") || "";
  var params = new URLSearchParams(location.search);
  var showDrafts = params.has("drafts");

  /* ---------- helpers (shared with page scripts via window.T) ---------- */
  var T = (window.T = {});
  T.reduce = reduce;
  T.showDrafts = showDrafts;
  T.pad = function (n) { return String(n).padStart(2, "0"); };
  T.esc = function (s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  T.icon = {
    arrow: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 7h10v10"/><path d="M7 17 17 7"/></svg>',
    right: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>',
    left: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 19-7-7 7-7"/><path d="M19 12H5"/></svg>',
    up: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 7-7 7 7"/><path d="M12 19V5"/></svg>',
    download: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3"/><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/></svg>',
    copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    check: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>',
    list: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 6h.01M3 12h.01M3 18h.01M8 6h13M8 12h13M8 18h13"/></svg>',
    grid: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>',
    expand: '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>'
  };

  T.catLabel = function (slug, short) {
    var c = CATEGORIES.filter(function (x) { return x.slug === slug; })[0];
    return c ? (short ? c.short || c.label : c.label) : slug;
  };
  T.cats = function (p, short) {
    return p.categories.map(function (c) { return T.catLabel(c, short); }).join(short ? " · " : ", ");
  };
  T.projects = function () {
    return PROJECTS.filter(function (p) { return showDrafts || !p.draft; }).sort(function (a, b) { return a.order - b.order; });
  };
  T.experiments = function () {
    return EXPERIMENTS.filter(function (e) { return showDrafts || !e.draft; }).sort(function (a, b) { return a.order - b.order; });
  };
  T.visible = function (item) { return showDrafts || !item.todo; };

  /** Image → video → generative art. */
  T.cover = function (v, seed, ratio, eager) {
    var natural = ratio === "auto";
    var style = ratio && !natural ? ' style="--ar:' + ratio + '"' : "";
    var inner;
    if (v.video) inner = '<video src="' + T.esc(v.video) + '"' + (v.image ? ' poster="' + T.esc(v.image) + '"' : "") + ' muted loop playsinline autoplay aria-label="' + T.esc(v.alt) + '"></video>';
    else if (v.image) inner = '<img src="' + T.esc(v.image) + '" alt="' + T.esc(v.alt) + '"' + (eager ? "" : ' loading="lazy"') + ' decoding="async">';
    else inner = ART(v.art, seed, v.alt);
    return '<div class="cover' + (natural ? " cover--natural" : "") + '"' + style + ">" + inner + "</div>";
  };

  /** Word-by-word reveal. *words* become serif italic. */
  T.split = function (text) {
    var words = text.split(" "), italic = false, out = '<span class="sr-only">' + T.esc(text.replace(/\*/g, "")) + "</span>";
    words.forEach(function (raw, i) {
      var starts = raw.charAt(0) === "*", ends = raw.replace(/[.,!?;:]+$/, "").slice(-1) === "*";
      if (starts) italic = true;
      var w = T.esc(raw.replace(/\*/g, ""));
      if (italic) w = "<em>" + w + "</em>";
      if (ends) italic = false;
      out += '<span class="w" aria-hidden="true"><span style="--i:' + i + '">' + w + "</span></span>" + (i < words.length - 1 ? " " : "");
    });
    return '<span class="split" data-reveal>' + out + "</span>";
  };

  T.copyButton = function (cls) {
    return '<button type="button" class="copy-btn mono ' + (cls || "") + '" data-copy="' + T.esc(SITE.email) + '">' + T.icon.copy + " <span>Copy email</span></button>";
  };

  var ext = ' target="_blank" rel="noopener noreferrer"';

  // <h1 data-split="Some *italic* words"></h1> → animated word reveal
  document.querySelectorAll("[data-split]").forEach(function (el) {
    el.innerHTML = T.split(el.getAttribute("data-split"));
  });
  T.ext = ext;

  /* ---------- loader (first visit per session) ---------- */
  if (!html.classList.contains("seen") && !reduce) {
    var loader = document.createElement("div");
    loader.className = "loader";
    loader.setAttribute("aria-hidden", "true");
    loader.innerHTML = '<span class="loader__mark">' + SITE.wordmark + '<span>.</span></span><span class="loader__count"></span>';
    document.body.prepend(loader);
    setTimeout(function () { try { sessionStorage.setItem("tz-seen", "1"); } catch (e) {} }, 1200);
    setTimeout(function () { html.classList.add("ready"); loader.remove(); }, 3600);
  }

  /* ---------- page entrance ---------- */
  var main = document.getElementById("main");
  var curtain = document.createElement("div");
  curtain.className = "curtain";
  curtain.setAttribute("aria-hidden", "true");
  document.body.appendChild(curtain);
  setTimeout(function () { curtain.remove(); }, 1200);
  if (main) main.classList.add("page");

  /* ---------- header + mobile menu ---------- */
  var navLinks = NAV.map(function (n, i) {
    return '<a href="' + n.href + '" class="nav__link"' + (n.page === page ? ' aria-current="page"' : "") + ">" + n.label + "<sup>" + T.pad(i + 1) + "</sup></a>";
  }).join("");
  var menuLinks = [{ href: "index.html", label: "Home", page: "home" }].concat(NAV).map(function (n, i) {
    return '<li><a href="' + n.href + '" tabindex="-1" style="--i:' + i + '"' + (n.page === page ? ' aria-current="page"' : "") + ">" + n.label + '<span class="mono muted">' + T.pad(i) + "</span></a></li>";
  }).join("");
  var socials = SITE.socials.map(function (s) {
    return '<a class="mono muted" href="' + s.href + '"' + ext + ' tabindex="-1">' + s.label + " ↗</a>";
  }).join("");

  var header = document.createElement("div");
  header.innerHTML =
    '<header class="nav">' +
    '<a href="index.html" class="wordmark" aria-label="TANZIL. — home">' + SITE.wordmark + '<span class="dot">.</span></a>' +
    '<nav aria-label="Primary" class="nav__links">' + navLinks + "</nav>" +
    '<div class="nav__meta"><span class="mono nav__clock">LON <time data-clock="Europe/London">--:--</time></span>' +
    '<button class="nav__menu-btn" aria-expanded="false" aria-controls="mobile-menu"><span class="label">Menu</span><span class="burger" aria-hidden="true"></span></button></div>' +
    "</header>" +
    '<div id="mobile-menu" class="menu" aria-hidden="true" data-lenis-prevent>' +
    '<nav aria-label="Mobile"><ul class="menu__links">' + menuLinks + "</ul></nav>" +
    '<div class="menu__foot"><a class="mono" href="mailto:' + SITE.email + '" tabindex="-1">' + SITE.email + '</a><div style="display:flex;gap:1.25rem;flex-wrap:wrap">' + socials + "</div></div>" +
    "</div>";
  var skip = document.querySelector(".skip");
  (skip ? skip.after.bind(skip) : document.body.prepend.bind(document.body)).apply(null, Array.prototype.slice.call(header.childNodes));

  var navEl = document.querySelector(".nav");
  var btn = document.querySelector(".nav__menu-btn");
  var menu = document.getElementById("mobile-menu");
  var footerEl; // set below
  function setMenu(open) {
    btn.setAttribute("aria-expanded", open);
    btn.querySelector(".label").textContent = open ? "Close" : "Menu";
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", !open);
    menu.querySelectorAll("a").forEach(function (a) { a.tabIndex = open ? 0 : -1; });
    document.body.style.overflow = open ? "hidden" : "";
    [main, footerEl].forEach(function (el) { if (el) open ? el.setAttribute("inert", "") : el.removeAttribute("inert"); });
    if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
    if (open) setTimeout(function () { var a = menu.querySelector("a"); if (a) a.focus(); }, 50);
  }
  btn.addEventListener("click", function () { setMenu(btn.getAttribute("aria-expanded") !== "true"); });
  window.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); btn.focus(); }
  });

  // hide header on scroll down, show on scroll up
  var lastY = window.scrollY;
  window.addEventListener("scroll", function () {
    var y = window.scrollY;
    if (y > 160 && y > lastY + 2) navEl.classList.add("is-hidden");
    else if (y < lastY - 2) navEl.classList.remove("is-hidden");
    lastY = y;
  }, { passive: true });

  /* ---------- footer ---------- */
  var footer = document.createElement("footer");
  footer.className = "footer";
  var cta = page === "contact" ? "" :
    '<section class="cta wrap" aria-labelledby="cta-title">' +
    '<p class="mono muted" style="margin-bottom:1.5rem">(Say hello)</p>' +
    '<h2 id="cta-title" class="cta__title">' + T.split("Got a curious *idea?*") + "</h2>" +
    '<div class="cta__row"><div style="display:grid;gap:.5rem">' +
    '<a href="mailto:' + SITE.email + '" class="big-email u-link" data-cursor="Email">' + SITE.email + "</a>" + T.copyButton("muted") + "</div>" +
    '<a href="contact.html" class="btn">Start a conversation ' + T.icon.arrow + "</a></div></section>";
  var idx = [{ href: "index.html", label: "Home" }].concat(NAV).map(function (n, i) {
    return '<li><a href="' + n.href + '"><span class="mono muted">' + T.pad(i + 1) + "</span> " + n.label + "</a></li>";
  }).join("");
  var soc = SITE.socials.map(function (s) {
    return '<li><a href="' + s.href + '"' + ext + ">" + s.label + ' <span class="muted" aria-hidden="true">↗</span><span class="sr-only">(opens in a new tab)</span></a></li>';
  }).join("") + '<li><a href="mailto:' + SITE.email + '">Email</a></li>';
  var clocks = SITE.clocks.map(function (c) {
    return '<div class="clock"><span>' + c.city + '</span><time data-clock="' + c.tz + '">--:--</time></div>';
  }).join("");
  footer.innerHTML = cta +
    '<div class="footer__grid grid wrap">' +
    '<div class="footer__col"><p class="mono muted">(TANZIL.)</p><p style="max-width:30ch">' + SITE.tagline + '</p><a href="' + SITE.cv + '" class="u-link mono" download>Download CV ↓</a></div>' +
    '<div class="footer__col"><p class="mono muted">Index</p><ul>' + idx + "</ul></div>" +
    '<div class="footer__col"><p class="mono muted">Elsewhere</p><ul>' + soc + "</ul></div>" +
    '<div class="footer__col"><p class="mono muted">Local time</p><div>' + clocks + "</div></div></div>" +
    '<div class="footer__base wrap"><p class="mono muted">© ' + new Date().getFullYear() + " " + SITE.fullName + '</p><button type="button" class="mono back-top">Back to top ' + T.icon.up + "</button></div>" +
    '<div class="footer__giant" aria-hidden="true">' + SITE.wordmark + "<span>.</span></div>";
  document.body.appendChild(footer);
  footerEl = footer;
  footer.querySelector(".back-top").addEventListener("click", function () {
    if (window.__lenis) window.__lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.querySelector(".wordmark").focus({ preventScroll: true });
  });

  /* ---------- clocks ---------- */
  function tick() {
    document.querySelectorAll("[data-clock]").forEach(function (el) {
      try {
        el.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: el.getAttribute("data-clock") }).format(new Date());
      } catch (e) {}
    });
  }
  tick();
  setInterval(tick, 15000);

  /* ---------- copy email (delegated) ---------- */
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-copy]");
    if (!b) return;
    var email = b.getAttribute("data-copy");
    var done = function () {
      b.innerHTML = T.icon.check + " <span>Copied</span>";
      setTimeout(function () { b.innerHTML = T.icon.copy + " <span>Copy email</span>"; }, 2000);
    };
    if (navigator.clipboard) navigator.clipboard.writeText(email).then(done, function () { location.href = "mailto:" + email; });
    else location.href = "mailto:" + email;
  });

  /* ---------- smooth scroll ---------- */
  if (!reduce && window.Lenis) {
    window.__lenis = new Lenis({ duration: 1.15, anchors: { offset: -80 }, autoRaf: true });
  }

  /* ---------- reveal on scroll ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }) : null;
  T.observe = function () {
    document.querySelectorAll("[data-reveal]:not(.is-in)").forEach(function (el) {
      if (io) io.observe(el); else el.classList.add("is-in");
    });
  };

  /* ---------- custom cursor ---------- */
  T.initCursor = function () {
    if (reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    html.classList.add("has-cursor");
    var el = document.createElement("div");
    el.className = "cursor is-hidden";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = '<div class="cursor__ring"><span class="cursor__label"></span></div><div class="cursor__dot"></div>';
    document.body.appendChild(el);
    var ring = el.querySelector(".cursor__ring"), dot = el.querySelector(".cursor__dot"), label = el.querySelector(".cursor__label");
    var x = -100, y = -100, rx = -100, ry = -100;
    window.addEventListener("pointermove", function (e) {
      x = e.clientX; y = e.clientY;
      el.classList.remove("is-hidden");
      var t = e.target.closest ? e.target.closest("a, button, [data-cursor], label, summary, input, textarea, canvas[tabindex]") : null;
      var txt = t ? t.getAttribute("data-cursor") || "" : "";
      el.classList.toggle("has-label", !!txt);
      el.classList.toggle("is-link", !!t && !txt && !t.matches("input, textarea"));
      if (txt) label.textContent = txt;
    }, { passive: true });
    html.addEventListener("pointerleave", function () { el.classList.add("is-hidden"); });
    window.addEventListener("pointerdown", function () { el.classList.add("is-down"); });
    window.addEventListener("pointerup", function () { el.classList.remove("is-down"); });
    (function loop() {
      rx += (x - rx) * 0.18; ry += (y - ry) * 0.18;
      dot.style.transform = "translate3d(" + x + "px," + y + "px,0)";
      ring.style.transform = "translate3d(" + rx + "px," + ry + "px,0)";
      requestAnimationFrame(loop);
    })();
  };

  /* Page scripts call T.ready() after rendering their content. */
  T.ready = function () {
    T.observe();
    T.initCursor();
    if (location.hash) {
      var target = document.querySelector(location.hash);
      if (target) setTimeout(function () { target.scrollIntoView(); }, 50);
    }
  };
  T.observe();
})();
