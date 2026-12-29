// "Natalia Linn" in tiny resting butterflies. Rustle them and they flutter into color,
// and now and then a few take off, wander, and come home to their spot. A click startles a small flock.
(() => {
  /* ---------- easy things to change ---------- */
  const NAME = ["Natalia Linn"], NARROW = ["Natalia", "Linn"];
  const INK = "#1c1b1a", NIGHT = "#e9e7f2"; // resting color in light and dark mode
  const COLORS = ["#f2588f", "#ff9466", "#f3b94d", "#5f7cf0", "#a679e8"]; // blended by where the particles are and which way they move
  const REACH = 0.07;   // size of your touch, as a share of the screen
  const TAKEOFF = 0.16;  // how readily a rustled butterfly flies off
  const AWAY = 0.045;   // most of the name that can be out flying at once
  const TRIP = [2.5, 6]; // seconds they wander before heading home
  const SETTLE = 26;    // how many can come to rest around your photo
  const GLOW = 0.5;     // how quickly color fades back to ink. Lower lingers longer

  const { between, clamp, lerp, smooth, calm } = Kit;
  const canvas = document.getElementById("scene");
  canvas.dataset.gl = 1;
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: true, premultipliedAlpha: true });
  if (!gl) { canvas.remove(); return; }
  const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
  const VS = `#version 300 es
  layout(location=0) in vec2 aPos;
  layout(location=1) in vec3 aLook; // warmth 0-1, hue 0-1, size
  layout(location=2) in vec3 aPose; // which way it faces, how open the wings are, how faded it is
  uniform vec2 uSize;
  uniform float uDpr;
  out vec2 vLook;
  out vec3 vPose;
  out float vSize, vFade;
  void main() {
    vFade = aPose.z;
    gl_Position = vec4(aPos.x / uSize.x * 2.0 - 1.0, 1.0 - aPos.y / uSize.y * 2.0, 0.0, 1.0);
    vSize = aLook.z * uDpr;
    gl_PointSize = vSize * 1.15 + 2.0;
    vLook = aLook.xy;
    vPose = vec3(cos(aPose.x), sin(aPose.x), aPose.y);
  }`;
  const FS = `#version 300 es
  precision highp float;
  in vec2 vLook;
  in vec3 vPose;
  in float vSize, vFade;
  uniform vec3 uInk, uColors[5];
  out vec4 color;
  float oval(vec2 p, vec2 c, vec2 r, float a) { p -= c; float k = cos(a), n = sin(a); p = vec2(k * p.x + n * p.y, k * p.y - n * p.x); return (length(p / r) - 1.0) * min(r.x, r.y); }
  void main() {
    vec2 q = (gl_PointCoord - 0.5) * (vSize * 1.15 + 2.0) / vSize;
    q = vec2(vPose.x * q.x + vPose.y * q.y, vPose.x * q.y - vPose.y * q.x);
    vec2 p = vec2(abs(q.x) / max(vPose.z, 0.12), q.y);
    float wing = min(oval(p, vec2(0.25, -0.15), vec2(0.27, 0.17), -0.62), oval(p, vec2(0.18, 0.17), vec2(0.19, 0.14), 0.7));
    float body = oval(q, vec2(0.0, 0.0), vec2(0.035, 0.25), 0.0), px = 1.0 / vSize;
    float a = clamp(0.5 - wing / px, 0.0, 1.0), b = clamp(0.5 - body / px, 0.0, 1.0);
    float h = fract(vLook.y) * 5.0;
    int i = int(h);
    vec3 c = mix(uColors[i], uColors[(i + 1) % 5], smoothstep(0.0, 1.0, fract(h)));
    float warm = smoothstep(0.02, 0.5, vLook.x);
    c = mix(uInk, c, warm);
    c = mix(c, vec3(1.0), mix(0.42, 0.28, warm) * smoothstep(-0.03, -0.12, wing)); // paler toward the middle of each wing
    c = mix(c, uInk, b * 0.75);
    a = max(a, b) * vFade;
    color = vec4(c * a, a);
  }`;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(prog, s); }
  gl.linkProgram(prog); gl.useProgram(prog);
  const U = (n) => gl.getUniformLocation(prog, n), uSize = U("uSize"), uDpr = U("uDpr");
  const uInk = U("uInk"), ink = () => gl.uniform3fv(uInk, rgb(document.documentElement.dataset.theme === "dark" ? NIGHT : INK));
  addEventListener("theme", ink); ink();
  gl.uniform3fv(U("uColors"), COLORS.flatMap(rgb));
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 32, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 32, 8);
  gl.enableVertexAttribArray(2); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 32, 20);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const home = document.getElementById("home"), photo = document.querySelector("#me .portrait");
  let top = 1, perch, grow, spots = [], guests = 0, invite = 0; // top: height of the name's part of the canvas
  let w, h, dpr, n = 0, hx, hy, x, y, vx, vy, warm, hue, seed, base, face, flap, trip, out, waves = [], away = 0, reach = 100;
  const touch = { x: 0, y: 0, vx: 0, vy: 0, on: false };
  const m = Kit.pointer(canvas, { down: (m) => { if (waves.length < 4) waves.push({ x: m.x, y: m.y, age: 0 }); } });

  function setup(W, H, ratio) {
    w = W; h = H; dpr = ratio; top = home.offsetHeight;
    const lines = w < 620 ? NARROW : NAME, c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true });
    const set = (s) => { g.font = `500 ${s}px "EB Garamond", Georgia, serif`; if ("letterSpacing" in g) g.letterSpacing = -s * 0.012 + "px"; };
    c.width = w; c.height = top;
    set(100);
    const size = Math.min((w * (w < 620 ? 0.84 : 0.8) * 100) / Math.max(...lines.map((l) => g.measureText(l).width)), top * 0.5);
    set(size);
    g.textAlign = "center"; g.textBaseline = "alphabetic";
    lines.forEach((l, i) => g.fillText(l, w / 2, top * (w < 620 ? 0.5 : 0.53) + size * (0.24 + (i - (lines.length - 1) / 2) * 0.86)));
    const px = g.getImageData(0, 0, w, top).data;
    let ink = 0;
    for (let i = 3; i < px.length; i += 4) if (px[i] > 128) ink++;
    const step = Math.max(2.4, Math.sqrt(ink / (w < 620 ? 1900 : 3400))), xs = [], ys = [];
    for (let b = 0; b < top; b += step) for (let a = 0; a < w; a += step) { const jx = a + between(-0.5, 0.5) * step, jy = b + between(-0.5, 0.5) * step, i = ((jy | 0) * w + (jx | 0)) * 4 + 3; if (px[i] > 110) { xs.push(jx); ys.push(jy); } }
    n = xs.length;
    hx = Float32Array.from(xs); hy = Float32Array.from(ys);
    [x, y, vx, vy, warm, hue, seed, base, face, flap, trip, grow] = Array.from({ length: 12 }, () => new Float32Array(n));
    out = new Float32Array(n * 8);
    perch = new Int16Array(n).fill(-1);
    away = guests = 0;
    // Resting places around the rim of the photo, more of them along the top. The face stays clear.
    spots = [];
    for (let k = 0, tries = 0; k < SETTLE && tries < 900; tries++) {
      const a = between(-Math.PI * 1.22, Math.PI * 0.22), r = between(0.95, 1.13), p = { a, r, x: Math.cos(a) * r, y: Math.sin(a) * r, turn: between(-0.8, 0.8), size: between(17, 30) };
      if (spots.every((q) => Math.hypot(q.x - p.x, q.y - p.y) > (k < SETTLE * 0.7 ? 0.17 : 0.12))) { spots.push(p); k++; }
    }
    for (let i = 0; i < n; i++) {
      seed[i] = Math.random();
      base[i] = step * between(1.45, 1.85);
      face[i] = between(-0.9, 0.9); flap[i] = between(0, 6.28); warm[i] = calm ? 0 : 1;
      const a = between(0, 6.28), d = calm ? 0 : 40 + between(0, 1) ** 2 * 260; // the whole flock flies in and settles
      x[i] = hx[i] + Math.cos(a) * d; y[i] = hy[i] + Math.sin(a) * d;
    }
    if (calm) for (let k = 0; k < Math.min(14, spots.length); k++) { const i = (Math.random() * n) | 0; if (perch[i] < 0) { perch[i] = guests++; grow[i] = 1; } }
    reach = clamp(w * REACH, 52, 150);
    gl.bufferData(gl.ARRAY_BUFFER, out, gl.DYNAMIC_DRAW);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uSize, w, h); gl.uniform1f(uDpr, dpr);
  }

  // Some of the ones that take off choose the photo instead of going home
  function leave(i, sure) {
    trip[i] = between(TRIP[0], TRIP[1]); away++;
    if (perch[i] < 0 && guests < spots.length && (sure || Math.random() < 0.45)) { perch[i] = guests++; trip[i] = between(0.7, 2); }
    if (perch[i] >= 0 && grow[i] > 0.9) trip[i] = between(0.8, 1.8); vx[i] += between(-70, 70); vy[i] -= between(40, 130); }

  function draw(dt, t) {
    const on = m.inside;
    if (on) {
      if (!touch.on) { touch.x = m.x; touch.y = m.y; touch.vx = touch.vy = 0; }
      const nx = lerp(touch.x, m.x, Math.min(1, dt * 16)), ny = lerp(touch.y, m.y, Math.min(1, dt * 16)), k = 1 / Math.max(dt, 0.004);
      touch.vx = lerp(touch.vx, clamp((nx - touch.x) * k, -1500, 1500), 0.4); touch.vy = lerp(touch.vy, clamp((ny - touch.y) * k, -1500, 1500), 0.4);
      touch.x = nx; touch.y = ny;
    }
    touch.on = on;
    const R2 = reach * reach, sp = Math.hypot(touch.vx, touch.vy), s = Math.min(1, sp / 380), gone = clamp(scrollY / top), damp = Math.exp(-dt * 5), loose = Math.exp(-dt * 1.6), cool = Math.exp(-dt * GLOW * 2), most = n * AWAY;
    waves = waves.filter((q) => (q.age += dt) < 1.4);
    const cr = canvas.getBoundingClientRect(), pr = photo.getBoundingClientRect(), pcx = pr.left - cr.left + pr.width / 2, pcy = pr.top - cr.top + pr.height / 2, pR = pr.width / 2;
    // If someone scrolls straight past the name, a few fly in anyway
    if (!calm && guests < 7 && pr.top < innerHeight * 0.5 && pr.bottom > 0 && (invite -= dt) < 0) {
      invite = between(0.25, 0.6);
      const i = (Math.random() * n) | 0;
      if (!trip[i] && perch[i] < 0) { x[i] = Math.random() < 0.5 ? between(-20, w * 0.2) : between(w * 0.8, w + 20); y[i] = -cr.top + between(60, 200); vx[i] = vy[i] = 0; grow[i] = 1; leave(i, true); trip[i] = 0.4; }
    }
    let low = 0, high = n; // fliers are drawn last, over the name
    for (let i = 0; i < n; i++) {
      let stir = 0;
      if (on) {
        const dx = x[i] - touch.x, dy = y[i] - touch.y, d2 = dx * dx + dy * dy;
        if (d2 < R2 * 4) {
          const f = Math.exp(-d2 / (R2 * 0.55));
          if (calm) warm[i] = Math.max(warm[i], f);
          else {
            const d = Math.sqrt(d2) + 1;
            stir = f * s;
            vx[i] += (touch.vx * 1.5 + (dx / d) * sp * 0.6 + between(-900, 900) * s) * f * dt; vy[i] += (touch.vy * 1.5 + (dy / d) * sp * 0.6 + between(-900, 900) * s) * f * dt;
            warm[i] += (1 - warm[i]) * Math.min(1, f * dt * (2 + 10 * s));
            if (!trip[i] && away < most && Math.random() < stir * TAKEOFF * dt) leave(i);
          }
        }
      }
      for (const q of waves) {
        const dx = x[i] - q.x, dy = y[i] - q.y, d = Math.sqrt(dx * dx + dy * dy) + 1, e = (d - q.age * 560) / 46;
        if (e > -2.5 && e < 2.5) {
          const f = Math.exp(-e * e) * (1 - q.age / 1.4);
          warm[i] += (1 - warm[i]) * Math.min(1, f * dt * 9);
          if (!calm) { vx[i] += (dx / d) * f * 700 * dt; vy[i] += (dy / d) * f * 700 * dt; if (!trip[i] && d < reach * 2 && away < most * 1.8 && Math.random() < f * dt * 1.6) leave(i); }
        }
      }
      const guest = perch[i] >= 0, at = guest ? spots[perch[i]] : null;
      if (guest) grow[i] = Math.min(1, grow[i] + dt * 0.7);
      const tx = guest ? pcx + at.x * pR : hx[i], ty = guest ? pcy + at.y * pR : hy[i];
      if (calm && guest) { x[i] = tx; y[i] = ty; }
      const ox = tx - x[i], oy = ty - y[i], far = Math.sqrt(ox * ox + oy * oy);
      let air = 0;
      if (trip[i] > 0) { // out wandering, in loops and little dips
        trip[i] -= dt; air = 1;
        if (trip[i] <= 0) trip[i] = -1;
        const a = seed[i] * 50 + t * (0.7 + seed[i]) + Math.sin(t * 1.9 + seed[i] * 90) * 1.5;
        vx[i] += (Math.cos(a) * 210 + (x[i] < 30 ? 260 : x[i] > w - 30 ? -260 : 0)) * dt;
        vy[i] += (Math.sin(a) * 170 - 26 + Math.sin(t * 9 + seed[i] * 70) * 150 + (y[i] < 110 ? 260 : y[i] > (guest ? h : top) - 30 ? -260 : 0)) * dt;
        vx[i] *= loose; vy[i] *= loose;
      } else if (trip[i] < 0) { // heading home
        air = clamp(far / 60);
        const v = Math.min(guest ? 270 : 170, 26 + far * 1.6), k = Math.min(1, dt * 3.2), wob = Math.sin(t * 6 + seed[i] * 70) * 55 * air;
        vx[i] = lerp(vx[i], (ox / (far + 0.01)) * v - (oy / (far + 0.01)) * wob, k); vy[i] = lerp(vy[i], (oy / (far + 0.01)) * v + (ox / (far + 0.01)) * wob, k);
        if (far < 5) { trip[i] = 0; away--; }
      } else {
        const pull = far > 25 ? 9 : 26;
        vx[i] = (vx[i] + ox * pull * dt) * damp; vy[i] = (vy[i] + oy * pull * dt) * damp;
        air = clamp((far - 6) / 50);
      }
      x[i] += vx[i] * dt; y[i] += vy[i] * dt;
      if (air) warm[i] = Math.max(warm[i], Math.min(1, air * 1.2)); else warm[i] *= cool;
      if (guest) warm[i] = Math.max(warm[i], grow[i]); // guests keep their color
      hue[i] = hx[i] / w * 0.75 + hy[i] / h * 0.5 + seed[i] * 0.16 + (calm ? 0 : t * 0.02);
      // wings: a slow breath at rest, a flutter when stirred, a full beat in the air
      const busy = calm ? 0 : Math.max(air, warm[i] * 0.45, stir, !guest && gone > 0.01 ? 1 : 0) * (guest && air < 0.05 && stir < 0.05 ? 0.1 : 1);
      if (!calm) flap[i] += dt * (0.7 + seed[i] * 0.5 + busy * (15 + seed[i] * 9));
      const open = 0.84 + Math.cos(flap[i]) * (0.1 + 0.3 * busy) - 0.16 * busy;
      let want = (guest ? at.turn : (seed[i] - 0.5) * 1.8) + Math.sin(flap[i] * 0.3) * 0.12;
      if (air > 0.3 && vx[i] * vx[i] + vy[i] * vy[i] > 300) want = Math.atan2(vx[i], -vy[i]);
      face[i] += Math.atan2(Math.sin(want - face[i]), Math.cos(want - face[i])) * Math.min(1, dt * 7);
      const o = (guest || air > 0.05 ? --high : low++) * 8, stay = smooth(0, 1, grow[i]), up = gone * gone * (160 + seed[i] * 700), drift = (calm ? 0 : 1) * (1 - stay); // scrolling sends them all up
      out[o] = x[i] + Math.sin(seed[i] * 40 + gone * 7) * gone * 90 * drift; out[o + 1] = y[i] - up * 0.55 * drift;
      out[o + 2] = warm[i] + gone * 1.2 * (1 - stay); out[o + 3] = hue[i] + 1; out[o + 4] = lerp(base[i] * (1 + warm[i] * 0.16) * (1 + air * (0.55 + (seed[i] * 7 % 1) * 0.75)), guest ? at.size * clamp(pR / 150, 0.7, 1.1) : 0, stay);
      out[o + 5] = face[i]; out[o + 6] = open; out[o + 7] = lerp(1 - smooth(0.25, 0.7, gone), 1, stay);
    }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, out);
    gl.drawArrays(gl.POINTS, 0, n);
  }
  Kit.stage(canvas, setup, draw);
})();
