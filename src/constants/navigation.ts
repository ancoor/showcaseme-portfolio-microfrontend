import {
  Terminal,
  Code,
  Cpu,
  Layers,
  FileText,
  ExternalLink,
  Mail,
} from 'lucide-react';
import type { NavigationItem } from '../types';

export const NAVIGATION_ITEMS: NavigationItem[] = [
  { id: 'hero', icon: Terminal, label: 'TERMINAL' },
  { id: 'experience', icon: Layers, label: 'EXP_LOGS' },
  { id: 'skills', icon: Cpu, label: 'SYS_SPECS' },
  { id: 'projects', icon: Code, label: 'PROJECTS' },
  { id: 'resume', icon: FileText, label: 'RESUME' },
  { id: 'blog', icon: FileText, label: 'DATA_LOGS' },
  { id: 'social', icon: ExternalLink, label: 'CONNECT' },
  { id: 'contact', icon: Mail, label: 'TRANSMIT' },
];
