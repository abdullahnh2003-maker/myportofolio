/* ==========================================================
   Abdullah-b. — Portfolio · script.js
   Theme toggle · typing effect · reveal on scroll
   Floating project window (data lives here, not in extra files)
   ========================================================== */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const isArabic = (s) => /[؀-ۿ]/.test(s);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==========================================================
     PROJECT DATA — edit / add your projects here
     type: web | code | video | doc | file
     ========================================================== */
  const drive = (id) => `https://drive.google.com/file/d/${id}/view?usp=sharing`;
  const driveShare = (id) => `https://drive.google.com/file/d/${id}/view?usp=drivesdk`;
  const gdoc = (id) =>
    `https://docs.google.com/document/d/${id}/edit?usp=sharing&ouid=113504794493991389407&rtpof=true&sd=true`;
  const PAGES = "https://abdullahnh2003-maker.github.io/html-dasar/";

  const books = [
    {
      name: "Aqidatuna",
      img: "./galeri/aqidatuna.png",
      tasmi: ["1Suq3nSPWjJQ9PXpPTTHo68R-3_Vlt4pc", "13ra1KsLtz2PO6hbo0fMxAWXy0pRMif3Q", "13V1ybQhnf5ObhBD3oQnOM-0LuxRf_GNL"],
      doc: "19-Riku2R9lTkZ8GjrpZGMU4aIfwyyVIL",
    },
    {
      name: "Fathul Aly",
      img: "./galeri/fathul-aly.png",
      tasmi: ["1tgF26wpvaJ0fljWvvLnlcFiMT19qjqz_", "1rimEGDd16NswkXa_j84GHDzIm_aRxhnH", "11XKGE-Zkw1LRkykxU7yQMjbiwFgKEigB"],
      doc: "1poqjzgw9Bec3h35y2B9APWn7VtCNHOa0",
    },
    {
      name: "Nabiyyuna",
      img: "./galeri/nabiyyuna.png",
      tasmi: ["1qjdlK0LsmMMeLiES_Atu7ERAFI7VRWP_", "1o7bAQB6KUjR23uwe8uoTZr5RDnioc3ib", "1GLPOqjg_EICKW_9i2o9kxNLHFXOf97Ky"],
      doc: "1dhRD16jcEYXxwXWW7B6dsoO8N1Z0v4Ae",
    },
  ];

  const PROJECTS = [
    {
      id: "it",
      title: "IT Project",
      icon: "fa-laptop-code",
      sub: "Websites, Python & Django work",
      items: [
        { title: "Profile Website", desc: "Simple profile website.", url: PAGES + "tugas-sampingan/website-profil/feedback", type: "web", img: "./galeri/portofolio.jpg" },
        { title: "Slicing Website", desc: "Coca-Cola / Nutriboost website slicing.", url: PAGES + "slecing/index.html", type: "web", img: "./galeri/UI.png" },
        { title: "Python", desc: "Python code for a prayer-times program.", url: "https://github.com/abdullahnh2003-maker/python3-intro/blob/main/Tugas/tugas-semester/main.py", type: "code", img: "./galeri/UI.png" },
        { title: "Jadwal Sholat Harian", desc: "Built out of boredom and to practice working with AI.", url: PAGES + "tugas-sampingan/belajar/python.html", type: "web", img: "./galeri/UI.png" },
        { title: "Jadwal Sholat & Kalender", desc: "Built out of boredom and to practice working with AI.", url: PAGES + "tugas-sampingan/belajar/kalender.html", type: "web", img: "./galeri/UI.png" },
        { title: "Code Web Perpus", desc: "Library website made with Django and SQL as a school assignment (with AI help).", url: "https://github.com/abdullahnh2003-maker/perpus-skl", type: "code", img: "./galeri/UI.png" },
      ],
    },
    {
      id: "arab",
      title: "Bahasa Arab",
      icon: "fa-language",
      sub: "Arabic vlog projects",
      items: [
        { title: "Vlog Project", desc: "قصة عن والدين", url: "https://youtu.be/peFaOV5mFLE?si=ztgMvbCXb8P0V6c2", type: "video", img: "./galeri/orang tua.png" },
        { title: "Vlog Project", desc: "حياتي في المعهد", url: "https://www.youtube.com/shorts/40id4WvljeM", type: "video", img: "./galeri/kehidupan.png" },
        { title: "Vlog Project", desc: "تفسير سورة الإخلاص", url: "https://www.youtube.com/shorts/YKKdE_h3aXY", type: "video", img: "./galeri/tafsir.png" },
      ],
    },
    {
      id: "english",
      title: "English",
      icon: "fa-spell-check",
      sub: "Unit 1, Unit 2 & Unit 3 projects",
      items: [
        {
          title: "Unit 1",
          desc: "English project · Unit 1",
          url: driveShare("1SjcqTUZEpcXDGz41GlLvTYgDqBaZAB3Z"),
          type: "file",
          img: "./galeri/UI.png",
        },
        {
          title: "Unit 2",
          desc: "English project · Unit 2",
          url: driveShare("1XxkoDpQVuER2LyuaCZ5cfM9LHikg9gqd"),
          type: "file",
          img: "./galeri/UI.png",
        },
        {
          title: "Unit 3",
          desc: "English project · Unit 3",
          url: driveShare("1ca6zm6BjXAmKA8GKzQCK5s5Ie56ooV2A"),
          type: "file",
          img: "./galeri/UI.png",
        },
      ],
    },
    {
      id: "tahfidz",
      title: "Tahfidz",
      icon: "fa-book-quran",
      sub: "Tasmi', posters & tahajji",
      items: [
        { title: "Tasmi' Juz 30", desc: "تَسْمِيعُ جُزْءِ ثَلَاثِينَ", url: "https://youtu.be/1brMHnOudEs?si=lt7LNjVX-9Skr_PR", type: "video", img: "./galeri/tasmi-30.png" },
        { title: "Tasmi' Juz 29", desc: "تَسْمِيعُ جُزْءِ تِسْعَةٍ وَعِشْرِينَ", url: drive("1UJq2dF17sS0zMgatpK7INhYZ63zIccYN"), type: "file", img: "./galeri/tasmi29.png" },
        { title: "Poster Project", desc: "Poster kitab Qoidah Samiriyyah", url: drive("1klBECxyRJcG-NkI0QJnSMNl-gi-gffhz"), type: "file", img: "./galeri/poster tahajji 3.png" },
        { title: "Tahajji", desc: "Tahajji al-Fatihah", url: drive("1em3a1EvBLtl2wafkxLKpEM9y5riQHWJ2"), type: "file", img: "./galeri/koidah samiriyyah.jpeg" },
      ],
    },
    {
      id: "diniyyah",
      title: "Diniyyah",
      icon: "fa-mosque",
      sub: "Aqidatuna, Fathul Aly, Nabiyyuna",
      items: [
        ...books.flatMap((b) =>
          b.tasmi.map((id, i) => ({
            title: `Tasmi' marhalah ${i + 1} ${b.name}`,
            desc: `Tasmi' · Marhalah ${i + 1} · ${b.name}`,
            url: drive(id),
            type: "file",
            img: b.img,
            group: b.name,
          }))
        ),
        ...books.map((b) => ({
          title: `Portofolio ${b.name}`,
          desc: `Portfolio document · ${b.name}`,
          url: gdoc(b.doc),
          type: "doc",
          img: b.img,
          group: b.name,
        })),
      ],
    },
  ];

  const TYPES = {
    web: { icon: "fa-globe", label: "Website" },
    code: { icon: "fa-code", label: "Source code" },
    video: { icon: "fa-circle-play", label: "Video" },
    doc: { icon: "fa-file-lines", label: "Document" },
    file: { icon: "fa-folder-open", label: "Drive file" },
  };

  const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

  /* ==========================================================
     THEME
     ========================================================== */
  const root = document.documentElement;
  const metaTheme = $('meta[name="theme-color"]');
  const themeBtn = $("#themeToggle");

  function applyTheme(t, persist) {
    root.setAttribute("data-theme", t);
    if (metaTheme) metaTheme.setAttribute("content", t === "light" ? "#f4f6fb" : "#07090f");
    themeBtn.setAttribute("aria-pressed", String(t === "light"));
    if (persist) {
      try { localStorage.setItem("theme", t); } catch (e) { /* storage blocked */ }
    }
  }

  applyTheme(root.getAttribute("data-theme") || "dark", false);

  themeBtn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.classList.add("theme-anim");
    applyTheme(next, true);
    setTimeout(() => root.classList.remove("theme-anim"), 450);
  });

  matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
    let saved = null;
    try { saved = localStorage.getItem("theme"); } catch (err) { /* ignore */ }
    if (!saved) applyTheme(e.matches ? "light" : "dark", false);
  });

  /* ==========================================================
     NAV — mobile menu, scrolled state, active link, progress
     ========================================================== */
  const nav = $("#nav");
  const burger = $("#burger");
  const progress = $("#progress");
  const toTop = $("#toTop");

  function setMenu(open) {
    nav.classList.toggle("menu-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  burger.addEventListener("click", () => setMenu(!nav.classList.contains("menu-open")));
  $$("#mobileNav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      nav.classList.toggle("scrolled", y > 12);
      toTop.classList.toggle("show", y > 700);
      ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  // Active section highlight
  const links = $$('.nav__links a, .mobile-nav a');
  const sections = ["home", "about", "projects", "skills", "contact"].map((id) => document.getElementById(id));
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => s && spy.observe(s));

  /* ==========================================================
     TYPING EFFECT
     ========================================================== */
  const typedEl = $("#typed");
  const words = ["Abdullah", "a Front-end Developer", "a Web Enthusiast", "a Lifelong Learner"];

  function typewriter(el, list) {
    if (reduceMotion) {
      el.textContent = list[0];
      return;
    }
    let w = 0, i = 0, deleting = false;
    const tick = () => {
      const chars = [...list[w]];
      i += deleting ? -1 : 1;
      el.textContent = chars.slice(0, i).join("");
      let delay = deleting ? 38 : 75;
      if (!deleting && i === chars.length) { delay = 1500; deleting = true; }
      else if (deleting && i === 0) { deleting = false; w = (w + 1) % list.length; delay = 350; }
      setTimeout(tick, delay);
    };
    tick();
  }
  typewriter(typedEl, words);

  /* ==========================================================
     REVEAL ON SCROLL + animated counters
     ========================================================== */
  function countUp(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    if (reduceMotion) { el.textContent = target; return; }
    const start = performance.now();
    const dur = 1300;
    const step = (now) => {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const revealIO = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        $$("[data-count]", e.target).forEach(countUp);
        if (e.target.matches("[data-count]")) countUp(e.target);
        revealIO.unobserve(e.target);
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
  );
  $$(".reveal").forEach((el) => revealIO.observe(el));

  // Spotlight that follows the pointer on cards
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest && e.target.closest(".card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  });

  /* ==========================================================
     COUNTS ON PROJECT CARDS + ABOUT STAT
     ========================================================== */
  PROJECTS.forEach((p) => {
    const el = $(`[data-count-for="${p.id}"]`);
    if (el) el.textContent = p.items.length;
  });
  const total = PROJECTS.reduce((n, p) => n + p.items.length, 0);
  const totalEl = $("[data-total-projects]");
  if (totalEl) totalEl.dataset.count = total;

  /* ==========================================================
     FLOATING PROJECT WINDOW
     ========================================================== */
  const modal = $("#modal");
  const panel = $(".modal__panel", modal);
  const tabsEl = $("#modalTabs");
  const chipsEl = $("#modalChips");
  const gridEl = $("#modalGrid");
  const emptyEl = $("#modalEmpty");
  const searchEl = $("#modalSearch");
  const state = { id: null, group: "all", q: "" };
  let lastTrigger = null;

  function renderTabs() {
    tabsEl.innerHTML = PROJECTS.map(
      (p) =>
        `<button class="tab" type="button" role="tab" data-tab="${p.id}" aria-selected="${p.id === state.id}">
           <i class="fa-solid ${p.icon}"></i>${esc(p.title)}
         </button>`
    ).join("");
  }

  function renderChips(project) {
    const groups = [...new Set(project.items.map((i) => i.group).filter(Boolean))];
    if (!groups.length) {
      chipsEl.innerHTML = "";
      chipsEl.hidden = true;
      return;
    }
    chipsEl.hidden = false;
    chipsEl.innerHTML = ["all", ...groups]
      .map(
        (g) =>
          `<button class="chip-btn" type="button" data-group="${esc(g)}" aria-pressed="${g === state.group}">${
            g === "all" ? "All" : esc(g)
          }</button>`
      )
      .join("");
  }

  function renderItems() {
    const project = byId[state.id];
    const q = state.q.trim().toLowerCase();
    const list = project.items.filter(
      (it) =>
        (state.group === "all" || it.group === state.group) &&
        (!q || (it.title + " " + it.desc + " " + (it.group || "")).toLowerCase().includes(q))
    );

    gridEl.innerHTML = list
      .map((it, i) => {
        const t = TYPES[it.type] || TYPES.web;
        const ar = isArabic(it.desc);
        return `
        <a class="item card" style="--i:${i}" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">
          <div class="item__media">
            <img src="${esc(encodeURI(it.img))}" alt="" loading="lazy" />
            <span class="badge"><i class="fa-solid ${t.icon}"></i>${t.label}</span>
          </div>
          <div class="item__body">
            <h4>${esc(it.title)}</h4>
            <p${ar ? ' class="ar" dir="rtl" lang="ar"' : ""}>${esc(it.desc)}</p>
            <span class="item__go">Open <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
          </div>
        </a>`;
      })
      .join("");

    emptyEl.hidden = list.length > 0;
    $(".modal__body", modal).scrollTop = 0;
  }

  function showProject(id) {
    const project = byId[id];
    if (!project) return;
    state.id = id;
    state.group = "all";
    state.q = "";
    searchEl.value = "";

    $("#modalTitle").textContent = project.title;
    $("#modalSub").textContent = `${project.sub} · ${project.items.length} items`;
    $("#modalIcon").innerHTML = `<i class="fa-solid ${project.icon}"></i>`;

    renderTabs();
    renderChips(project);
    renderItems();
  }

  function openModal(id, trigger) {
    lastTrigger = trigger || null;
    showProject(id);
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    setTimeout(() => $(".icon-btn[data-close]", modal).focus({ preventScroll: true }), 60);
  }

  function closeModal() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
  }

  // Open from any [data-open] button
  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (opener) {
      e.preventDefault();
      openModal(opener.dataset.open, opener);
      return;
    }
    if (e.target.closest("[data-close]")) closeModal();
  });

  tabsEl.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-tab]");
    if (tab) showProject(tab.dataset.tab);
  });

  chipsEl.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-group]");
    if (!chip) return;
    state.group = chip.dataset.group;
    $$(".chip-btn", chipsEl).forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    renderItems();
  });

  searchEl.addEventListener("input", () => {
    state.q = searchEl.value;
    renderItems();
  });

  // Keyboard: Esc closes, Tab stays inside the window
  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key === "Escape") { closeModal(); return; }
    if (e.key !== "Tab") return;
    const focusable = $$('button, a[href], input', panel).filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ==========================================================
     IMAGE FALLBACKS (missing files just show the gradient)
     ========================================================== */
  document.addEventListener(
    "error",
    (e) => {
      if (e.target.tagName === "IMG") e.target.classList.add("img-fail");
    },
    true
  );
  $$("img").forEach((img) => {
    if (img.complete && img.naturalWidth === 0) img.classList.add("img-fail");
  });

  /* ==========================================================
     MISC
     ========================================================== */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
})();

const brandLogo = document.getElementById("brandLogo");
if (brandLogo) {
  brandLogo.addEventListener("error", () => {
    brandLogo.style.display = "none";
  });
}