// ============================================================
// SITE CONTENT — Edit everything here
// ============================================================

export const PERSONAL = {
  name: "Lê Đức Anh",
  nicknames: ["Đanh", "Daniel", "Beee"],
  title: "Researcher, Educator, and Builder of Ideas",
  description:
    "A researcher and educator driven by curiosity, critical thinking, and the pursuit of turning ambitious ideas into reality.",
  traits: ["Creative", "Responsible", "Analytical"],
  motto: "Not all those who wander are lost.",
  email: "ledanker20122006@gmail.com",
};

export const SOCIAL_LINKS = {
  email: "mailto:ledanker20122006@gmail.com",
  linkedin: "https://www.linkedin.com/in/dank-l%C3%AA-59a485319/",
  github: "https://github.com/DankBeee",
  facebook: "https://www.facebook.com/le.ducanh.7583/",
  threads: "https://www.threads.com/@danhlamnguoi?hl=en",
  discord: "#", // Add discord link when ready
};

// ------------------------------------------------------------
// ABOUT ME
// ------------------------------------------------------------
export const ABOUT = {
  intro:
    "My name is Lê Đức Anh, and I am currently a sophomore at Foreign Trade University majoring in International Economics.",
  roles: [
    "IELTS Teaching Assistant",
    "HSA English Teacher",
    "Online English Presenter for a Discord Community",
  ],
  futureGoal:
    "My long-term goal is to build multiple sustainable income streams through entrepreneurship, technology, and investment while pursuing work that remains intellectually stimulating and impactful.",
  differentiator:
    "What differentiates me is not exceptional knowledge, but my ability to adapt quickly, analyze my own weaknesses objectively, and continuously improve through deliberate self-reflection. I place a strong emphasis on metacognition, allowing me to refine my approach to challenges and accelerate personal growth.",
  passions: [
    "Human Behavior",
    "Psychology",
    "Consumer Behavior",
    "Music",
    "Rhythm Games",
    "Cooperative Gaming",
  ],
};

// ------------------------------------------------------------
// PHOTOS — Add your image filenames to /public/photos/
// ------------------------------------------------------------
export const PHOTOS: { src: string; alt: string }[] = [
  { src: "/photos/photo1.jpg", alt: "Lê Đức Anh — Photo 1" },
  { src: "/photos/photo2.jpg", alt: "Lê Đức Anh — Photo 2" },
  { src: "/photos/photo3.jpg", alt: "Lê Đức Anh — Photo 3" },
  { src: "/photos/photo4.jpg", alt: "Lê Đức Anh — Photo 4" },
  // Add more photos here easily
];

// ------------------------------------------------------------
// SKILLS
// ------------------------------------------------------------
export const SKILLS = {
  technical: [
    { name: "HTML/CSS", level: 90, label: "Advanced" },
    { name: "Python", level: 65, label: "Intermediate" },
    { name: "JavaScript", level: 65, label: "Intermediate" },
    { name: "SQL", level: 60, label: "Intermediate" },
    { name: "MongoDB", level: 55, label: "Intermediate" },
  ],
  research: [
    { name: "Quick Data Collection", level: 85, label: "Advanced" },
    { name: "Research Methodology", level: 80, label: "Advanced" },
    { name: "Stata", level: 70, label: "Intermediate" },
    { name: "Quantitative Research", level: 75, label: "Intermediate" },
  ],
  teaching: [
    { name: "Survey Design", level: 80, label: "Advanced" },
    { name: "Statistical Analysis", level: 75, label: "Intermediate" },
    { name: "Data Interpretation", level: 78, label: "Intermediate" },
    { name: "Academic Literature Review", level: 82, label: "Advanced" },
  ],
  design: [
    { name: "Canva", level: 85, label: "Advanced" },
    { name: "PowerPoint", level: 88, label: "Advanced" },
  ],
  tools: ["VS Code", "Claude", "Stata", "Canva"],
};

// ------------------------------------------------------------
// EXPERIENCE
// ------------------------------------------------------------
export const EXPERIENCE = [
  {
    id: 1,
    role: "Sub-Leader, Finance & Event Department",
    org: "Cau Giay High School English Club (CGEC)",
    duration: "08/10/2022 – 04/05/2023",
    responsibilities: [
      "Event budget management",
      "Fundraising support",
      "Event planning and coordination",
    ],
    achievement: "First Prize in an English Debate Competition",
    icon: "🎤",
    color: "#7c3aed",
  },
  {
    id: 2,
    role: "Teaching Assistant",
    org: "The IELTS Workshop",
    duration: "05/08/2025 – Present",
    responsibilities: [
      "IELTS speaking guidance",
      "Student feedback & coaching",
      "Speaking improvement support",
    ],
    achievement: "Helped multiple students achieve Band 7.0 Speaking scores",
    icon: "📚",
    color: "#0891b2",
  },
];

// ------------------------------------------------------------
// RESEARCH — Add future research here
// ------------------------------------------------------------
export const RESEARCH: {
  title: string;
  methodology: string;
  findings: string;
  contributions: string;
  publicationLink?: string;
  status: "published" | "in-progress" | "planned";
}[] = [
  // Example placeholder — replace with real research
  {
    title: "Research Title Placeholder",
    methodology: "Quantitative / Qualitative / Mixed Methods",
    findings: "Key findings will appear here.",
    contributions: "Contributions to the field.",
    publicationLink: "#",
    status: "planned",
  },
];

// ------------------------------------------------------------
// EDUCATION
// ------------------------------------------------------------
export const EDUCATION = [
  {
    institution: "Foreign Trade University",
    major: "International Economics",
    startYear: 2024,
    graduationYear: 2028,
    gpa: "3.2",
    relevantSubjects: ["Programming for Economic Data Analysis"],
  },
];

// ------------------------------------------------------------
// CERTIFICATIONS
// ------------------------------------------------------------
export const CERTIFICATIONS = [
  {
    name: "IELTS 8.0",
    issuer: "IDP",
    date: "07/07/2021",
    badge: "🎓",
  },
  // Add more certifications here
];

// ------------------------------------------------------------
// ACHIEVEMENTS
// ------------------------------------------------------------
export const ACHIEVEMENTS = [
  {
    id: "ielts",
    title: "IELTS Band 8.0",
    subtitle: "Certified by IDP — July 2021",
    category: "English Mastery",
    icon: "📖",
    color: "#00e5ff",
    stat: "8.0",
    statLabel: "Band Score",
  },
  {
    id: "scholarship",
    title: "67% Scholarship — Swinburne University, Australia",
    subtitle: "Full international merit scholarship offer",
    category: "Scholarship",
    icon: "🌏",
    color: "#10b981",
    stat: "67%",
    statLabel: "Scholarship",
  },
  {
    id: "debate",
    title: "First Prize — English Debate Competition",
    subtitle: "Cau Giay High School English Club (CGEC)",
    category: "Award",
    icon: "🏆",
    color: "#f59e0b",
    stat: "1st",
    statLabel: "Place",
  },
  {
    id: "kella",
    title: "First Prize — Kella in Life Competition",
    subtitle: "National entrepreneurship & ideas contest",
    category: "Competition",
    icon: "⭐",
    color: "#a78bfa",
    stat: "1st",
    statLabel: "Place",
  },
  {
    id: "threads",
    title: "Threads Content Creator",
    subtitle: "IELTS & English Learning",
    category: "Content Creation",
    icon: "🧵",
    color: "#ff6eb4",
    stat: "890K+",
    statLabel: "Views",
  },
];

// ------------------------------------------------------------
// CONTENT CREATION
// ------------------------------------------------------------
export const CONTENT_CREATION = {
  platform: "Threads",
  topics: ["IELTS", "English Learning"],
  followers: "1,200+",
  totalViews: "890,000+",
  bestContent: "The REAL Way to Study English",
  profileLink: "https://www.threads.com/@danhlamnguoi?hl=en",
};
