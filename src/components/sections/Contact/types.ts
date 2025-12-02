import type { ContactFormData } from '../../../types';

export interface ContactProps {
  onSubmit: (data: ContactFormData) => void;
}
