import Link from 'next/link';
import { getDictionary } from '@/content/i18n';
import type { Locale } from '@/lib/types';

const FR_LEGAL_HREFS = { legalNotice: '/mentions-legales', privacyPolicy: '/politique-de-confidentialite', termsOfUse: '/conditions-generales-utilisation' };
const EN_LEGAL_HREFS = { legalNotice: '/en/legal-notice', privacyPolicy: '/en/privacy-policy', termsOfUse: '/en/terms-of-use' };

export function Footer({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);
  const year = new Date().getFullYear();
  const legalHrefs = locale === 'fr' ? FR_LEGAL_HREFS : EN_LEGAL_HREFS;

  return (
    <footer className="colophon">
      <div className="wrap colophon__inner">
        <p>
          Elisée Magloire ATONDE, {year}. {dictionary.footer.rights}
        </p>
        <ul className="colophon__links">
          <li>
            <Link href={legalHrefs.legalNotice}>{dictionary.legal.legalNotice}</Link>
          </li>
          <li>
            <Link href={legalHrefs.privacyPolicy}>{dictionary.legal.privacyPolicy}</Link>
          </li>
          <li>
            <Link href={legalHrefs.termsOfUse}>{dictionary.legal.termsOfUse}</Link>
          </li>
          <li>
            <a href="https://bytechnum.com">TECHNUM</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
