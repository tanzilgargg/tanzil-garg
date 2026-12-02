/* About page — content comes from ABOUT in data.js */
(function () {
  var A = ABOUT;
  document.getElementById("about-title").innerHTML = T.split(A.headline);
  document.getElementById("portrait").innerHTML = T.cover(A.portrait, "portrait", null, true);
  document.getElementById("intro").innerHTML = A.intro.map(function (p) { return "<p data-reveal>" + T.esc(p) + "</p>"; }).join("");
  document.getElementById("about-links").innerHTML =
    '<a href="' + SITE.cv + '" class="btn btn--solid" download>Download CV ' + T.icon.download + "</a>" +
    SITE.socials.map(function (s) { return '<a href="' + s.href + '" class="btn"' + T.ext + ">" + s.label + " " + T.icon.arrow + "</a>"; }).join("");
  document.getElementById("studies-count").textContent = "(" + T.pad(A.timeline.length) + ")";
  document.getElementById("timeline").innerHTML = A.timeline.map(function (t) {
    return '<li data-reveal><span class="mono muted">' + T.esc(t.short) + "</span><div><h3>" + T.esc(t.title) + "</h3><p>" + T.esc(t.place) + '</p></div><span class="when mono">' + t.when + "</span></li>";
  }).join("");
  var approach = document.getElementById("approach");
  if (T.visible(A.approach)) {
    if (A.approach.todo) approach.classList.add("is-todo");
    approach.querySelector(".cols-3").innerHTML = A.approach.items.map(function (a, i) {
      return '<div class="panel" data-reveal style="--d:' + i + '"><span class="mono accent">' + T.pad(i + 1) + "</span><h3>" + T.esc(a.title) + "</h3><p>" + T.esc(a.text) + "</p></div>";
    }).join("");
  } else approach.remove();
  document.getElementById("interests").innerHTML = A.interests.map(function (w) { return "<li>" + T.esc(w) + "</li>"; }).join("");
  document.getElementById("outside").textContent = A.outside;
  document.getElementById("toolkit").innerHTML = A.toolkit.map(function (t) {
    return '<div data-reveal><dt class="mono muted">' + T.esc(t.label) + "</dt><dd>" + T.esc(t.value) + "</dd></div>";
  }).join("");
  T.ready();
})();
