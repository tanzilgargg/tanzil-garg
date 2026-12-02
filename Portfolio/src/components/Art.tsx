import type { ArtKind } from "@/content/types";

/**
 * Generative cover artwork — original compositions in the TANZIL. palette,
 * used until real project imagery is added. Deterministic per seed so
 * server and client render identically.
 */

const C = {
  obsidian: "#090909",
  charcoal: "#171717",
  graphite: "#292929",
  ivory: "#E9E7E1",
  accent: "#A69A83",
  muted: "#8F8C85",
};

function rng(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 1600;
const H = 1000;
const r2 = (n: number) => Math.round(n * 100) / 100;

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <rect width={W} height={H} fill={C.charcoal} />
      {children}
    </svg>
  );
}

function Grid({ step = 80, opacity = 0.05 }: { step?: number; opacity?: number }) {
  const lines = [];
  for (let x = step; x < W; x += step)
    lines.push(<line key={`x${x}`} x1={x} y1={0} x2={x} y2={H} />);
  for (let y = step; y < H; y += step)
    lines.push(<line key={`y${y}`} x1={0} y1={y} x2={W} y2={y} />);
  return (
    <g stroke={C.ivory} strokeOpacity={opacity} strokeWidth={1}>
      {lines}
    </g>
  );
}

/* ---------- CYCORA: a keyboard that spells the name ---------- */
function Keys({ label }: { label: string }) {
  const rows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];
  const lit = new Set(["C", "Y", "O", "R", "A"]);
  const k = 104;
  const g = 14;
  const startY = 330;
  return (
    <Frame label={label}>
      <Grid />
      <text x={800} y={220} textAnchor="middle" fill={C.ivory} fontSize={84} className="art-text" letterSpacing={18}>
        cycora
        <tspan className="art-blink" fill={C.accent}>_</tspan>
      </text>
      {rows.map((row, ri) => {
        const rowW = row.length * k + (row.length - 1) * g;
        const x0 = (W - rowW) / 2 + ri * 30;
        return row.split("").map((ch, ci) => {
          const x = x0 + ci * (k + g);
          const y = startY + ri * (k + g);
          const on = lit.has(ch);
          const isC = ch === "C";
          return (
            <g key={`${ri}${ci}`}>
              <rect
                x={x}
                y={y}
                width={k}
                height={k}
                rx={12}
                fill={isC ? C.accent : on ? C.ivory : C.obsidian}
                stroke={on ? "none" : C.graphite}
                strokeWidth={2}
              />
              <text
                x={x + 18}
                y={y + 38}
                fontSize={24}
                className="art-text"
                fill={on ? C.obsidian : C.muted}
              >
                {ch}
              </text>
            </g>
          );
        });
      })}
      <rect x={(W - 640) / 2 + 60} y={startY + 3 * (k + g)} width={640} height={k} rx={12} fill={C.obsidian} stroke={C.graphite} strokeWidth={2} />
    </Frame>
  );
}

/* ---------- UJECSA: tower of coloured blocks ---------- */
function Tower({ seed, label }: { seed: string; label: string }) {
  const r = rng(seed);
  const hues = [C.accent, C.ivory, "#6F6556", "#8E5B45", "#5D6B5A", "#4A5566", "#3A3A3A"];
  const layers = 13;
  const bh = 44;
  const bw = 132;
  const gap = 5;
  const total = bw * 3 + gap * 2;
  const x0 = 800 - total / 2;
  const base = 800;
  const out = [];
  for (let l = 0; l < layers; l++) {
    const y = base - (l + 1) * (bh + gap);
    if (l % 2 === 0) {
      for (let b = 0; b < 3; b++) {
        const missing = l > 2 && l < layers - 2 && r() < 0.16;
        if (missing) continue;
        out.push(
          <rect key={`${l}-${b}`} x={x0 + b * (bw + gap)} y={y} width={bw} height={bh} fill={hues[Math.floor(r() * hues.length)]} />
        );
      }
    } else {
      const slide = l === 7 ? 170 : 0;
      out.push(
        <rect
          key={`${l}`}
          x={x0 + slide}
          y={y}
          width={total}
          height={bh}
          fill={hues[Math.floor(r() * hues.length)]}
          className={slide ? "art-float" : undefined}
        />
      );
      if (slide) {
        out.push(
          <line key="guide" x1={x0} y1={y + bh / 2} x2={x0 + slide - 12} y2={y + bh / 2} stroke={C.ivory} strokeDasharray="6 8" strokeOpacity={0.5} />
        );
      }
    }
  }
  return (
    <Frame label={label}>
      <Grid step={100} />
      <g transform="rotate(-1.4 800 800)">{out}</g>
      <line x1={260} y1={base + 2} x2={1340} y2={base + 2} stroke={C.ivory} strokeOpacity={0.3} />
      <text x={260} y={base + 50} fill={C.muted} fontSize={22} className="art-text">
        U·J·E·C·S·A
      </text>
      <text x={1340} y={base + 50} fill={C.muted} fontSize={22} className="art-text" textAnchor="end">
        {layers} LAYERS
      </text>
    </Frame>
  );
}

/* ---------- Orbit: two bodies, two paths ---------- */
function Orbit({ label }: { label: string }) {
  return (
    <Frame label={label}>
      {[120, 220, 320, 420].map((rad) => (
        <circle key={rad} cx={800} cy={500} r={rad} fill="none" stroke={C.ivory} strokeOpacity={0.06} />
      ))}
      <g className="art-spin" style={{ ["--dur" as string]: "26s" }}>
        <ellipse cx={800} cy={500} rx={420} ry={180} fill="none" stroke={C.ivory} strokeOpacity={0.35} strokeDasharray="2 10" transform="rotate(-18 800 500)" />
        <circle cx={1200} cy={370} r={26} fill={C.ivory} />
      </g>
      <g className="art-spin" style={{ ["--dur" as string]: "34s" }}>
        <ellipse cx={800} cy={500} rx={300} ry={250} fill="none" stroke={C.accent} strokeOpacity={0.5} strokeDasharray="2 10" transform="rotate(24 800 500)" />
        <circle cx={530} cy={620} r={26} fill={C.accent} />
      </g>
      <circle cx={800} cy={500} r={4} fill={C.ivory} />
      <text x={80} y={920} fill={C.muted} fontSize={22} className="art-text">
        YOU
      </text>
      <text x={1520} y={920} fill={C.accent} fontSize={22} className="art-text" textAnchor="end">
        ME
      </text>
    </Frame>
  );
}

/* ---------- Museum: affinity clusters ---------- */
function Clusters({ seed, label }: { seed: string; label: string }) {
  const r = rng(seed);
  const centers = [
    [330, 330],
    [760, 260],
    [1220, 360],
    [520, 700],
    [1060, 720],
  ];
  return (
    <Frame label={label}>
      <Grid step={60} opacity={0.04} />
      <g stroke={C.ivory} strokeOpacity={0.18}>
        <polyline points={centers.map((c) => c.join(",")).join(" ")} fill="none" strokeDasharray="4 8" />
      </g>
      {centers.map(([cx, cy], ci) => {
        const n = 6 + Math.floor(r() * 7);
        const hot = ci === 1;
        return (
          <g key={ci}>
            {Array.from({ length: n }).map((_, i) => {
              const a = (i / n) * Math.PI * 2 + r();
              const d = 40 + r() * 110;
              const x = cx + Math.cos(a) * d - 34;
              const y = cy + Math.sin(a) * d * 0.7 - 34;
              return (
                <rect
                  key={i}
                  x={r2(x)}
                  y={r2(y)}
                  width={68}
                  height={68}
                  fill={hot ? C.accent : C.ivory}
                  fillOpacity={hot ? 0.9 : 0.12 + r() * 0.25}
                  transform={`rotate(${r2((r() - 0.5) * 14)} ${r2(x + 34)} ${r2(y + 34)})`}
                />
              );
            })}
            <text x={cx} y={cy + 190} textAnchor="middle" fill={hot ? C.accent : C.muted} fontSize={20} className="art-text">
              THEME {String(ci + 1).padStart(2, "0")}
            </text>
          </g>
        );
      })}
    </Frame>
  );
}

/* ---------- HCI Dimension: floating islands ---------- */
function Islands({ label }: { label: string }) {
  const isl = [
    { x: 330, y: 380, w: 220, name: "LOGIC" },
    { x: 700, y: 560, w: 260, name: "CREATIVE" },
    { x: 1060, y: 330, w: 200, name: "PLAY" },
    { x: 1330, y: 620, w: 180, name: "HUMAN" },
  ];
  return (
    <Frame label={label}>
      <Grid step={100} opacity={0.035} />
      {isl.map((s, i) => (
        <g key={s.name} className="art-float" style={{ ["--delay" as string]: `${-i * 1.4}s` }}>
          <path
            d={`M ${s.x - s.w} ${s.y} L ${s.x - s.w * 0.35} ${s.y + s.w * 0.9} L ${s.x + s.w * 0.15} ${s.y + s.w * 0.55} L ${s.x + s.w * 0.4} ${s.y + s.w * 1.15} L ${s.x + s.w} ${s.y} Z`}
            fill={C.obsidian}
            stroke={C.graphite}
            strokeWidth={2}
          />
          {[1, 0.72, 0.46, 0.22].map((k, j) => (
            <ellipse
              key={j}
              cx={s.x}
              cy={s.y - j * 6}
              rx={s.w * k}
              ry={s.w * k * 0.28}
              fill={j === 0 ? C.charcoal : "none"}
              stroke={i === 3 ? C.accent : C.ivory}
              strokeOpacity={0.25 + j * 0.18}
            />
          ))}
          <text x={s.x} y={s.y - s.w * 0.4} textAnchor="middle" fontSize={22} fill={i === 3 ? C.accent : C.ivory} className="art-text">
            {s.name}
          </text>
        </g>
      ))}
    </Frame>
  );
}

/* ---------- Passion: low-poly terrain ---------- */
function Terrain({ seed, label }: { seed: string; label: string }) {
  const r = rng(seed);
  const rows = 16;
  const cols = 26;
  const pts: { x: number; y: number; h: number }[][] = [];
  for (let j = 0; j < rows; j++) {
    const row = [];
    const t = j / (rows - 1);
    const scale = 0.35 + t * 1.25;
    const y = 360 + Math.pow(t, 1.6) * 620;
    for (let i = 0; i < cols; i++) {
      const u = i / (cols - 1) - 0.5;
      const peak = Math.exp(-((u + 0.12) ** 2) / 0.02 - ((t - 0.35) ** 2) / 0.05);
      const h = (peak * 300 + r() * 28) * scale;
      row.push({ x: 800 + u * 2200 * scale, y: y - h, h: peak });
    }
    pts.push(row);
  }
  const lines: React.ReactNode[] = [];
  for (let j = 0; j < rows; j++) {
    lines.push(
      <polyline key={`r${j}`} points={pts[j].map((p) => `${r2(p.x)},${r2(p.y)}`).join(" ")} fill="none" stroke={C.ivory} strokeOpacity={0.12 + (j / rows) * 0.3} />
    );
    if (j < rows - 1) {
      for (let i = 0; i < cols - 1; i++) {
        const a = pts[j][i];
        const b = pts[j + 1][i + 1];
        const hot = a.h > 0.55;
        lines.push(
          <line key={`d${j}-${i}`} x1={r2(a.x)} y1={r2(a.y)} x2={r2(b.x)} y2={r2(b.y)} stroke={hot ? C.accent : C.ivory} strokeOpacity={hot ? 0.8 : 0.1} />
        );
      }
    }
  }
  return (
    <Frame label={label}>
      <circle cx={1180} cy={250} r={70} fill="none" stroke={C.accent} strokeOpacity={0.7} />
      {lines}
    </Frame>
  );
}

/* ---------- Default: dot field ---------- */
function Field({ seed, label }: { seed: string; label: string }) {
  const r = rng(seed);
  const dots = [];
  const cx = 600 + r() * 400;
  const cy = 380 + r() * 240;
  for (let y = 40; y < H; y += 40) {
    for (let x = 40; x < W; x += 40) {
      const d = Math.hypot(x - cx, y - cy);
      if (d < 150) continue;
      const push = Math.max(0, 1 - d / 420) * 30;
      const a = Math.atan2(y - cy, x - cx);
      dots.push(
        <circle key={`${x}-${y}`} cx={r2(x + Math.cos(a) * push)} cy={r2(y + Math.sin(a) * push)} r={d < 260 ? 3 : 2} fill={d < 260 ? C.accent : C.ivory} fillOpacity={d < 260 ? 0.9 : 0.22} />
      );
    }
  }
  return (
    <Frame label={label}>
      {dots}
      <circle cx={cx} cy={cy} r={10} fill={C.ivory} />
    </Frame>
  );
}

export function Art({ kind = "field", seed = "tanzil", label }: { kind?: ArtKind; seed?: string; label: string }) {
  switch (kind) {
    case "keys":
      return <Keys label={label} />;
    case "tower":
      return <Tower seed={seed} label={label} />;
    case "orbit":
      return <Orbit label={label} />;
    case "clusters":
      return <Clusters seed={seed} label={label} />;
    case "islands":
      return <Islands label={label} />;
    case "terrain":
      return <Terrain seed={seed} label={label} />;
    default:
      return <Field seed={seed} label={label} />;
  }
}
