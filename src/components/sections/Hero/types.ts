import type { SocialLinks } from '../../../types';

export interface HeroProps {
  username: string;
  about: string;
  socials?: SocialLinks;
  onNavigate: (section: string) => void;
}
