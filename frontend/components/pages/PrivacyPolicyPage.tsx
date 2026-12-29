import { privacyPolicyIntro, privacyPolicySections } from '@/content/legal';
import type { Locale } from '@/lib/types';
import { LegalPage } from './LegalPage';

const TITLE = { fr: 'Politique de confidentialité', en: 'Privacy Policy' };

export function PrivacyPolicyPage({ locale }: { locale: Locale }) {
  return (
    <LegalPage
      locale={locale}
      title={TITLE}
      intro={privacyPolicyIntro}
      sections={privacyPolicySections}
    />
  );
}
