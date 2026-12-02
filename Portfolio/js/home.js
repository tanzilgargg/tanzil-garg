/* Homepage: hero wordmark, selected work, practice index, playground teaser. */
(function () {
  var projects = T.projects();
  var featured = projects.filter(function (p) { return p.featured; });

  /* ---------- Selected work: each feature composed differently ---------- */
  var variants = ["a", "b", "c", "d"];
  document.getElementById("work-count").textContent = T.pad(featured.length) + "/" + T.pad(projects.length);
  document.getElementById("featured").innerHTML = featured.map(function (p, i) {
    var v = variants[i % variants.length], url = "project.html?p=" + p.slug;
    return '<article class="feature feature--' + v + ' grid" aria-labelledby="f-' + p.slug + '">' +
      '<a href="' + url + '" class="feature__media" data-cursor="View" data-reveal="clip" tabindex="-1" aria-hidden="true">' + T.cover(p.card || p.cover, p.slug) + "</a>" +
      '<div class="feature__meta" data-reveal>' +
      '<div class="feature__top mono muted"><span>(' + T.pad(i + 1) + "/" + T.pad(featured.length) + ")</span><span>" + T.cats(p, true) + "</span><span>" + p.year + "</span></div>" +
      '<h3 id="f-' + p.slug + '" class="feature__title"><a href="' + url + '">' + T.esc(p.title) + "</a></h3>" +
      '<div style="display:grid;gap:1.25rem"><p class="feature__summary">' + T.esc(p.summary) + "</p>" +
      '<a href="' + url + '" class="u-link mono" aria-label="View project: ' + T.esc(p.title) + '">View project ' + T.icon.arrow + "</a></div>" +
      "</div></article>";
  }).join("");

  /* ---------- Practice: categories as an index ---------- */
  document.getElementById("practice-count").textContent = "(" + T.pad(CATEGORIES.length) + " fields)";
  document.getElementById("practice").innerHTML = CATEGORIES.map(function (c, i) {
    var n = projects.filter(function (p) { return p.categories.indexOf(c.slug) > -1; }).length;
    return '<li data-reveal style="--d:' + i + '"><a href="work.html?c=' + c.slug + '"' + (n ? "" : ' aria-disabled="true" tabindex="-1"') + ">" +
      '<span class="mono muted">' + T.pad(i + 1) + "</span>" +
      '<span class="practice__label">' + T.esc(c.label) + ' <sup class="mono muted">' + T.pad(n) + "</sup></span>" +
      '<span class="practice__blurb">' + T.esc(c.blurb) + "</span>" + T.icon.arrow.replace('width="14" height="14"', "") + "</a></li>";
  }).join("");

  document.getElementById("exp-count").textContent = T.experiments().length;
  SKETCH.mount(document.getElementById("teaser"), "pressure");
  SKETCH.field(document.querySelector(".hero__field"));

  /* ---------- Hero: letters get heavier near the pointer ---------- */
  var mark = document.querySelector(".hero__mark");
  var cells = Array.prototype.slice.call(mark.querySelectorAll(".ch"));
  var inners = cells.map(function (c) { return c.firstElementChild; });

  function fit() {
    inners.forEach(function (s) { s.style.fontVariationSettings = '"wght" 700'; });
    cells.forEach(function (c) { c.style.width = "auto"; });
    mark.style.fontSize = "100px";
    var widths = cells.map(function (c) { return c.getBoundingClientRect().width / 100; });
    var total = widths.reduce(function (a, b) { return a + b; }, 0);
    var parent = mark.parentElement, ps = getComputedStyle(parent);
    var avail = parent.clientWidth - parseFloat(ps.paddingLeft) - parseFloat(ps.paddingRight);
    mark.style.fontSize = Math.min((avail * 0.995) / total, innerHeight * 0.42) + "px";
    cells.forEach(function (c, i) { c.style.width = widths[i] + "em"; });
    inners.forEach(function (s) { s.style.fontVariationSettings = ""; });
  }

  var px = -1, last = 0, cur = cells.map(function () { return 500; });
  window.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse") return;
    px = e.clientX; last = performance.now();
  }, { passive: true });
  function loop(t) {
    var rect = mark.getBoundingClientRect();
    if (rect.bottom > 0) {
      var focus = px < 0 || t - last > 3000 ? rect.left + rect.width * (0.5 + 0.5 * Math.sin(t * 0.0006)) : px;
      cells.forEach(function (c, i) {
        var r = c.getBoundingClientRect();
        var d = Math.abs(r.left + r.width / 2 - focus) / rect.width;
        cur[i] += (300 + 400 * Math.exp(-(d * d) / 0.018) - cur[i]) * 0.09;
        c.style.setProperty("--w", cur[i].toFixed(1));
      });
    }
    requestAnimationFrame(loop);
  }
  function start() {
    fit();
    if (!T.reduce) requestAnimationFrame(loop);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start); else start();
  new ResizeObserver(fit).observe(mark.parentElement);

  T.ready();
})();
