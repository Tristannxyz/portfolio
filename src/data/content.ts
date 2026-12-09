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
  imageUrl?: string;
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
  cvUrl: "/Tristan_John_Mabiscay_CV.pdf",
  /** Optional portrait image paths inside /public/images/ */
  portraitUrl: "/images/portrait.png",
  aboutPortraitUrl: "/images/about-portrait.png",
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
    skills: ["Java", "Python", "JavaScript", "C#", "SQL"],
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
    title: "Tools & technologies",
    accent: "#ec4899",
    skills: [
      "VS Code",
      "NetBeans IDE",
      "Git and GitHub",
      "Vercel",
      "Web3Forms",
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
    id: "proj-noteguard",
    title: "NoteGuard — Philippine Banknote Authenticity Classifier",
    category: "projects",
    description:
      "A machine learning web application that detects counterfeit Philippine Peso banknotes and identifies denominations in real time. Built with Python, Flask, and scikit-learn, it combines 2D Discrete Wavelet Transform (DWT) texture analysis and RGB colorimetry with a Random Forest classifier (90.52% accuracy, 90.60% F1-score), paired with an interactive BSP FEEL • LOOK • TILT verification checklist and model analytics dashboard.",
    tags: ["HTML", "CSS", "Python", "JavaScript"],
    year: "2026",
    imageUrl: "/images/noteguard.jpg",
    repoUrl: "https://github.com/Tristannxyz/BankNote.git",
    accentGradient: "from-[#0f172a] via-[#1e293b] to-[#f59e0b]",
  },
  {
    id: "proj-restinpills",
    title: "RestInPills — Pharmacy Management & Analytics System",
    category: "projects",
    description:
      "A full-featured desktop pharmacy management application built with Python, Tkinter, and MySQL, combining daily Point of Sale (POS) and inventory operations with predictive machine learning. It features role-based access control, real-time low-stock and expiry tracking, and an integrated Knowledge Analysis Studio powered by scikit-learn to forecast product demand, project sales revenue, and identify slow-moving stock.",
    tags: [
      "Python",
      "HTML",
      "CSS",
      "JavaScript",
      "MySQL",
      "Tkinter",
      "scikit-learn",
    ],
    year: "2026",
    imageUrl: "/images/restinpills.jpg",
    repoUrl: "https://github.com/Tristannxyz/Pharmacy_Store.git",
    accentGradient: "from-[#059669] via-[#10b981] to-[#2c67ed]",
  },
  {
    id: "proj-retailpulse",
    title: "RetailPulse — Retail Sales & Business Intelligence Dashboard",
    category: "projects",
    description:
      "An end-to-end data analytics and BI project built on the Sample Superstore dataset (10,194 transaction records across 2023–2026). Engineered a Python data cleaning and star-schema pipeline, built a 4-page Power BI executive report, and developed an interactive multi-page web dashboard using HTML, CSS, JavaScript, and Plotly.js (plus a Streamlit version) to uncover profit erosion from >30% discounting, regional return disparities, and seasonal revenue trends.",
    tags: ["Python", "Pandas", "Power BI", "HTML", "CSS", "JavaScript", "Plotly.js"],
    year: "2026",
    imageUrl: "/images/retailpulse.jpg",
    accentGradient: "from-[#0f172a] via-[#1d4ed8] to-[#10b981]",
  },
  {
    id: "cert-data-analytics",
    title: "IT Specialist: Data Analytics — Certiport & Pearson",
    category: "certificates",
    description:
      "Information Technology Specialist certification in Data Analytics awarded by Certiport, CertNexus, and Pearson (Nov 10, 2026).",
    tags: ["Data Analytics", "Certiport", "Pearson"],
    year: "2026",
    imageUrl: "/images/certs/cert-11.jpg",
    accentGradient: "from-[#0284c7] to-[#2c67ed]",
  },
  {
    id: "cert-modern-ai",
    title: "Introduction to Modern AI — Cisco Networking Academy",
    category: "certificates",
    description:
      "Completed Cisco Networking Academy's Introduction to Modern AI covering AI/ML fundamentals, LLMs, and multimodal prompting (Sep 15, 2026).",
    tags: ["AI", "Machine Learning", "Cisco"],
    year: "2026",
    imageUrl: "/images/certs/cert-08.jpg",
    accentGradient: "from-[#059669] to-[#10b981]",
  },
  {
    id: "cert-ai-foundations",
    title: "AI Foundations — Simplilearn SkillUP",
    category: "certificates",
    description:
      "Certificate of Completion for AI Foundations from Simplilearn SkillUP (Sep 15, 2026).",
    tags: ["AI", "Simplilearn"],
    year: "2026",
    imageUrl: "/images/certs/cert-05.jpg",
    accentGradient: "from-[#1e3a8a] to-[#f59e0b]",
  },
  {
    id: "cert-ai-future-trends",
    title: "AI and Future Trends — Simplilearn SkillUP",
    category: "certificates",
    description:
      "Certificate of Completion for AI and Future Trends Course from Simplilearn SkillUP (Sep 25, 2026).",
    tags: ["AI", "Future Trends", "Simplilearn"],
    year: "2026",
    imageUrl: "/images/certs/cert-04.jpg",
    accentGradient: "from-[#1e3a8a] to-[#f59e0b]",
  },
  {
    id: "cert-aws-ml",
    title: "Planning a Machine Learning Project — AWS",
    category: "certificates",
    description:
      "AWS Training & Certification Completion Certificate for Planning a Machine Learning Project (Aug 22, 2026).",
    tags: ["Machine Learning", "AWS"],
    year: "2026",
    imageUrl: "/images/certs/cert-01.jpg",
    accentGradient: "from-[#0f172a] to-[#2c67ed]",
  },
  {
    id: "cert-python-essentials",
    title: "Python Essentials 1 — Cisco & Python Institute",
    category: "certificates",
    description:
      "Statement of Achievement for completing Python Essentials 1 via Cisco Networking Academy & OpenEDG Python Institute (Sep 15, 2026).",
    tags: ["Python", "Cisco"],
    year: "2026",
    imageUrl: "/images/certs/cert-10.jpg",
    accentGradient: "from-[#0284c7] to-[#1e3a8a]",
  },
  {
    id: "cert-cybersecurity",
    title: "Introduction to Cybersecurity — Cisco Networking Academy",
    category: "certificates",
    description:
      "Certificate of Course Completion for Introduction to Cybersecurity from Cisco Networking Academy (Nov 13, 2026).",
    tags: ["Cybersecurity", "Cisco"],
    year: "2026",
    imageUrl: "/images/certs/cert-06.jpg",
    accentGradient: "from-[#059669] to-[#0f172a]",
  },
  {
    id: "cert-ethical-hacker",
    title: "Ethical Hacker — Cisco Networking Academy",
    category: "certificates",
    description:
      "Certificate of Course Completion for Ethical Hacker from Cisco Networking Academy (Nov 13, 2026).",
    tags: ["Cybersecurity", "Ethical Hacking", "Cisco"],
    year: "2026",
    imageUrl: "/images/certs/cert-09.jpg",
    accentGradient: "from-[#0284c7] to-[#0f172a]",
  },
  {
    id: "cert-networking-basics",
    title: "Networking Basics — Cisco Networking Academy",
    category: "certificates",
    description:
      "Certificate of Course Completion for Networking Basics from Cisco Networking Academy (Nov 13, 2026).",
    tags: ["Networking", "Cisco"],
    year: "2026",
    imageUrl: "/images/certs/cert-07.jpg",
    accentGradient: "from-[#0284c7] to-[#1e293b]",
  },
  {
    id: "cert-pm-fundamentals",
    title: "Project Management Fundamentals — IBM SkillsBuild",
    category: "certificates",
    description:
      "IBM SkillsBuild credential in Project Management Fundamentals (Nov 27, 2026).",
    tags: ["Project Management", "IBM"],
    year: "2026",
    imageUrl: "/images/certs/cert-03.jpg",
    accentGradient: "from-[#1d4ed8] to-[#ec4899]",
  },
  {
    id: "cert-agile-explorer",
    title: "Agile Explorer — IBM SkillsBuild",
    category: "certificates",
    description:
      "IBM SkillsBuild credential in Agile Explorer (Oct 4, 2026).",
    tags: ["Agile", "IBM"],
    year: "2026",
    imageUrl: "/images/certs/cert-02.jpg",
    accentGradient: "from-[#1e3a8a] to-[#0d9488]",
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
      "Welcome to my portfolio! Feel free to leave a comment or reach out through my social links.",
    createdAt: "Just now",
    avatarInitials: "TM",
  },
];
