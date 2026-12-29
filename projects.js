// add/remove/edit projects here. the top 3 render on the home page; /projects/ renders all of them.
// fields: name (required), url, year, description (one-liner), thumb (fallback row icon),
//         preview (short muted mp4 loop for /projects/ grid), cover (static cover image),
//         orientation ("portrait" for vertical demos, "square" for 3-up square tiles; defaults to landscape).

window.PROJECTS = [
  {
    name: "aperture",
    url: "/projects/aperture.html",
    year: "2026",
    description: "a visual debugger for ai agent traces — drop in a run and see its shape as a tree and timeline, then replay it step by step. vite + react, three.js, zustand, zod. no backend.",
    thumb: "/projects/thumbs/aperture.svg",
    preview: "/projects/previews/aperture-preview.mp4",
    cover: "/projects/previews/aperture-cover.webp"
  },
  {
    name: "texting claude",
    url: "/projects/claude-bot.html",
    year: "2026",
    description: "a coding agent you text on telegram — describe a task and it works on real github repos, opening pull requests. typescript, claude agent sdk, self-hosted on a hardened vps.",
    thumb: "/projects/thumbs/claude-bot.svg",
    preview: "/projects/previews/claude-bot-preview.mp4",
    cover: "/projects/previews/claude-bot-cover.webp",
    orientation: "portrait"
  },
  {
    name: "debaterhub 3d search",
    url: "/projects/debaterhub.html",
    year: "2025",
    description: "3d planet ui for exploring database search results. three.js + gsap.",
    thumb: "/projects/thumbs/debaterhub.svg",
    preview: "/projects/previews/planets-preview.mp4",
    cover: "/projects/previews/planets-cover.webp"
  },
  {
    name: "sleep heals",
    url: "/projects/sleep-heals.html",
    year: "2024",
    description: "informational site on the importance of sleep, with original illustrations and interactive elements. html/css/js.",
    thumb: "/projects/thumbs/sleep-heals.svg",
    preview: "/projects/previews/sleep-heals-preview.mp4",
    cover: "/projects/previews/sleep-heals-cover.webp"
  },
  {
    name: "jay-zam",
    url: "/projects/jay-zam.html",
    year: "2022",
    description: "a shazam-like song-identification app, scoped to jay-z's discography. python, flask, docker.",
    thumb: "/projects/thumbs/jay-zam.svg",
    preview: "/projects/previews/jay-zam-preview.mp4",
    cover: "/projects/previews/jay-zam-cover.webp"
  },
  {
    name: "Sketchbook",
    url: "/projects/sketchbook.html",
    year: "",
    description: "Traditional drawing — graphite and ballpoint studies from observation.",
    cover: "/projects/img/sketchbook-thumb.webp",
    orientation: "square"
  },
  {
    name: "Codeology Merch",
    url: "/projects/codeology-merch.html",
    year: "2022",
    description: "Internal merch — single-color illustration on tees and hoodies.",
    cover: "/projects/img/codeology-merch-thumb.webp",
    orientation: "square"
  },
  {
    name: "Garb Hoodie SP23",
    url: "/projects/garb-hoodie.html",
    year: "2023",
    description: "Member merch — custom typography in cyber-sigilism and neo-tribal forms.",
    cover: "/projects/img/garb-hoodie-thumb.webp",
    orientation: "square"
  },
  {
    name: "BARE Magazine Sticker",
    url: "/projects/bare-sticker.html",
    year: "2022",
    description: "Graffiti-inspired sticker for guerrilla placement around campus.",
    cover: "/projects/img/bare-sticker-thumb.webp",
    orientation: "square"
  },
  {
    name: "Codeology Recruitment Campaign",
    url: "/projects/codeology-recruitment.html",
    year: "2023",
    description: "Recruitment promo set — flyers and social posts. 420 applications (a club record).",
    cover: "/projects/img/codeology-recruitment-thumb.webp",
    orientation: "square"
  },
  {
    name: "Codeology × Industry",
    url: "/projects/codeology-industry.html",
    year: "2023",
    description: "Event promo for industry partnership talks with Uber and Veeva.",
    cover: "/projects/img/codeology-industry-thumb.webp",
    orientation: "square"
  },
  // {
  //   name: "project name",
  //   url: "https://...",
  //   year: "YYYY",
  //   description: "one-line description"
  // },
];
