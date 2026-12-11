(() => {
  const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
  const add = (tag, cls, parent) => { const e = document.createElement(tag); e.className = cls; parent.append(e); return e; };

  /* ---------- Bahasa Indonesia / English ---------- */
  const T = {
    id: {
      "nav.about":"About","nav.skills":"Skills","nav.exp":"Experience","nav.projects":"Projects","nav.gallery":"Gallery","nav.contact":"Contact",
      "hero.cta1":"Lihat game saya","hero.cta2":"Hubungi saya",
      "about.title":"Tentang Saya","about.bgT":"Latar Belakang","about.passionT":"Passion","about.nowT":"Saat Ini",
      "about.bg":"Lulusan jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) dari SMKN 12 Surabaya, dengan fondasi di pemrograman, pengembangan web, dan pembuatan game.",
      "about.passion":"Bersemangat dalam game development, 3D art, dan teknologi digital. Selalu berusaha menciptakan pengalaman bermain yang inovatif dan berkesan.",
      "about.now":"Menempuh pendidikan di Politeknik Elektronika Negeri Surabaya (PENS) jurusan Bisnis Digital, memadukan kemampuan teknis dengan wawasan bisnis untuk produk digital yang berdampak.",
      "skills.hard":"Hard Skills","skills.soft":"Soft Skills",
      "s.lead":"Kepemimpinan","s.team":"Kerja Tim","s.comm":"Komunikasi","s.prob":"Pemecahan Masalah","s.adapt":"Adaptabilitas",
      "exp.title":"Pengalaman","exp.1t":"Juara 2 Game Design UBAYA",
      "exp.2t":"Pengalaman Magang di Politeknik Elektronika Negeri Surabaya sebagai Game Art","exp.2d":"Juni 2025 – November 2025",
      "exp.3t":"Peserta Gameseed 2024 dan Gameseed 2026","exp.4t":"Peserta Spacejump (PENS)",
      "proj.title":"Proyek Game","proj.1":"Game Horor VR","proj.2":"Game 3D PC","proj.3":"Game 2D Visual Novel","proj.4":"Game 3D Mobile Action","proj.5":"Game 2.5D PC","proj.detail":"Lihat detail",
      "gal.title":"Galeri Blender",
      "svc.title":"Jasa Freelance","svc.1":"Gameplay, UI, PC, Mobile, Desain Game","svc.2t":"Modeling 3D","svc.2":"Karakter, Props, Environment",
      "contact.title":"Kontak",
      "foot.title":"Temukan aku juga di sini","foot.text":"Kode proyekku ada di GitHub, dan game-game dari studioku ada di website studio.","foot.studio":"🎮 Website Studio Game",
      "aria.menu":"Buka menu","aria.lang":"Switch to English"
    },
    en: {
      "nav.about":"About","nav.skills":"Skills","nav.exp":"Experience","nav.projects":"Projects","nav.gallery":"Gallery","nav.contact":"Contact",
      "hero.cta1":"See my games","hero.cta2":"Get in touch",
      "about.title":"About Me","about.bgT":"Background","about.passionT":"Passion","about.nowT":"Currently",
      "about.bg":"A graduate of Software and Game Development (PPLG) at SMKN 12 Surabaya, with a foundation in programming, web development, and game making.",
      "about.passion":"Passionate about game development, 3D art, and digital technology, always aiming to create innovative and memorable play experiences.",
      "about.now":"Studying Digital Business at Politeknik Elektronika Negeri Surabaya (PENS), combining technical skills with business insight to build digital products that make an impact.",
      "skills.hard":"Hard Skills","skills.soft":"Soft Skills",
      "s.lead":"Leadership","s.team":"Teamwork","s.comm":"Communication","s.prob":"Problem Solving","s.adapt":"Adaptability",
      "exp.title":"Experience","exp.1t":"2nd Place, Game Design UBAYA",
      "exp.2t":"Game Art Internship at Politeknik Elektronika Negeri Surabaya","exp.2d":"June 2025 – November 2025",
      "exp.3t":"Gameseed 2024 and Gameseed 2026 Participant","exp.4t":"Spacejump (PENS) Participant",
      "proj.title":"Game Projects","proj.1":"VR Horror Game","proj.2":"3D PC Game","proj.3":"2D Visual Novel Game","proj.4":"3D Mobile Action Game","proj.5":"2.5D PC Game","proj.detail":"View details",
      "gal.title":"Blender Gallery",
      "svc.title":"Freelance Services","svc.1":"Gameplay, UI, PC, Mobile, Game Design","svc.2t":"3D Modeling","svc.2":"Characters, Props, Environments",
      "contact.title":"Contact",
      "foot.title":"Find me elsewhere, too","foot.text":"My project code lives on GitHub, and my studio's games are on the studio website.","foot.studio":"🎮 Game Studio Website",
      "aria.menu":"Open menu","aria.lang":"Ganti ke Bahasa Indonesia"
    }
  };

  const nav = $(".navbar");
  $("#themeBtn")?.remove(); // mode terang/gelap dihapus (aman untuk halaman detail lama)
  let langBtn = $("#langBtn");
  if (!langBtn && nav) { langBtn = document.createElement("button"); langBtn.id = "langBtn"; langBtn.type = "button"; nav.append(langBtn); }

  const links = $(".nav-links"), menu = nav ? add("button", "menu-btn", nav) : null;
  let lang = "id";
  try { lang = localStorage.getItem("lang") || ((navigator.language || "id").startsWith("en") ? "en" : "id"); } catch (e) {}

  /* Label statis halaman detail game (deskripsi game tetap apa adanya) */
  const DET = [
    ["← Kembali ke Proyek","← Back to Projects"],["Galeri","Gallery"],["Ringkasan Game","Game Overview"],
    ["Fitur","Features"],["Fitur Utama","Features"],["Info Game","Game Info"],["Tema game","Game theme"],
    ["Tahun","Year"],["Peran","Role"],["Acara","Event"],
    ["🎮 Main di Itch.io","🎮 Play on Itch.io"],["🌐 Website Game","🌐 Game Website"]
  ];
  const translateDetail = l => $$(".back-btn,.screenshots-section h2,.overview h2,.features h2,.info-card h3,.info-row .label,.play-btn").forEach(el => {
    const t = el.dataset.orig || (el.dataset.orig = el.textContent.trim());
    const row = DET.find(r => r[0] === t || r[1] === t);
    if (row) el.textContent = row[l === "id" ? 0 : 1];
  });

  const apply = l => {
    lang = l;
    document.documentElement.lang = l;
    $$("[data-i18n]").forEach(el => { const v = T[l][el.dataset.i18n]; if (v) el.textContent = v; });
    if (langBtn) { langBtn.textContent = l === "id" ? "EN" : "ID"; langBtn.setAttribute("aria-label", T[l]["aria.lang"]); }
    if (menu) { menu.textContent = "☰"; menu.setAttribute("aria-label", T[l]["aria.menu"]); }
    translateDetail(l);
    try { localStorage.setItem("lang", l); } catch (e) {}
  };
  if (langBtn) langBtn.onclick = () => apply(lang === "id" ? "en" : "id");
  if (menu && links) {
    menu.onclick = () => links.classList.toggle("open");
    links.onclick = () => links.classList.remove("open");
  }
  apply(lang);

  /* ---------- Progress bar scroll ---------- */
  const xp = add("div", "xp", document.body);
  addEventListener("scroll", () => {
    xp.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)})`;
  }, { passive: true });

  /* ---------- Muncul saat scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("show");
  }), { threshold: 0.05 });
  $$(".fade").forEach(el => io.observe(el));

  /* ---------- Teks role mengetik ---------- */
  const role = $(".role");
  if (role) {
    const words = ["Indie Game Developer", "3D Artist", "Game Designer"];
    let w = 0, n = 0, step = 1;
    (function type() {
      n += step;
      role.textContent = words[w].slice(0, n);
      let wait = step > 0 ? 90 : 45;
      if (n === words[w].length) { step = -1; wait = 1400; }
      else if (n === 0) { step = 1; w = (w + 1) % words.length; }
      setTimeout(type, wait);
    })();
  }

  /* ---------- Kartu miring mengikuti kursor ---------- */
  if (matchMedia("(hover:hover) and (prefers-reduced-motion:no-preference)").matches) {
    $$(".project-card,.about-card,.service").forEach(c => {
      c.onmousemove = e => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(700px) rotateX(${-y * 9}deg) rotateY(${x * 9}deg) translateY(-6px)`;
      };
      c.onmouseleave = () => c.style.transform = "";
    });
  }

  /* ---------- Halaman detail game: galeri dipindah ke bawah Features ---------- */
  (() => {
    const sec = $(".screenshots-section"), content = $(".detail-content");
    if (sec && content) content.after(sec);
  })();

  /* ---------- Zoom gambar galeri / screenshot ---------- */
  $$(".gallery-item img,.screenshot-item img").forEach(img => img.onclick = () => {
    const z = add("div", "zoom", document.body);
    add("img", "", z).src = img.src;
    z.onclick = () => z.remove();
  });
  addEventListener("keydown", e => { if (e.key === "Escape") $(".zoom")?.remove(); });
})();
