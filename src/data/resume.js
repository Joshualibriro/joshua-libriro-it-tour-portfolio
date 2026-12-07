// Content for the Curriculum Vitae page and the Skills / Projects sections.
//
// Only verified facts belong here. Any field left as null or an empty array is
// hidden on the page, so fill these in rather than writing placeholder text:
//   - RESUME_CONTACT.email / phone / links
//   - EDUCATION[0].institution and EDUCATION[0].period
//   - additional entries in PROJECTS, EDUCATION, or ACTIVITIES

export const RESUME_NAME = "Joshua P. Libriro";
export const RESUME_TITLE = "Bachelor of Science in Information Technology Student";

export const RESUME_CONTACT = {
  location: "Davao City, Philippines",
  email: null, // e.g. "name@example.com"
  phone: null, // e.g. "+63 9XX XXX XXXX"
  links: [], // e.g. [{ label: "GitHub", href: "https://github.com/username" }]
};

export const PROFESSIONAL_SUMMARY =
  "Information Technology student with a focus on front-end web development. Experienced in building responsive, component-based web applications using React, Next.js, and Tailwind CSS. Completed an industry educational tour in Davao City that included company visits to Jairosoft, Inc. and PLDT Vitro, Inc., providing exposure to professional software development practices and enterprise data center operations. Seeks opportunities to apply technical knowledge in a professional environment and to continue developing as an IT practitioner.";

export const EDUCATION = [
  {
    degree: "Bachelor of Science in Information Technology",
    institution: null, // e.g. "Name of University or College"
    location: "Davao City, Philippines",
    period: null, // e.g. "2023 – Present"
    details: [], // e.g. relevant coursework, honors, or organizations
  },
];

export const ACTIVITIES = [
  {
    role: "Participant, IT Educational Tour",
    organization: "World of Adventures Travel and Tours",
    location: "Davao City, Philippines",
    period: "November 25, 2026",
    details: [
      "Attended an industry immersion session at Jairosoft, Inc. (Buhangin, Davao City), covering software development workflows, front-end engineering practices, and team collaboration.",
      "Attended a technical briefing at PLDT Vitro, Inc. (Poblacion District, Davao City), covering data center power redundancy, cooling, network operations, and physical security.",
      "Documented the tour through a written journal, a photo gallery, and this portfolio website.",
    ],
  },
];

// Grouped for the Skills section and the CV.
export const SKILL_GROUPS = [
  {
    category: "Front-End Development",
    items: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "Next.js", "Tailwind CSS"],
  },
  {
    category: "Web Design",
    items: ["Responsive Layout", "UI/UX Fundamentals", "Accessibility Basics", "Light and Dark Theming"],
  },
  {
    category: "Tools and Workflow",
    items: ["Git", "GitHub", "Visual Studio Code", "npm", "Artificial Intelligence (AI)"],
  },
  {
    category: "Integration",
    items: ["REST APIs", "JSON"],
  },
  {
    category: "IT Infrastructure Awareness",
    items: ["Data Center Operations", "Network Fundamentals", "Physical Security Controls"],
  },
  {
    category: "Professional Skills",
    items: ["Technical Documentation", "Communication", "Teamwork", "Time Management"],
  },
];

export const PROJECTS = [
  {
    id: "it-tour-portfolio",
    title: "IT Educational Tour Portfolio",
    type: "Personal Project",
    period: "November – December 2026",
    description:
      "A responsive portfolio website that documents the November 25, 2026 IT Educational Tour in Davao City. The site presents a reflective journal, the certificate of completion, a photo gallery, and this curriculum vitae.",
    contributions: [
      "Designed and developed the complete site as a single-page Next.js application with reusable React components.",
      "Implemented a light and dark theme that is applied before the first paint to prevent a flash of the wrong theme.",
      "Built a filterable photo gallery with a keyboard-accessible lightbox, and modal views for journal entries and certificates.",
      "Separated all page content into data modules so that entries can be updated without changing component code.",
    ],
    technologies: ["Next.js", "React", "Tailwind CSS", "JavaScript"],
    link: null, // e.g. { label: "View source", href: "https://github.com/..." }
  },
];
