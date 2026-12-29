import type { Metadata } from 'next';
import { LegalNoticePage } from '@/components/pages/LegalNoticePage';
import { buildPageMetadata } from '@/lib/metadata';
import { STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';

export const metadata: Metadata = buildPageMetadata({
  locale: 'en',
  paths: STATIC_PAGE_PATH_PAIRS.legalNotice,
  title: 'Legal Notice',
  description: 'Publisher, host and intellectual property of the website moi.bytechnum.com.',
});

export default function LegalNoticeRoute() {
  return <LegalNoticePage locale="en" />;
}
