/** Merender konten dari data.js dan mengatur interaksi halaman. */
"use strict";

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const external = 'target="_blank" rel="noopener"';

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
    <${p.url ? "a" : "div"} class="card" data-category="${p.category}" ${p.url ? `href="${p.url}" ${external}` : ""}>
      <div class="thumb" style="background:${p.colors[0]}">${shapes(p)}<span class="tag">${p.category}</span></div>
      <div class="meta"><h3>${p.title}</h3><span>${p.note}</span></div>
      <div class="tools">${chips(p.tools)}</div>
    </${p.url ? "a" : "div"}>`,
  ).join("");

  const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];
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

/** Foto belum ada: hapus gambar yang gagal dimuat agar inisial "SW" tampil. */
function removeBrokenImages() {
  $$(".ava img").forEach((img) => {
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
      ${link.url ? `<a href="${link.url}" ${external}>${link.label} ↗</a>` : ""}
    </div>`,
  ).join("");
}

function setupContactForm() {
  $("#contactForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.target;
    if (!form.reportValidity()) return;
    const { name, email, message } = Object.fromEntries(new FormData(form));
    const body = `${message}\n\n${name} (${email})`;
    location.href = `mailto:satriowibisono354@gmail.com?subject=${encodeURIComponent("Project from " + name)}&body=${encodeURIComponent(body)}`;
    $("#thanks").classList.add("show");
  });
}

/** Menghaluskan scroll roda mouse. Sentuhan, keyboard, dan zoom tetap bawaan browser. */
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
  addEventListener(
    "wheel",
    (event) => {
      if (
        event.ctrlKey ||
        event.target.closest("textarea") ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
      )
        return;
      event.preventDefault();
      if (!frame) target = current = scrollY;
      const delta = event.deltaMode === 1 ? event.deltaY * 32 : event.deltaY;
      target = Math.max(
        0,
        Math.min(
          target + delta,
          document.documentElement.scrollHeight - innerHeight,
        ),
      );
      if (!frame) frame = requestAnimationFrame(step);
    },
    { passive: false },
  );
  ["mousedown", "keydown", "touchstart"].forEach((type) =>
    addEventListener(type, stop),
  );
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

$("#top").insertAdjacentHTML("afterbegin", DECOR);
renderProjects();
renderProfile();
removeBrokenImages();
renderHobbies();
setupContactForm();
setupAnimations();
setupSmoothScroll();
