import type { Metadata } from 'next';
import { ServicesPage } from '@/components/pages/ServicesPage';
import { STATIC_PAGE_PATH_PAIRS, toLanguageAlternates } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Development services are presented on bytechnum.com, the TECHNUM website.',
  robots: { index: false },
  alternates: toLanguageAlternates(STATIC_PAGE_PATH_PAIRS.services),
};

export default function ServicesRoute() {
  return <ServicesPage locale="en" />;
}
