import { legalNoticeIntro, legalNoticeSections } from '@/content/legal';
import type { Locale } from '@/lib/types';
import { LegalPage } from './LegalPage';

const TITLE = { fr: 'Mentions légales', en: 'Legal Notice' };

export function LegalNoticePage({ locale }: { locale: Locale }) {
  return (
    <LegalPage
      locale={locale}
      title={TITLE}
      intro={legalNoticeIntro}
      sections={legalNoticeSections}
    />
  );
}
