/* Baden Hotel Suites — site script (no libraries) */
(() => {
  const WA = "962777445591";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Hero: gentle 3D depth following the mouse (idle when still) ---------- */
  const scene = $("#heroScene");
  if (matchMedia("(hover:hover)").matches && !reduce) {
    let tx = 0, ty = 0, cx = 0, cy = 0, running = false;
    const step = () => {
      cx += (tx - cx) * 0.05; cy += (ty - cy) * 0.05;
      scene.style.transform = `rotateY(${cx * 3}deg) rotateX(${-cy * 2}deg) translate3d(${-cx * 18}px, ${Math.min(scrollY, innerHeight) * 0.25}px, 0)`;
      running = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002;
      if (running) requestAnimationFrame(step);
    };
    const wake = () => { if (!running) { running = true; requestAnimationFrame(step); } };
    $("#hero").addEventListener("pointermove", e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; wake(); });
    addEventListener("scroll", () => { if (scrollY < innerHeight) wake(); }, { passive: true });
  }

  /* ---------- Banner parallax ---------- */
  const banner = $(".banner__img");
  if (!reduce) addEventListener("scroll", () => {
    const r = banner.parentElement.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) banner.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * -0.15}px)`;
  }, { passive: true });

  /* ---------- Google map: load only when the visitor gets close ---------- */
  const map = $("#map");
  new IntersectionObserver((es, o) => {
    if (es.some(e => e.isIntersecting)) { map.src = map.dataset.src; o.disconnect(); }
  }, { rootMargin: "300px" }).observe(map.parentElement);

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach(el => io.observe(el));
  // once revealed, let hover transitions be quick again
  $$(".room,.amen").forEach(el => el.addEventListener("transitionend", () => (el.style.transitionDelay = "0s"), { once: true }));

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lightboxImg");
  const gallery = $$(".gallery__item");
  let cur = 0;
  const show = i => { cur = (i + gallery.length) % gallery.length; lbImg.src = gallery[cur].dataset.full; lbImg.alt = $("img", gallery[cur]).alt; };
  $("#galleryGrid").addEventListener("click", e => {
    const b = e.target.closest(".gallery__item"); if (!b) return;
    show(gallery.indexOf(b)); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
  });
  const close = () => { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); };
  lb.addEventListener("click", e => {
    if (e.target.closest(".lightbox__prev")) return show(cur - 1);
    if (e.target.closest(".lightbox__next")) return show(cur + 1);
    if (e.target !== lbImg) close();
  });
  addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(cur - 1);
    if (e.key === "ArrowRight") show(cur + 1);
  });

  /* ---------- Enquiry form -> WhatsApp ---------- */
  const form = $("#enquiry");
  const today = new Date().toISOString().slice(0, 10);
  form.in.min = today; form.out.min = today;
  form.in.addEventListener("change", () => { form.out.min = form.in.value; if (form.out.value && form.out.value < form.in.value) form.out.value = ""; });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    const lines = [
      "Hello Baden Hotel Suites,", "", "I'd like to ask about availability:",
      `• Name: ${f.name}`, `• Check-in: ${f.in}`, `• Check-out: ${f.out}`, `• Guests: ${f.guests}`, `• Room: ${f.room}`,
      ...(f.notes ? [`• Notes: ${f.notes}`] : []), "", "Thank you!",
    ];
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
  });

  /* ---------- Nav ---------- */
  const nav = $("#nav");
  $("#burger").addEventListener("click", () => nav.classList.toggle("menu-open"));
  $$(".nav__links a").forEach(a => a.addEventListener("click", () => nav.classList.remove("menu-open")));
  const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
})();
