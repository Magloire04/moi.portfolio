import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages/ContactPage';
import { STATIC_PAGE_PATH_PAIRS, toLanguageAlternates } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Écrire à Elisée Magloire ATONDE, développeur full-stack au Bénin : une question, un poste, une collaboration.',
  alternates: toLanguageAlternates(STATIC_PAGE_PATH_PAIRS.contact),
};

export default function ContactRoute() {
  return <ContactPage locale="fr" />;
}
