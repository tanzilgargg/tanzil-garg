/* Work index: category filters, index / gallery views, hover preview. */
(function () {
  var projects = T.projects();
  var q = new URLSearchParams(location.search);
  var state = {
    cat: CATEGORIES.some(function (c) { return c.slug === q.get("c"); }) ? q.get("c") : "all",
    view: q.get("view") === "gallery" ? "gallery" : "index"
  };
  var filtersEl = document.getElementById("filters");
  var listEl = document.getElementById("list");
  var liveEl = document.getElementById("live");
  var preview = document.getElementById("preview");
  var hovered = null;

  document.getElementById("count").textContent = T.pad(projects.length);

  function count(slug) {
    return projects.filter(function (p) { return p.categories.indexOf(slug) > -1; }).length;
  }

  function renderFilters() {
    filtersEl.innerHTML =
      '<button type="button" class="chip" data-cat="all" aria-pressed="' + (state.cat === "all") + '">All <sup>' + T.pad(projects.length) + "</sup></button>" +
      CATEGORIES.map(function (c) {
        var n = count(c.slug);
        return '<button type="button" class="chip" data-cat="' + c.slug + '" title="' + T.esc(c.label) + '" aria-pressed="' + (state.cat === c.slug) + '"' + (n ? "" : " disabled") + ">" +
          T.esc(c.short || c.label) + " <sup>" + T.pad(n) + "</sup></button>";
      }).join("");
    document.querySelectorAll("[data-view]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-view") === state.view);
    });
  }

  function renderList() {
    var list = state.cat === "all" ? projects : projects.filter(function (p) { return p.categories.indexOf(state.cat) > -1; });
    liveEl.textContent = (state.cat === "all" ? "All work" : T.catLabel(state.cat)) + ": " + list.length + " project" + (list.length === 1 ? "" : "s");
    if (!list.length) { listEl.innerHTML = '<p class="empty muted">Nothing here yet — check back soon.</p>'; return; }
    if (state.view === "index") {
      listEl.innerHTML = '<ul class="index-list">' + list.map(function (p, i) {
        return '<li class="index-row" style="--i:' + i + '"><a href="project.html?p=' + p.slug + '" data-slug="' + p.slug + '" data-cursor="View">' +
          '<span class="index-row__no mono muted">' + T.pad(i + 1) + "</span>" +
          '<span class="index-row__thumb" aria-hidden="true">' + T.cover(p.cover, p.slug, "16 / 9") + "</span>" +
          '<span class="index-row__title">' + T.esc(p.title) + "</span>" +
          '<span class="index-row__cats mono muted">' + T.cats(p, true) + "</span>" +
          '<span class="index-row__status mono muted">' + T.esc(p.status || "") + "</span>" +
          '<span class="index-row__year mono">' + p.year + "</span></a></li>";
      }).join("") + "</ul>";
    } else {
      listEl.innerHTML = '<ul class="gallery-grid">' + list.map(function (p, i) {
        return '<li class="card" style="--i:' + i + '"><a href="project.html?p=' + p.slug + '" data-cursor="View">' +
          T.cover(p.cover, p.slug) +
          '<span class="card__meta mono muted"><span>' + T.cats(p, true) + "</span><span>" + p.year + "</span></span>" +
          '<span class="card__title">' + T.esc(p.title) + "</span>" +
          '<span class="card__summary">' + T.esc(p.summary) + "</span></a></li>";
      }).join("") + "</ul>";
    }
  }

  function sync() {
    var p = new URLSearchParams();
    if (state.cat !== "all") p.set("c", state.cat);
    if (state.view !== "index") p.set("view", state.view);
    var s = p.toString();
    history.replaceState(null, "", s ? "?" + s : location.pathname);
  }

  document.querySelector(".toolbar").addEventListener("click", function (e) {
    var chip = e.target.closest("[data-cat]"), view = e.target.closest("[data-view]");
    if (chip && !chip.disabled) state.cat = chip.getAttribute("data-cat");
    else if (view) state.view = view.getAttribute("data-view");
    else return;
    renderFilters(); renderList(); sync();
  });

  /* hover preview that follows the pointer (mouse only, hidden by CSS on touch) */
  listEl.addEventListener("pointerover", function (e) {
    var a = e.target.closest("[data-slug]");
    if (!a || state.view !== "index") return;
    var slug = a.getAttribute("data-slug");
    if (slug !== hovered) {
      hovered = slug;
      var p = projects.filter(function (x) { return x.slug === slug; })[0];
      preview.querySelector(".preview__inner").innerHTML = T.cover(p.cover, p.slug, "4 / 3");
    }
    preview.classList.add("is-on");
  });
  listEl.addEventListener("pointerleave", function () { preview.classList.remove("is-on"); hovered = null; });
  listEl.addEventListener("focusin", function () { preview.classList.remove("is-on"); });
  var x = 0, y = 0, cx = 0, cy = 0;
  window.addEventListener("pointermove", function (e) { x = e.clientX; y = e.clientY; }, { passive: true });
  (function loop() {
    cx += (x - cx) * 0.14; cy += (y - cy) * 0.14;
    preview.style.transform = "translate3d(" + cx + "px," + cy + "px,0)";
    requestAnimationFrame(loop);
  })();

  renderFilters();
  renderList();
  T.ready();
})();
