import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages/ContactPage';
import { buildPageMetadata } from '@/lib/metadata';
import { STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';

export const metadata: Metadata = buildPageMetadata({
  locale: 'fr',
  paths: STATIC_PAGE_PATH_PAIRS.contact,
  title: 'Me contacter',
  description:
    'Écrire à Elisée Magloire ATONDE, développeur full-stack au Bénin : une question, un poste, une collaboration.',
});

export default function ContactRoute() {
  return <ContactPage locale="fr" />;
}
