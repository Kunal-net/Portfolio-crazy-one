export type ProjectNumber = "01" | "02" | "03";

export type ProjectAlignment = "text-left" | "text-right";

export interface ProjectEntry {
  readonly number: ProjectNumber;
  readonly slug: string;
  readonly title: string;
  readonly category: string;
  /** Concise description matching the approved mockup & verified notebook/repo evidence */
  readonly summary: string;
  /** Explicit attribution & verified technical context */
  readonly verifiedScopeNote: string;
  readonly contributionScope: string;
  readonly technologies: readonly string[];
  readonly repositoryUrl: string;
  readonly platformName: "GitHub" | "Kaggle";
  readonly openInNewTab: true;
  readonly alignment: ProjectAlignment;
  readonly landscapeAsset: {
    readonly primarySrc: string;
    readonly primaryAlt: string;
    readonly secondarySrc?: string;
    readonly secondaryAlt?: string;
  };
}

/**
 * Authoritative list of the three portfolio projects in fixed order:
 * 01. Axiom Intelligence (GitHub)
 * 02. Credit Card Fraud Detection (Kaggle)
 * 03. Spaceship Titanic (Kaggle)
 */
export const PROJECTS: readonly ProjectEntry[] = [
  {
    number: "01",
    slug: "axiom-intelligence",
    title: "Axiom Intelligence",
    category: "AI / Contract Intelligence",
    summary: "AI-powered contract analysis and document intelligence.",
    verifiedScopeNote:
      "3-member team project combining React/TypeScript frontend, FastAPI/PostgreSQL backend, and multi-provider LLM clause analysis.",
    contributionScope: "Frontend development (React 19, TypeScript, Vite, Tailwind CSS)",
    technologies: ["FastAPI", "React", "ML", "NLP"],
    repositoryUrl: "https://github.com/Kunal-net/Axiom",
    platformName: "GitHub",
    openInNewTab: true,
    alignment: "text-left",
    landscapeAsset: {
      primarySrc: "/assets/landscapes/waterfall-cliff.webp",
      primaryAlt:
        "Japanese sumi-e ink-wash cliffside pagoda with cascading waterfall and cherry blossoms",
    },
  },
  {
    number: "02",
    slug: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection",
    category: "Machine Learning / Classification",
    summary: "Detects fraudulent transactions using chi-square analysis and logistic regression.",
    verifiedScopeNote:
      "Kaggle Playground Series S6E11 notebook featuring exploratory plots, one-hot encoding, chi-square feature selection, stratified scaling, and ROC-AUC / PR-AUC evaluation.",
    contributionScope:
      "EDA, chi-square feature selection, stratified scaling & logistic regression (Kaggle)",
    technologies: ["Python", "Scikit-learn", "Pandas", "Chi-Square"],
    repositoryUrl: "https://www.kaggle.com/code/fannoob/credit-card-fraud",
    platformName: "Kaggle",
    openInNewTab: true,
    alignment: "text-right",
    landscapeAsset: {
      primarySrc: "/assets/landscapes/house-lake.webp",
      primaryAlt:
        "Traditional Japanese lakeside house with pine trees reflected in calm ink-wash water",
      secondarySrc: "/assets/landscapes/mountain-fuji.webp",
      secondaryAlt: "Misty sumi-e illustration of snow-capped Mount Fuji",
    },
  },
  {
    number: "03",
    slug: "spaceship-titanic",
    title: "Spaceship Titanic",
    category: "Machine Learning / Classification",
    summary: "Predicts passenger transport outcomes from demographic and spending data.",
    verifiedScopeNote:
      "Kaggle Spaceship Titanic competition notebook combining distribution EDA, median/mode imputation, one-hot encoding, StandardScaler, and Logistic Regression.",
    contributionScope:
      "Exploratory analysis, preprocessing, feature scaling & classification pipeline (Kaggle)",
    technologies: ["Python", "Scikit-learn", "Pandas", "Seaborn"],
    repositoryUrl: "https://www.kaggle.com/code/fannoob/spaceship-titanic",
    platformName: "Kaggle",
    openInNewTab: true,
    alignment: "text-left",
    landscapeAsset: {
      primarySrc: "/assets/landscapes/torii.webp",
      primaryAlt:
        "Traveler silhouette facing a vermilion Torii gate beneath a blossoming cherry tree",
    },
  },
] as const;
