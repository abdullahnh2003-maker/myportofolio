/* ==========================================================
   Abdullah-b. — Portfolio · script.js
   Theme toggle · language switcher (EN/ID/AR) · nasyid player
   Typing effect · reveal on scroll · floating project window
   ========================================================== */
(() => {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));
  const isArabic = (s) => /[\u0600-\u06FF]/.test(s);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==========================================================
     NASAYID / AUDIO TRACKS — edit title & src here
     ========================================================== */
  const NASYID_TRACKS = [
    {
      id: "nasyid-1",
      title: {
        en: "Nasyid 1 — Ya Adzim",
        id: "Nasyid 1 — Ya Adzim",
        ar: "نشيد ١ — يا عظيم",
      },
      src: "./audio/nasyid-1.mp3",
    },
    {
      id: "nasyid-2",
      title: {
        en: "Nasyid 2 — Thola'al Badru",
        id: "Nasyid 2 — Thola'al Badru",
        ar: "نشيد ٢ — طلع البدر علينا",
      },
      src: "./audio/nasyid-2.mp3",
    },
    {
      id: "nasyid-3",
      title: {
        en: "Nasyid 3 — Peaceful Journey",
        id: "Nasyid 3 — Peaceful Journey",
        ar: "نشيد ٣ — رحلة السلام",
      },
      src: "./audio/nasyid-3.mp3",
    },
  ];

  /* ==========================================================
     TRANSLATIONS (EN / ID / AR)
     ========================================================== */
  const I18N = {
    en: {
      pageTitle: "Abdullah-b. — Portfolio",
      metaDesc: "Portfolio of Abdullah, a front-end web developer from Bantul, Indonesia.",
      navHome: "Home",
      navAbout: "About",
      navProjects: "Projects",
      navSkills: "Skills",
      navContact: "Contact",
      nasyidLabel: "Nasyid",
      heroEyebrow: "Front-end Web Developer · Indonesia",
      heroGreeting: "Hello, I'm",
      heroLead: 'A <strong>programmer</strong> who loves creating beautiful, modern and interactive websites.',
      ctaProjects: "View Projects",
      ctaSkills: "My Skills",
      aboutKicker: "Get to know me",
      aboutTitlePrefix: "About",
      aboutTitleAccent: "Me",
      aboutP1: "My name is <strong>Abdullah</strong>, I am Indonesian. I was born in Bantul on 05 March 2010.",
      aboutP2: "I am a front-end web developer. I can make websites more interactive with animation. I have learned HTML and CSS, and I use Visual Studio Code as my source code editor.",
      statProjects: "Projects",
      statCategories: "Categories",
      statTech: "Technologies",
      projectsKicker: "Selected work",
      projectsTitlePrefix: "My",
      projectsTitleAccent: "Projects",
      projectsSub: "Pick a category — the projects open in a floating window, so you never leave this page.",
      openBtn: "Open",
      catItTitle: "IT Project",
      catItDesc: "Websites, Python & Django work",
      catArabTitle: "Bahasa Arab",
      catArabDesc: "Arabic vlog projects",
      catEngTitle: "English",
      catEngDesc: "Unit 1, Unit 2 & Unit 3 projects",
      catTahfidzTitle: "Tahfidz",
      catTahfidzDesc: "Tasmi', posters & tahajji",
      catDiniyyahTitle: "Diniyyah",
      catDiniyyahDesc: "Aqidatuna, Fathul Aly, Nabiyyuna",
      skillsKicker: "What I work with",
      skillsTitlePrefix: "My",
      skillsTitleAccent: "Skills",
      skillHtml: "I've been learning HTML for quite a long time, and I think my skills are decent.",
      skillCss: "I've been learning CSS for quite a long time, and I think my skills are decent.",
      skillPython: "I've been learning Python for a while and I'm still growing in it.",
      skillTailwind: "I've been learning Tailwind for quite a long time, and I think my skills are decent.",
      skillDb: "Experience managing databases, writing SQL queries, and integrating them with Django applications.",
      skillDiniyyah: "A solid background in Aqidah, Fiqh, Sirah Nabawiyyah and Arabic — and I enjoy exploring classical Islamic texts.",
      readMore: "Read more",
      seeWork: "See my work",
      funLabel: "😴 Sleeping & eating",
      footerText: "If you want to contact me further or just want to chat, you can reach me here.",
      rights: "All rights reserved.",
      modalProjects: "Projects",
      searchPlaceholder: "Search projects…",
      noMatch: "No project matches your search.",
      allChip: "All",
      itemsSuffix: "items",
      typedWords: ["Abdullah", "a Front-end Developer", "a Web Enthusiast", "a Lifelong Learner"],
    },
    id: {
      pageTitle: "Abdullah-b. — Portofolio",
      metaDesc: "Portofolio Abdullah, pengembang web front-end dari Bantul, Indonesia.",
      navHome: "Beranda",
      navAbout: "Tentang",
      navProjects: "Proyek",
      navSkills: "Keahlian",
      navContact: "Kontak",
      nasyidLabel: "Nasyid",
      heroEyebrow: "Pengembang Web Front-end · Indonesia",
      heroGreeting: "Halo, saya",
      heroLead: "Seorang <strong>programmer</strong> yang suka membuat website indah, modern, dan interaktif.",
      ctaProjects: "Lihat Proyek",
      ctaSkills: "Keahlian Saya",
      aboutKicker: "Kenali saya",
      aboutTitlePrefix: "Tentang",
      aboutTitleAccent: "Saya",
      aboutP1: "Nama saya <strong>Abdullah</strong>, saya warga negara Indonesia. Saya lahir di Bantul pada 05 Maret 2010.",
      aboutP2: "Saya adalah pengembang web front-end. Saya dapat membuat website lebih interaktif dengan animasi. Saya telah mempelajari HTML dan CSS, serta menggunakan Visual Studio Code sebagai editor kode.",
      statProjects: "Proyek",
      statCategories: "Kategori",
      statTech: "Teknologi",
      projectsKicker: "Karya pilihan",
      projectsTitlePrefix: "Proyek",
      projectsTitleAccent: "Saya",
      projectsSub: "Pilih kategori — proyek terbuka di jendela mengambang tanpa meninggalkan halaman ini.",
      openBtn: "Buka",
      catItTitle: "Proyek IT",
      catItDesc: "Website, Python & Django",
      catArabTitle: "Bahasa Arab",
      catArabDesc: "Proyek vlog bahasa Arab",
      catEngTitle: "Bahasa Inggris",
      catEngDesc: "Proyek Unit 1, Unit 2 & Unit 3",
      catTahfidzTitle: "Tahfidz",
      catTahfidzDesc: "Tasmi', poster & tahajji",
      catDiniyyahTitle: "Diniyyah",
      catDiniyyahDesc: "Aqidatuna, Fathul Aly, Nabiyyuna",
      skillsKicker: "Yang saya kuasai",
      skillsTitlePrefix: "Keahlian",
      skillsTitleAccent: "Saya",
      skillHtml: "Saya sudah cukup lama belajar HTML dan kemampuan saya cukup baik.",
      skillCss: "Saya sudah cukup lama belajar CSS dan kemampuan saya cukup baik.",
      skillPython: "Saya sedang mempelajari Python dan terus berkembang.",
      skillTailwind: "Saya sudah cukup lama belajar Tailwind dan kemampuan saya cukup baik.",
      skillDb: "Berpengalaman mengelola basis data, menulis kueri SQL, dan mengintegrasikannya dengan aplikasi Django.",
      skillDiniyyah: "Dasar yang kuat di bidang Aqidah, Fiqh, Sirah Nabawiyyah, dan Bahasa Arab — serta gemar mengkaji kitab klasik.",
      readMore: "Baca selengkapnya",
      seeWork: "Lihat karya",
      funLabel: "😴 Tidur & makan",
      footerText: "Jika ingin menghubungi lebih lanjut atau sekadar mengobrol, silakan hubungi saya di sini.",
      rights: "Hak cipta dilindungi.",
      modalProjects: "Proyek",
      searchPlaceholder: "Cari proyek…",
      noMatch: "Tidak ada proyek yang cocok dengan pencarian.",
      allChip: "Semua",
      itemsSuffix: "item",
      typedWords: ["Abdullah", "Front-end Developer", "Penggemar Web", "Pembelajar Seumur Hidup"],
    },
    ar: {
      pageTitle: "عبد الله — معرض الأعمال",
      metaDesc: "معرض أعمال عبد الله، مطور واجهات أمامية من بانتول، إندونيسيا.",
      navHome: "الرئيسية",
      navAbout: "نبذة عني",
      navProjects: "المشاريع",
      navSkills: "المهارات",
      navContact: "تواصل معي",
      nasyidLabel: "نشيد",
      heroEyebrow: "مطور واجهات أمامية · إندونيسيا",
      heroGreeting: "مرحباً، أنا",
      heroLead: "<strong>مبرمج</strong> يحب بناء مواقع ويب جميلة وعصرية وتفاعلية.",
      ctaProjects: "عرض المشاريع",
      ctaSkills: "مهاراتي",
      aboutKicker: "تعرّف إليّ",
      aboutTitlePrefix: "نبذة",
      aboutTitleAccent: "عني",
      aboutP1: "اسمي <strong>عبد الله</strong>، من إندونيسيا. وُلدت في بانتول بتاريخ ٠٥ مارس ٢٠١٠.",
      aboutP2: "أنا مطور واجهات أمامية. أستطيع جعل المواقع أكثر تفاعلية بالرسوم المتحركة، وتعلمت HTML وCSS وأستخدم Visual Studio Code.",
      statProjects: "المشاريع",
      statCategories: "الفئات",
      statTech: "التقنيات",
      projectsKicker: "أعمال مختارة",
      projectsTitlePrefix: "مشاريعي",
      projectsTitleAccent: "",
      projectsSub: "اختر فئة وسيُفتح المشروع في نافذة منبثقة دون مغادرة الصفحة.",
      openBtn: "فتح",
      catItTitle: "مشاريع تقنية",
      catItDesc: "مواقع ويب، بايثون وجانغو",
      catArabTitle: "اللغة العربية",
      catArabDesc: "مشاريع مدونات فيديو عربية",
      catEngTitle: "اللغة الإنجليزية",
      catEngDesc: "مشاريع الوحدة ١ و٢ و٣",
      catTahfidzTitle: "التحفيظ",
      catTahfidzDesc: "تسميع، ملصقات وتهجئة",
      catDiniyyahTitle: "الدراسات الدينية",
      catDiniyyahDesc: "عقيدتنا، فتح العلي، نبينا",
      skillsKicker: "ما أعمل به",
      skillsTitlePrefix: "مهاراتي",
      skillsTitleAccent: "",
      skillHtml: "أتعلّم HTML منذ فترة طويلة ومستواي جيد.",
      skillCss: "أتعلّم CSS منذ فترة طويلة ومستواي جيد.",
      skillPython: "أتعلّم بايثون وما زلت أتطوّر فيها.",
      skillTailwind: "أتعلّم Tailwind منذ فترة طويلة ومستواي جيد.",
      skillDb: "خبرة في إدارة قواعد البيانات وكتابة استعلامات SQL وربطها بتطبيقات Django.",
      skillDiniyyah: "خلفية متينة في العقيدة والفقه والسيرة النبوية واللغة العربية ومطالعة الكتب التراثية.",
      readMore: "اقرأ المزيد",
      seeWork: "شاهد أعمالي",
      funLabel: "😴 النوم والأكل",
      footerText: "للتواصل أو الدردشة، يمكنك الوصول إليّ عبر الروابط التالية.",
      rights: "جميع الحقوق محفوظة.",
      modalProjects: "المشاريع",
      searchPlaceholder: "ابحث عن مشروع…",
      noMatch: "لا توجد مشاريع مطابقة لبحثك.",
      allChip: "الكل",
      itemsSuffix: "عناصر",
      typedWords: ["عبد الله", "مطور واجهات أمامية", "شغوف بتطوير الويب", "متعلم مدى الحياة"],
    },
  };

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
        { title: "Unit 1", desc: "English project · Unit 1", url: driveShare("1SjcqTUZEpcXDGz41GlLvTYgDqBaZAB3Z"), type: "file", img: "./galeri/UI.png" },
        { title: "Unit 2", desc: "English project · Unit 2", url: driveShare("1XxkoDpQVuER2LyuaCZ5cfM9LHikg9gqd"), type: "file", img: "./galeri/UI.png" },
        { title: "Unit 3", desc: "English project · Unit 3", url: driveShare("1ca6zm6BjXAmKA8GKzQCK5s5Ie56ooV2A"), type: "file", img: "./galeri/UI.png" },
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
    web: { icon: "fa-globe", label: { en: "Website", id: "Situs Web", ar: "موقع ويب" } },
    code: { icon: "fa-code", label: { en: "Source code", id: "Kode sumber", ar: "الشفرة المصدرية" } },
    video: { icon: "fa-circle-play", label: { en: "Video", id: "Video", ar: "فيديو" } },
    doc: { icon: "fa-file-lines", label: { en: "Document", id: "Dokumen", ar: "مستند" } },
    file: { icon: "fa-folder-open", label: { en: "Drive file", id: "Berkas Drive", ar: "ملف درايف" } },
  };

  const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

  /* ==========================================================
     LANGUAGE SWITCHER (EN / ID / AR)
     ========================================================== */
  const root = document.documentElement;
  let currentLang = I18N[root.getAttribute("lang")] ? root.getAttribute("lang") : "en";
  let restartTyping = null;

  function getCategoryTitle(id, lang) {
    const map = {
      it: I18N[lang].catItTitle,
      arab: I18N[lang].catArabTitle,
      english: I18N[lang].catEngTitle,
      tahfidz: I18N[lang].catTahfidzTitle,
      diniyyah: I18N[lang].catDiniyyahTitle,
    };
    return map[id] || byId[id]?.title || "";
  }

  function getCategoryDesc(id, lang) {
    const map = {
      it: I18N[lang].catItDesc,
      arab: I18N[lang].catArabDesc,
      english: I18N[lang].catEngDesc,
      tahfidz: I18N[lang].catTahfidzDesc,
      diniyyah: I18N[lang].catDiniyyahDesc,
    };
    return map[id] || byId[id]?.sub || "";
  }

  function syncNasyidSelectLabels(lang) {
    const select = $("#nasyidSelect");
    if (!select) return;
    [...select.options].forEach((opt, idx) => {
      const track = NASYID_TRACKS[idx];
      if (track) opt.textContent = track.title[lang] || track.title.en;
    });
    const activeTrack = NASYID_TRACKS[select.selectedIndex] || NASYID_TRACKS[0];
    const titleEl = $("#nasyidTitle");
    if (titleEl && activeTrack) {
      titleEl.textContent = activeTrack.title[lang] || activeTrack.title.en;
    }
  }

  function applyLang(lang, persist = true) {
    if (!I18N[lang]) lang = "en";
    currentLang = lang;
    const dict = I18N[lang];

    root.setAttribute("lang", lang);
    root.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    $$("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    $$("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":");
        if (attr && key && dict[key] !== undefined) {
          el.setAttribute(attr.trim(), dict[key].replace(/<[^>]+>/g, ""));
        }
      });
    });

    $$(".lang-btn").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
    });

    syncNasyidSelectLabels(lang);

    if (persist) {
      try {
        localStorage.setItem("lang", lang);
      } catch (e) {}
    }

    if (typeof restartTyping === "function") {
      restartTyping(dict.typedWords);
    }

    if (typeof modal !== "undefined" && modal.classList.contains("open") && state.id) {
      showProject(state.id, { preserveFilter: true });
    }
  }

  $$(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLang(btn.dataset.lang, true));
  });

  /* ==========================================================
     NASAYID / AUDIO PLAYER
     ========================================================== */
  const audioEl = $("#nasyidAudio");
  const playBtn = $("#nasyidPlayBtn");
  const playIcon = $("#nasyidPlayIcon");
  const quickToggle = $("#nasyidToggle");
  const selectEl = $("#nasyidSelect");
  const titleEl = $("#nasyidTitle");
  const muteBtn = $("#nasyidMuteBtn");
  const volIcon = $("#nasyidVolIcon");
  const volRange = $("#nasyidVolume");

  function syncAudioUI() {
    const isPlaying = audioEl && !audioEl.paused;
    if (playIcon) {
      playIcon.className = isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play";
    }
    if (playBtn) {
      playBtn.setAttribute("aria-label", isPlaying ? "Pause" : "Play");
    }
    if (quickToggle) {
      quickToggle.setAttribute("aria-pressed", String(isPlaying));
      quickToggle.classList.toggle("is-playing", Boolean(isPlaying));
    }
    if (volIcon && audioEl) {
      const muted = audioEl.muted || audioEl.volume === 0;
      volIcon.className = muted
        ? "fa-solid fa-volume-xmark"
        : audioEl.volume < 0.5
        ? "fa-solid fa-volume-low"
        : "fa-solid fa-volume-high";
    }
  }

  function initNasyidPlayer() {
    if (!audioEl) return;

    if (selectEl) {
      selectEl.innerHTML = NASYID_TRACKS.map(
        (t, idx) => `<option value="${esc(t.src)}" data-idx="${idx}">${esc(t.title[currentLang] || t.title.en)}</option>`
      ).join("");
    }

    const loadTrack = (index, autoplay = false) => {
      const track = NASYID_TRACKS[index] || NASYID_TRACKS[0];
      if (!track) return;
      if (selectEl) selectEl.selectedIndex = index;
      if (titleEl) titleEl.textContent = track.title[currentLang] || track.title.en;
      audioEl.src = track.src;
      if (autoplay) {
        audioEl.play().catch(() => {});
      }
      syncAudioUI();
    };

    loadTrack(0, false);

    if (volRange) {
      audioEl.volume = parseFloat(volRange.value) || 0.7;
      volRange.addEventListener("input", () => {
        audioEl.volume = parseFloat(volRange.value);
        if (audioEl.volume > 0) audioEl.muted = false;
        if (muteBtn) muteBtn.setAttribute("aria-pressed", String(audioEl.muted));
        syncAudioUI();
      });
    }

    const togglePlay = () => {
      if (!audioEl.src) loadTrack(selectEl ? selectEl.selectedIndex : 0, false);
      if (audioEl.paused) {
        audioEl.play().catch(() => {});
      } else {
        audioEl.pause();
      }
      syncAudioUI();
    };

    playBtn?.addEventListener("click", togglePlay);
    quickToggle?.addEventListener("click", togglePlay);

    selectEl?.addEventListener("change", () => {
      const wasPlaying = !audioEl.paused;
      loadTrack(selectEl.selectedIndex, wasPlaying);
    });

    muteBtn?.addEventListener("click", () => {
      audioEl.muted = !audioEl.muted;
      muteBtn.setAttribute("aria-pressed", String(audioEl.muted));
      syncAudioUI();
    });

    audioEl.addEventListener("play", syncAudioUI);
    audioEl.addEventListener("pause", syncAudioUI);
    audioEl.addEventListener("volumechange", syncAudioUI);
  }

  /* ==========================================================
     THEME
     ========================================================== */
  const metaTheme = $('meta[name="theme-color"]');
  const themeBtn = $("#themeToggle");

  function applyTheme(t, persist) {
    root.setAttribute("data-theme", t);
    if (metaTheme) metaTheme.setAttribute("content", t === "light" ? "#f4f6fb" : "#07090f");
    themeBtn?.setAttribute("aria-pressed", String(t === "light"));
    if (persist) {
      try {
        localStorage.setItem("theme", t);
      } catch (e) {}
    }
  }

  applyTheme(root.getAttribute("data-theme") || "dark", false);

  themeBtn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.classList.add("theme-anim");
    applyTheme(next, true);
    setTimeout(() => root.classList.remove("theme-anim"), 450);
  });

  matchMedia("(prefers-color-scheme: light)").addEventListener("change", (e) => {
    let saved = null;
    try {
      saved = localStorage.getItem("theme");
    } catch (err) {}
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

  burger?.addEventListener("click", () => setMenu(!nav.classList.contains("menu-open")));
  $$("#mobileNav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (progress) progress.style.transform = `scaleX(${max > 0 ? Math.min(y / max, 1) : 0})`;
      nav?.classList.toggle("scrolled", y > 12);
      toTop?.classList.toggle("show", y > 700);
      ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toTop?.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  const links = $$(".nav__links a, .mobile-nav a");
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

  function createTypewriter(el) {
    let timer = null;
    let activeList = I18N[currentLang]?.typedWords || ["Abdullah"];

    const run = (list) => {
      if (timer) clearTimeout(timer);
      activeList = Array.isArray(list) && list.length ? list : ["Abdullah"];
      if (!el) return;
      if (reduceMotion) {
        el.textContent = activeList[0];
        return;
      }
      let w = 0,
        i = 0,
        deleting = false;
      const tick = () => {
        const chars = [...activeList[w]];
        i += deleting ? -1 : 1;
        el.textContent = chars.slice(0, i).join("");
        let delay = deleting ? 38 : 75;
        if (!deleting && i === chars.length) {
          delay = 1500;
          deleting = true;
        } else if (deleting && i === 0) {
          deleting = false;
          w = (w + 1) % activeList.length;
          delay = 350;
        }
        timer = setTimeout(tick, delay);
      };
      tick();
    };

    return run;
  }

  restartTyping = createTypewriter(typedEl);
  restartTyping(I18N[currentLang]?.typedWords);

  /* ==========================================================
     REVEAL ON SCROLL + animated counters
     ========================================================== */
  function countUp(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    if (reduceMotion) {
      el.textContent = target;
      return;
    }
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
           <i class="fa-solid ${p.icon}"></i>${esc(getCategoryTitle(p.id, currentLang))}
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
    const allLabel = I18N[currentLang]?.allChip || "All";
    chipsEl.hidden = false;
    chipsEl.innerHTML = ["all", ...groups]
      .map(
        (g) =>
          `<button class="chip-btn" type="button" data-group="${esc(g)}" aria-pressed="${g === state.group}">${
            g === "all" ? esc(allLabel) : esc(g)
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

    const openLabel = I18N[currentLang]?.openBtn || "Open";

    gridEl.innerHTML = list
      .map((it, i) => {
        const t = TYPES[it.type] || TYPES.web;
        const typeLabel = t.label[currentLang] || t.label.en;
        const ar = isArabic(it.desc);
        return `
        <a class="item card" style="--i:${i}" href="${esc(it.url)}" target="_blank" rel="noopener noreferrer">
          <div class="item__media">
            <img src="${esc(encodeURI(it.img))}" alt="" loading="lazy" />
            <span class="badge"><i class="fa-solid ${t.icon}"></i>${esc(typeLabel)}</span>
          </div>
          <div class="item__body">
            <h4>${esc(it.title)}</h4>
            <p${ar ? ' class="ar" dir="rtl" lang="ar"' : ""}>${esc(it.desc)}</p>
            <span class="item__go">${esc(openLabel)} <i class="fa-solid fa-arrow-up-right-from-square"></i></span>
          </div>
        </a>`;
      })
      .join("");

    emptyEl.hidden = list.length > 0;
    const bodyEl = $(".modal__body", modal);
    if (bodyEl) bodyEl.scrollTop = 0;
  }

  function showProject(id, { preserveFilter = false } = {}) {
    const project = byId[id];
    if (!project) return;
    state.id = id;
    if (!preserveFilter) {
      state.group = "all";
      state.q = "";
      if (searchEl) searchEl.value = "";
    }

    const suffix = I18N[currentLang]?.itemsSuffix || "items";
    $("#modalTitle").textContent = getCategoryTitle(id, currentLang);
    $("#modalSub").textContent = `${getCategoryDesc(id, currentLang)} · ${project.items.length} ${suffix}`;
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
    setTimeout(() => $(".icon-btn[data-close]", modal)?.focus({ preventScroll: true }), 60);
  }

  function closeModal() {
    if (!modal.classList.contains("open")) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
  }

  document.addEventListener("click", (e) => {
    const opener = e.target.closest("[data-open]");
    if (opener) {
      e.preventDefault();
      openModal(opener.dataset.open, opener);
      return;
    }
    if (e.target.closest("[data-close]")) closeModal();
  });

  tabsEl?.addEventListener("click", (e) => {
    const tab = e.target.closest("[data-tab]");
    if (tab) showProject(tab.dataset.tab);
  });

  chipsEl?.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-group]");
    if (!chip) return;
    state.group = chip.dataset.group;
    $$(".chip-btn", chipsEl).forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
    renderItems();
  });

  searchEl?.addEventListener("input", () => {
    state.q = searchEl.value;
    renderItems();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal?.classList.contains("open")) return;
    if (e.key === "Escape") {
      closeModal();
      return;
    }
    if (e.key !== "Tab") return;
    const focusable = $$("button, a[href], input", panel).filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  /* ==========================================================
     IMAGE FALLBACKS + INIT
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

  initNasyidPlayer();
  applyLang(currentLang, false);

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
})();

const brandLogo = document.getElementById("brandLogo");
if (brandLogo) {
  brandLogo.addEventListener("error", () => {
    brandLogo.style.display = "none";
  });
}