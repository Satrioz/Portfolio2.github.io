/** Konten yang sering diubah. Cukup edit file ini. */

/** Foto profil di pojok kiri atas, misalnya "img/profile.jpg". Kosong = inisial "SW". */
const PROFILE_PHOTO = "img/profile.jpg";

/** category otomatis jadi tombol filter. url boleh dikosongkan.
 *  image: foto/screenshot proyek, misalnya "img/projects/yanti-store.jpg" (rasio 4:3).
 *         Kosong = pakai hiasan shape dan colors di bawahnya.
 *  shape: "circle" | "bars" | "arc"
 *  colors: [latar, warna 1, warna 2] */
const PROJECTS = [
  {
    title: "Yanti Store",
    category: "Web",
    note: "Vanilla JS + Go",
    tools: ["JavaScript", "Go"],
    image: "",
    url: "https://github.com/Satrioz/yanti-store",
    shape: "circle",
    colors: ["#e8e4da", "#c9b79c", "#e8481a"],
  },
  {
    title: "Sistem Gudang AME",
    category: "System",
    note: "In development",
    tools: ["Go", "PostgreSQL"],
    image: "",
    url: "",
    shape: "bars",
    colors: ["#e4e6ea", "#111111", "#8a94a6"],
  },
  {
    title: "Doc Reducer",
    category: "Tool",
    note: "In development",
    tools: [],
    image: "",
    url: "",
    shape: "arc",
    colors: ["#efe9e1", "#111111", "#e8481a"],
  },
  {
    title: "Gacha Makanan",
    category: "Games",
    note: "In development",
    tools: ["HTML", "CSS", "JavaScript", "Go"],
    image: "",
    url: "https://github.com/Satrioz/gachamakanan",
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
  // Bahasa
  JavaScript: ["JS", "#f7df1e", "#111"],
  TypeScript: ["TS", "#3178c6", "#fff"],
  Go: ["Go", "#00add8", "#fff"],
  Python: ["Py", "#3776ab", "#ffd43b"],
  PHP: ["PHP", "#777bb4", "#fff"],
  Java: ["Jv", "#e76f00", "#fff"],
  SQL: ["SQL", "#4479a1", "#fff"],
  HTML: ["H5", "#e34f26", "#fff"],
  CSS: ["C3", "#1572b6", "#fff"],

  // Framework & library
  React: ["Re", "#20232a", "#61dafb"],
  Vue: ["Vu", "#42b883", "#fff"],
  "Node.js": ["Nd", "#339933", "#fff"],
  Tailwind: ["TW", "#06b6d4", "#fff"],
  Bootstrap: ["BS", "#7952b3", "#fff"],
  Laravel: ["Lv", "#ff2d20", "#fff"],
  Gin: ["Gin", "#00add8", "#111"],

  // Database
  PostgreSQL: ["PG", "#336791", "#fff"],
  MySQL: ["My", "#4479a1", "#fff"],
  SQLite: ["SL", "#003b57", "#fff"],
  MongoDB: ["Mo", "#47a248", "#fff"],
  Redis: ["Rd", "#dc382d", "#fff"],

  // Data & office
  Excel: ["XL", "#1d6f42", "#fff"],
  "Google Sheets": ["GS", "#34a853", "#fff"],
  Word: ["W", "#2b579a", "#fff"],
  PowerPoint: ["PP", "#d24726", "#fff"],
  "Power BI": ["BI", "#f2c811", "#111"],
  Tableau: ["Tb", "#e97627", "#fff"],
  Pandas: ["Pd", "#150458", "#fff"],
  Jupyter: ["Jp", "#f37626", "#fff"],

  // Tools & devops
  Git: ["Git", "#f05032", "#fff"],
  GitHub: ["GH", "#181717", "#fff"],
  Docker: ["Dk", "#2496ed", "#fff"],
  Linux: ["Lx", "#fcc624", "#111"],
  "VS Code": ["VS", "#007acc", "#fff"],
  Postman: ["PM", "#ff6c37", "#fff"],

  // Desain
  Figma: ["Fg", "#f24e1e", "#fff"],
  Canva: ["Cv", "#00c4cc", "#fff"],
  Photoshop: ["Ps", "#001e36", "#31a8ff"],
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
];
