import type { Metadata } from 'next';
import { ServicesPage } from '@/components/pages/ServicesPage';
import { buildPageMetadata } from '@/lib/metadata';
import { STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';

export const metadata: Metadata = {
  ...buildPageMetadata({
    locale: 'en',
    paths: STATIC_PAGE_PATH_PAIRS.services,
    title: 'Services',
    description:
      'Development services are presented on bytechnum.com, the TECHNUM website.',
  }),
  robots: { index: false },
};

export default function ServicesRoute() {
  return <ServicesPage locale="en" />;
}
