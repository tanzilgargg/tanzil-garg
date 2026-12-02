/* Project page: one template, filled from PROJECTS in data.js by ?p=slug */
(function () {
  var projects = T.projects();
  var slug = new URLSearchParams(location.search).get("p");
  var i = projects.findIndex(function (p) { return p.slug === slug; });
  var root = document.getElementById("project");

  if (i === -1) {
    document.title = "Project not found — TANZIL.";
    root.innerHTML = '<section class="not-found wrap"><p class="mono muted">(Error 404)</p><h1 class="not-found__code">Lost<span>.</span></h1>' +
      '<p class="h-m" style="max-width:28ch">That project doesn\'t exist (anymore).</p><div><a href="work.html" class="btn btn--solid">See all work ' + T.icon.arrow + "</a></div></section>";
    T.ready();
    return;
  }

  var p = projects[i];
  var prev = projects[(i - 1 + projects.length) % projects.length];
  var next = projects[(i + 1) % projects.length];
  document.title = p.title + " — TANZIL.";
  var md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", p.summary);

  var meta =
    '<div><span class="mono muted">Category</span><span>' + T.cats(p) + "</span></div>" +
    '<div><span class="mono muted">Year</span><span>' + p.year + "</span></div>" +
    (p.status ? '<div><span class="mono muted">Status</span><span><span class="status-dot" aria-hidden="true"></span> ' + T.esc(p.status) + "</span></div>" : "") +
    '<div><span class="mono muted">Tags</span><span class="p-tags">' + p.tags.map(function (t) { return '<span class="tag">' + T.esc(t) + "</span>"; }).join("") + "</span></div>";

  var facts = p.facts ? '<dl class="facts grid">' + p.facts.map(function (f) {
    return '<div data-reveal><dt class="mono muted">' + T.esc(f.label) + "</dt><dd>" + T.esc(f.value) + "</dd></div>";
  }).join("") + "</dl>" : "";

  var links = p.links && p.links.length ? '<div class="p-links" style="margin-top:2rem">' + p.links.map(function (l) {
    return '<a href="' + l.href + '" class="btn"' + T.ext + ">" + T.esc(l.label) + " " + T.icon.arrow + '<span class="sr-only">(opens in a new tab)</span></a>';
  }).join("") + "</div>" : "";

  var n = 0;
  var sections = p.sections.filter(T.visible).map(function (s, si) {
    var todo = s.todo ? " is-todo" : "";
    if (s.type === "statement") return '<section class="block grid' + todo + '"><p class="block-statement" data-reveal>“' + T.esc(s.text) + "”</p></section>";
    if (s.type === "gallery") {
      var layout = s.layout || "wide";
      return '<section class="block' + todo + '" aria-label="Gallery"><div class="block-gallery block-gallery--' + layout + '">' + s.items.map(function (v, j) {
        var media = v.image && !v.video
          ? '<a href="' + T.esc(v.image) + '" class="gallery-link" target="_blank" rel="noopener" data-cursor="Open">' + T.cover(v, p.slug, "auto") + "</a>"
          : T.cover(v, p.slug + "-" + si + "-" + j, layout === "wide" ? "16 / 9" : null);
        return '<figure data-reveal style="--d:' + j + '">' + media +
          (v.caption ? '<figcaption class="mono muted">' + T.esc(v.caption) + "</figcaption>" : "") + "</figure>";
      }).join("") + "</div></section>";
    }
    n++;
    var id = "s-" + si;
    var body = s.type === "text"
      ? s.body.map(function (para) { return "<p data-reveal>" + T.esc(para) + "</p>"; }).join("")
      : (s.intro ? "<p data-reveal>" + T.esc(s.intro) + "</p>" : "") + '<ol class="block-list">' + s.items.map(function (it, j) {
          return '<li data-reveal style="--d:' + j + '"><span class="mono muted">' + T.pad(j + 1) + "</span><div><strong>" + T.esc(it.title) + "</strong>" + (it.text ? "<p>" + T.esc(it.text) + "</p>" : "") + "</div></li>";
        }).join("") + "</ol>";
    return '<section class="block grid' + todo + '" aria-labelledby="' + id + '">' +
      '<div class="block__kicker mono muted" data-reveal><span class="accent">' + T.pad(n) + "</span><span>" + T.esc(s.kicker || "") + "</span></div>" +
      '<div class="block__body"><h2 id="' + id + '" class="block__heading" data-reveal>' + T.esc(s.heading) + "</h2>" + body + "</div></section>";
  }).join("");

  var more = projects.length > 1
    ? '<a href="project.html?p=' + next.slug + '" class="next-project wrap" data-cursor="Next"><span class="mono muted">(Next project)</span>' +
      '<span class="next-project__title" style="display:block">' + T.esc(next.title) + "</span>" +
      '<span class="next-project__thumb" aria-hidden="true">' + T.cover(next.cover, next.slug, "4 / 3") + "</span></a>" +
      '<div class="p-pager wrap mono"><a href="project.html?p=' + prev.slug + '" class="u-link">' + T.icon.left + " " + T.esc(prev.title) + "</a>" +
      '<a href="work.html" class="u-link">Back to work</a>' +
      '<a href="project.html?p=' + next.slug + '" class="u-link">' + T.esc(next.title) + " " + T.icon.right + "</a></div>"
    : '<div class="p-pager wrap mono"><a href="work.html" class="u-link">Back to work</a></div>';

  root.innerHTML =
    '<header class="p-hero wrap">' +
    '<div class="p-crumbs mono"><a href="work.html" class="u-link">' + T.icon.left + ' All work</a><span class="muted">Project ' + T.pad(i + 1) + "/" + T.pad(projects.length) + "</span></div>" +
    '<h1 class="p-title">' + T.split(p.title) + "</h1>" +
    '<div class="p-meta grid">' + meta + "</div>" +
    '<div class="grid"><p class="p-lead" data-reveal>' + T.esc(p.intro) + "</p></div></header>" +
    '<div class="p-cover" data-reveal="clip"><div class="parallax-wrap" style="overflow:hidden"><div class="parallax">' + T.cover(p.cover, p.slug, null, true) + "</div></div></div>" +
    '<div class="wrap">' + facts + links + "</div>" +
    '<div class="wrap" style="margin-top:clamp(3rem,6vw,5rem)">' + sections + "</div>" +
    '<nav aria-label="More projects">' + more + "</nav>";

  /* gentle parallax on the cover */
  if (!T.reduce) {
    var wrap = root.querySelector(".parallax-wrap"), inner = root.querySelector(".parallax");
    (function loop() {
      var r = wrap.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) {
        var k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        inner.style.transform = "translate3d(0," + (k * 8).toFixed(2) + "px,0) scale(1.08)";
      }
      requestAnimationFrame(loop);
    })();
  }
  T.ready();
})();
