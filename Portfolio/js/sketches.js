/* =====================================================================
   Live sketches for the homepage and playground.
   SKETCH.mount(element, "field" | "pressure" | "orbit" | "stack", full)
   ===================================================================== */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var MONO = "'JetBrains Mono Variable', monospace";
  var SANS = "'Space Grotesk Variable', sans-serif";

  /** Canvas helper: DPR sizing, pointer state, pause offscreen, still frame for reduced motion. */
  function canvasLoop(canvas, draw, opts) {
    opts = opts || {};
    var ctx = canvas.getContext("2d");
    var st = { ctx: ctx, w: 0, h: 0, t: 0, dt: 16, pointer: { x: -1, y: -1, down: false, inside: false } };
    var visible = true, prev = performance.now();
    function resize() {
      var r = canvas.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      st.w = r.width; st.h = r.height;
      canvas.width = Math.round(st.w * dpr); canvas.height = Math.round(st.h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduce) draw(st);
    }
    function pos(e) {
      var r = canvas.getBoundingClientRect();
      st.pointer.x = e.clientX - r.left; st.pointer.y = e.clientY - r.top;
    }
    canvas.addEventListener("pointermove", function (e) { pos(e); st.pointer.inside = true; });
    canvas.addEventListener("pointerdown", function (e) { pos(e); st.pointer.down = true; if (opts.onDown) opts.onDown(st); if (reduce) draw(st); });
    window.addEventListener("pointerup", function () { st.pointer.down = false; });
    canvas.addEventListener("pointerleave", function () { st.pointer.inside = false; st.pointer.down = false; });
    canvas.addEventListener("keydown", function (e) { if (opts.onKey) opts.onKey(e, st); if (reduce) draw(st); });
    new ResizeObserver(resize).observe(canvas);
    new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(canvas);
    resize();
    if (!reduce) (function loop(t) {
      if (!canvas.isConnected) return; // stop when removed from the page
      st.dt = Math.min(48, t - prev); prev = t; st.t = t;
      if (visible && !document.hidden) draw(st);
      requestAnimationFrame(loop);
    })(performance.now());
    return st;
  }

  /* ---------- Dot Field ---------- */
  function field(canvas, spacing, radius) {
    spacing = spacing || 30; radius = radius || 170;
    var px = -9999, py = -9999, active = false, lastMove = 0, tx = -9999, ty = -9999;
    window.addEventListener("pointermove", function (e) {
      var r = canvas.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top;
      active = px >= 0 && py >= 0 && px <= r.width && py <= r.height;
      lastMove = performance.now();
    }, { passive: true });
    canvasLoop(canvas, function (s) {
      var ctx = s.ctx, w = s.w, h = s.h, t = s.t;
      ctx.clearRect(0, 0, w, h);
      if (!active || t - lastMove > 2500) {
        var ix = w * (0.5 + 0.32 * Math.sin(t * 0.00023)), iy = h * (0.5 + 0.28 * Math.sin(t * 0.00031 + 1));
        tx += (ix - tx) * 0.03; ty += (iy - ty) * 0.03;
      } else { tx += (px - tx) * 0.16; ty += (py - ty) * 0.16; }
      if (tx < -1000) { tx = w / 2; ty = h / 2; }
      var off = (spacing / 2) | 0;
      for (var y = off; y < h; y += spacing) for (var x = off; x < w; x += spacing) {
        var dx = x - tx, dy = y - ty, d = Math.hypot(dx, dy), ox = 0, oy = 0, sc = 1, a = 0.16;
        if (d < radius) {
          var f = 1 - d / radius, e = f * f;
          ox = (dx / (d || 1)) * e * spacing * 0.9; oy = (dy / (d || 1)) * e * spacing * 0.9;
          sc = 1 + e * 1.6; a = 0.16 + e * 0.75;
        }
        ctx.fillStyle = d < radius * 0.55 ? "rgba(166,154,131," + a + ")" : "rgba(233,231,225," + a + ")";
        ctx.beginPath(); ctx.arc(x + ox, y + oy, 1.1 * sc, 0, Math.PI * 2); ctx.fill();
      }
    });
  }

  /* ---------- Type Pressure ---------- */
  function pressure(el, full) {
    var rows = ["PEOPLE", "DESIGN", "TECH"];
    el.className = "pressure" + (full ? " pressure--full" : "");
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", "People, design, tech — letters that respond to the pointer");
    el.innerHTML = rows.map(function (r) {
      return "<div>" + r.split("").map(function (c) { return '<span aria-hidden="true">' + c + "</span>"; }).join("") + "</div>";
    }).join("");
    if (reduce) return;
    var spans = Array.prototype.slice.call(el.querySelectorAll("span")), cur = spans.map(function () { return 300; });
    var px = -1, py = -1, last = 0;
    el.addEventListener("pointermove", function (e) {
      var r = el.getBoundingClientRect(); px = e.clientX - r.left; py = e.clientY - r.top; last = performance.now();
    });
    (function loop(t) {
      if (!el.isConnected) return;
      var r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) {
        var fx = px, fy = py;
        if (px < 0 || t - last > 2500) { fx = r.width * (0.5 + 0.4 * Math.sin(t * 0.0009)); fy = r.height * (0.5 + 0.3 * Math.cos(t * 0.0012)); }
        var reach = Math.max(r.width, r.height) * 0.28;
        spans.forEach(function (s, i) {
          var b = s.getBoundingClientRect();
          var d = Math.hypot(b.left - r.left + b.width / 2 - fx, b.top - r.top + b.height / 2 - fy);
          var k = Math.max(0, 1 - d / reach);
          cur[i] += (300 + 400 * k * k - cur[i]) * 0.15;
          s.style.fontVariationSettings = '"wght" ' + cur[i].toFixed(0);
          s.style.color = k > 0.55 ? "var(--accent)" : "";
        });
      }
      requestAnimationFrame(loop);
    })(0);
  }

  /* ---------- Orbit for Two ---------- */
  function orbit(canvas) {
    var pull = 0, a = 0, b = 2.4;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "Two orbiting dots; press and hold to bring them together");
    canvasLoop(canvas, function (s) {
      var ctx = s.ctx, w = s.w, h = s.h, dt = s.dt;
      pull += ((s.pointer.down ? 1 : 0) - pull) * 0.04;
      a += dt * 0.0011 * (1 - pull * 0.6); b += dt * 0.0008 * (1 - pull * 0.6);
      var cx = w / 2, cy = h / 2, m = Math.min(w, h), r1 = m * (0.38 - pull * 0.3), r2 = m * (0.26 - pull * 0.18);
      var p1 = { x: cx + Math.cos(a) * r1 * 1.25, y: cy + Math.sin(a) * r1 * 0.7 };
      var p2 = { x: cx + Math.cos(-b) * r2, y: cy + Math.sin(-b) * r2 * 1.1 };
      ctx.fillStyle = reduce ? "#090909" : "rgba(9,9,9,0.22)"; ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(233,231,225,0.08)";
      for (var i = 1; i < 5; i++) { ctx.beginPath(); ctx.arc(cx, cy, (m * i) / 9, 0, Math.PI * 2); ctx.stroke(); }
      var d = Math.hypot(p1.x - p2.x, p1.y - p2.y);
      ctx.setLineDash([2, 6]); ctx.strokeStyle = "rgba(166,154,131," + Math.max(0.15, 1 - d / m) + ")";
      ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = "#E9E7E1"; ctx.beginPath(); ctx.arc(p1.x, p1.y, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#A69A83"; ctx.beginPath(); ctx.arc(p2.x, p2.y, 9, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#8F8C85"; ctx.font = "11px " + MONO;
      ctx.fillText("DISTANCE " + String(Math.round(d)).padStart(4, "0"), 16, h - 16);
    });
  }

  /* ---------- Stack ---------- */
  function stack(canvas) {
    var COLORS = ["#A69A83", "#E9E7E1", "#6F6556", "#8E5B45", "#5D6B5A", "#4A5566"];
    var g = { blocks: [], mx: 0, dir: 1, mw: 0, over: false, best: 0, init: false, cam: 0 };
    canvas.tabIndex = 0;
    canvas.setAttribute("aria-label", "Stack: a timing game. Press Space or tap to drop the block.");
    canvas.setAttribute("data-cursor", "Drop");
    function reset(w) {
      var bw = Math.min(260, w * 0.45);
      g.blocks = [{ x: w / 2 - bw / 2, w: bw, c: COLORS[0] }]; g.mw = bw; g.mx = 0; g.dir = 1; g.over = false; g.init = true; g.cam = 0;
    }
    function drop(s) {
      if (g.over) return reset(s.w);
      var top = g.blocks[g.blocks.length - 1];
      var l = Math.max(top.x, g.mx), r = Math.min(top.x + top.w, g.mx + g.mw);
      if (r - l <= 2) { g.over = true; g.best = Math.max(g.best, g.blocks.length - 1); return; }
      g.blocks.push({ x: l, w: r - l, c: COLORS[g.blocks.length % COLORS.length] });
      g.mw = r - l; g.mx = g.dir > 0 ? 0 : s.w - g.mw;
    }
    canvasLoop(canvas, function (s) {
      var ctx = s.ctx, w = s.w, h = s.h;
      if (!g.init) reset(w);
      var bh = Math.max(18, h / 18);
      if (!g.over && !reduce) {
        g.mx += g.dir * s.dt * (0.18 + g.blocks.length * 0.012) * (w / 600);
        if (g.mx + g.mw > w) { g.mx = w - g.mw; g.dir = -1; }
        if (g.mx < 0) { g.mx = 0; g.dir = 1; }
      }
      g.cam += (Math.max(0, g.blocks.length * bh - h * 0.55) - g.cam) * (reduce ? 1 : 0.1);
      ctx.fillStyle = "#090909"; ctx.fillRect(0, 0, w, h);
      var base = h - 24 + g.cam;
      g.blocks.forEach(function (b, i) { ctx.fillStyle = b.c; ctx.fillRect(b.x, base - (i + 1) * bh, b.w, bh - 3); });
      if (!g.over) { ctx.fillStyle = COLORS[g.blocks.length % COLORS.length]; ctx.fillRect(g.mx, base - (g.blocks.length + 1) * bh, g.mw, bh - 3); }
      ctx.fillStyle = "#8F8C85"; ctx.font = "11px " + MONO;
      ctx.fillText("HEIGHT " + String(g.blocks.length - 1).padStart(2, "0") + "   BEST " + String(g.best).padStart(2, "0"), 16, 24);
      if (g.over) {
        ctx.textAlign = "center"; ctx.fillStyle = "#E9E7E1";
        ctx.font = "500 " + Math.round(Math.min(w, h) / 9) + "px " + SANS; ctx.fillText("Toppled.", w / 2, h / 2);
        ctx.font = "11px " + MONO; ctx.fillStyle = "#A69A83"; ctx.fillText("CLICK / TAP / SPACE TO RESTART", w / 2, h / 2 + 32);
        ctx.textAlign = "start";
      }
    }, {
      onDown: drop,
      onKey: function (e, s) { if (e.code === "Space" || e.key === "Enter") { e.preventDefault(); drop(s); } }
    });
  }

  window.SKETCH = {
    field: field,
    mount: function (el, demo, full) {
      el.innerHTML = "";
      if (demo === "pressure") { var d = document.createElement("div"); el.appendChild(d); pressure(d, full); return; }
      var c = document.createElement("canvas");
      el.appendChild(c);
      if (demo === "field") { c.setAttribute("aria-hidden", "true"); field(c, full ? 34 : 26, full ? 220 : 140); }
      else if (demo === "orbit") orbit(c);
      else if (demo === "stack") stack(c);
    }
  };
})();
