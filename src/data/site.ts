export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly id: "home" | "projects" | "about" | "contact";
}

export interface SocialLink {
  readonly label: "GitHub" | "LinkedIn" | "Resume" | "Email";
  readonly href: string;
  readonly displayValue: string;
  readonly external: boolean;
}

export const RESUME_URL =
  "https://drive.google.com/file/d/1_4EYUR6Lz00EbUmTFACKSR6eooH5MrRt/view?usp=sharing";

export const SITE_IDENTITY = {
  brandWordmark: "KUNAL",
  brandAccentDot: ".",
  fullName: "Kunal Suryavanshi",
  roleTitle: "AI/ML Engineer & Backend Developer",
  heroEyebrowJp: "機械学習",
  heroHeadline: "KUNAL",
  heroSubheadline: "Building intelligent systems through machine learning.",
  heroPrimaryCta: {
    label: "Explore Projects",
    href: "#projects",
  },
  heroSecondaryCta: {
    label: "About Me",
    href: "#about",
  },
  about: {
    title: "About",
    // Exact wording and metadata from refrences/approved-portfolio.png
    bio: "I'm Kunal, an undergraduate at Newton School of Technology, Bengaluru, exploring the intersection of machine learning, backend systems and real-world applications.",
    education: {
      degree: "B.Tech in CS & AI",
      institution: "Newton School of Technology",
    },
    location: "Bengaluru, India",
  },
  projectsSection: {
    eyebrowJp: "プロジェクト",
    title: "Selected Projects",
    subtitle: "A few projects where I've turned ideas into working systems.",
  },
  contactSection: {
    eyebrowJp: "つながる",
    headline: "Let's build something intelligent",
  },
} as const;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "#home", id: "home" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "About", href: "#about", id: "about" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    label: "GitHub",
    href: "https://github.com/Kunal-net",
    displayValue: "github.com/Kunal-net",
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/kunal-suryavanshi-7256533ba",
    displayValue: "linkedin.com/in/kunal-suryavanshi-7256533ba",
    external: true,
  },
  {
    label: "Resume",
    href: RESUME_URL,
    displayValue: "Resume (Google Drive)",
    external: true,
  },
  {
    label: "Email",
    href: "mailto:bhawikakunal@gmail.com",
    displayValue: "bhawikakunal@gmail.com",
    external: false,
  },
] as const;

/**
 * Verified technical stack from Kunal-net GitHub profile & audited repositories.
 * Presented in restrained editorial typography (no skill bars or percentages).
 */
export const CORE_SKILLS = [
  {
    group: "ML & Data",
    items: ["Python", "Scikit-learn", "Pandas", "NumPy"],
  },
  {
    group: "Engineering",
    items: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Git"],
  },
] as const;
