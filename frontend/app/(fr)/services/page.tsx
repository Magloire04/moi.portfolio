import type { Metadata } from 'next';
import { ServicesPage } from '@/components/pages/ServicesPage';
import { buildPageMetadata } from '@/lib/metadata';
import { STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';

export const metadata: Metadata = {
  ...buildPageMetadata({
    locale: 'fr',
    paths: STATIC_PAGE_PATH_PAIRS.services,
    title: 'Services',
    description:
      'Les services de développement sont présentés sur bytechnum.com, le site de TECHNUM.',
  }),
  robots: { index: false },
};

export default function ServicesRoute() {
  return <ServicesPage locale="fr" />;
}
