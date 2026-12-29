import { termsOfUseIntro, termsOfUseSections } from '@/content/legal';
import type { Locale } from '@/lib/types';
import { LegalPage } from './LegalPage';

const TITLE = { fr: "Conditions générales d'utilisation", en: 'Terms of Use' };

export function TermsOfUsePage({ locale }: { locale: Locale }) {
  return (
    <LegalPage
      locale={locale}
      title={TITLE}
      intro={termsOfUseIntro}
      sections={termsOfUseSections}
    />
  );
}
