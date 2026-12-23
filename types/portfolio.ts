export type ProjectAccent = 'blue' | 'mint' | 'lavender' | 'amber';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  discipline: string;
  summary: string;
  editorialLead: string;
  problemContext: string;
  engineeringFocus: string[];
  features: string[];
  stack: string[];
  accent: ProjectAccent;
  accentHex: string;
  githubUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  screenshot?: string;
  contextNote?: string;
  visualType:
    | 'unigrade'
    | 'netopt'
    | 'fitting-room'
    | 'kisan-mandi'
    | 'cityfix'
    | 'job-bot';
  codeSnippet?: {
    filename: string;
    language: string;
    code: string;
    caption: string;
  };
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  statusNote: string;
  items: {
    name: string;
    note?: string;
  }[];
}

export interface TimelineEntry {
  id: string;
  phase: string;
  period: string;
  title: string;
  institution?: string;
  description: string;
  tags: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  date: string;
}

export interface PhotoAsset {
  src: string;
  alt: string;
  caption: string;
  locationLabel: string;
  aspect: 'portrait' | 'landscape';
  width: number;
  height: number;
  objectPosition?: string;
}
