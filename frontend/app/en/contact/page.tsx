import type { Metadata } from 'next';
import { ContactPage } from '@/components/pages/ContactPage';
import { STATIC_PAGE_PATH_PAIRS, toLanguageAlternates } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Write to Elisée Magloire ATONDE, full-stack developer in Benin: a question, a job, a collaboration.',
  alternates: toLanguageAlternates(STATIC_PAGE_PATH_PAIRS.contact),
};

export default function ContactRoute() {
  return <ContactPage locale="en" />;
}
