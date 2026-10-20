export type Project = { title: string; type: string; description: string; details?: string[]; tags: string[]; href?: string; featured?: boolean };

export const siteContent = {
  person: { name: "Laxman Thapa Magar", initials: "LT", role: "Software Developer", profileImage: "/images/laxman-profile.png" as string | null },
  home: {
    badge: "Building, learning, and sharing",
    heading: "Hi, I’m Laxman",
    introduction: "Engineering student at Pulchowk Campus, exploring software development, AI/ML, and cloud computing. I enjoy turning ideas into practical applications and sharing what I learn along the way.",
  },
  about: {
    introduction: "I’m Laxman Thapa Magar, an undergraduate engineering student at Pulchowk Campus, Tribhuvan University, originally from Baglung, Nepal. My interests span software development, artificial intelligence, machine learning, and cloud computing. I enjoy learning by building—from mobile applications to research tools—and exploring how technology can solve practical problems.",
  },
  contact: { email: null as string | null },
  socials: {
    linkedin: "https://www.linkedin.com/in/laxman-thapa-magar-53b7422a2/" as string | null,
    github: "https://github.com/39laxmann" as string | null,
    facebook: "https://www.facebook.com/laxman.thapa.magar.372681" as string | null,
    instagram: "https://www.instagram.com/39laxman/" as string | null,
  },
  resumeUrl: null as string | null,
  certificationCredentialUrl: null as string | null,
  skills: [
    { group: "Languages", items: ["Python", "JavaScript", "TypeScript", "C", "SQL"] },
    { group: "Frameworks & Libraries", items: ["React", "React Native", "Flutter", "Next.js", "Streamlit", "Pandas", "NumPy", "scikit-learn"] },
    { group: "Cloud, Databases & Tools", items: ["AWS", "Firebase", "Supabase", "PostgreSQL", "Git", "GitHub", "VS Code", "Google Colab"] },
  ],
  interests: ["Mobile and web application development", "AI/ML and retrieval-augmented generation", "Cloud architecture", "Agentic research tools", "Internet governance"],
  experience: {
    company: "DataInsight LLC",
    role: "AI Software Engineer Intern — Independent Contractor",
    period: "August 2026 – Present",
    location: "Remote",
    description: "Contributing to HomeHandy while gaining practical experience with application development, messaging, payments, and authentication.",
    points: ["Worked on application UI improvements and testing.", "Explored messaging flows involving text and images.", "Worked with work-log images and their presentation.", "Gained experience with payment workflows involving Stripe, invoices, webhooks, and receipts.", "Worked on CAPTCHA integration involving React Native and Supabase."],
  },
  education: {
    institution: "Pulchowk Campus, Institute of Engineering",
    university: "Tribhuvan University, Nepal",
    level: "Undergraduate engineering student",
    department: "Department of Electronics and Computer Engineering",
  },
  leadership: {
    role: "Event Manager — IT Club, Pulchowk Campus",
    points: ["Helped organize a five-day System Design program.", "Participated in event coordination and sponsor outreach."],
    activities: ["Selected for APIGA 2026, the Asia Pacific Internet Governance Academy.", "Participated in GCI World 2026, a course by the Matsuo–Iwasawa Lab.", "Volunteered at Locus Hack-a-Week 2024."],
  },
  certification: { name: "AWS Certified Solutions Architect – Associate", earned: "Earned July 2026" },
  projects: [
    { title: "Nepal-focused AI Deep Research Platform", type: "Academic minor project", description: "An AI research assistant focused on Nepal, designed to support multi-step investigations using curated Nepali sources and citation-backed reports.", details: ["Retrieval-augmented generation and LLM-based research workflows.", "Focus on government documents, policy papers, budgets, and verified academic literature.", "Designed to address fragmented information and Nepal-specific research needs."], tags: ["AI", "RAG", "LLMs", "Research"], featured: true },
    { title: "Kurakani", type: "Mobile application", description: "A real-time messaging application built with Flutter and Firebase, featuring chat and notifications.", tags: ["Flutter", "Firebase", "Mobile Development"], featured: true },
    { title: "Political Sentiment Analysis", type: "Machine learning project", description: "A sentiment analysis project using a Nepal-focused pre-election social media dataset, with text preprocessing, translation, and a Streamlit interface.", details: ["Explored TF-IDF features and XGBoost classification.", "Worked with Nepali and English text."], tags: ["Python", "NLP", "XGBoost", "TF-IDF", "Streamlit"], featured: true },
  ] satisfies Project[],
} as const;
