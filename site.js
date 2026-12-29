// Builds the page from content.js
(() => {
  const $ = (q, el = document) => el.querySelector(q);
  const safe = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  const rich = (s) => safe(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const paras = (list = []) => list.map((t) => `<p>${rich(t)}</p>`).join("");
  const TROPHY = '<svg class="trophy" viewBox="0 0 24 24" aria-hidden="true"><path class="ear" d="M6.500 5H3.200c0 4 1.500 6.300 4.500 6.800M17.500 5h3.300c0 4-1.500 6.300-4.500 6.800"/><path d="M6 2.800h12v5.700c0 4-2.500 6.700-6 6.700S6 12.500 6 8.500Z"/><path d="M10.700 14.500h2.600v3.500h-2.600Z"/><path d="M7.300 18h9.400v3.200H7.300Z"/><path class="shine" d="M8.800 5.300v3.400c0 1.300.4 2.400 1 3.200"/></svg>';
  const facts = (f) => `<dl>${Object.entries(f).map(([k, v]) => `<div><dt>${safe(k)}</dt><dd>${rich(v)}${k === "Award" ? TROPHY : ""}</dd></div>`).join("")}</dl>`;
  const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ARROW = icon('<path d="M7 17 17 7M8 7h9v9"/>');
  const out = (name, url) => `<a class="go" href="${safe(url)}" target="_blank" rel="noopener">${safe(name)}${ARROW}</a>`;
  const media = (file, alt, focus, fit, poster) => (/\.(mp4|mov|webm)$/i.test(file)
    ? `<video src="images/${file}" aria-label="${safe(alt || "")}"${poster ? ` poster="images/${poster}"` : ""} autoplay muted loop playsinline controls></video>`
    : `<img src="images/${file}" alt="${safe(alt || "")}" style="object-position:${focus || "50% 50%"}"${fit ? ` class="${fit}"` : ""}>`);
  const visual = (p) => (p.slides ? `<div class="photo slides" role="group" aria-label="Photos"${p.shape ? ` style="--shape:${p.shape}"` : ""}>${reel(p.slides, "photo")}</div>` : p.phones ? `<div class="phones">${p.phones.map(([f, alt, name]) => `<figure><img src="images/${f}" alt="${safe(alt)}"><figcaption>${safe(name)}</figcaption></figure>`).join("")}</div>` : `<div class="photo"${p.shape ? ` style="--shape:${p.shape}"` : ""}>${media(p.image, p.alt, p.focus, p.fit, p.poster)}${p.labels ? `<div class="labels">${p.labels.map((l) => `<span>${safe(l)}</span>`).join("")}</div>` : ""}</div>`);
  const thumb = (p) => (p.thumb ? `<img class="gem" src="images/${p.thumb}" alt="">` : p.poster ? `<img src="images/${p.poster}" alt="">` : /\.(mp4|mov|webm)$/i.test(p.image) ? `<video src="images/${p.image}" muted playsinline preload="metadata"></video>` : `<img src="images/${p.image}" alt="" style="object-position:${p.focus || "50% 50%"}">`);

  const fun = (t) => (t ? `<div class="fun"><p><b>Fun fact</b>${rich(t)}</p></div>` : "");
  const quote = (q) => (q ? `<figure class="quote"><blockquote>${rich(q.text)}</blockquote><figcaption>${safe(q.by)}${q.link ? out(...q.link) : ""}</figcaption></figure>` : "");
  const rail = (list) => `<div class="reel" tabindex="0">${list.map((p) => media(p.image, p.alt, p.focus)).join("")}</div>`;
  const bar = (list, name) => `<div class="bar"><button type="button" class="turn back" aria-label="Previous ${name}">${icon('<path d="m14.500 6-6 6 6 6"/>')}</button><span class="dots">${list.map(() => "<i></i>").join("")}</span><button type="button" class="turn" aria-label="Next ${name}">${icon('<path d="m9.500 6 6 6-6 6"/>')}</button></div>`;
  const reel = (list, name) => rail(list) + bar(list, name);
  const album = (list) => (list ? `<div class="print album" role="group" aria-label="Photos">${reel(list, "photo")}</div>` : "");
  const folder = (p) => `<span class="folder" style="--c:${p.color}"><svg viewBox="0 0 100 78" preserveAspectRatio="none" aria-hidden="true"><path d="M0 12Q0 3 9 3H34Q39 3 42 7L46 12H91Q100 12 100 21V69Q100 78 91 78H9Q0 78 0 69Z"/></svg><i class="sheet a"></i><i class="sheet b"></i><span class="peek">${thumb(p)}</span><span class="flap"></span></span>`;

  /* ---------- icon bar ---------- */
  const ICONS = {
    linkedin: ["LinkedIn", '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><path d="M2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>'],
    github: ["GitHub", '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.500A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>'],
    email: ["Email", '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m22 7.5-8.97 5.5a2 2 0 0 1-2.06 0L2 7.5"/>'],
    instagram: ["Instagram", '<rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.2"/><path d="M17.5 6.5h.01"/>'],
  };
  $("#social").innerHTML = Object.entries(ICONS).map(([key, [name, d]]) => {
    const to = LINKS[key], tip = `<span class="tip" aria-hidden="true">${name}</span>`;
    if (!to) return `<a class="empty" role="link" aria-disabled="true" aria-label="${name}, link not added yet">${icon(d)}${tip}</a>`;
    return key === "email" ? `<a href="mailto:${safe(to)}" aria-label="Email">${icon(d)}${tip}</a>` : `<a href="${safe(to)}" target="_blank" rel="noopener" aria-label="${name}">${icon(d)}${tip}</a>`;
  }).join("");

  /* ---------- you ---------- */
  $("#me").innerHTML = `<div class="portrait glass"><img src="images/${ME.image}" alt="${safe(ME.alt)}" width="549" height="525"></div><h1>${safe(ME.name)}</h1><p>${safe(ME.line)}</p>`;

  /* ---------- about ---------- */
  $("#about").innerHTML = `<div class="split"><div class="words"><h2>About me</h2><h3>${safe(ABOUT.title)}</h3><p class="gos">${ABOUT.jumps.map((j) => `<a class="go" href="#${j.to}"${j.project >= 0 ? ` data-project="${j.project}"` : ""}>${safe(j.name)}${icon('<path d="M12 5v14M6 13l6 6 6-6"/>')}</a>`).join("")}</p><p class="place">${icon('<path d="M12 21s7-6.200 7-11.500a7 7 0 0 0-14 0C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.400"/>')}${safe(ABOUT.place)}</p>${facts(ABOUT.facts)}<p class="gos">${out("Resume", LINKS.resume)}</p></div>
    <div class="friends">${visual(ABOUT)}${fun(ABOUT.fun)}</div></div>`;

  /* ---------- experience ---------- */
  $("#experience").insertAdjacentHTML("beforeend", EXPERIENCE.map((e) => `<article class="split" id="${e.id}">
    <div class="words"><h3>${safe(e.title)}</h3><p class="lead">${rich(e.lead)}</p>${facts(e.facts)}${paras(e.text)}${e.info ? `<p class="info">${icon('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.800h.01"/>')}<span>${safe(e.info)}</span></p>` : ""}${e.links ? `<p class="gos">${Object.entries(e.links).map(([n, u]) => out(n, u)).join("")}</p>` : ""}${fun(e.fun)}</div>
    <div class="show"><div class="board">${media(e.image, e.alt, e.focus)}</div>${e.corner ? `<div class="print corner">${media(e.corner.image, e.corner.alt)}</div>` : ""}${e.credit ? `<p class="credit">${safe(e.credit)}</p>` : ""}<div class="under">${album(e.album)}${(e.prints || []).map((p) => `<div class="print${p.wide ? " wide" : ""}">${media(p.image, p.alt, p.focus)}</div>`).join("")}<div class="note">${e.note ? `<h4>${safe(e.note.title)}</h4><p>${rich(e.note.text)}</p>` : ""}${e.album ? quote(e.quote) : ""}</div></div>${e.album ? "" : quote(e.quote)}</div></article>`).join(""));

  // Every carousel turns by itself, and by hand. It waits while someone is using it or can't see it.
  const EVERY = 4500, calm = matchMedia("(prefers-reduced-motion: reduce)");
  function turns(a) {
    const track = $(".reel", a), dots = [...a.querySelectorAll(".dots i")], at = () => Math.round(track.scrollLeft / track.clientWidth);
    const show = () => dots.forEach((d, i) => d.classList.toggle("on", i === at()));
    const turn = (by) => track.scrollTo({ left: ((at() + by + dots.length) % dots.length) * track.clientWidth });
    let last = performance.now(), seen = false;
    const touched = () => { last = performance.now(); };
    a.querySelectorAll(".turn").forEach((b) => b.addEventListener("click", () => { touched(); turn(b.classList.contains("back") ? -1 : 1); }));
    for (const e of ["pointerdown", "pointermove", "touchmove", "wheel", "keydown"]) a.addEventListener(e, touched, { passive: true });
    track.addEventListener("scroll", show, { passive: true });
    new IntersectionObserver((e) => { seen = e.at(-1).isIntersecting; touched(); }, { threshold: 0.4 }).observe(track);
    const clock = setInterval(() => {
      if (!a.isConnected) return clearInterval(clock);
      const covered = $("#sheet").open && !$("#sheet").contains(a);
      if (!seen || covered || document.hidden || calm.matches || a.matches(":hover") || a.querySelector(":focus-visible")) return touched();
      if (performance.now() - last >= EVERY) { touched(); turn(1); }
    }, 250);
    dots[0].classList.add("on");
  }
  document.querySelectorAll(".album").forEach(turns);

  /* ---------- projects ---------- */
  $("#projects").insertAdjacentHTML("beforeend", `<div class="viewer">
    <div class="words" aria-live="polite"></div>
    <div class="strip" role="group" aria-label="Choose a project">${PROJECTS.map((p) => `<button type="button" aria-label="${safe(p.name)}">${folder(p)}<span class="label">${safe(p.short || p.name)}</span></button>`).join("")}</div>
    <div class="panel"></div></div>`);
  const viewer = $(".viewer"), buttons = [...viewer.querySelectorAll(".strip button")];
  let now = -1;
  function choose(i) {
    if (i === now) return;
    now = i;
    const p = PROJECTS[i], put = () => {
      viewer.style.setProperty("--c", p.color);
      $(".words", viewer).innerHTML = `<p class="kicker">${safe(p.name)}</p><h3>${safe(p.title)}</h3><p class="lead">${rich(p.lead)}</p>${facts(p.facts)}${p.about ? `<div class="course"><h4>${safe(p.about.title)}</h4><p>${rich(p.about.text)}</p></div>` : ""}<p class="gos">${p.more || p.steps ? `<button type="button" class="go more">${p.button || "How it was made"}${ARROW}</button>` : ""}${p.extra ? `<button type="button" class="go extra">${safe(p.extra.name)}${icon('<path d="M7 5v14l12-7z"/>')}</button>` : ""}${Object.entries(p.links || {}).map(([n, u]) => out(n, u)).join("")}</p>`;
      $(".panel", viewer).innerHTML = visual(p);
      $(".more", viewer)?.addEventListener("click", () => open({ ...p, role: p.facts.Context || p.facts.Tools, text: p.more }));
      $(".extra", viewer)?.addEventListener("click", () => open({ ...p, role: p.facts.Context }, p.steps.findIndex((q) => q.name === p.extra.step)));
      quiet();
    };
    buttons.forEach((b, k) => b.setAttribute("aria-pressed", k === i));
    viewer.classList.add("swap");
    setTimeout(() => { put(); viewer.classList.remove("swap"); }, viewer.dataset.ready ? 170 : 0);
    viewer.dataset.ready = 1;
  }
  buttons.forEach((b, i) => b.addEventListener("click", () => choose(i)));

  document.querySelectorAll("[data-project]").forEach((a) => a.addEventListener("click", () => choose(+a.dataset.project)));

  /* ---------- leadership ---------- */
  $("#leadership").insertAdjacentHTML("beforeend", `<div class="cards">${LEADERSHIP.map((l) => `<button type="button" class="glass card"><span class="pic">${media(l.image, l.alt, l.focus)}</span><span class="cap"><b>${safe(l.name)}</b><span>${safe(l.role)}</span></span><span class="round">${ARROW}</span></button>`).join("")}</div>`);
  document.querySelectorAll(".card").forEach((c, i) => { const l = LEADERSHIP[i]; c.addEventListener("click", () => open({ ...l, position: l.role, role: "Leadership" })); });

  /* ---------- graduation ---------- */
  $("#graduation").innerHTML = `<div class="frame">${rail(GRADUATION)}</div>${bar(GRADUATION, "photo")}`;
  turns($("#graduation"));

  /* ---------- glass sheet ---------- */
  const sheet = $("#sheet");
  function open(s, first = 0) {
    sheet.style.setProperty("--c", s.color);
    sheet.classList.toggle("full", !!s.position); // leadership fills the screen
    sheet.innerHTML = `<div class="top"><button type="button" class="round" aria-label="Close" autofocus>${icon('<path d="M6 6l12 12M18 6 6 18"/>')}</button><div><b>${safe(s.name)}</b><span>${safe(s.role)}</span></div></div>
      <div class="in"><div class="words" aria-live="polite"></div>${s.steps ? `<div class="strip" role="group" aria-label="${s.steps[0].title ? "Steps" : "Photos"}">${s.steps.map((p) => `<button type="button"><span class="thumb">${thumb(p)}</span><span class="label">${safe(p.name)}</span></button>`).join("")}</div>` : ""}<div class="panel"></div></div>`;
    // Each step can bring its own words. If it doesn't, only the picture changes.
    const picks = [...sheet.querySelectorAll(".strip button")];
    const show = (k) => {
      const p = s.steps ? s.steps[k] : s, words = `${s.position ? `<p class="position"><b>${safe(s.position)}</b><span>${safe(s.when)}</span></p>` : ""}<h3 id="sheet-title">${safe(p.title || s.title)}</h3>${paras(p.text || s.text)}<p class="gos">${p.jump ? `<button type="button" class="go jump">${safe(p.jump[0])}${icon('<path d="M7 5v14l12-7z"/>')}</button>` : ""}${Object.entries(s.links || {}).map(([n, u]) => out(n, u)).join("")}</p>`;
      if ($(".words", sheet).dataset.now !== words) { $(".words", sheet).innerHTML = words; $(".words", sheet).dataset.now = words; $(".jump", sheet)?.addEventListener("click", () => show(s.steps.findIndex((q) => q.name === p.jump[1]))); }
      $(".in", sheet).classList.toggle("wide", !!p.wide);
      $(".panel", sheet).innerHTML = visual(p);
      if (p.slides) turns($(".slides", sheet));
      picks.forEach((b, q) => b.setAttribute("aria-pressed", q === k));
      quiet();
    };
    picks.forEach((b, k) => b.addEventListener("click", () => show(k)));
    show(first);
    $(".round", sheet).addEventListener("click", () => sheet.close());
    sheet.showModal();
    sheet.scrollTop = 0;
    quiet();
  }
  sheet.addEventListener("click", (e) => { const b = sheet.getBoundingClientRect(); if (e.target === sheet && (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)) sheet.close(); });
  sheet.addEventListener("close", () => { if (!sheet.open) sheet.innerHTML = ""; });

  // Every video starts silent, and waits to be played for visitors who prefer less motion
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function quiet() { for (const v of document.querySelectorAll("video")) { if (v.dataset.set) continue; v.dataset.set = 1; v.muted = true; if (still) { v.autoplay = false; v.pause(); } } }
  quiet();

  choose(0);

  // Light on the glass follows the cursor
  addEventListener("pointermove", (e) => { for (const el of document.querySelectorAll(".glass")) { const b = el.getBoundingClientRect(); el.style.setProperty("--x", e.clientX - b.left + "px"); el.style.setProperty("--y", e.clientY - b.top + "px"); } }, { passive: true });

  /* ---------- your name follows along once the big ones are out of sight ---------- */
  const float = $("#float"), big = $("#me h1"), hero = $("#home");
  float.textContent = ME.name;
  const follow = () => {
    const b = big.getBoundingClientRect(), gone = b.bottom < 60 || (hero.getBoundingClientRect().bottom < hero.offsetHeight * 0.3 && b.top > innerHeight);
    float.classList.toggle("on", gone);
    $("#sections").style.setProperty("--shift", gone ? float.offsetWidth + 10 + "px" : "0px"); // the menu slides over to make room
    float.tabIndex = gone ? 0 : -1;
  };
  addEventListener("scroll", follow, { passive: true });
  addEventListener("resize", follow);
  follow();

  /* ---------- initials menu, with light and dark ---------- */
  const mine = $("#mine"), menu = $("#menu"), dark = $("#dark"), root = document.documentElement;
  const flip = (on) => { menu.hidden = !on; mine.setAttribute("aria-expanded", on); };
  mine.addEventListener("click", () => flip(menu.hidden));
  addEventListener("pointerdown", (e) => { if (!menu.hidden && !menu.contains(e.target) && !mine.contains(e.target)) flip(false); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { flip(false); mine.focus(); } });
  const theme = (on) => {
    root.dataset.theme = on ? "dark" : "light";
    dark.setAttribute("aria-checked", on);
    $('meta[name="theme-color"]').content = on ? "#17171b" : "#f6f6f6";
    dispatchEvent(new Event("theme"));
  };
  dark.addEventListener("click", () => { const on = root.dataset.theme !== "dark"; root.classList.add("fade"); theme(on); setTimeout(() => root.classList.remove("fade"), 500); try { localStorage.setItem("theme", on ? "dark" : "light"); } catch {} });
  theme(root.dataset.theme === "dark");

  const links = [...document.querySelectorAll("#sections a")], parts = links.map((a) => $(a.hash));
  const mark = () => {
    let on = parts.findLastIndex((el) => el.getBoundingClientRect().top < innerHeight * 0.45);
    if (on >= 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 4) on = parts.length - 1;
    links.forEach((a, i) => (i === on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current")));
  };
  addEventListener("scroll", mark, { passive: true });
  addEventListener("resize", mark);
  mark();
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
