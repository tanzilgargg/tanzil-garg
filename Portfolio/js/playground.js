/* Playground: a lab bench — pick an experiment, it runs live on the stage. */
(function () {
  var list = T.experiments();
  var active = list[0] && list[0].slug;
  document.getElementById("count").textContent = T.pad(list.length);
  var stage = document.getElementById("stage-screen");
  var bar = document.getElementById("stage-bar");
  var ul = document.getElementById("lab-list");

  function mountInto(el, e) {
    if (e.demo) SKETCH.mount(el, e.demo);
    else if (e.visual) el.innerHTML = T.cover(e.visual, e.slug, "4 / 3");
  }

  function render() {
    var cur = list.filter(function (e) { return e.slug === active; })[0];
    var mobile = window.matchMedia("(max-width: 900px)").matches;
    ul.innerHTML = list.map(function (e, i) {
      var on = e.slug === active;
      return '<li class="lab__item' + (on ? " is-active" : "") + '"><h3>' +
        '<button type="button" class="lab__btn" data-slug="' + e.slug + '" aria-expanded="' + on + '" aria-controls="lab-' + e.slug + '">' +
        '<span class="mono muted">' + T.pad(i + 1) + '</span><span class="lab__title">' + T.esc(e.title) + "</span>" +
        '<span class="tag">' + (e.status === "Live" ? '<span class="status-dot" aria-hidden="true"></span>' : "") + e.status + "</span></button></h3>" +
        '<div class="lab__detail" id="lab-' + e.slug + '"><div><div class="lab__detail-inner">' +
        (on && mobile ? '<div class="lab__inline-stage"><div class="lab__screen" id="inline-screen"></div></div>' : "") +
        '<p class="mono muted">' + T.esc(e.kind) + " · " + e.year + "</p><p>" + T.esc(e.description) + "</p>" +
        (e.notes ? '<ul class="lab__notes">' + e.notes.map(function (n) { return "<li>" + T.esc(n) + "</li>"; }).join("") + "</ul>" : "") +
        '<div style="display:flex;gap:1.25rem;flex-wrap:wrap"><a href="experiment.html?e=' + e.slug + '" class="u-link mono"' + (on ? "" : ' tabindex="-1"') + ">Full screen ↗</a>" +
        (e.links || []).map(function (l) { return '<a href="' + l.href + '" class="u-link mono"' + T.ext + (on ? "" : ' tabindex="-1"') + ">" + T.esc(l.label) + " ↗</a>"; }).join("") +
        "</div></div></div></div></li>";
    }).join("");
    if (mobile) { stage.innerHTML = ""; mountInto(document.getElementById("inline-screen"), cur); }
    else mountInto(stage, cur);
    bar.innerHTML = '<span class="muted">' + T.esc(cur.title) + " — " + T.esc(cur.kind) + '</span><a href="experiment.html?e=' + cur.slug + '" class="u-link">Open ' + T.icon.expand + "</a>";
  }

  ul.addEventListener("click", function (e) {
    var b = e.target.closest("[data-slug]");
    if (!b || b.getAttribute("data-slug") === active) return;
    active = b.getAttribute("data-slug");
    render();
    var nb = ul.querySelector('[data-slug="' + active + '"]');
    if (nb) nb.focus();
  });
  var wasMobile = window.matchMedia("(max-width: 900px)").matches;
  window.addEventListener("resize", function () {
    var m = window.matchMedia("(max-width: 900px)").matches;
    if (m !== wasMobile) { wasMobile = m; render(); }
  });

  if (list.length) render();
  T.ready();
})();
