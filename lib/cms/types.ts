export type ThemeColor = 'forest' | 'deepForest' | 'wheat' | 'cherry' | 'cream';

export type ServiceCategory = 
  | 'video-editing'
  | 'image-editing'
  | 'wedding-photo-editing'
  | 'content-creation'
  | 'seo'
  | 'digital-marketing';

export type ProjectCategory = 
  | 'ALL'
  | 'VIDEO'
  | 'IMAGE'
  | 'WEDDING'
  | 'CONTENT'
  | 'SEO'
  | 'MARKETING';

export interface MediaAsset {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  alt: string;
  width?: number;
  height?: number;
  caption?: string;
}

export interface BeforeAfterPair {
  before: MediaAsset;
  after: MediaAsset;
  labelBefore?: string;
  labelAfter?: string;
  caption?: string;
}

export interface ProjectResult {
  label: string;
  value: string;
  isMetricPlaceholder?: boolean;
}

export interface ProjectTestimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  avatar?: string;
}

export interface Project {
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  serviceSlug: ServiceCategory;
  year: string;
  tagline: string;
  description: string;
  challenge: string;
  strategy: string;
  creativeDirection: string;
  execution: string;
  deliverables: string[];
  thumbnail: MediaAsset;
  heroMedia: MediaAsset;
  beforeAfter?: BeforeAfterPair;
  gallery: MediaAsset[];
  results: ProjectResult[];
  testimonial?: ProjectTestimonial;
  theme: ThemeColor;
  featured: boolean;
  order: number;
}

export interface ServiceCapability {
  title: string;
  description: string;
  tags: string[];
}

export interface ServiceDetail {
  slug: ServiceCategory;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  description: string;
  heroMedia: MediaAsset;
  theme: ThemeColor;
  capabilities: ServiceCapability[];
  processSteps: { step: string; title: string; desc: string }[];
  keyOutcomes: string[];
  faq: { question: string; answer: string }[];
}

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  company: string;
  projectSlug?: string;
  avatar?: string;
  rating?: number;
}

export interface ProcessStep {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
  theme: ThemeColor;
}

export interface AgencyStat {
  label: string;
  value: string;
  description: string;
}

export interface TeamMember {
  name: string;
  role: string;
  specialty: string;
  image: string;
  bio: string;
}
