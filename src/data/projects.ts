export type ProjectNumber = "01" | "02" | "03" | "04";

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
    readonly primaryWidth: number;
    readonly primaryHeight: number;
    readonly secondarySrc?: string;
    readonly secondaryAlt?: string;
    readonly secondaryWidth?: number;
    readonly secondaryHeight?: number;
  };
}

/**
 * Authoritative list of portfolio projects in fixed order:
 * 01. Axiom Intelligence (GitHub)
 * 02. Credit Card Fraud Detection (Kaggle)
 * 03. Spaceship Titanic (Kaggle)
 * 04. Predicting Employee Attrition (Kaggle)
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
      primaryWidth: 1134,
      primaryHeight: 618,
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
      primaryWidth: 1368,
      primaryHeight: 594,
      secondarySrc: "/assets/landscapes/mountain-fuji.webp",
      secondaryAlt: "Misty sumi-e illustration of snow-capped Mount Fuji",
      secondaryWidth: 1443,
      secondaryHeight: 414,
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
      primaryWidth: 1101,
      primaryHeight: 624,
    },
  },
  {
    number: "04",
    slug: "predicting-employee-attrition",
    title: "Predicting Employee Attrition",
    category: "Machine Learning / Classification",
    summary:
      "Predicts employee attrition risk from workplace and demographic features using XGBoost.",
    verifiedScopeNote:
      "Kaggle Playground Series S6E12 notebook applying log1p skew transformation, OneHotEncoder, stratified 80/20 split, and tuned XGBClassifier (eval_metric='auc').",
    contributionScope:
      "Log-skew feature preprocessing, one-hot encoding & XGBoost classifier pipeline (Kaggle)",
    technologies: ["Python", "XGBoost", "Scikit-learn", "Pandas"],
    repositoryUrl: "https://www.kaggle.com/code/fannoob/predicting-employee-attirition",
    platformName: "Kaggle",
    openInNewTab: true,
    alignment: "text-right",
    landscapeAsset: {
      primarySrc: "/assets/landscapes/pagoda.webp",
      primaryAlt: "Traditional Japanese pagoda rising above a misty ink hilltop",
      primaryWidth: 1194,
      primaryHeight: 471,
      secondarySrc: "/assets/landscapes/mountains-ridge.webp",
      secondaryAlt: "Layered dark sumi-e mountain ridge veiled in rising mist",
      secondaryWidth: 1338,
      secondaryHeight: 408,
    },
  },
] as const;
