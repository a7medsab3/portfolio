export const personalInfo = {
  name: "Ahmed Saba",
  fullName: "Ahmed Saba Goda Saba",
  title: "Frontend Developer",
  roles: ["Frontend Developer", "React Specialist", "UI/UX Enthusiast"],
  email: "a7medsab3777@gmail.com",
  phone: "+20 120 037 5890",
  location: "Egypt",
  linkedin: "https://www.linkedin.com/in/a7med-sab3/",
  github: "https://github.com/a7medsab3",
  tagline: "I build fast, accessible, and visually compelling web experiences.",
  about: [
    "I'm a third-year Computer Science student at HTI with a genuine obsession for building things on the web. What started as curiosity turned into a full-blown passion — I've spent the past year going deep into React, modern CSS, and everything in between.",
    "I don't just write code — I think about the person using the product. Good UI is invisible. Good UX is a feeling. I try to build both.",
    "Currently in intensive frontend training at Route Academy, where I've shipped multiple real-world projects and sharpened my skills across the full React ecosystem. I'm actively looking for my first role as a Junior Frontend Developer.",
  ],
  availability: "Open to work",
};

export const skills = [
  {
    category: "Frontend Core",
    icon: "FaCode",
    color: "#6c63ff",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "Bootstrap",
      "Tailwind CSS",
      "Responsive Design",
    ],
  },
  {
    category: "React Ecosystem",
    icon: "FaReact",
    color: "#00d4ff",
    items: [
      "React.js",
      "React Router",
      "Context API",
      "Redux Toolkit",
      "React Query",
      "TypeScript",
      "Next.js",
      "REST APIs",
    ],
  },
  {
    category: "Tools & Other",
    icon: "FaTools",
    color: "#f59e0b",
    items: [
      "Git & GitHub",
      "VS Code",
      "Problem Solving",
      "Excel",
      "Data Analysis",
    ],
  },
];

export const projects = [
  {
    id: 1,
    title: "Skill Rank",
    description:
      "A React-based web app that helps users discover and rank their tech skills. Built with a strong focus on reusable component architecture and a clean, intuitive UI that makes the experience feel effortless.",
    tech: ["React.js", "CSS3", "Responsive Design"],
    live: "https://skill-rank-two.vercel.app/",
    github: "https://github.com/a7medsab3/skill-rank",
    color: "#6c63ff",
    accent: "#8b83ff",
  },
  {
    id: 2,
    title: "AIBE Marketing",
    description:
      "A modern marketing website for a brand that needed to make a strong first impression. Crafted with pixel-perfect attention to layout, whitespace, and responsive behavior across all screen sizes.",
    tech: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    live: "https://aib-markting.vercel.app/",
    github: "https://github.com/a7medsab3/aibe",
    color: "#00d4ff",
    accent: "#33ddff",
  },
  {
    id: 3,
    title: "Yalla Match",
    description:
      "A sports web application built for football fans. Delivers live match data with a clean UI that keeps the focus on what matters — the game. Fully responsive and optimized for mobile users.",
    tech: ["React.js", "REST API", "CSS3"],
    live: "https://yalla-match-eight.vercel.app/",
    github: "https://github.com/a7medsab3/YallaMatch",
    color: "#10b981",
    accent: "#34d399",
  },
  {
    id: 4,
    title: "N-Shop Mart",
    description:
      "A fully functional e-commerce web app with product listing, cart management, and a smooth checkout experience. Performance and UX were the primary drivers — built to convert.",
    tech: ["React.js", "Redux Toolkit", "REST API", "Tailwind CSS"],
    live: "https://n-shop-mart.vercel.app/",
    github: "https://github.com/a7medsab3/n-shop-mart",
    color: "#f59e0b",
    accent: "#fbbf24",
  },
];

export const experience = [
  {
    id: 1,
    role: "Frontend Development Trainee",
    company: "Route Academy",
    type: "Training",
    period: "June 2025 – January 2026",
    current: true,
    description:
      "Intensive hands-on training program where I built multiple production-grade projects from scratch. Covered the complete modern frontend stack — HTML, CSS, JavaScript, React, REST APIs, Git workflow — while receiving mentorship from senior developers.",
    highlights: [
      "Built 4+ real-world responsive projects",
      "Mastered React ecosystem (Router, Context, Redux, Query)",
      "Learned professional Git workflow and code review practices",
      "Worked with REST APIs and async JavaScript patterns",
    ],
  },
  {
    id: 2,
    role: "Data Analysis Trainee",
    company: "NTI (National Telecommunication Institute)",
    type: "Training",
    period: "Upcoming",
    current: false,
    description:
      "Upcoming training program in data analysis fundamentals, adding analytical thinking and data literacy to my frontend skillset.",
    highlights: ["Data visualization fundamentals", "Excel & analytical tools"],
  },
];

export const certifications = [
  {
    id: 1,
    title: "Front-End Development Certificate",
    issuer: "Route Academy",
    year: "2025",
    color: "#6c63ff",
  },
  {
    id: 2,
    title: "React.js Certificate",
    issuer: "Route Academy",
    year: "2025",
    color: "#00d4ff",
  },
];

export const education = [
  {
    degree: "Bachelor of Computer Science",
    institution: "Higher Technological Institute (HTI)",
    location: "10th of Ramadan City, Egypt",
    period: "2022 – 2027 (Expected)",
    year: "3rd Year",
    status: "In Progress",
  },
];

export const languages = [
  { name: "Arabic", level: "Native", percent: 100 },
  { name: "English", level: "Very Good", percent: 80 },
];
