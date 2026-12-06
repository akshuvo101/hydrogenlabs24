export type ProjectStatus = "Live" | "In Progress" | "Completed";

export type ProjectFeatureIcon =
  | "shopping-bag"
  | "responsive"
  | "checkout"
  | "dashboard"
  | "navigation"
  | "handcrafted"
  | "orbit"
  | "controls"
  | "activity"
  | "brain"
  | "chart"
  | "map"
  | "user"
  | "clipboard-check";

export type ProjectFeature = {
  title: string;
  description: string;
  icon: ProjectFeatureIcon;
};

export type ProjectScreenshot = {
  src: string;
  alt: string;
};

export type ProjectProcessStep = {
  title: string;
  description: string;
};

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  featured?: boolean;
  status?: ProjectStatus;
  image?: string;
  imageAlt?: string;
  overview?: string;
  purpose?: string;
  audience?: string;
  challenge?: string;
  solution?: string;
  features?: ProjectFeature[];
  screenshots?: ProjectScreenshot[];
  tech?: string[];
  process?: ProjectProcessStep[];
  outcome?: string;
  liveUrl?: string;
  githubUrl?: string;
  quoteServiceSlug?: string;
};