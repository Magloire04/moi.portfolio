import type { Metadata } from 'next';
import { ServicesPage } from '@/components/pages/ServicesPage';
import { STATIC_PAGE_PATH_PAIRS, toLanguageAlternates } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Les services de développement sont présentés sur bytechnum.com, le site de TECHNUM.',
  robots: { index: false },
  alternates: toLanguageAlternates(STATIC_PAGE_PATH_PAIRS.services),
};

export default function ServicesRoute() {
  return <ServicesPage locale="fr" />;
}
