(() => {
  document.body.classList.add("light");
  const links = document.querySelector(".nav-links");
  const menu = document.createElement("button");
  menu.className = "menu-btn";
  menu.textContent = "☰";
  menu.setAttribute("aria-label", "Buka menu");
  document.querySelector(".navbar").append(menu);
  menu.onclick = () => links.classList.toggle("open");
  links.onclick = () => links.classList.remove("open");

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("show");
  }), { threshold: 0.05 });
  document.querySelectorAll(".fade").forEach(el => io.observe(el));

  document.querySelectorAll(".gallery-item img").forEach(img => img.onclick = () => {
    const z = document.createElement("div");
    z.className = "zoom";
    z.append(img.cloneNode());
    z.onclick = () => z.remove();
    document.body.append(z);
  });
})();
