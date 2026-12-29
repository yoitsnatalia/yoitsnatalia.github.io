// Small helpers and drawings shared by the versions.
const Kit = (() => {
  const between = (lo, hi) => lo + Math.random() * (hi - lo);
  const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (lo, hi, v) => { const t = clamp((v - lo) / (hi - lo)); return t * t * (3 - 2 * t); };
  const pick = (list) => list[(Math.random() * list.length) | 0];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Sizes canvases to their box, then draws only while they are on screen
  function stage(canvases, setup, draw) {
    canvases = [].concat(canvases);
    const main = canvases[0];
    let w = 0, h = 0, last = 0, seen = true, ready = false;
    const fit = () => {
      const r = main.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      // Phone toolbars change the height a little while scrolling; that is not worth starting over for
      if (Math.round(r.width) === w && Math.abs(r.height - h) < 120 && ready) return;
      w = Math.round(r.width); h = Math.round(r.height);
      if (!w || !h) return;
      for (const c of canvases) { c.width = w * dpr; c.height = h * dpr; if (!c.dataset.gl) c.getContext("2d").setTransform(dpr, 0, 0, dpr, 0, 0); }
      setup(w, h, dpr);
      ready = true;
    };
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (ready && seen) draw(dt, now / 1000);
      requestAnimationFrame(tick);
    };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(main);
    Promise.race([Promise.all(["500", "800"].map((n) => document.fonts.load(n + ' 60px "EB Garamond"', "Hi! I’m Natalia. Welcome"))), new Promise((ok) => setTimeout(ok, 2500))])
      .catch(() => {}).then(() => { fit(); new ResizeObserver(fit).observe(main); requestAnimationFrame(tick); });
  }

  // Fills words with evenly spaced points that keep to the middle of each stroke
  function letters({ lines, cx, cy, wide, tall, gap, weight = 800, tracking = 0.03 }) {
    const c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true });
    const font = (s) => `${weight} ${s}px "EB Garamond", Georgia, serif`;
    const set = (s) => { g.font = font(s); if ("letterSpacing" in g) g.letterSpacing = s * tracking + "px"; };
    set(100);
    const size = Math.min(wide / Math.max(...lines.map((l) => g.measureText(l).width)) * 100, tall / (lines.length * 0.95));
    const W = Math.ceil(wide + size), H = Math.ceil(size * (lines.length + 0.6));
    c.width = W; c.height = H;
    set(size);
    g.textAlign = "center";
    lines.forEach((l, i) => g.fillText(l, W / 2 + size * tracking / 2, size * (i * 0.95 + 0.95)));
    const px = g.getImageData(0, 0, W, H).data, deep = new Float32Array(W * H);
    for (let i = 0; i < W * H; i++) deep[i] = px[i * 4 + 3] > 120 ? 1e4 : 0;
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const i = y * W + x; if (deep[i]) deep[i] = Math.min(deep[i], deep[i - 1] + 1, deep[i - W] + 1, deep[i - W - 1] + 1.4, deep[i - W + 1] + 1.4); }
    for (let y = H - 2; y > 0; y--) for (let x = W - 2; x > 0; x--) { const i = y * W + x; if (deep[i]) deep[i] = Math.min(deep[i], deep[i + 1] + 1, deep[i + W] + 1, deep[i + W + 1] + 1.4, deep[i + W - 1] + 1.4); }
    const space = size * gap, spots = [];
    for (let i = 0; i < W * H; i++) if (deep[i]) spots.push([i, Math.min(deep[i], space * 0.5) + Math.random() * 0.8]);
    spots.sort((p, q) => q[1] - p[1]);
    const grid = new Map(), points = [], cell = space;
    for (const [i] of spots) {
      const x = i % W, y = (i / W) | 0, gx = (x / cell) | 0, gy = (y / cell) | 0;
      let ok = true;
      for (let a = -1; a < 2 && ok; a++) for (let b = -1; b < 2 && ok; b++) for (const p of grid.get((gy + b) * 9999 + gx + a) || []) if (Math.hypot(p.px - x, p.py - y) < space) { ok = false; break; }
      if (!ok) continue;
      const p = { px: x, py: y, x: cx - W / 2 + x, y: cy - H / 2 + y - size * 0.02 };
      points.push(p);
      const key = gy * 9999 + gx;
      if (!grid.has(key)) grid.set(key, []);
      grid.get(key).push(p);
    }
    // Center what was actually drawn
    const span = (k) => { let lo = 1e9, hi = -1e9; for (const p of points) { lo = Math.min(lo, p[k]); hi = Math.max(hi, p[k]); } return [lo, hi]; };
    const [x0, x1] = span("x"), [y0, y1] = span("y");
    for (const p of points) { p.x += cx - (x0 + x1) / 2; p.y += cy - (y0 + y1) / 2; }
    return { points, size, space, wide: x1 - x0, tall: y1 - y0 };
  }
  const greeting = (w) => (w < 720 ? ["Hi! I’m", "Natalia."] : ["Hi! I’m Natalia."]);

  /* ---------- flowers ---------- */
  // color, outline, middle, color at the base, petals, width, layers, middle size, bloom size
  const BLOOMS = [
    ["#ffffff", "#b9b3a6", "#f7b718", "#ffffff", 11, 0.21, 0, 0.27, 1],
    ["#f5689f", "#c23c74", "#ffd84d", "#ffd0e2", 8, 0.33, 0, 0.22, 1.05],
    ["#ffc928", "#c98a0c", "#6b3a1c", "#f59a1b", 14, 0.18, 0, 0.42, 1.15],
    ["#e8353f", "#a81c2b", "#ffd84d", "#c81f34", 6, 0.42, 0, 0.18, 0.95],
    ["#ff8fb8", "#d1557f", "#ffe07a", "#fff0c8", 6, 0.42, 1, 0.18, 0.95],
    ["#ff5a36", "#b8321a", "#2c2333", "#7a1f26", 5, 0.5, 0, 0.26, 1.05],
    ["#ffb3a0", "#d9705f", "#ffd9a8", "#f58a7a", 11, 0.32, 1, 0.16, 1],
    ["#d8a7f0", "#8f5cb8", "#f3dcff", "#b678dd", 11, 0.32, 1, 0.16, 1],
    ["#4a5fe0", "#28319a", "#e6dcff", "#7a4bd6", 10, 0.22, 0, 0.22, 0.95],
    ["#5fb0ea", "#2f7cb8", "#ffd84d", "#eaf7ff", 5, 0.45, 0, 0.2, 0.85],
    ["#ff8a2b", "#c2560f", "#ffd23e", "#ffc23e", 12, 0.28, 1, 0.18, 0.95],
    ["#ffe76a", "#c9a21c", "#f2a81d", "#fff6c2", 5, 0.45, 0, 0.22, 0.88],
  ];
  const sprites = BLOOMS.map((b) => {
    const c = document.createElement("canvas"), g = c.getContext("2d"), R = 40, n = b[4];
    c.width = c.height = 96;
    g.translate(48, 48);
    g.lineWidth = 2.2;
    g.strokeStyle = b[1];
    for (let j = 0; j <= b[6]; j++) for (let i = 0; i < n; i++) {
      const s = j ? 0.62 : 1;
      g.save();
      g.rotate(((i + j * 0.5) / n) * 6.2832);
      const shade = g.createRadialGradient(0, 0, 2, 0, 0, R * s);
      shade.addColorStop(0.15, b[3]);
      shade.addColorStop(0.75, b[0]);
      g.fillStyle = shade;
      g.beginPath();
      g.ellipse(R * 0.55 * s, 0, R * 0.47 * s, R * b[5] * s, 0, 0, 6.3);
      g.fill();
      g.stroke();
      g.restore();
    }
    g.fillStyle = b[2];
    g.beginPath();
    g.arc(0, 0, R * b[7], 0, 6.3);
    g.fill();
    return c;
  });
  function flower(g, kind, x, y, r, turn = 0, squash = 1) {
    const s = r * 1.2 * BLOOMS[kind][8];
    g.save();
    g.translate(x, y);
    if (squash !== 1) g.scale(1, squash);
    g.rotate(turn);
    g.drawImage(sprites[kind], -s, -s, s * 2, s * 2);
    g.restore();
  }

  const P = {};
  const path = (d) => (P[d] ||= new Path2D(d));
  function butterfly(g, x, y, heading, flap, size, kind = "peach") {
    const wing = 0.25 + 0.75 * Math.abs(Math.cos(flap)), king = kind === "monarch";
    g.save();
    g.translate(x, y);
    g.rotate(heading);
    g.scale(size, size);
    g.lineJoin = g.lineCap = "round";
    g.strokeStyle = king ? "#2a1d1a" : "#a5745c";
    for (const s of [-1, 1]) {
      g.save();
      g.scale(s * wing, 1);
      g.lineWidth = king ? 3.4 : 1.5;
      for (const [color, d] of [[king ? "#f79a2e" : "#fde3c0", "M1 2C16 0 25 10 19 21C13 29 3 18 1 6Z"], [king ? "#f47c1c" : "#f9c3a5", "M1 0C6-20 24-31 33-22C38-11 20 4 1 4Z"]]) { g.fillStyle = color; g.fill(path(d)); g.stroke(path(d)); }
      if (king) { g.lineWidth = 1.3; g.stroke(path("M2 0L28-20M2 1L30-12M2 2L20-24M2 4L18 14M2 5L11 23M2 3L21 9")); }
      g.fillStyle = king ? "#fff" : "#fff3c4";
      for (const [cx, cy, r] of king ? [[32, -20, 1.5], [33, -15, 1.4], [30, -9, 1.3], [28, -23.5, 1.4], [20, 17, 1.2], [15, 23, 1.2], [21, 12, 1.1]] : [[26, -18, 3], [19, -13, 2.2], [14, 15, 2.6]]) { g.beginPath(); g.arc(cx, cy, r, 0, 6.3); g.fill(); }
      g.restore();
    }
    g.fillStyle = king ? "#2a1d1a" : "#8a5a45";
    g.beginPath();
    g.ellipse(0, 1, 2.6, 11, 0, 0, 6.3);
    g.fill();
    g.lineWidth = 1.4;
    g.stroke(path("M-1-9Q-4-17-9-19M1-9Q4-17 9-19"));
    g.restore();
  }
  // A butterfly that chases a point with a little flutter
  function flier(x, y) {
    return { x, y, vx: 0, vy: 0, turn: 0, flap: 0, go(tx, ty, dt, t, pull = 26) {
      const dx = tx + Math.sin(t * 2.3) * 9 - this.x, dy = ty + Math.cos(t * 3.1) * 9 - this.y;
      this.vx += (dx * pull - this.vx * 8) * dt;
      this.vy += (dy * pull - this.vy * 8) * dt;
      this.x += this.vx * dt; this.y += this.vy * dt;
      const v = Math.hypot(this.vx, this.vy);
      const want = v > 25 ? Math.atan2(this.vx, -this.vy) : this.turn * 0.98;
      this.turn += Math.atan2(Math.sin(want - this.turn), Math.cos(want - this.turn)) * Math.min(1, dt * 6);
      this.flap += dt * (7 + Math.min(v, 500) * 0.022);
    } };
  }
  function heart(g, x, y, s, color = "#f0457a") {
    g.save();
    g.translate(x, y);
    g.scale(s, s);
    g.fillStyle = color;
    g.fill(path("M0 9C-13 0-11-9-5.5-9C-2.5-9-.7-7 0-5C.7-7 2.5-9 5.5-9C11-9 13 0 0 9Z"));
    g.restore();
  }
  const hint = (text) => { const el = document.getElementById("hint"); el.classList.toggle("show", !!text); if (text) el.textContent = text; };
  // Where the pointer is inside a canvas, with how fast it moves
  function pointer(el, on = {}) {
    const m = { x: -999, y: -999, px: -999, py: -999, inside: false, down: false, touch: false };
    const at = (e) => { const r = el.getBoundingClientRect(); m.px = m.inside ? m.x : e.clientX - r.left; m.py = m.inside ? m.y : e.clientY - r.top; m.x = e.clientX - r.left; m.y = e.clientY - r.top; m.touch = e.pointerType === "touch"; m.inside = true; };
    el.addEventListener("pointermove", (e) => { at(e); on.move?.(m, e); });
    el.addEventListener("pointerdown", (e) => { at(e); m.down = true; on.down?.(m, e); });
    addEventListener("pointerup", (e) => { if (m.down) { m.down = false; on.up?.(m, e); } });
    el.addEventListener("pointercancel", () => { m.down = false; on.cancel?.(m); });
    el.addEventListener("pointerleave", () => { m.inside = false; on.leave?.(m); });
    return m;
  }
  return { between, clamp, lerp, smooth, pick, calm, stage, letters, greeting, BLOOMS, flower, butterfly, flier, heart, hint, pointer, path };
})();
