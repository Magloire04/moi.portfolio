import type { Metadata } from 'next';
import { TermsOfUsePage } from '@/components/pages/TermsOfUsePage';
import { buildPageMetadata } from '@/lib/metadata';
import { STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';

export const metadata: Metadata = buildPageMetadata({
  locale: 'en',
  paths: STATIC_PAGE_PATH_PAIRS.termsOfUse,
  title: 'Terms of Use',
  description: 'The terms that govern the use of moi.bytechnum.com, the portfolio of Elisée Magloire ATONDE.',
});

export default function TermsOfUseRoute() {
  return <TermsOfUsePage locale="en" />;
}
