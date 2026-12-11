(() => {
  const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
  const add = (tag, cls, parent) => { const e = document.createElement(tag); e.className = cls; parent.append(e); return e; };

  /* ---------- Bahasa (ID / EN) ---------- */
  const T = {
    id: {
      "nav.about":"Tentang","nav.skills":"Skill","nav.exp":"Pengalaman","nav.projects":"Game","nav.gallery":"Galeri","nav.contact":"Kontak",
      "hero.hello":"Halo, aku","hero.lead":"Aku bikin game dan model 3D dari Surabaya, dari ide kecil sampai bisa dimainkan.",
      "hero.cta1":"Lihat game saya","hero.cta2":"Hubungi saya","hero.sticker":"Unity • Blender",
      "about.title":"Tentang aku","about.bgT":"Latar belakang","about.passionT":"Yang aku suka","about.nowT":"Saat ini",
      "about.bg":"Lulusan jurusan Pengembangan Perangkat Lunak dan Gim (PPLG) dari SMKN 12 Surabaya, dengan fondasi di pemrograman, pengembangan web, dan pembuatan game.",
      "about.passion":"Bersemangat dalam game development, 3D art, dan teknologi digital. Selalu berusaha menciptakan pengalaman bermain yang inovatif dan berkesan.",
      "about.now":"Menempuh pendidikan di Politeknik Elektronika Negeri Surabaya (PENS) jurusan Bisnis Digital, memadukan kemampuan teknis dengan wawasan bisnis untuk produk digital yang berdampak.",
      "skills.hard":"Hard skills","skills.soft":"Soft skills",
      "s.lead":"Kepemimpinan","s.team":"Kerja tim","s.comm":"Komunikasi","s.prob":"Pemecahan masalah","s.adapt":"Adaptabilitas",
      "exp.title":"Pengalaman","exp.1t":"Juara 2 Game Design UBAYA",
      "exp.2t":"Magang sebagai Game Art di Politeknik Elektronika Negeri Surabaya","exp.2d":"Juni 2025 – November 2025",
      "exp.3t":"Peserta Gameseed 2024 dan Gameseed 2026","exp.4t":"Peserta Spacejump (PENS)",
      "proj.title":"Proyek game","proj.1":"Game horor VR","proj.2":"Game 3D PC","proj.3":"Game visual novel 2D","proj.4":"Game aksi 3D mobile","proj.5":"Game 2.5D PC","proj.detail":"Lihat detail",
      "gal.title":"Galeri Blender",
      "svc.title":"Jasa freelance","svc.1":"Gameplay, UI, PC, Mobile, desain game","svc.2t":"Modeling 3D","svc.2":"Karakter, props, environment",
      "contact.title":"Kontak",
      "foot.title":"Cari aku di sini juga","foot.text":"Kode proyekku ada di GitHub, dan game-game studioku ada di website studio.","foot.studio":"Website studio game",
      "aria.menu":"Buka menu","aria.lang":"Switch to English"
    },
    en: {
      "nav.about":"About","nav.skills":"Skills","nav.exp":"Experience","nav.projects":"Games","nav.gallery":"Gallery","nav.contact":"Contact",
      "hero.hello":"Hi, I'm","hero.lead":"I make games and 3D models in Surabaya, from a small idea all the way to something playable.",
      "hero.cta1":"See my games","hero.cta2":"Get in touch","hero.sticker":"Unity • Blender",
      "about.title":"About me","about.bgT":"Background","about.passionT":"What I love","about.nowT":"Right now",
      "about.bg":"A graduate of Software and Game Development (PPLG) at SMKN 12 Surabaya, with a foundation in programming, web development, and making games.",
      "about.passion":"Passionate about game development, 3D art, and digital technology, always aiming to create play experiences that feel fresh and memorable.",
      "about.now":"Studying Digital Business at Politeknik Elektronika Negeri Surabaya (PENS), pairing technical skills with business insight to build digital products that matter.",
      "skills.hard":"Hard skills","skills.soft":"Soft skills",
      "s.lead":"Leadership","s.team":"Teamwork","s.comm":"Communication","s.prob":"Problem solving","s.adapt":"Adaptability",
      "exp.title":"Experience","exp.1t":"2nd Place, Game Design UBAYA",
      "exp.2t":"Game Art Intern at Politeknik Elektronika Negeri Surabaya","exp.2d":"June 2025 – November 2025",
      "exp.3t":"Gameseed 2024 and Gameseed 2026 Participant","exp.4t":"Spacejump (PENS) Participant",
      "proj.title":"Game projects","proj.1":"VR horror game","proj.2":"3D PC game","proj.3":"2D visual novel game","proj.4":"3D mobile action game","proj.5":"2.5D PC game","proj.detail":"View details",
      "gal.title":"Blender gallery",
      "svc.title":"Freelance services","svc.1":"Gameplay, UI, PC, Mobile, game design","svc.2t":"3D modeling","svc.2":"Characters, props, environments",
      "contact.title":"Contact",
      "foot.title":"Find me elsewhere too","foot.text":"My project code lives on GitHub, and my studio's games are on the studio website.","foot.studio":"Game studio website",
      "aria.menu":"Open menu","aria.lang":"Ganti ke Bahasa Indonesia"
    }
  };

  const nav = $(".navbar");
  $("#themeBtn")?.remove(); // mode terang/gelap dihapus (aman untuk halaman detail lama)
  let langBtn = $("#langBtn");
  if (!langBtn && nav) { langBtn = document.createElement("button"); langBtn.id = "langBtn"; langBtn.type = "button"; nav.append(langBtn); }

  const menu = nav ? add("button", "menu-btn", nav) : null;
  const links = $(".nav-links");
  let lang = "id";
  try { lang = localStorage.getItem("lang") || ((navigator.language || "id").startsWith("en") ? "en" : "id"); } catch (e) {}

  const apply = l => {
    lang = l;
    document.documentElement.lang = l;
    $$("[data-i18n]").forEach(el => { const v = T[l][el.dataset.i18n]; if (v) el.textContent = v; });
    if (langBtn) { langBtn.textContent = l === "id" ? "EN" : "ID"; langBtn.setAttribute("aria-label", T[l]["aria.lang"]); }
    if (menu) { menu.textContent = "☰"; menu.setAttribute("aria-label", T[l]["aria.menu"]); }
    try { localStorage.setItem("lang", l); } catch (e) {}
  };
  if (langBtn) langBtn.onclick = () => apply(lang === "id" ? "en" : "id");
  if (menu && links) {
    menu.onclick = () => links.classList.toggle("open");
    links.onclick = () => links.classList.remove("open");
  }
  apply(lang);

  /* ---------- Zoom gambar galeri / screenshot ---------- */
  $$(".gallery-item img,.screenshot-item img").forEach(img => img.onclick = () => {
    const z = add("div", "zoom", document.body);
    add("img", "", z).src = img.src;
    z.onclick = () => z.remove();
  });
  addEventListener("keydown", e => { if (e.key === "Escape") $(".zoom")?.remove(); });
})();
