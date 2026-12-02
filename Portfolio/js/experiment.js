/* Single experiment page: ?e=slug */
(function () {
  var list = T.experiments();
  var slug = new URLSearchParams(location.search).get("e");
  var i = list.findIndex(function (e) { return e.slug === slug; });
  var root = document.getElementById("experiment");
  if (i === -1) {
    root.innerHTML = '<section class="not-found wrap"><p class="mono muted">(Error 404)</p><h1 class="not-found__code">Lost<span>.</span></h1><div><a href="playground.html" class="btn btn--solid">Back to the playground ' + T.icon.arrow + "</a></div></section>";
    T.ready();
    return;
  }
  var e = list[i], next = list[(i + 1) % list.length];
  document.title = e.title + " · Playground — TANZIL.";
  root.innerHTML =
    '<header class="p-hero wrap" style="padding-bottom:2rem">' +
    '<div class="p-crumbs mono"><a href="playground.html" class="u-link">' + T.icon.left + ' Playground</a><span class="muted">Experiment ' + T.pad(i + 1) + "/" + T.pad(list.length) + "</span></div>" +
    '<h1 class="p-title">' + T.split(e.title) + "</h1>" +
    '<div class="p-meta grid">' +
    '<div><span class="mono muted">Kind</span><span>' + T.esc(e.kind) + "</span></div>" +
    '<div><span class="mono muted">Year</span><span>' + e.year + "</span></div>" +
    '<div><span class="mono muted">Status</span><span><span class="status-dot" aria-hidden="true"></span> ' + e.status + "</span></div>" +
    '<div><span class="mono muted">Tags</span><span class="p-tags">' + e.tags.map(function (t) { return '<span class="tag">' + T.esc(t) + "</span>"; }).join("") + "</span></div></div></header>" +
    (e.demo ? '<div class="sketch-full" style="position:relative" data-cursor="Play"><div id="sketch" style="position:absolute;inset:0"></div>' +
      (e.notes ? '<p class="sketch-hint mono muted">' + T.esc(e.notes[e.notes.length - 1]) + "</p>" : "") + "</div>"
      : e.images ? '<div class="wrap"><div class="block-gallery block-gallery--trio">' + e.images.map(function (v) {
          return '<figure><a href="' + T.esc(v.image) + '" class="gallery-link" target="_blank" rel="noopener">' + T.cover(v, e.slug, "auto") + "</a></figure>";
        }).join("") + "</div></div>"
      : e.visual ? '<div class="wrap"><a href="' + T.esc(e.visual.image || "") + '" class="gallery-link" target="_blank" rel="noopener">' + T.cover(e.visual, e.slug, "auto", true) + "</a></div>" : "") +
    '<div class="wrap"><section class="block grid block--flush"><div class="block__kicker mono muted"><span class="accent">01</span><span>Notes</span></div>' +
    '<div class="block__body"><p class="h-m" style="color:var(--ivory)">' + T.esc(e.description) + "</p>" +
    (e.notes ? '<ul class="lab__notes">' + e.notes.map(function (n) { return "<li>" + T.esc(n) + "</li>"; }).join("") + "</ul>" : "") +
    (e.links ? '<div class="p-links">' + e.links.map(function (l) { return '<a href="' + l.href + '" class="btn"' + T.ext + ">" + T.esc(l.label) + " ↗</a>"; }).join("") + "</div>" : "") +
    "</div></section></div>" +
    '<nav class="p-pager wrap mono" aria-label="More experiments"><a href="playground.html" class="u-link">' + T.icon.left + " All experiments</a>" +
    (list.length > 1 ? '<a href="experiment.html?e=' + next.slug + '" class="u-link">' + T.esc(next.title) + " " + T.icon.right + "</a>" : "") + "</nav>";
  if (e.demo) SKETCH.mount(document.getElementById("sketch"), e.demo, true);
  T.ready();
})();
