import type { PortfolioData } from '../types';

export const MOCK_PORTFOLIO_DATA: PortfolioData = {
  username: 'demo',
  theme: 'cyberpunk',
  about: 'Welcome to my portfolio! I am a passionate developer building amazing things.',
  skills: [
    'React',
    'TypeScript',
    'Node.js',
    'TailwindCSS',
    'Microfrontends',
  ],
  projects: [
    {
      id: '1',
      title: 'E-Commerce Platform',
      description: 'A full-stack shopping experience with real-time inventory.',
    },
    {
      id: '2',
      title: 'AI Task Manager',
      description: 'Smart task prioritization using machine learning.',
    },
    {
      id: '3',
      title: 'Portfolio Builder',
      description: 'The very platform you are looking at right now!',
    },
  ],
};
