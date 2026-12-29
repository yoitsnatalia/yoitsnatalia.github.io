// The little things: a droid, some hidden Mickeys, and a few butterflies that have wandered down the page.
(() => {
  /* ---------- easy things to change ---------- */
  // Where each butterfly rests: a part of the page, how far across it, how far down it, and its size
  const PERCHES = [
    ["#about .photo", 0.97, 0.05, 25, 0.5], ["#about .photo", 0.02, 0.72, 18, 0.2], ["#about h3", 0.93, 0.02, 19, 0.8],
    ["#imagineering .board", 0.03, 0.0, 22, 0.9], ["#imagineering .album", 0.95, 0.98, 18, 0.3], ["#imagineering h3", 0.72, 0.06, 20, 0.6],
    ["#calnetix .print + .print", 0.9, 0.02, 20, 0.1], ["#calnetix .board", 0.99, 0.32, 23, 0.7],
    ["#run-the-future .board", 0.06, 1.0, 21, 0.4], ["#run-the-future h3", 0.66, 0.1, 18, 0.9], ["#run-the-future .board", 0.8, 0.0, 24, 0.2],
    ["#projects .strip button:nth-child(3) .folder", 0.86, 0.1, 20, 0.7], ["#projects .strip button:nth-child(1) .folder", 0.1, 0.98, 17, 0.3], ["#projects .panel", 0.95, 0.16, 24, 0.6],
    ["#graduation .frame", 0.06, 0.01, 26, 0.7], ["#graduation .frame", 0.985, 0.8, 22, 0.2], ["#leadership .card:last-child", 0.93, 0.02, 24, 0.3], ["#leadership .card:first-child", 0.36, 0.99, 19, 0.8], ["#leadership h2", 0.12, 0.35, 21, 0.6],
  ];
  const COLORS = [[242, 88, 143], [255, 148, 102], [243, 185, 77], [95, 124, 240], [166, 121, 232]];

  /* ---------- hidden Mickeys: how far across the section, how far down, size, tilt ---------- */
  const area = document.getElementById("imagineering");
  for (const [x, y, size, tilt] of [[45.5, 7, 30, -14], [98.5, 72, 24, 12], [31, 101, 20, 8], [62, -5, 17, -8]])
    area.insertAdjacentHTML("beforeend", `<svg class="mickey" viewBox="0 0 40 36" aria-hidden="true" style="left:${x}%;top:${y}%;width:${size}px;height:${size * 0.9}px;rotate:${tilt}deg"><circle cx="20" cy="22.500" r="12.500"/><circle cx="7.500" cy="8" r="7.300"/><circle cx="32.500" cy="8" r="7.300"/></svg>`);

  /* ---------- droid ---------- */
  document.querySelector("#imagineering .fun").insertAdjacentHTML("afterbegin", `<img class="droid" src="images/droid.webp" alt="A green and white BDX droid tilting its head" width="309" height="574">`);

  /* ---------- a rotor, and the d.school ---------- */
  document.querySelector("#calnetix .fun").insertAdjacentHTML("afterbegin", `<svg class="rotor" viewBox="-62 -62 124 124" role="img" aria-label="A rotor spinning inside a magnetic bearing">
    <circle r="55" fill="none" stroke="#8b8f9c" stroke-width="11"/><circle r="60" fill="none" stroke="#6d717e" stroke-width="1.500"/><g transform="rotate(22.5)"><path d="M-6-50h12v17q-6-2-12 0z" fill="#a9acb8"/><rect x="-9.5" y="-48" width="19" height="9.5" rx="2.5" fill="#d98a4e"/><path d="M-9.500-44.800h19M-9.500-41.700h19" stroke="#a85f2c" stroke-width="1"/></g><g transform="rotate(67.5)"><path d="M-6-50h12v17q-6-2-12 0z" fill="#a9acb8"/><rect x="-9.5" y="-48" width="19" height="9.5" rx="2.5" fill="#d98a4e"/><path d="M-9.500-44.800h19M-9.500-41.700h19" stroke="#a85f2c" stroke-width="1"/></g><g transform="rotate(112.5)"><path d="M-6-50h12v17q-6-2-12 0z" fill="#a9acb8"/><rect x="-9.5" y="-48" width="19" height="9.5" rx="2.5" fill="#d98a4e"/><path d="M-9.500-44.800h19M-9.500-41.700h19" stroke="#a85f2c" stroke-width="1"/></g><g transform="rotate(157.5)"><path d="M-6-50h12v17q-6-2-12 0z" fill="#a9acb8"/><rect x="-9.5" y="-48" width="19" height="9.5" rx="2.5" fill="#d98a4e"/><path d="M-9.500-44.800h19M-9.500-41.700h19" stroke="#a85f2c" stroke-width="1"/></g><g transform="rotate(202.5)"><path d="M-6-50h12v17q-6-2-12 0z" fill="#a9acb8"/><rect x="-9.5" y="-48" width="19" height="9.5" rx="2.5" fill="#d98a4e"/><path d="M-9.500-44.800h19M-9.500-41.700h19" stroke="#a85f2c" stroke-width="1"/></g><g transform="rotate(247.5)"><path d="M-6-50h12v17q-6-2-12 0z" fill="#a9acb8"/><rect x="-9.5" y="-48" width="19" height="9.5" rx="2.5" fill="#d98a4e"/><path d="M-9.500-44.800h19M-9.500-41.700h19" stroke="#a85f2c" stroke-width="1"/></g><g transform="rotate(292.5)"><path d="M-6-50h12v17q-6-2-12 0z" fill="#a9acb8"/><rect x="-9.5" y="-48" width="19" height="9.5" rx="2.5" fill="#d98a4e"/><path d="M-9.500-44.800h19M-9.500-41.700h19" stroke="#a85f2c" stroke-width="1"/></g><g transform="rotate(337.5)"><path d="M-6-50h12v17q-6-2-12 0z" fill="#a9acb8"/><rect x="-9.5" y="-48" width="19" height="9.5" rx="2.5" fill="#d98a4e"/><path d="M-9.500-44.800h19M-9.500-41.700h19" stroke="#a85f2c" stroke-width="1"/></g>
    <g class="spin"><circle r="29.500" fill="#cfd3de" stroke="#6d717e" stroke-width="1.500"/><g stroke="#8b8f9c" stroke-width="2.500" stroke-linecap="round"><path d="M0-28.500v6" transform="rotate(0)"/><path d="M0-28.500v6" transform="rotate(30)"/><path d="M0-28.500v6" transform="rotate(60)"/><path d="M0-28.500v6" transform="rotate(90)"/><path d="M0-28.500v6" transform="rotate(120)"/><path d="M0-28.500v6" transform="rotate(150)"/><path d="M0-28.500v6" transform="rotate(180)"/><path d="M0-28.500v6" transform="rotate(210)"/><path d="M0-28.500v6" transform="rotate(240)"/><path d="M0-28.500v6" transform="rotate(270)"/><path d="M0-28.500v6" transform="rotate(300)"/><path d="M0-28.500v6" transform="rotate(330)"/></g>
      <circle r="17" fill="#eef0f5" stroke="#6d717e" stroke-width="1.500"/><path d="M-3.500-17.500h7v6h-7z" fill="#6d717e"/><path d="M0 0V-17A17 17 0 0 1 17 0ZM0 0V17A17 17 0 0 1-17 0Z" fill="#b4b9c7" opacity="0.7"/><circle r="3.200" fill="#6d717e"/><circle cx="0" cy="-23.500" r="2.600" fill="#f2588f"/></g></svg>`);
  document.querySelector("#run-the-future .fun").insertAdjacentHTML("afterbegin", `<img class="dschool day" src="images/dschool.svg" alt="Stanford d.school" width="221" height="100"><img class="dschool night" src="images/dschool-dark.svg" alt="Stanford d.school" width="221" height="100">`);

  /* ---------- wanderers ---------- */
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const c = document.createElement("canvas"), g = c.getContext("2d");
  c.id = "wanderers"; c.setAttribute("aria-hidden", "true");
  document.body.append(c);
  let w, h, last = 0;
  const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; c.width = w * d; c.height = h * d; g.setTransform(d, 0, 0, d, 0, 0); };
  addEventListener("resize", fit); fit();
  const mouse = { x: -999, y: -999 };
  addEventListener("pointermove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
  // x and y are measured from the resting place, so a butterfly stays put on it while the page scrolls
  const all = PERCHES.map(([q, fx, fy, size, turn], i) => ({ q, fx, fy, size, turn: turn - 0.5, color: COLORS[(i * 2 + 3) % 5], x: 0, y: 0, vx: 0, vy: 0, face: 0, flap: i, state: calm ? "rest" : "away", fear: 0, seed: i * 2.7 }));

  function draw(b, x, y, open) {
    g.save(); g.translate(x, y); g.rotate(b.face); g.scale(b.size, b.size);
    const oval = (cx, cy, rx, ry, a) => { g.beginPath(); g.ellipse(cx, cy, rx, ry, a, 0, 6.3); g.fill(); };
    for (const s of [-1, 1]) {
      g.save(); g.scale(s * open, 1);
      g.fillStyle = `rgb(${b.color})`; oval(0.25, -0.15, 0.27, 0.17, -0.62); oval(0.18, 0.17, 0.19, 0.14, 0.7);
      g.fillStyle = "rgb(255 255 255 / 0.3)"; oval(0.27, -0.16, 0.16, 0.08, -0.62); oval(0.19, 0.18, 0.1, 0.06, 0.7);
      g.restore();
    }
    g.fillStyle = document.documentElement.dataset.theme === "dark" ? "#d9d6e6" : "#2b2930"; oval(0, 0, 0.035, 0.25, 0);
    g.restore();
  }

  requestAnimationFrame(function tick(now) {
    const dt = Math.min((now - last) / 1000, 0.05), t = now / 1000;
    last = now;
    g.clearRect(0, 0, w, h);
    for (const b of all) {
      const el = document.querySelector(b.q);
      if (!el) continue;
      const r = el.getBoundingClientRect(), px = r.left + r.width * b.fx, py = r.top + r.height * b.fy;
      if (b.state === "away") { // sets off from the top of the screen once its spot is in view
        if (py < 90 || py > h * 0.8) continue;
        b.state = "fly"; b.x = (px > w / 2 ? -1 : 1) * w * 0.28; b.y = -py - 30; b.vy = 60;
      }
      const far = Math.hypot(b.x, b.y);
      if (!calm && b.state === "rest" && Math.hypot(px - mouse.x, py - mouse.y) < 46) { b.state = "fly"; b.fear = 1.6; b.vx = (px < mouse.x ? -1 : 1) * 130; b.vy = -170; }
      let open = 0.82 + Math.sin(t * 1.1 + b.seed) * 0.14;
      if (b.state === "fly") {
        b.fear -= dt; b.flap += dt * 21;
        if (b.fear > 0) { b.vx += Math.cos(t * 3 + b.seed) * 260 * dt; b.vy += Math.sin(t * 4 + b.seed) * 260 * dt; }
        else {
          const v = Math.min(210, 26 + far * 1.5), k = Math.min(1, dt * 3), wob = Math.sin(t * 5 + b.seed) * Math.min(90, far);
          b.vx += (-b.x / (far + 0.01) * v + b.y / (far + 0.01) * wob - b.vx) * k; b.vy += (-b.y / (far + 0.01) * v - b.x / (far + 0.01) * wob - b.vy) * k;
          if (far < 3) { b.state = "rest"; b.x = b.y = b.vx = b.vy = 0; }
        }
        b.x += b.vx * dt; b.y += b.vy * dt;
        open = 0.6 + Math.cos(b.flap) * 0.4;
      }
      const want = b.state === "fly" && far > 20 ? Math.atan2(b.vx, -b.vy) : b.turn;
      b.face += Math.atan2(Math.sin(want - b.face), Math.cos(want - b.face)) * Math.min(1, dt * 6);
      const x = px + b.x, y = py + b.y;
      if (y > -40 && y < h + 40) draw(b, x, y, Math.max(0.15, open));
    }
    requestAnimationFrame(tick);
  });
})();
