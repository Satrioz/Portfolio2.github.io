/** Konten yang sering diubah. Cukup edit file ini. */

/** category otomatis jadi tombol filter. url boleh dikosongkan.
 *  shape: "circle" | "bars" | "arc" */
const PROJECTS = [
  {
    title: "Yanti Store",
    category: "Web",
    note: "Vanilla JS + Go",
    tools: ["JavaScript", "Go"],
    url: "https://github.com/Satrioz/yanti-store",
    shape: "circle",
    colors: ["#e8e4da", "#c9b79c", "#e8481a"],
  },
  {
    title: "Sistem Gudang AME",
    category: "System",
    note: "In development",
    tools: ["Go", "PostgreSQL"],
    url: "",
    shape: "bars",
    colors: ["#e4e6ea", "#111111", "#8a94a6"],
  },
  {
    title: "Doc Reducer",
    category: "Tool",
    note: "In development",
    tools: ["HTML", "CSS", "JavaScript", "Go"],
    url: "",
    shape: "arc",
    colors: ["#ebebe8", "#e8481a", "#111111"],
  },
];

/** Tampil sebagai baris ringkas di bagian About. link.url boleh dikosongkan. */
const HOBBIES = [
  {
    title: "Music",
    icon: "wave",
    text: "",
    link: { label: "Playlist", url: "" },
  },
  {
    title: "Games",
    icon: "game",
    text: "",
    link: { label: "Steam", url: "https://steamcommunity.com/id/satoriosz/" },
  },
  {
    title: "Anime",
    icon: "play",
    text: "",
    link: { label: "", url: "" },
  },
  {
    title: "Fragrance",
    icon: "bottle",
    text: "",
    link: { label: "Fragrantica", url: "" },
  },
];

/** Ikon hobi (isi SVG, viewBox 64x48). */
const ICONS = {
  wave: [16, 30, 46, 24, 38, 14]
    .map(
      (h, i) =>
        `<rect x="${i * 10}" y="${(48 - h) / 2}" width="5" height="${h}" rx="2.5" fill="#e8481a" stroke="none"/>`,
    )
    .join(""),
  game: '<path d="M6 4l16 16M22 4L6 20M14 28l10 17H4z"/><circle cx="46" cy="12" r="9"/><path d="M38 29h16v16H38z"/>',
  play: '<rect x="4" y="6" width="52" height="36" rx="6"/><path d="M24 16l16 8-16 8z"/>',
  bottle:
    '<rect x="4" y="18" width="34" height="28" rx="6"/><path d="M14 18v-8h14v8M12 4h18"/>',
};

/** Warna lencana bahasa atau tool: [singkatan, latar, teks]. Tambah di sini jika perlu. */
const TOOLS = {
  JavaScript: ["JS", "#f7df1e", "#111"],
  Go: ["Go", "#00add8", "#fff"],
  PostgreSQL: ["PG", "#336791", "#fff"],
  Excel: ["XL", "#1d6f42", "#fff"],
  HTML: ["H5", "#e34f26", "#fff"],
  CSS: ["C3", "#1572b6", "#fff"],
};

/** Pengalaman kerja. tools boleh dikosongkan. */
const EXPERIENCE = [
  {
    title: "Admin Gudang/PPIC trainee",
    place: "Abon Mama Eli (PT Boga Loka Duta Industri)",
    tools: [],
  },
  { title: "Data Analyst intern", place: "PT GIT Solution", tools: [] },
  { title: "Administration", place: "MDT Al-Islami Yogyakarta", tools: [] },
];

const EDUCATION = [
  { title: "Informatics", place: "Universitas AMIKOM Yogyakarta", tools: [] },
];

const SKILLS = [
  {
    title: "Data analysis",
    text: "Spreadsheets, reconciliation, reporting",
    tools: ["Excel"],
  },
  {
    title: "Full-stack",
    text: "Web apps with a Go backend",
    tools: ["JavaScript", "Go", "PostgreSQL", "HTML", "CSS"],
  },
  { title: "Warehouse admin", text: "Stock cards, stock opname", tools: [] },
];
