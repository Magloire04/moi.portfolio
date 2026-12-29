import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages/ContactPage';
import { buildPageMetadata } from '@/lib/metadata';
import { STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';

export const metadata: Metadata = buildPageMetadata({
  locale: 'en',
  paths: STATIC_PAGE_PATH_PAIRS.contact,
  title: 'Contact me',
  description:
    'Write to Elisée Magloire ATONDE, full-stack developer in Benin: a question, a job, a collaboration.',
});

export default function ContactRoute() {
  return <ContactPage locale="en" />;
}
