/* =====================================================================
   Generative cover artwork (SVG strings), used until real images exist.
   Kinds: keys, tower, orbit, clusters, islands, terrain, field
   ===================================================================== */
(function () {
  var C = { charcoal: "#171717", obsidian: "#090909", graphite: "#292929", ivory: "#E9E7E1", accent: "#A69A83", muted: "#8F8C85" };
  var W = 1600, H = 1000;

  function rng(seed) {
    var h = 2166136261;
    for (var i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h += 0x6d2b79f5;
      var t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function r2(n) { return Math.round(n * 100) / 100; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function frame(inner, label) {
    return '<svg viewBox="0 0 ' + W + " " + H + '" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(label) + '">' +
      '<rect width="' + W + '" height="' + H + '" fill="' + C.charcoal + '"/>' + inner + "</svg>";
  }
  function grid(step, op) {
    step = step || 80; op = op || 0.05;
    var s = '<g stroke="' + C.ivory + '" stroke-opacity="' + op + '">';
    for (var x = step; x < W; x += step) s += '<line x1="' + x + '" y1="0" x2="' + x + '" y2="' + H + '"/>';
    for (var y = step; y < H; y += step) s += '<line x1="0" y1="' + y + '" x2="' + W + '" y2="' + y + '"/>';
    return s + "</g>";
  }
  function text(x, y, str, size, fill, anchor, cls) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" fill="' + fill + '"' + (anchor ? ' text-anchor="' + anchor + '"' : "") + ' class="art-text ' + (cls || "") + '">' + str + "</text>";
  }

  function keys(label) {
    var rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"], lit = "CYORA", k = 104, g = 14, sy = 330;
    var s = grid() + text(800, 220, 'cycora<tspan class="art-blink" fill="' + C.accent + '">_</tspan>', 84, C.ivory, "middle").replace("art-text", "art-text").replace('class="art-text "', 'class="art-text" letter-spacing="18"');
    rows.forEach(function (row, ri) {
      var rowW = row.length * k + (row.length - 1) * g, x0 = (W - rowW) / 2 + ri * 30;
      row.split("").forEach(function (ch, ci) {
        var x = x0 + ci * (k + g), y = sy + ri * (k + g), on = lit.indexOf(ch) > -1, isC = ch === "C";
        s += '<rect x="' + x + '" y="' + y + '" width="' + k + '" height="' + k + '" rx="12" fill="' + (isC ? C.accent : on ? C.ivory : C.obsidian) + '" stroke="' + (on ? "none" : C.graphite) + '" stroke-width="2"/>';
        s += text(x + 18, y + 38, ch, 24, on ? C.obsidian : C.muted);
      });
    });
    s += '<rect x="' + ((W - 640) / 2 + 60) + '" y="' + (sy + 3 * (k + g)) + '" width="640" height="' + k + '" rx="12" fill="' + C.obsidian + '" stroke="' + C.graphite + '" stroke-width="2"/>';
    return frame(s, label);
  }

  function tower(seed, label) {
    var r = rng(seed), hues = [C.accent, C.ivory, "#6F6556", "#8E5B45", "#5D6B5A", "#4A5566", "#3A3A3A"];
    var layers = 13, bh = 44, bw = 132, gap = 5, total = bw * 3 + gap * 2, x0 = 800 - total / 2, base = 800, out = "";
    for (var l = 0; l < layers; l++) {
      var y = base - (l + 1) * (bh + gap);
      if (l % 2 === 0) {
        for (var b = 0; b < 3; b++) {
          if (l > 2 && l < layers - 2 && r() < 0.16) continue;
          out += '<rect x="' + (x0 + b * (bw + gap)) + '" y="' + y + '" width="' + bw + '" height="' + bh + '" fill="' + hues[Math.floor(r() * hues.length)] + '"/>';
        }
      } else {
        var slide = l === 7 ? 170 : 0;
        out += '<rect x="' + (x0 + slide) + '" y="' + y + '" width="' + total + '" height="' + bh + '" fill="' + hues[Math.floor(r() * hues.length)] + '"' + (slide ? ' class="art-float"' : "") + "/>";
        if (slide) out += '<line x1="' + x0 + '" y1="' + (y + bh / 2) + '" x2="' + (x0 + slide - 12) + '" y2="' + (y + bh / 2) + '" stroke="' + C.ivory + '" stroke-dasharray="6 8" stroke-opacity="0.5"/>';
      }
    }
    var s = grid(100) + '<g transform="rotate(-1.4 800 800)">' + out + "</g>" +
      '<line x1="260" y1="' + (base + 2) + '" x2="1340" y2="' + (base + 2) + '" stroke="' + C.ivory + '" stroke-opacity="0.3"/>' +
      text(260, base + 50, "U·J·E·C·S·A", 22, C.muted) + text(1340, base + 50, layers + " LAYERS", 22, C.muted, "end");
    return frame(s, label);
  }

  function orbit(label) {
    var s = "";
    [120, 220, 320, 420].forEach(function (rad) { s += '<circle cx="800" cy="500" r="' + rad + '" fill="none" stroke="' + C.ivory + '" stroke-opacity="0.06"/>'; });
    s += '<g class="art-spin" style="--dur:26s"><ellipse cx="800" cy="500" rx="420" ry="180" fill="none" stroke="' + C.ivory + '" stroke-opacity="0.35" stroke-dasharray="2 10" transform="rotate(-18 800 500)"/><circle cx="1200" cy="370" r="26" fill="' + C.ivory + '"/></g>';
    s += '<g class="art-spin" style="--dur:34s"><ellipse cx="800" cy="500" rx="300" ry="250" fill="none" stroke="' + C.accent + '" stroke-opacity="0.5" stroke-dasharray="2 10" transform="rotate(24 800 500)"/><circle cx="530" cy="620" r="26" fill="' + C.accent + '"/></g>';
    s += '<circle cx="800" cy="500" r="4" fill="' + C.ivory + '"/>';
    return frame(s, label);
  }

  function clusters(seed, label) {
    var r = rng(seed), centers = [[330, 330], [760, 260], [1220, 360], [520, 700], [1060, 720]];
    var s = grid(60, 0.04) + '<polyline points="' + centers.map(function (c) { return c.join(","); }).join(" ") + '" fill="none" stroke="' + C.ivory + '" stroke-opacity="0.18" stroke-dasharray="4 8"/>';
    centers.forEach(function (c, ci) {
      var n = 6 + Math.floor(r() * 7), hot = ci === 1;
      for (var i = 0; i < n; i++) {
        var a = (i / n) * Math.PI * 2 + r(), d = 40 + r() * 110;
        var x = c[0] + Math.cos(a) * d - 34, y = c[1] + Math.sin(a) * d * 0.7 - 34;
        s += '<rect x="' + r2(x) + '" y="' + r2(y) + '" width="68" height="68" fill="' + (hot ? C.accent : C.ivory) + '" fill-opacity="' + (hot ? 0.9 : r2(0.12 + r() * 0.25)) + '" transform="rotate(' + r2((r() - 0.5) * 14) + " " + r2(x + 34) + " " + r2(y + 34) + ')"/>';
      }
      s += text(c[0], c[1] + 190, "THEME 0" + (ci + 1), 20, hot ? C.accent : C.muted, "middle");
    });
    return frame(s, label);
  }

  function islands(label) {
    var isl = [{ x: 330, y: 380, w: 220, n: "LOGIC" }, { x: 700, y: 560, w: 260, n: "CREATIVE" }, { x: 1060, y: 330, w: 200, n: "PLAY" }, { x: 1330, y: 620, w: 180, n: "HUMAN" }];
    var s = grid(100, 0.035);
    isl.forEach(function (o, i) {
      var hot = i === 3;
      s += '<g class="art-float" style="--delay:' + (-i * 1.4) + 's">';
      s += '<path d="M ' + (o.x - o.w) + " " + o.y + " L " + (o.x - o.w * 0.35) + " " + (o.y + o.w * 0.9) + " L " + (o.x + o.w * 0.15) + " " + (o.y + o.w * 0.55) + " L " + (o.x + o.w * 0.4) + " " + (o.y + o.w * 1.15) + " L " + (o.x + o.w) + " " + o.y + ' Z" fill="' + C.obsidian + '" stroke="' + C.graphite + '" stroke-width="2"/>';
      [1, 0.72, 0.46, 0.22].forEach(function (k, j) {
        s += '<ellipse cx="' + o.x + '" cy="' + (o.y - j * 6) + '" rx="' + o.w * k + '" ry="' + o.w * k * 0.28 + '" fill="' + (j === 0 ? C.charcoal : "none") + '" stroke="' + (hot ? C.accent : C.ivory) + '" stroke-opacity="' + (0.25 + j * 0.18) + '"/>';
      });
      s += text(o.x, o.y - o.w * 0.4, o.n, 22, hot ? C.accent : C.ivory, "middle") + "</g>";
    });
    return frame(s, label);
  }

  function terrain(seed, label) {
    var r = rng(seed), rows = 16, cols = 26, pts = [], s = '<circle cx="1180" cy="250" r="70" fill="none" stroke="' + C.accent + '" stroke-opacity="0.7"/>';
    for (var j = 0; j < rows; j++) {
      var row = [], t = j / (rows - 1), sc = 0.35 + t * 1.25, y = 360 + Math.pow(t, 1.6) * 620;
      for (var i = 0; i < cols; i++) {
        var u = i / (cols - 1) - 0.5, peak = Math.exp(-((u + 0.12) * (u + 0.12)) / 0.02 - ((t - 0.35) * (t - 0.35)) / 0.05);
        row.push({ x: 800 + u * 2200 * sc, y: y - (peak * 300 + r() * 28) * sc, h: peak });
      }
      pts.push(row);
    }
    for (j = 0; j < rows; j++) {
      s += '<polyline points="' + pts[j].map(function (p) { return r2(p.x) + "," + r2(p.y); }).join(" ") + '" fill="none" stroke="' + C.ivory + '" stroke-opacity="' + r2(0.12 + (j / rows) * 0.3) + '"/>';
      if (j < rows - 1) for (i = 0; i < cols - 1; i++) {
        var a = pts[j][i], b = pts[j + 1][i + 1], hot = a.h > 0.55;
        s += '<line x1="' + r2(a.x) + '" y1="' + r2(a.y) + '" x2="' + r2(b.x) + '" y2="' + r2(b.y) + '" stroke="' + (hot ? C.accent : C.ivory) + '" stroke-opacity="' + (hot ? 0.8 : 0.1) + '"/>';
      }
    }
    return frame(s, label);
  }

  function field(seed, label) {
    var r = rng(seed), cx = 600 + r() * 400, cy = 380 + r() * 240, s = "";
    for (var y = 40; y < H; y += 40) for (var x = 40; x < W; x += 40) {
      var d = Math.hypot(x - cx, y - cy);
      if (d < 150) continue;
      var push = Math.max(0, 1 - d / 420) * 30, a = Math.atan2(y - cy, x - cx), near = d < 260;
      s += '<circle cx="' + r2(x + Math.cos(a) * push) + '" cy="' + r2(y + Math.sin(a) * push) + '" r="' + (near ? 3 : 2) + '" fill="' + (near ? C.accent : C.ivory) + '" fill-opacity="' + (near ? 0.9 : 0.22) + '"/>';
    }
    return frame(s + '<circle cx="' + cx + '" cy="' + cy + '" r="10" fill="' + C.ivory + '"/>', label);
  }

  window.ART = function (kind, seed, label) {
    seed = seed || "tanzil"; label = label || "";
    switch (kind) {
      case "keys": return keys(label);
      case "tower": return tower(seed, label);
      case "orbit": return orbit(label);
      case "clusters": return clusters(seed, label);
      case "islands": return islands(label);
      case "terrain": return terrain(seed, label);
      default: return field(seed, label);
    }
  };
})();
