const PROFILE_PHOTO = "img/profile.jpg";

/** description: teks di bawah judul kartu. Kalau kosong, tidak ditampilkan. */
const PROJECTS = [
  {
    title: "Yanti Store",
    category: "Web",
    note: "In Development",
    description:
      "An online store for shoppers in rural Sidorejo, Lampung Timur. Browse and buy without logging in.",
    tools: ["JavaScript", "Go", "SQLite", "HTML", "CSS"],
    image: "img/yanti-store.webp",
    url: "https://github.com/Satrioz/yanti-store",
    shape: "circle",
    colors: ["#e8e4da", "#c9b79c", "#e8481a"],
  },
  // Disembunyikan dulu. Hapus tanda // kalau project-nya sudah ada isinya.
  // {
  //   title: "Sistem Gudang",
  //   category: "System",
  //   note: "not yet developed",
  //   description: "",
  //   tools: ["Go", "PostgreSQL"],
  //   image: "",
  //   url: "",
  //   shape: "bars",
  //   colors: ["#e4e6ea", "#111111", "#8a94a6"],
  // },
  // {
  //   title: "Doc Reducer",
  //   category: "Tool",
  //   note: "Still thinking about it",
  //   description: "",
  //   tools: [],
  //   image: "",
  //   url: "",
  //   shape: "arc",
  //   colors: ["#efe9e1", "#111111", "#e8481a"],
  // },
  {
    title: "Gacha Makanan",
    category: "Games",
    note: "Version 0.2",
    description:
      "A simple game for people who can't decide what to eat. Gacha it and get a random place to eat near you.",
    tools: ["HTML", "CSS", "JavaScript", "Go"],
    image: "img/gachamakan.webp",
    imagePosition: "50% 45.6%",
    url: "https://satrioz.github.io/gachamakanan/",
    shape: "arc",
    colors: ["#ebebe8", "#e8481a", "#111111"],
  },
  {
    title: "Campaign Response Prediction",
    category: "Data",
    note: "2023",
    description:
      "Cleaned data on 2,240 customers, then trained models to predict who will respond to a marketing campaign.",
    tools: ["Python", "Pandas", "Jupyter", "scikit-learn"],
    image: "img/customer-segment.png",
    url: "https://github.com/Satrioz/Customer-Segment",
    shape: "bars",
    colors: ["#e4e6ea", "#111111", "#8a94a6"],
  },
];

/** Tampil sebagai baris ringkas di bagian About. link.url boleh dikosongkan. */
const HOBBIES = [
  {
    title: "Music",
    icon: "wave",
    text: "Lots of indie, J-pop, J-rock, rock, metalcore, shoegaze, and more",
    link: { label: "Playlist", url: "" },
  },
  {
    title: "Games",
    icon: "game",
    text: "RPGs, roguelikes, rhythm games, and more",
    link: { label: "Steam", url: "https://steamcommunity.com/id/satoriosz/" },
  },
  {
    title: "Anime",
    icon: "play",
    text: "Enjoying SOL, seinen, and more",
    link: { label: "", url: "" },
  },
  {
    title: "Fragrance",
    icon: "bottle",
    text: "NGL I just have Middle Eastern fragrances, they're kinda dupes but I love them",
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
  "scikit-learn": ["SK", "#f7931e", "#111"],

  // Tools & devops
  Git: ["Git", "#f05032", "#fff"],
  GitHub: ["GH", "#181717", "#fff"],
  Docker: ["Dk", "#2496ed", "#fff"],
  Linux: ["Lx", "#fcc624", "#111"],
  "VS Code": ["VS", "#007acc", "#fff"],
  Postman: ["PM", "#ff6c37", "#fff"],
  Herdr: ["Hd", "#303438", "#f4f1e9"],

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
  {
    title: "Informatics Degree",
    place: "Universitas AMIKOM Yogyakarta",
    tools: [],
  },
];

const SKILLS = [
  {
    title: "Data analysis - Administration",
    text: "Spreadsheets, office work, and reporting",
    tools: ["Excel", "Pandas", "Jupyter", "Google Sheets"],
  },
  {
    title: "Full stack",
    text: "Web apps, utilities, games. Still learning!!!",
    tools: ["JavaScript", "Go", "SQLite", "HTML", "CSS", "Python"],
  },
  {
    title: "Tools",
    text: "Tools for development, design, and collaboration",
    tools: ["Git", "GitHub", "Docker", "VS Code", "Herdr", "Postman", "Canva"],
  },
];
