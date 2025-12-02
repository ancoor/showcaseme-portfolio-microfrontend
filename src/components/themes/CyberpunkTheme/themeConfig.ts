import type { ThemeConfig } from '../../../types';

export const CYBERPUNK_THEME_CONFIG: ThemeConfig = {
  dark: {
    '--bg-primary': '#000000',
    '--bg-secondary': 'rgba(8, 51, 68, 0.3)',
    '--text-primary': '#22d3ee',
    '--text-secondary': '#0e7490',
    '--text-highlight': '#ffffff',
    '--border-primary': 'rgba(22, 78, 99, 0.5)',
    '--accent-glow': 'rgba(34, 211, 238, 0.2)',
    '--nav-bg': 'rgba(0, 0, 0, 0.8)',
  },
  light: {
    '--bg-primary': '#f0f9ff', // Sky 50
    '--bg-secondary': 'rgba(255, 255, 255, 0.8)',
    '--text-primary': '#0369a1', // Sky 700
    '--text-secondary': '#334155', // Slate 700
    '--text-highlight': '#0c4a6e', // Sky 900
    '--border-primary': '#bae6fd', // Sky 200
    '--accent-glow': 'rgba(14, 165, 233, 0.3)',
    '--nav-bg': 'rgba(255, 255, 255, 0.9)',
  },
};
