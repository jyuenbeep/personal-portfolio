/* ============================================================
   Builds the page from content.js and data/books.json, and runs
   the interactions. Content lives in content.js, not here.
   ============================================================ */
(() => {
  const SITE = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- design data: drawings and layouts from the approved design ---------- */
  const ARROW = `<svg class="arr" aria-hidden="true" viewBox="0 0 9 9" width="18" height="18" shape-rendering="crispEdges"><path fill="#0B24FB" d="M0 4h9v1h-9zM6 2h1v1h-1zM7 3h1v1h-1zM7 5h1v1h-1zM6 6h1v1h-1zM5 1h1v1h-1zM5 7h1v1h-1z"/></svg>`;
  const WINDOW_ICONS = `<svg aria-hidden="true" width="78" height="18" viewBox="0 0 26 6" shape-rendering="crispEdges"><path fill="#FFFFFF" d="M0 5h5v1h-5zM10 0h6v6h-6zM11 2v3h4v-3zM20 0h1v1h-1zM25 0h1v1h-1zM21 1h1v1h-1zM24 1h1v1h-1zM22 2h2v2h-2zM21 4h1v1h-1zM24 4h1v1h-1zM20 5h1v1h-1zM25 5h1v1h-1z" fill-rule="evenodd"/></svg>`;
  const DPAD = `<svg class="gba__dpad" viewBox="0 0 3 3" width="54" height="54" shape-rendering="crispEdges"><path fill="#000000" d="M1 0h1v1h1v1h-1v1h-1v-1h-1v-1h1z"/></svg>`;

  // torn paper clip shapes, used by chips and cut-out letters
  const CLIP = {
    a: "polygon(4% 6%, 97% 0%, 100% 95%, 0% 100%)",
    b: "polygon(0% 0%, 95% 5%, 100% 100%, 5% 94%)",
    c: "polygon(3% 0%, 100% 7%, 94% 100%, 0% 93%)",
    d: "polygon(0% 8%, 98% 0%, 95% 93%, 6% 100%)",
  };
  const FONT = {
    serif: "font-family: var(--serif)",
    pixel: "font-family: var(--pixel)",
    bold: "font-family: var(--sans); font-weight: 800",
    thin: "font-family: var(--sans); font-weight: 200",
  };
  // cut-out headings, letter by letter: [background, text, font, size em, clip, raise em, tilt deg]
  const CUTOUTS = {
    Art: [["#0B24FB", "#FFF", "serif", 1.12, "a", 0, -4], ["#000", "#FFF", "pixel", 0.95, "b", 0.06, 3], ["#C6CEFF", "#000", "bold", 1.02, "c", -0.03, -2]],
    Reading: [["#000", "#FFF", "serif", 1.05, "a", 0, -3], ["#C6CEFF", "#000", "bold", 0.9, "b", 0.05, 2], ["#0B24FB", "#FFF", "serif", 1, "c", -0.02, -2], ["#000", "#FFF", "pixel", 0.92, "d", 0.05, 3], ["#C6CEFF", "#000", "thin", 1, "a", -0.04, -3], ["#0B24FB", "#FFF", "serif", 1, "b", 0.03, 2], ["#000", "#FFF", "bold", 0.95, "c", 0, -3]],
    Music: [["#0B24FB", "#FFF", "bold", 0.98, "a", 0, -3], ["#FFF", "#000", "serif", 1, "b", 0.04, 3], ["#C6CEFF", "#000", "pixel", 0.95, "c", -0.03, -2], ["#0B24FB", "#FFF", "serif", 1, "d", 0.03, 4], ["#FFF", "#000", "thin", 1, "a", 0, -3]],
  };
  // art collage frames, in content order: position and size in % of the pile
  const FRAMES = [
    { left: 0, top: 18, width: 34, z: 2, tilt: -2, ratio: "5 / 6", tape: "left: 50%; top: -16px; margin-left: -52px; --r: -4deg" },
    { left: 30, top: 57, width: 26, z: 4, tilt: 3, ratio: "4 / 3", tape: "right: -34px; top: 6px; --r: 40deg" },
    { left: 42, top: 1, width: 24, z: 3, tilt: 1.6, ratio: "1 / 1", stamp: true },
    { left: 60.5, top: 41, width: 21, z: 5, tilt: -2.4, ratio: "3 / 4" },
    { left: 73, top: 0, width: 26, z: 2, tilt: 2, ratio: "16 / 10", tape: "left: 50%; top: -16px; margin-left: -52px; --r: -4deg" },
    { left: 80, top: 47, width: 19.5, z: 6, tilt: 2.6, ratio: "4 / 5", stamp: true },
  ];
  const STICKERS = {
    feature: "right: -44px; bottom: -40px; width: 172px; --r: 9deg",
    window: "right: -16px; bottom: -24px; width: 92px; --r: 8deg",
    gba: "right: -14px; bottom: -34px; width: 116px; --r: -9deg",
  };
  // ring card tilts, repeated for any number of cards
  const TILT = [-3, 2.5, -1.5, 2, 3.5, -2.5, 2, -3.5, 1.5, -2, 3, -1.5, 2.5, -3, 1.5];
  // bookshelf spine colors [background, text], cycled so no two neighbours match
  const SPINES = [["#000000", "#FFFFFF"], ["#C6CEFF", "#000000"], ["#0B24FB", "#FFFFFF"], ["#FFFFFF", "#000000"], ["#7F90FF", "#000000"]];

  /* ---------- small builders ---------- */
  const facts = (rows, cls = "facts") => `<dl class="${cls}">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
  const slot = (label) => `<div class="slot" data-picture-slot>${esc(label)}</div>`;

  // brand marks (16 x 16), drawn before LinkedIn and GitHub links
  const MARKS = {
    github: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z",
    linkedin: "M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z",
  };
  const mark = (key, cls, size) => `<svg class="${cls}" viewBox="0 0 16 16" width="${size}" height="${size}" aria-hidden="true" focusable="false"><path fill="currentColor" d="${MARKS[key]}"/></svg>`;

  function fillLinks() {
    document.querySelectorAll("[data-link]").forEach((a) => {
      const key = a.dataset.link, url = SITE.links[key];
      if (!url) return a.remove();
      a.href = key === "email" ? "mailto:" + url : url;
      if (key === "resume" && a.hasAttribute("download")) a.download = url.split("/").pop();
      if (!a.textContent.trim()) a.textContent = url;
      if (MARKS[key] && !a.querySelector("svg")) { a.classList.add("tap--icon"); a.insertAdjacentHTML("afterbegin", mark(key, "tap__icon", "1em")); }
    });
    document.querySelectorAll("[data-text]").forEach((el) => { el.textContent = SITE[el.dataset.text] || ""; });
  }

  // Education and Work rows: logo over name, arrow halfway between neighbours
  function pathRow(list, items, isWork) {
    list.innerHTML = items.map((it, i) => {
      const logo = it.logo && SITE.logos[it.logo];
      const crest = logo ? `<span class="crest"><img src="${esc(logo.src)}" alt="" style="height: ${(logo.height / 64 * 100).toFixed(1)}%"></span>` : "";
      const body = `${crest}<span class="nm">${esc(it.name)}</span><span class="cap">${it.lines.map(esc).join("<br>")}</span>`;
      const inner = isWork ? `<a class="job" href="#${esc(it.clipping)}" data-to="${esc(it.clipping)}">${body}</a>` : body;
      return `<li${logo ? "" : ' class="no-logo"'}>${inner}${i < items.length - 1 ? ARROW : ""}</li>`;
    }).join("");
  }

  function renderBadge() {
    const b = SITE.badge;
    $("badge-photo").innerHTML = b.photo ? `<img class="badge__photo" src="${esc(b.photo.src)}" alt="${esc(b.photo.alt)}">` : slot("Your headshot");
    $("badge-title").textContent = b.title;
    $("badge-facts").innerHTML = b.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    const s = SITE.badgeSticker;
    $("badge-sticker").innerHTML = s ? `<img src="${esc(s.src)}" alt="${esc(s.alt)}">` : "";
  }

  function renderSkills() {
    const rot = [-1.2, 0.8, -0.5, 1.3, -0.9];
    let n = 0;
    $("skills").insertAdjacentHTML("beforeend", SITE.skills.map((g) => `<div><h4>${esc(g.group)}</h4><ul class="chips">${g.items.map((s) => {
      const i = n++;
      const best = (SITE.best || []).includes(s);
      return `<li class="tear-${"abc"[i % 3]}${best ? " is-best" : ""}" style="--r: ${rot[i % 5]}deg">${esc(s)}${best ? '<span class="visually-hidden"> (top skill)</span>' : ""}</li>`;
    }).join("")}</ul></div>`).join(""));
  }

  function renderCutouts() {
    document.querySelectorAll(".cutout[data-word]").forEach((h) => {
      const word = h.dataset.word, styles = CUTOUTS[word];
      h.innerHTML = [...word].map((ch, i) => {
        const [bg, fg, font, size, clip, raise, tilt] = styles[i % styles.length];
        return `<span aria-hidden="true" style="background: ${bg}; color: ${fg}; ${FONT[font]}; font-size: ${size}em; clip-path: ${CLIP[clip]}; transform: translateY(${raise}em) rotate(${tilt}deg)">${esc(ch)}</span>`;
      }).join("");
    });
  }

  /* ---------- projects ---------- */
  function windowShow(p, ratio, tilt, sticker) {
    const shots = p.shots || (p.screenshot ? [{ src: p.screenshot, alt: p.screenshotAlt || p.name }] : []);
    const many = shots.length > 1;
    const pic = !shots.length ? slot(p.name + " screenshot")
      : `<div class="shots" tabindex="0" role="group" aria-roledescription="carousel" aria-label="${esc(p.name)} screenshots">${shots.map((s) =>
          s.video
          ? `<video class="window__shot" src="${esc(s.video)}" poster="${esc(s.poster || "")}" muted loop playsinline preload="none" aria-label="${esc(s.alt || p.name)}"></video>`
          : `<img class="window__shot" src="${esc(s.src)}" alt="${esc(s.alt || p.name)}" loading="lazy">`).join("")}</div>` +
        (many ? `<div class="shots__nav"><button type="button" class="shots__btn" data-dir="-1" aria-label="Previous screenshot">&larr;</button><span class="shots__count" aria-live="polite">1 / ${shots.length}</span><button type="button" class="shots__btn" data-dir="1" aria-label="Next screenshot">&rarr;</button></div>` : "");
    return `<div class="window" style="--r: ${tilt}deg; --ratio: ${ratio}"><div class="window__bar" aria-hidden="true">${esc(p.name)}${WINDOW_ICONS}</div>${pic}</div>` +
      (p.sticker ? `<img src="images/${esc(p.sticker)}.svg" alt="" class="sticker" loading="lazy" style="${sticker}">` : "");
  }
  function phoneShow(p) {
    return `<div class="phone"><img src="images/globe.svg" alt="A globe with a travel route, drawn in ones and zeros, on a phone screen" loading="lazy"><span>${esc(p.name)}</span></div>`;
  }
  function gbaShow(p) {
    const screen = p.video
      ? `<video class="gba__shot" src="${esc(p.video)}" poster="${esc(p.poster || "")}" muted loop playsinline preload="none"></video>`
      : p.screenshot
      ? `<img class="gba__shot" src="${esc(p.screenshot)}" alt="">`
      : `<span style="left: 0; right: 0; top: 16px; font-size: 11px; line-height: 1.2; color: #000">type the letters as<br>fast as you can!</span>
<span style="left: 0; right: 0; top: 64px; font-size: 24px; line-height: 1; letter-spacing: 0.03em; color: #8A8F9E; white-space: nowrap"><span style="color: #0B24FB">ablrud</span>lbaru</span>
<span style="left: 8px; bottom: 10px; font-size: 12px; line-height: 1; color: #000">Seconds: 7</span>`;
    const label = p.video ? p.videoAlt || "Recording of the typing game running on a Game Boy Advance"
      : p.screenshot ? "The typing game running on a Game Boy Advance"
      : "The typing game on a handheld console: grey letters turn blue as they are typed, above a seconds counter";
    return `<div class="gba" role="img" aria-label="${esc(label)}">
<div class="gba__shoulder" aria-hidden="true" style="left: 26px"></div><div class="gba__shoulder" aria-hidden="true" style="right: 26px"></div>
<div class="gba__body" aria-hidden="true">${DPAD}
<div class="gba__btn" style="left: 352px; top: 62px"></div><div class="gba__btn" style="left: 326px; top: 92px"></div>
<div class="gba__grill" style="top: 146px"></div><div class="gba__grill" style="top: 162px"></div>
<div class="gba__bezel"><div class="gba__screen">${screen}</div></div>
</div>
${p.sticker ? `<img src="images/${esc(p.sticker)}.svg" alt="" class="sticker" loading="lazy" style="${STICKERS.gba}">` : ""}
</div>`;
  }

  // the GitHub mark, shown before any link to github.com
  const GITHUB_MARK = mark("github", "proj__icon", 18);
  const projLinks = (p) => p.links && p.links.length ? `<p class="proj__links">${p.links.map((l) => `<a href="${esc(l.href)}" target="_blank" rel="noopener">${/^https:\/\/github\.com\//.test(l.href) ? GITHUB_MARK : ""}${esc(l.label)} <span aria-hidden="true">&nearr;</span></a>`).join("")}</p>` : "";
  // the recording on the GBA screen plays while the console is on screen (never on its own with reduced motion)
  function wireGba() {
    document.querySelectorAll("video.gba__shot").forEach((v) => {
      if (calm.matches) { v.controls = true; return; }
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting) { v.preload = "auto"; v.play().catch(() => {}); } else v.pause();
      }, { threshold: 0.4 }).observe(v);
    });
  }
  // screenshot strips: swipe, scroll, or use the arrows
  function wireShots() {
    document.querySelectorAll(".window").forEach((win) => {
      const strip = win.querySelector(".shots"), count = win.querySelector(".shots__count");
      if (!strip || !count) return;
      const n = strip.children.length, at = () => Math.round(strip.scrollLeft / strip.clientWidth);
      // recordings play only while their slide is showing and the window is on screen (never on their own with reduced motion)
      let seen = false;
      const syncVideo = () => [...strip.children].forEach((el, i) => {
        if (el.tagName !== "VIDEO") return;
        if (seen && i === at() && !calm.matches) { el.preload = "auto"; el.play().catch(() => {}); } else el.pause();
      });
      if (strip.querySelector("video")) {
        new IntersectionObserver(([e]) => { seen = e.isIntersecting; syncVideo(); }, { threshold: 0.4 }).observe(strip);
        if (calm.matches) strip.querySelectorAll("video").forEach((v) => { v.controls = true; });
      }
      strip.addEventListener("scroll", () => { count.textContent = `${at() + 1} / ${n}`; syncVideo(); }, { passive: true });
      win.querySelectorAll(".shots__btn").forEach((b) => b.addEventListener("click", () => {
        const next = (at() + Number(b.dataset.dir) + n) % n;
        strip.scrollTo({ left: next * strip.clientWidth, behavior: calm.matches ? "auto" : "smooth" });
      }));
      strip.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault(); win.querySelector(`.shots__btn[data-dir="${e.key === "ArrowLeft" ? -1 : 1}"]`).click();
      });
    });
  }

  function renderProjects() {
    const [first, ...rest] = SITE.projects;
    const box = $("project-list");
    if (first) box.insertAdjacentHTML("beforeend", `<article class="feature">
<div class="feature__pic">${windowShow(first, "16 / 10", -0.8, STICKERS.feature)}</div>
<div class="feature__text">
<h3 class="feature__name">${esc(first.name)}</h3>
<p class="feature__tag">${esc(first.tagline)}</p>
<p class="feature__desc">${esc(first.text)}</p>
${facts([["Built with", first.built], ["When", first.when]], "facts facts--lg")}
${projLinks(first)}
</div></article>`);
    if (rest.length) box.insertAdjacentHTML("beforeend", `<div class="three">${rest.map((p) => {
      const show = p.show === "phone" ? phoneShow(p) : p.show === "gba" ? gbaShow(p) : `<div class="show__frame">${windowShow(p, "16 / 10", 0.7, STICKERS.window)}</div>`;
      return `<article><div class="show">${show}</div>
<h3 class="proj__name">${esc(p.name)}</h3>
<p class="proj__tag">${esc(p.tagline)}</p>
<p class="proj__desc">${esc(p.text)}</p>
${facts([["Built with", p.built], ["When", p.when]])}
${projLinks(p)}</article>`;
    }).join("")}</div>`);
    const more = SITE.moreProjects || [];
    if (more.length) box.insertAdjacentHTML("beforeend", `<ul class="also">${more.map((m) =>
      `<li><span class="also__label">Also</span> <strong>${esc(m.name)}</strong>, ${esc(m.text)}${m.built || m.when ? ` <span class="also__meta">(${esc([m.built, m.when].filter(Boolean).join(", "))})</span>` : ""}</li>`).join("")}</ul>`);
  }

  /* ---------- art collage ---------- */
  function renderArt() {
    $("pile").insertAdjacentHTML("beforeend", FRAMES.map((f, i) => {
      const a = SITE.art[i] || {};
      const pic = a.src ? `<img class="piece__img" src="${esc(a.src)}" alt="${esc(a.alt || a.title || "")}" loading="lazy">` : slot("Artwork " + (i + 1));
      const meta = [a.medium, a.year].filter(Boolean).join(", ");
      const cap = a.title ? `<figcaption><span class="piece__title">${esc(a.title)}</span>${meta ? `<span class="piece__meta">${esc(meta)}</span>` : ""}</figcaption>` : "";
      return `<figure class="piece${f.stamp ? " piece--stamp" : ""}" style="left: ${f.left}%; top: ${f.top}%; width: ${f.width}%; z-index: ${f.z}">
<div class="piece__tilt" style="--r: ${f.tilt}deg"><div class="piece__mat${f.stamp ? " stamp" : ""}" style="--ratio: ${f.ratio}">${pic}</div>${f.tape ? `<img src="images/tape.svg" alt="" class="tape" loading="lazy" style="${f.tape}">` : ""}</div>
${cap}</figure>`;
    }).join(""));
  }

  /* ---------- bookshelf (data/books.json, written by the daily update) ---------- */
  const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const fmtDate = (d) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || "");
    return m ? new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : null;
  };

  /* ---------- the page: state, ring, spotlight ---------- */
  class Page {
    constructor() {
      this.state = { book: 0, track: -1, front: 0 };
      this.books = []; this.tracks = (SITE.tracks || []).slice(0, 4);
      this.turn = 0; this.speed = 0; this.goal = null; this.drag = null;
      this.ring = $("ring");
    }
    setState(next) { Object.assign(this.state, next); this.render(); }

    buildRing() {
      const items = SITE.interests;
      this.ring.insertAdjacentHTML("beforeend", items.map((it, i) => `<button type="button" class="orb${it.technical ? " orb--tech" : ""}" data-i="${i}"><img src="images/${esc(it.icon)}.svg" alt="" draggable="false" loading="lazy"><span>${esc(it.name)}</span></button>`).join(""));
      // jump targets: the middle card of each group
      const middle = (list) => list.length ? list[Math.floor(list.length / 2)] : 0;
      const idx = items.map((_, i) => i);
      this.jumpTech = middle(idx.filter((i) => items[i].technical));
      this.jumpFun = middle(idx.filter((i) => !items[i].technical));
    }
    // Interests ring: drag it, or move the cursor side to side, to spin it
    layout() {
      const ring = this.ring;
      const cards = ring.querySelectorAll(".orb"), n = cards.length, w = ring.offsetWidth, small = w < 700;
      if (!n) return;
      const phone = w < 520;
      const rx = phone ? w * 0.42 : small ? Math.max(230, w * 0.62) : Math.min(560, w * 0.415), ry = phone ? 120 : small ? 152 : 166, k = phone ? 0.62 : small ? 0.8 : Math.min(1, 0.72 + w / 4800);
      let best = -2, front = 0;
      cards.forEach((el, i) => {
        const a = i * 2 * Math.PI / n + this.turn, c = Math.cos(a), d = (c + 1) / 2;
        el.style.transform = `translate(${(Math.sin(a) * rx).toFixed(1)}px, ${(c * ry).toFixed(1)}px) scale(${((0.56 + 0.44 * d) * k).toFixed(3)}) rotate(${TILT[i % TILT.length]}deg)`;
        el.style.zIndex = String(Math.round(d * 100) + 1);
        if (c > best) { best = c; front = i; }
      });
      if (front !== this.state.front) this.setState({ front });
    }
    run() {
      if (this.frame) return;
      this.ring.classList.add("spin"); let then = performance.now();
      const step = (now) => {
        this.frame = 0; const t = Math.min(6, Math.max(0.2, (now - then) / 16.7)); then = now;
        if (this.goal !== null) {
          const gap = this.goal - this.turn; this.turn += gap * (1 - Math.pow(0.88, t));
          if (Math.abs(gap) < 0.002) { this.turn = this.goal; this.goal = null; }
        } else { this.turn += this.speed * t; this.speed *= Math.pow(0.95, t); }
        this.layout();
        if (this.goal !== null || Math.abs(this.speed) > 0.0004) this.frame = requestAnimationFrame(step); else this.ring.classList.remove("spin");
      };
      this.frame = requestAnimationFrame(step);
    }
    spinTo(i) {
      const n = SITE.interests.length, full = 2 * Math.PI, want = -i * full / n;
      this.speed = 0; this.goal = want + Math.round((this.turn - want) / full) * full;
      if (calm.matches) { this.turn = this.goal; this.goal = null; this.layout(); } else this.run();
    }
    startRing() {
      const ring = this.ring;
      let last = null;
      window.addEventListener("pointermove", (e) => {
        if (!this.drag) return;
        const dx = e.clientX - this.drag.x; this.drag.x = e.clientX; this.drag.moved += Math.abs(dx);
        this.goal = null; this.turn += dx * 0.0042; this.speed = calm.matches ? 0 : dx * 0.0042; this.layout();
      });
      const up = () => {
        if (!this.drag) return;
        this.justDragged = this.drag.moved > 6; this.drag = null; ring.style.cursor = "";
        if (this.speed) this.run();
        setTimeout(() => { this.justDragged = false; }, 0);
      };
      window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
      ring.addEventListener("pointerdown", (e) => { if (e.button) return; this.drag = { x: e.clientX, moved: 0 }; this.speed = 0; ring.style.cursor = "grabbing"; });
      ring.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse" || this.drag || this.goal !== null || calm.matches) { last = e.clientX; return; }
        if (last !== null) { this.speed = Math.max(-0.05, Math.min(0.05, this.speed + (e.clientX - last) * 0.00016)); this.run(); }
        last = e.clientX;
      });
      ring.addEventListener("pointerleave", () => { last = null; });
      ring.addEventListener("click", (e) => {
        const card = e.target.closest(".orb");
        if (card && !this.justDragged) this.spinTo(Number(card.dataset.i));
      });
      window.addEventListener("resize", () => this.layout());
      this.layout();
    }

    // Company logo: go to its clipping and spotlight it until the cursor moves
    showJob(e, link) {
      const el = $(link.dataset.to);
      if (!el) return;
      e.preventDefault();
      if (this.unlight) this.unlight();
      const fits = el.offsetHeight < window.innerHeight - 40;
      el.focus({ preventScroll: true });
      el.scrollIntoView({ behavior: calm.matches ? "auto" : "smooth", block: fits ? "center" : "start" });
      el.classList.add("lit");
      // ignore movement until the page has stopped scrolling, then clear on the first real move
      let armed = false, x = e.screenX, y = e.screenY, top = null, still = 0, frame = 0;
      const off = () => this.unlight && this.unlight();
      const move = (m) => {
        const far = Math.abs(m.screenX - x) + Math.abs(m.screenY - y);
        if (!armed) { x = m.screenX; y = m.screenY; } else if (far > 4) off();
      };
      const other = () => { if (armed) off(); };
      const watch = () => {
        const t = el.getBoundingClientRect().top; still = top !== null && Math.abs(t - top) < 0.5 ? still + 1 : 0; top = t;
        if (still < 30) frame = requestAnimationFrame(watch); else armed = true;
      };
      frame = requestAnimationFrame(watch);
      const on = ["pointermove", "pointerdown", "wheel", "touchstart", "keydown"];
      on.forEach((n) => window.addEventListener(n, n === "pointermove" ? move : other, { passive: true }));
      this.unlight = () => {
        cancelAnimationFrame(frame); el.classList.remove("lit"); this.unlight = null;
        on.forEach((n) => window.removeEventListener(n, n === "pointermove" ? move : other));
      };
    }

    renderBooks() {
      let prev = -1;
      $("books").innerHTML = this.books.map((b, i) => {
        // cycle the five colors; never the same twice in a row
        let c = i % SPINES.length; if (c === prev) c = (c + 1) % SPINES.length; prev = c;
        const [bg, fg] = SPINES[c];
        const w = b.pages ? Math.max(44, Math.round(b.pages / 4.6)) : 64;
        const h = 205 + (hash((b.id || "") + b.title + b.author) % 126); // same height on every load
        return `<button type="button" class="book${bg === "#FFFFFF" ? " is-white" : ""}" data-pick="${i}" aria-pressed="false" aria-label="${esc(b.title)} by ${esc(b.author)}" data-w="${w}" data-h="${h}" style="width: ${w}px; height: ${h}px; --bg: ${bg}; --fg: ${fg}"><span class="book__title">${esc(b.title)}</span></button>`;
      }).join("");
      $("books").querySelectorAll(".book").forEach((el) => el.addEventListener("click", () => this.setState({ book: Number(el.dataset.pick) })));
    }
    // spines with a cover: the art across the top, the rest in the cover's own color
    paintSpines() {
      $("books").querySelectorAll(".book").forEach((el, i) => {
        const b = this.books[i]; if (!b || !b.cover) return;
        const img = new Image();
        img.onload = () => {
          el.classList.add("has-cover"); el.classList.remove("is-white");
          el.style.setProperty("--img", `url("${b.cover}")`);
          try {
            const c = document.createElement("canvas"); c.width = 12; c.height = 18;
            const x = c.getContext("2d"); x.drawImage(img, 0, 0, 12, 18);
            const d = x.getImageData(0, 0, 12, 18).data;
            // average the lower two thirds of the cover, leaning toward its more colorful pixels
            let r = 0, g = 0, bl = 0, n = 0;
            for (let p = 12 * 6 * 4; p < d.length; p += 4) {
              const w = 1 + (Math.max(d[p], d[p + 1], d[p + 2]) - Math.min(d[p], d[p + 1], d[p + 2])) / 40;
              r += d[p] * w; g += d[p + 1] * w; bl += d[p + 2] * w; n += w;
            }
            r = Math.round(r / n); g = Math.round(g / n); bl = Math.round(bl / n);
            const lum = (0.2126 * r + 0.7152 * g + 0.0722 * bl) / 255;
            el.style.setProperty("--bg", `rgb(${r} ${g} ${bl})`);
            el.style.setProperty("--fg", lum > 0.55 ? "#000000" : "#FFFFFF");
          } catch (e) { /* keep the palette color */ }
        };
        img.src = b.cover;
      });
    }

    // shrink spines evenly when the shelf is wider than its column, so every book stays in view
    fitShelf() {
      const shelf = $("books"), all = [...shelf.querySelectorAll(".book")];
      if (!all.length) return;
      const room = shelf.parentElement.clientWidth - 3 * (all.length - 1);
      const total = all.reduce((s, el) => s + Number(el.dataset.w), 0);
      const MIN = 30, ws = all.map((el) => Number(el.dataset.w));
      // scale the wider spines down; thin ones stop at MIN, so rescale the rest until it all fits
      let f = Math.min(1, room / total);
      for (let k = 0; k < 4 && f < 1; k++) {
        const fixed = ws.filter((w) => w * f < MIN).length * MIN, flex = ws.filter((w) => w * f >= MIN).reduce((s, w) => s + w, 0);
        if (flex) f = Math.min(1, (room - fixed) / flex);
      }
      const tall = Math.max(0.72, f); // shorter spines on a narrow shelf
      all.forEach((el, i) => {
        el.style.width = Math.max(MIN, Math.floor(ws[i] * f)) + "px";
        el.style.height = Math.round(Number(el.dataset.h) * tall) + "px";
      });
    }
    renderTracks() {
      $("tracks").innerHTML = this.tracks.map((t, i) => `<button type="button" class="track" data-pick="${i}" aria-pressed="false"><span class="track__title">${esc(t.title)}</span><span>${esc(t.artist)}</span></button>`).join("");
      $("tracks").querySelectorAll(".track").forEach((el) => el.addEventListener("click", () => {
        const i = Number(el.dataset.pick); this.setState({ track: this.state.track === i ? -1 : i });
      }));
    }

    // Draw whatever depends on state
    render() {
      const it = SITE.interests[this.state.front];
      if (it) {
        $("front-name").textContent = it.name; $("front-line").textContent = it.line || "";
        $("front-name").classList.toggle("is-long", it.name.length > 13);
      }
      const b = this.books[this.state.book];
      if (b) {
        const cv = $("book-cover");
        if (b.cover) { cv.src = b.cover; cv.alt = `Cover of ${b.title}`; cv.hidden = false; } else { cv.hidden = true; cv.removeAttribute("src"); }
        const t = $("book-title"); t.textContent = b.title;
        if (b.url) t.href = b.url; else t.removeAttribute("href");
        $("book-author").textContent = b.author;
        const date = fmtDate(b.dateRead), stars = b.rating ? `rated ${b.rating} of 5` : null;
        const second = [date && "Finished " + date, stars].filter(Boolean).join(", ");
        $("book-meta").innerHTML = [b.pages ? `${b.pages} pages` : null, second ? second[0].toUpperCase() + second.slice(1) : null].filter(Boolean).map(esc).join("<br>");
        $("books").querySelectorAll(".book").forEach((el, i) => el.setAttribute("aria-pressed", i === this.state.book));
      }
      $("tracks").querySelectorAll(".track").forEach((el, i) => el.setAttribute("aria-pressed", i === this.state.track));
      $("disc").classList.toggle("spinning", this.state.track >= 0);
    }
  }

  /* ---------- sections that depend on data ---------- */
  const TORN = { blue: "images/torn-edge-blue.svg", white: "images/torn-edge-pale.svg", art: "images/torn-edge-art.svg" };
  function setHas(what, yes) {
    document.querySelectorAll(`[data-needs="${what}"]`).forEach((el) => { el.hidden = !yes; });
    // each torn edge takes the color of the section above it; the last section makes room for the envelope
    let prev = "blue", lastBand = null;
    document.querySelectorAll(".band").forEach((band) => {
      if (band.hidden) return;
      const torn = band.querySelector(".torn");
      if (torn && TORN[prev]) torn.src = TORN[prev];
      band.classList.remove("is-last");
      prev = band.dataset.bg; lastBand = band;
    });
    if (lastBand) lastBand.classList.add("is-last");
  }

  /* ---------- first screen: fit the whole header on a laptop screen ---------- */
  // Lowers --k (header sizes in styles.css) until everything down to the Work row and the
  // bottom of the ID badge is visible without scrolling. Tablets and phones keep the design.
  function fitHeader() {
    const root = document.documentElement, room = window.innerHeight - 28;
    root.style.setProperty("--k", "1");
    if (window.innerWidth <= 1060) return;
    const parts = [".intro", ".hero", ".badge__card", ".badge__sticker"].map((s) => document.querySelector(s)).filter(Boolean);
    const bottom = () => Math.max(...parts.map((el) => el.getBoundingClientRect().bottom + window.scrollY));
    let k = 1;
    for (let i = 0; i < 12; i++) {
      const b = bottom();
      if (b <= room || k <= 0.5) break;
      k = Math.max(0.5, k * Math.min(0.985, room / b));
      root.style.setProperty("--k", k.toFixed(3));
    }
  }

  /* ---------- resume preview: look first, then download ---------- */
  function wireResume() {
    const box = $("resume"), dialog = box.querySelector("[role=dialog]"), img = $("resume-img"), opener = $("open-resume");
    const close = () => { box.hidden = true; document.body.style.overflow = ""; opener.focus({ preventScroll: true }); };
    opener.addEventListener("click", () => {
      if (!img.getAttribute("src")) img.src = SITE.links.resumePreview;
      box.hidden = false; document.body.style.overflow = "hidden";
      $("close-resume").focus({ preventScroll: true });
    });
    $("close-resume").addEventListener("click", close);
    box.addEventListener("click", (e) => { if (e.target === box) close(); });
    box.addEventListener("keydown", (e) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      // keep keyboard focus inside the preview
      const f = [...dialog.querySelectorAll("a[href], button")], first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- start ---------- */
  fillLinks();
  pathRow($("education-row"), SITE.education, false);
  pathRow($("work-row"), SITE.work, true);
  renderBadge(); renderSkills(); renderCutouts(); renderProjects(); wireShots(); wireGba(); renderArt();

  const page = new Page();
  page.buildRing();
  document.querySelectorAll(".job").forEach((a) => a.addEventListener("click", (e) => page.showJob(e, a)));
  document.querySelector('[data-do="toTech"]').addEventListener("click", () => page.spinTo(page.jumpTech));
  document.querySelector('[data-do="toFun"]').addEventListener("click", () => page.spinTo(page.jumpFun));
  page.renderTracks();
  // placeholder spines until the Goodreads data arrives
  page.books = (SITE.placeholderBooks || []).slice(0, 10);
  page.renderBooks();
  setHas("all", true);
  page.fitShelf();
  wireResume();
  fitHeader();
  window.addEventListener("resize", () => { fitHeader(); page.fitShelf(); });
  if (document.fonts) document.fonts.ready.then(fitHeader);
  window.addEventListener("load", fitHeader);
  page.startRing();
  page.render();

  // books arrive from our own data file; Goodreads is never contacted from the browser
  fetch("data/books.json", { cache: "no-cache" })
    .then((r) => (r.ok ? r.json() : null))
    .then((data) => {
      const books = (data && Array.isArray(data.books) ? data.books : []).filter((b) => b && b.title).slice(0, 10);
      if (!books.length) return;
      page.books = books; page.state.book = 0;
      page.renderBooks(); page.fitShelf(); page.paintSpines(); page.render();
    })
    .catch(() => {});
})();
