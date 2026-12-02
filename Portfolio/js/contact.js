/* Contact page: email, links, and a form that works without a server. */
(function () {
  document.getElementById("email").innerHTML =
    '<a href="mailto:' + SITE.email + '" class="big-email u-link" style="font-size:clamp(1.4rem,2.6vw,2.4rem)">' + SITE.email + "</a>" + T.copyButton("muted");
  document.getElementById("socials").innerHTML = SITE.socials.map(function (s) {
    return '<li><a href="' + s.href + '"' + T.ext + ' class="u-link h-m">' + s.label + ' ↗<span class="sr-only">(opens in a new tab)</span></a></li>';
  }).join("");
  document.getElementById("location").textContent = SITE.location;

  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  function setError(name, msg) {
    var input = form.elements[name], err = document.getElementById("err-" + name);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    if (msg) input.setAttribute("aria-describedby", "err-" + name); else input.removeAttribute("aria-describedby");
    err.textContent = msg || "";
    err.hidden = !msg;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.elements.name.value.trim(), email = form.elements.email.value.trim(), message = form.elements.message.value.trim();
    var reason = (form.querySelector('input[name="reason"]:checked') || {}).value || "";
    var errors = {
      name: name ? "" : "Please add your name.",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? "" : "That email doesn't look quite right.",
      message: message.length >= 10 ? "" : "A few more words, please."
    };
    Object.keys(errors).forEach(function (k) { setError(k, errors[k]); });
    var first = Object.keys(errors).filter(function (k) { return errors[k]; })[0];
    if (first) { form.elements[first].focus(); return; }

    if (SITE.formEndpoint) {
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true; status.textContent = "Sending…";
      fetch(SITE.formEndpoint, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
        .then(function (r) { if (!r.ok) throw new Error(); status.textContent = "Thank you — message sent."; form.reset(); })
        .catch(function () { status.textContent = "Something went wrong — please email me directly."; })
        .then(function () { btn.disabled = false; });
      return;
    }
    var subject = (reason ? reason + " — " : "") + "Hello from " + name;
    var body = message + "\n\n— " + name + " (" + email + ")";
    location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    status.textContent = "Your email app should open with the message ready.";
  });
  T.ready();
})();
