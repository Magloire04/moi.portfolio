import type { Metadata } from 'next';
import { LegalNoticePage } from '@/components/pages/LegalNoticePage';
import { buildPageMetadata } from '@/lib/metadata';
import { STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';

export const metadata: Metadata = buildPageMetadata({
  locale: 'fr',
  paths: STATIC_PAGE_PATH_PAIRS.legalNotice,
  title: 'Mentions légales',
  description: 'Éditeur, hébergeur et propriété intellectuelle du site moi.bytechnum.com.',
});

export default function LegalNoticeRoute() {
  return <LegalNoticePage locale="fr" />;
}
