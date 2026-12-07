export interface SkillCategory {
  id: string;
  title: string;
  accent: string;
  skills: string[];
}

export interface EducationItem {
  id: number;
  institution: string;
  degree: string;
  period: string;
  status: string;
  focusAreas: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: "projects" | "certificates" | "awards";
  description: string;
  tags: string[];
  year: string;
  link?: string;
  repoUrl?: string;
  accentGradient: string;
  isPlaceholder?: boolean;
}

export interface GalleryPhoto {
  id: string;
  caption: string;
  date: string;
  rotation: number;
  accent: string;
  /** Optional image path in /public/images/ (e.g. "/images/photo-1.jpg") */
  imageUrl?: string;
}

export interface SocialLink {
  id: string;
  name: string;
  handle: string;
  url: string;
  color: string;
}

export interface GuestbookComment {
  id: string;
  name: string;
  message: string;
  createdAt: string;
  avatarInitials: string;
}

export const personalInfo = {
  greeting: "Hi, I'm",
  name: "Tristan John B. Mabiscay",
  shortName: "Tristan",
  heroTitle: "WELCOME TO MY PORTFOLIO",
  role: "Computer Science Student & Aspiring Developer",
  tagline:
    "Aspiring developer exploring technology, building projects, and continuously learning new skills.",
  aboutMe:
    "I am a third-year Computer Science student at Laguna State Polytechnic University with a growing interest in software and web development. I enjoy learning new technologies, exploring different programming languages, and applying my knowledge through hands-on projects. I am continuously improving my skills and aiming to become a skilled developer who creates useful and meaningful solutions through technology.",
  university: "Laguna State Polytechnic University",
  yearLevel: "3rd Year BS Computer Science",
  email: "mabiscaytristan@gmail.com",
  /** Replace with "/resume.pdf" once you add your CV to the public/ folder */
  cvUrl: "#Contact",
  /** Optional portrait image paths inside /public/images/ */
  portraitUrl: "/images/portrait.png",
  altPortraitUrl: "",
  copyright: "© 2026 Tristan John B. Mabiscay. All Rights Reserved.",
};

export const navLinks = [
  { id: "Home", label: "Home" },
  { id: "About", label: "About" },
  { id: "Portfolio-Gallery", label: "Portfolio" },
  { id: "Contact", label: "Contact" },
] as const;

export const educationList: EducationItem[] = [
  {
    id: 1,
    institution: "Laguna State Polytechnic University",
    degree: "Bachelor of Science in Computer Science",
    period: "2024 – present",
    status: "3rd year",
    focusAreas: [
      "Software engineering",
      "Data structures",
      "Algorithms",
      "Database design",
      "Web development",
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming languages",
    accent: "#2c67ed",
    skills: ["Java", "Python", "JavaScript", "PHP", "C#", "SQL"],
  },
  {
    id: "databases",
    title: "Databases",
    accent: "#10b981",
    skills: ["MySQL", "Firebase"],
  },
  {
    id: "frontend",
    title: "Frontend",
    accent: "#8b5cf6",
    skills: ["HTML5", "CSS3", "React.js", "Tailwind CSS"],
  },
  {
    id: "tools",
    title: "Tools and technologies",
    accent: "#ec4899",
    skills: [
      "VS Code",
      "NetBeans IDE",
      "Git and GitHub",
      "Vercel",
      "Jupyter Notebook",
    ],
  },
  {
    id: "other",
    title: "Other skills",
    accent: "#f97316",
    skills: [
      "Object-oriented programming",
      "Database design",
      "Machine learning fundamentals",
      "Problem-solving",
    ],
  },
];

/**
 * Replace these placeholder items with your real projects, certificates, and awards
 * whenever you're ready.
 */
export const portfolioItems: PortfolioItem[] = [
  {
    id: "proj-1",
    title: "Project Slot 01 — Coming Soon",
    category: "projects",
    description:
      "Placeholder for your upcoming web or software project. Add your title, summary, tech stack, and live link in src/data/content.ts.",
    tags: ["React.js", "Tailwind CSS", "TypeScript"],
    year: "2026",
    accentGradient: "from-[#2c67ed] via-[#3c84f6] to-[#60a5fa]",
    isPlaceholder: true,
  },
  {
    id: "proj-2",
    title: "Project Slot 02 — Coming Soon",
    category: "projects",
    description:
      "Placeholder for a full-stack or database-driven system built with PHP, MySQL, or Firebase.",
    tags: ["PHP", "MySQL", "JavaScript"],
    year: "2026",
    accentGradient: "from-[#0f172a] via-[#1e3a8a] to-[#2c67ed]",
    isPlaceholder: true,
  },
  {
    id: "proj-3",
    title: "Project Slot 03 — Coming Soon",
    category: "projects",
    description:
      "Placeholder for an object-oriented desktop or console application built in Java or C#.",
    tags: ["Java", "OOP", "NetBeans IDE"],
    year: "2025",
    accentGradient: "from-[#059669] via-[#10b981] to-[#34d399]",
    isPlaceholder: true,
  },
  {
    id: "proj-4",
    title: "Project Slot 04 — Coming Soon",
    category: "projects",
    description:
      "Placeholder for a Python & Jupyter Notebook machine learning or data exploration project.",
    tags: ["Python", "Jupyter Notebook", "ML"],
    year: "2025",
    accentGradient: "from-[#7c3aed] via-[#8b5cf6] to-[#ec4899]",
    isPlaceholder: true,
  },
  {
    id: "cert-1",
    title: "Certificate Slot 01 — Coming Soon",
    category: "certificates",
    description:
      "Add your web development, programming, or university seminar certificates here.",
    tags: ["Certification", "Web Dev"],
    year: "2026",
    accentGradient: "from-[#2c67ed] to-[#10b981]",
    isPlaceholder: true,
  },
  {
    id: "cert-2",
    title: "Certificate Slot 02 — Coming Soon",
    category: "certificates",
    description:
      "Placeholder for database, Python, or Git & GitHub workshop completion certificates.",
    tags: ["Workshop", "CS"],
    year: "2025",
    accentGradient: "from-[#1e293b] to-[#2c67ed]",
    isPlaceholder: true,
  },
  {
    id: "award-1",
    title: "Award Slot 01 — Coming Soon",
    category: "awards",
    description:
      "Add academic honors, hackathon recognitions, or coding competition milestones here.",
    tags: ["Recognition", "Academic"],
    year: "2026",
    accentGradient: "from-[#f59e0b] to-[#ec4899]",
    isPlaceholder: true,
  },
];

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "gal-1",
    caption: "LSPU Campus & CS Journey",
    date: "2025",
    rotation: -6,
    accent: "from-blue-600/20 to-indigo-600/30",
  },
  {
    id: "gal-2",
    caption: "Late-Night Coding Sessions",
    date: "2025",
    rotation: 4,
    accent: "from-emerald-500/20 to-teal-600/30",
  },
  {
    id: "gal-3",
    caption: "Building & Prototyping",
    date: "2026",
    rotation: -3,
    accent: "from-violet-500/20 to-pink-500/30",
  },
  {
    id: "gal-4",
    caption: "Exploring New Tech Stacks",
    date: "2026",
    rotation: 6,
    accent: "from-sky-500/20 to-blue-600/30",
  },
  {
    id: "gal-5",
    caption: "Team Collaboration",
    date: "2026",
    rotation: -5,
    accent: "from-amber-500/20 to-orange-500/30",
  },
  {
    id: "gal-6",
    caption: "Always Learning",
    date: "2026",
    rotation: 3,
    accent: "from-indigo-500/20 to-blue-500/30",
  },
];

export const socialLinks: SocialLink[] = [
  {
    id: "linkedin",
    name: "Let's Connect",
    handle: "on LinkedIn",
    url: "https://www.linkedin.com/in/tristan-mabiscay-6bb87033b/",
    color: "#0a66c2",
  },
  {
    id: "instagram",
    name: "Instagram",
    handle: "@tristanzxc",
    url: "https://www.instagram.com/tristanzxc/",
    color: "#e1306c",
  },
  {
    id: "github",
    name: "GitHub",
    handle: "@Tristannxyz",
    url: "https://github.com/Tristannxyz",
    color: "#18181b",
  },
  {
    id: "facebook",
    name: "Facebook",
    handle: "Tristan Mabiscay",
    url: "https://www.facebook.com/tristan.mabiscay.2025",
    color: "#1877f2",
  },
];

export const initialComments: GuestbookComment[] = [
  {
    id: "c-1",
    name: "Tristan John B. Mabiscay",
    message:
      "Welcome to my portfolio! Feel free to leave a message or connect with me via the links on the left.",
    createdAt: "Just now",
    avatarInitials: "TM",
  },
];
