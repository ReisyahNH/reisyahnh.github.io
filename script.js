(() => {
  const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
  const add = (tag, cls, parent) => { const e = document.createElement(tag); e.className = cls; parent.append(e); return e; };

  // Tema (default terang pastel)
  const themeBtn = $("#themeBtn");
  const setTheme = light => {
    document.body.classList.toggle("light", light);
    themeBtn.textContent = light ? "🌙" : "☀️";
  };
  setTheme(localStorage.getItem("theme") !== "dark");
  themeBtn.onclick = () => {
    const light = !document.body.classList.contains("light");
    setTheme(light);
    localStorage.setItem("theme", light ? "light" : "dark");
  };

  // Menu HP
  const links = $(".nav-links"), menu = add("button", "menu-btn", $(".navbar"));
  menu.textContent = "☰";
  menu.setAttribute("aria-label", "Buka menu");
  menu.onclick = () => links.classList.toggle("open");
  links.onclick = () => links.classList.remove("open");

  // Bar XP saat scroll
  const xp = add("div", "xp", document.body);
  addEventListener("scroll", () => {
    xp.style.transform = `scaleX(${scrollY / (document.documentElement.scrollHeight - innerHeight || 1)})`;
  }, { passive: true });

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("show");
  }), { threshold: 0.05 });
  $$(".fade").forEach(el => io.observe(el));

  // Efek ketik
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

  // Kartu miring 3D (khusus mouse)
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

  // Galeri + zoom
  const slider = $(".gallery-slider");
  if (slider) {
    const move = d => slider.scrollBy({ left: d * (slider.firstElementChild.offsetWidth + 18), behavior: "smooth" });
    $(".gallery-next").onclick = () => move(1);
    $(".gallery-prev").onclick = () => move(-1);
    $$(".gallery-item img").forEach(img => img.onclick = () => {
      const z = add("div", "zoom", document.body);
      add("img", "", z).src = img.src;
      z.onclick = () => z.remove();
    });
  }
})();
