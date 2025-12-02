// Theme Types
export type ThemeMode = 'light' | 'dark';

export interface ThemeColors {
  '--bg-primary': string;
  '--bg-secondary': string;
  '--text-primary': string;
  '--text-secondary': string;
  '--text-highlight': string;
  '--border-primary': string;
  '--accent-glow': string;
  '--nav-bg': string;
}

export interface ThemeConfig {
  light: ThemeColors;
  dark: ThemeColors;
}

// Navigation Types
export interface NavigationItem {
  id: string;
  icon: any; // Lucide icon component
  label: string;
}

export type SectionId = 
  | 'hero' 
  | 'experience' 
  | 'skills' 
  | 'projects' 
  | 'blog' 
  | 'resume' 
  | 'social' 
  | 'contact';
