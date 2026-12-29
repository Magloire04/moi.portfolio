import type { Metadata } from 'next';
import { PrivacyPolicyPage } from '@/components/pages/PrivacyPolicyPage';
import { buildPageMetadata } from '@/lib/metadata';
import { STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';

export const metadata: Metadata = buildPageMetadata({
  locale: 'fr',
  paths: STATIC_PAGE_PATH_PAIRS.privacyPolicy,
  title: 'Politique de confidentialité',
  description: 'Quelles données ce site collecte et comment faire valoir vos droits.',
});

export default function PrivacyPolicyRoute() {
  return <PrivacyPolicyPage locale="fr" />;
}
