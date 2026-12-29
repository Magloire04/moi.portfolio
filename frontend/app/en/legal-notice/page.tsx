import type { Metadata } from 'next';
import { LegalNoticePage } from '@/components/pages/LegalNoticePage';
import { STATIC_PAGE_PATH_PAIRS, toLanguageAlternates } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Legal Notice',
  description: 'Publisher, host and intellectual property of the website moi.bytechnum.com.',
  alternates: toLanguageAlternates(STATIC_PAGE_PATH_PAIRS.legalNotice),
};

export default function LegalNoticeRoute() {
  return <LegalNoticePage locale="en" />;
}
