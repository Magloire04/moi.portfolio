import type { Metadata } from 'next';
import { TermsOfUsePage } from '@/components/pages/TermsOfUsePage';
import { buildPageMetadata } from '@/lib/metadata';
import { STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';

export const metadata: Metadata = buildPageMetadata({
  locale: 'fr',
  paths: STATIC_PAGE_PATH_PAIRS.termsOfUse,
  title: "Conditions générales d'utilisation",
  description: "Les conditions qui régissent l'utilisation de ce site.",
});

export default function TermsOfUseRoute() {
  return <TermsOfUsePage locale="fr" />;
}
