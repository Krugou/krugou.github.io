export type Language = 'en' | 'fi';

export type ProjectCategory = 'memory' | 'games' | 'wallpapers' | 'other';

export type NavLinkId = 'home' | 'projects' | 'repositories' | 'contact';

export interface NavLink {
  id: NavLinkId;
  href: string;
  external?: boolean;
}

export interface SocialLink {
  title: string;
  url: string;
  /** Path of a self-hosted icon under static/icons */
  icon: string;
}

export interface ProjectLink extends SocialLink {
  description: Record<Language, string>;
  tags: string[];
  category: ProjectCategory;
  /** Longer text for the projects page */
  details?: Record<Language, string>;
  /** Source repository */
  repo: string;
}

export interface Particle {
  x: number;
  y: number;
  dx: number;
  dy: number;
  color: string;
}
