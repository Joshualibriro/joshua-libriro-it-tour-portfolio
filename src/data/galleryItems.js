// Tour photos. To add one, place the image in public/images/ and add an entry
// below; `category` decides which filter tab it appears under (tabs are built
// automatically). Categories starting with "PLDT" use the amber accent.
export const GALLERY_ITEMS = [
  {
    id: "jairosoft-visit",
    title: "Jairosoft, INC",
    subtitle: "Software Engineering & Product Development Studio",
    date: "November 25, 2026",
    location: "Davao City, Philippines",
    category: "Jairosoft, INC",
    description:
      "Industry immersion session at Jairosoft, INC exploring agile software workflows, modern frontend architecture, and collaborative product engineering.",
    accent: "from-cyan-500/20 via-blue-600/20 to-slate-900",
    badge: "Software Engineering",
    image: "/images/jairosoft-visit.jpg",
    imageAlt: "Group photo of the IT tour participants outside the Jairosoft JIT building",
  },
  {
    id: "pldt-vitro-visit",
    title: "PLDT VITRO, INC",
    subtitle: "Enterprise Data Center & Colocation Facility",
    date: "November 25, 2026",
    location: "Davao City, Philippines",
    category: "PLDT VITRO, INC",
    description:
      "Guided technical walkthrough of PLDT VITRO, INC showcasing redundant power architecture, precision cooling, network operations, and physical security protocols.",
    accent: "from-indigo-500/20 via-purple-600/20 to-slate-900",
    badge: "Data Center Infrastructure",
    image: "/images/pldt-vitro-visit.jpg",
    imageAlt: "IT tour participants seated in the PLDT InnoLab briefing room",
  },
];

export const GALLERY_FILTERS = ["All", ...new Set(GALLERY_ITEMS.map((item) => item.category))];
