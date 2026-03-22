export type NavItem = {
  href: string;
  label: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type TimelineEntry = {
  period: string;
  title: string;
  subtitle: string;
  description: string;
  highlight?: boolean;
};

export type ProjectMetric = {
  value: string;
  label: string;
};

export type TechnicalCard = {
  icon: string;
  badge?: string;
  title: string;
  body: string;
  tags?: string[];
  span?: "full" | "default";
  variant?: "default" | "gradient";
};

export type ProjectFeature = {
  icon: string;
  title: string;
  body: string;
};

export type Benchmark = {
  value: string;
  label: string;
};

export type LabItem = {
  id: string;
  title: string;
  description: string;
  tags: string[];
};

export type CloudSkill = {
  icon: string;
  name: string;
  level: string;
};

export type LanguageSkill = {
  order: string;
  name: string;
  description: string;
  proficiency: number;
};

export type DevOpsItem = {
  icon: string;
  title: string;
  subtitle?: string;
  description: string;
};

export type ProjectCaseStudy = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  label: string;
  heroImage: string;
  heroImageAlt: string;
  metrics: [ProjectMetric, ProjectMetric];
  problem: { paragraphs: string[] };
  architecture: {
    title: string;
    paragraphs: string[];
    bullets: string[];
  };
  technicalCards: TechnicalCard[];
  benchmarks: Benchmark[];
  features: ProjectFeature[];
  featuresHeading: string;
  featuresIntro: string;
  sourceHref: string;
  prevSlug?: string;
  nextSlug?: string;
};

export type ProjectListItem = {
  slug: string;
  title: string;
  description: string;
  label: string;
  image: string;
  imageAlt: string;
};
