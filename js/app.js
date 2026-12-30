/** Merender konten dari data.js dan mengatur interaksi halaman. */
"use strict";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const newTab = 'target="_blank" rel="noopener"';

function shapes({ shape, colors: [, a, b] }) {
  const dot = (css) => `<div class="shape" style="${css}"></div>`;
  if (shape === "circle")
    return (
      dot(`width:55%;aspect-ratio:1;right:-6%;top:-8%;background:${a}`) +
      dot(`width:30%;aspect-ratio:1;left:14%;top:30%;background:${b}`)
    );
  if (shape === "bars")
    return [
      [18, 62, a],
      [38, 44, b],
      [58, 78, a],
    ]
      .map(([x, h, c]) =>
        dot(
          `border-radius:8px;width:14%;height:${h}%;left:${x}%;bottom:20%;background:${c}`,
        ),
      )
      .join("");
  return (
    dot(`width:90%;aspect-ratio:1;left:5%;top:-38%;border:22px solid ${a}`) +
    dot(`width:26%;aspect-ratio:1;right:12%;top:18%;background:${b}`)
  );
}

function renderProjects() {
  $("#grid").innerHTML = PROJECTS.map(
    (p) => `
    <${p.url ? "a" : "div"} class="card" data-category="${p.category}" ${p.url ? `href="${p.url}" ${newTab}` : ""}>
      <div class="thumb" style="background:${p.colors[0]}">${shapes(p)}${p.image ? `<img src="${p.image}" alt="${p.title}" style="object-position:${p.imagePosition || "center"}" loading="lazy" decoding="async" />` : ""}<span class="tag">${p.category}</span></div>
      <div class="meta"><h3>${p.title}</h3><span>${p.note}</span></div>
      ${p.description ? `<p class="desc">${p.description}</p>` : ""}
      <div class="tools">${chips(p.tools)}</div>
    </${p.url ? "a" : "div"}>`,
  ).join("");

  const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];
  // Filter baru berguna kalau ada kategori yang berisi lebih dari satu project.
  if (categories.length > PROJECTS.length) return;
  const filters = $(".filters");
  filters.innerHTML = categories
    .map(
      (c, i) => `<button type="button" aria-pressed="${i === 0}">${c}</button>`,
    )
    .join("");
  filters.addEventListener("click", ({ target }) => {
    if (target.tagName !== "BUTTON") return;
    $$(".filters button").forEach((b) =>
      b.setAttribute("aria-pressed", String(b === target)),
    );
    $$(".card").forEach((card) => {
      card.hidden =
        target.textContent !== "All" &&
        card.dataset.category !== target.textContent;
    });
  });
}

/** Pasang foto profil. Foto yang gagal dimuat dibuang agar inisial atau hiasan tetap tampil. */
function setupPhotos() {
  if (PROFILE_PHOTO)
    $(".ava").insertAdjacentHTML(
      "beforeend",
      `<img src="${PROFILE_PHOTO}" alt="Avatar Satrio Wibisono" />`,
    );
  $$(".ava img, .thumb img").forEach((img) => {
    if (img.complete && img.naturalWidth === 0) img.remove();
    else img.addEventListener("error", () => img.remove());
  });
}

function chips(names = []) {
  return names
    .filter((n) => TOOLS[n])
    .map((n) => {
      const [short, bg, fg] = TOOLS[n];
      return `<span class="tool"><i style="background:${bg};color:${fg}">${short}</i>${n}</span>`;
    })
    .join("");
}

function renderProfile() {
  const entry = (e) => `
    <div class="xp"><b>${e.title}</b><span>${e.place}</span>${e.tools.length ? `<div class="tools">${chips(e.tools)}</div>` : ""}</div>`;
  $("#experience").innerHTML = EXPERIENCE.map(entry).join("");
  $("#education").innerHTML = EDUCATION.map(entry).join("");
  $("#skills-grid").innerHTML = SKILLS.map(
    (s) => `
    <div class="skill"><b>${s.title}</b><span>${s.text}</span>${s.tools.length ? `<div class="tools">${chips(s.tools)}</div>` : ""}</div>`,
  ).join("");
}

function renderHobbies() {
  $("#hobbies").innerHTML = HOBBIES.map(
    ({ title, icon, text, link }) => `
    <div class="hobby">
      ${icon ? `<svg class="icon-${icon}" viewBox="0 0 64 48" fill="none" stroke="#e8481a" stroke-width="3" aria-hidden="true">${ICONS[icon]}</svg>` : ""}
      <div><b>${title}</b><span>${text}</span></div>
      ${link.url ? `<a href="${link.url}" ${newTab}>${link.label} ↗</a>` : ""}
    </div>`,
  ).join("");
}

/** Mengirim pesan lewat FormSubmit (formsubmit.co) karena GitHub Pages tidak
 *  punya server. Kiriman pertama harus diaktifkan lewat email dari FormSubmit. */
function setupContactForm() {
  const to = "satriowibisono354@gmail.com";
  $("#contactForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.target;
    if (!form.reportValidity()) return;
    const button = form.querySelector("button");
    if (button.disabled) return;
    const { name, email, message } = Object.fromEntries(new FormData(form));
    const subject = `Project from ${name}`;
    const label = button.textContent;

    $("#thanks").classList.remove("show");
    $("#sendError").classList.remove("show");
    button.disabled = true;
    button.textContent = "Sending...";
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${to}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name, email, message, _subject: subject }),
      });
      const result = await response.json();
      if (!response.ok || String(result.success) !== "true") {
        throw new Error(result.message || `HTTP ${response.status}`);
      }
      form.reset();
      $("#thanks").textContent = "Thanks! Your message has been sent.";
      $("#thanks").classList.add("show");
    } catch (error) {
      console.error("Pesan gagal dikirim:", error);
      const body = `${message}\n\n${name} (${email})`;
      $("#mailtoLink").href =
        `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      $("#sendError").classList.add("show");
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
}

/** Animasi muncul saat scroll dan tombol kembali ke atas. */
function setupAnimations() {
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }),
    { rootMargin: "0px 0px -60px 0px" },
  );
  $$("#top > section > .wrap").forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });

  const toTop = $(".to-top");
  addEventListener(
    "scroll",
    () => toTop.classList.toggle("show", scrollY > 500),
    { passive: true },
  );
  toTop.addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" }),
  );
}

/** Menghaluskan scroll roda mouse. Touchpad, sentuhan, keyboard, zoom, dan
 *  area yang bisa di-scroll sendiri (filter, textarea) tetap bawaan browser. */
function setupSmoothScroll() {
  let target = 0;
  let current = 0;
  let frame = 0;
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  const step = () => {
    current += (target - current) * 0.12;
    const done = Math.abs(target - current) < 0.5;
    window.scrollTo({ top: done ? target : current, behavior: "instant" });
    frame = done ? 0 : requestAnimationFrame(step);
  };
  /** Touchpad mengirim langkah kecil atau pecahan; roda mouse langkah besar dan bulat. */
  const isTouchpad = (e) =>
    e.deltaMode === 0 && (!Number.isInteger(e.deltaY) || Math.abs(e.deltaY) < 50);
  const inScrollable = (el) => {
    for (; el && el !== document.body; el = el.parentElement) {
      const { overflowY } = getComputedStyle(el);
      if (/(auto|scroll)/.test(overflowY) && el.scrollHeight > el.clientHeight) return true;
    }
    return false;
  };
  addEventListener(
    "wheel",
    (event) => {
      if (
        event.ctrlKey ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        isTouchpad(event) ||
        inScrollable(event.target)
      )
        return;
      event.preventDefault();
      if (!frame) target = current = scrollY;
      const delta = event.deltaMode === 1 ? event.deltaY * 32 : event.deltaY;
      target = Math.max(
        0,
        Math.min(target + delta, document.documentElement.scrollHeight - innerHeight),
      );
      if (!frame) frame = requestAnimationFrame(step);
    },
    { passive: false },
  );
  ["mousedown", "keydown", "touchstart"].forEach((type) =>
    addEventListener(type, stop, { passive: true }),
  );
}

$("#top").insertAdjacentHTML("afterbegin", DECOR);
for (const [name, html] of Object.entries(ZONES))
  $(name === "hero" ? ".hero" : "#" + name).insertAdjacentHTML("afterbegin", html);
renderProjects();
renderProfile();
renderHobbies();
setupPhotos();
setupContactForm();
setupAnimations();
setupSmoothScroll();
