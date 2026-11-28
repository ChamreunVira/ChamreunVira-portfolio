export type WireframeVariant = 'journal' | 'storefront' | 'checkout' | 'dashboard' | 'feed' | 'mobile';
export type ExperienceCategory = 'EDUCATION' | 'CAREER' | 'AWARD';
export type TechCategory = 'Backend' | 'Frontend' | 'Data' | 'Hardware' | 'Tools';

export interface TechSkill {
  id: string;
  name: string;
  category: TechCategory;
  icon: string;
  brandColor: string;
}

export interface GalleryImage {
  src: string;
  caption: string;
}

export interface Project {
  slug: string;
  index: number;
  title: string;
  thumbnail: string;
  tagline: string;
  githubUrl?: string;
  liveUrl?: string;
  summary: string;
  idea: string[];
  keyFlows: string[];
  techStackIds: string[];
  accentColor: string;
  heroVariant: WireframeVariant;
  gallery: GalleryImage[];
}

export interface ExperienceItem {
  id: string;
  category: ExperienceCategory;
  period: string;
  title: string;
  organization: string;
  summary: string;
  details: string[];
}

export interface ProjectFilter {
  id: string;
  label: string;
}
