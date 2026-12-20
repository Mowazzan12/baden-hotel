/* Baden Hotel Suites — site script (no libraries) */
(() => {
  const WA = "962777445591";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Content ---------- */
  const rooms = [
    { name: "Superior Room", tag: "Great value", img: "room-twin.jpg", desc: "A bright, comfortable room — ideal for short stays.", feat: ["Double or twin beds", "Smart TV", "Mini fridge"] },
    { name: "Deluxe Room", tag: "Most popular", img: "room-deluxe.jpg", desc: "Extra space with a cosy oak headboard and soft lighting.", feat: ["Double bed", "Work desk", "Tea & coffee"] },
    { name: "Executive Suite", tag: "Business", img: "suite-tv-room.jpg", desc: "A separate living area to work or relax in comfort.", feat: ["Living area", "Large TV", "Wardrobe"] },
    { name: "Family Suite", tag: "Families", img: "suite-sofa.jpg", desc: "Room for everyone, with a lounge and kitchenette.", feat: ["Lounge", "Sofa bed", "Kitchenette"] },
    { name: "Two-Bedroom Suite", tag: "Spacious", img: "suite-dining.jpg", desc: "Two bedrooms, a dining corner and a balcony.", feat: ["2 bedrooms", "Dining table", "Balcony"] },
    { name: "King Suite", tag: "Our best", img: "room-king.jpg", desc: "Our most generous suite with a king bed and balcony.", feat: ["King bed", "Lounge", "Balcony"] },
  ];
  const amenities = [
    ["Free Wi-Fi", "Fast internet in every room.", '<path d="M3 9a14 14 0 0 1 18 0M6 12.5a9 9 0 0 1 12 0M9 16a4 4 0 0 1 6 0"/><circle cx="12" cy="19" r="1"/>'],
    ["Free Parking", "Private parking for all guests.", '<rect x="4" y="3" width="16" height="18" rx="3"/><path d="M10 17V7h3a3 3 0 0 1 0 6h-3"/>'],
    ["Terrace", "Relax outdoors with city views.", '<circle cx="12" cy="8" r="3.5"/><path d="M12 1.5v1.5M5.5 8H4M20 8h-1.5M3 20h18M6 16h12"/>'],
    ["Coffee Lounge", "Fresh coffee in the lobby.", '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9ZM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 2.5c0 1.5 1 1.5 1 3M12 2.5c0 1.5 1 1.5 1 3"/>'],
    ["Kitchenettes", "Cook your own meals in many suites.", '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 10h14M9 6.5h.01M9 14v3"/>'],
    ["Laundry", "Laundry and dry-cleaning service.", '<rect x="4" y="2.5" width="16" height="19" rx="2"/><circle cx="12" cy="13" r="4.5"/><path d="M8 6h.01M11 6h3"/>'],
    ["Airport Transfer", "Paid pickup from Queen Alia Airport, on request.", '<path d="M2.5 15.5 21 9.2a1.6 1.6 0 0 0-1-3L15 8 8 3.5 6 4.5l4.5 5-4 1.4-2.5-1.8-1.5.6 2 3.6Z"/><path d="M3 20.5h18"/>'],
    ["24/7 Reception", "We're here day and night.", '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
  ];
  const gallery = [
    ["facade-dusk", "wide tall"], ["room-deluxe", ""], ["lounge", ""], ["suite-living", "wide"],
    ["entrance", "tall"], ["room-king", ""], ["kitchenette", ""], ["suite-tv", ""], ["lobby", "wide"],
    ["tea-tray", ""], ["room-twin", ""], ["street-view", "wide"], ["corridor", ""], ["facade-night", ""],
  ];
  const waIcon = '<svg viewBox="0 0 32 32"><path fill="currentColor" d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3Zm0 23.7c-2 0-4-.6-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7Z"/></svg>';

  /* ---------- Build sections ---------- */
  const grid = $("#roomsGrid"), roomSelect = $("#roomSelect");
  rooms.forEach((r, i) => {
    const msg = encodeURIComponent(`Hello Baden Hotel Suites, I'm interested in the ${r.name}. Could you send me availability and prices?`);
    grid.insertAdjacentHTML("beforeend", `
      <a class="room reveal" style="transition-delay:${(i % 3) * 0.1}s" href="https://wa.me/${WA}?text=${msg}" target="_blank" rel="noopener">
        <div class="room__img"><img src="assets/img/${r.img}" alt="${r.name}" loading="lazy"/><span class="room__tag">${r.tag}</span></div>
        <div class="room__body">
          <h3>${r.name}</h3><p>${r.desc}</p>
          <ul class="room__feat">${r.feat.map(f => `<li>${f}</li>`).join("")}</ul>
          <span class="room__cta">${waIcon} Ask about this room</span>
        </div>
      </a>`);
    roomSelect.insertAdjacentHTML("beforeend", `<option>${r.name}</option>`);
  });

  $("#amenGrid").innerHTML = amenities.map(([t, d, svg], i) =>
    `<div class="amen reveal" style="transition-delay:${(i % 4) * 0.08}s"><div class="amen__icon"><svg viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">${svg}</svg></div><h3>${t}</h3><p>${d}</p></div>`).join("");

  $("#galleryGrid").innerHTML = gallery.map(([g, cls], i) =>
    `<button class="gallery__item reveal ${cls}" data-i="${i}" style="transition-delay:${(i % 4) * 0.06}s"><img src="assets/img/${g}.jpg" alt="Baden Hotel Suites photo" loading="lazy"/></button>`).join("");

  /* ---------- Hero entrance ---------- */
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("hero-in")));

  /* ---------- Hero: gentle 3D depth following the mouse ---------- */
  const scene = $("#heroScene"), heroImg = $("#heroImg");
  if (matchMedia("(hover:hover)").matches && !reduce) {
    let tx = 0, ty = 0, cx = 0, cy = 0;
    $("#hero").addEventListener("pointermove", e => { tx = e.clientX / innerWidth - .5; ty = e.clientY / innerHeight - .5; });
    (function loop() {
      cx += (tx - cx) * 0.05; cy += (ty - cy) * 0.05;
      const sy = Math.min(scrollY, innerHeight);
      scene.style.transform = `rotateY(${cx * 3}deg) rotateX(${-cy * 2}deg) translate3d(${-cx * 18}px, ${sy * 0.25}px, 0)`;
      requestAnimationFrame(loop);
    })();
    scene.style.transformStyle = "preserve-3d";
  }

  /* ---------- Banner parallax ---------- */
  const banner = $(".banner__img");
  addEventListener("scroll", () => {
    const r = banner.parentElement.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) banner.style.transform = `translateY(${(r.top + r.height / 2 - innerHeight / 2) * -0.15}px)`;
  }, { passive: true });

  /* ---------- Scroll reveal ---------- */
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach(el => io.observe(el));
  // once revealed, let hover transitions be quick again
  $$(".room,.amen").forEach(el => el.addEventListener("transitionend", () => (el.style.transitionDelay = "0s"), { once: true }));

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lightboxImg");
  let cur = 0;
  const show = i => { cur = (i + gallery.length) % gallery.length; lbImg.src = `assets/img/${gallery[cur][0]}.jpg`; };
  $("#galleryGrid").addEventListener("click", e => {
    const b = e.target.closest(".gallery__item"); if (!b) return;
    show(+b.dataset.i); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false");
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
