import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';
import type { Locale } from '@/lib/types';

const CONTACT_EMAIL = 'elisee.atonde@bytechnum.com';
const TECHNUM_CONTACT = 'https://bytechnum.com/contact';

const COPY = {
  fr: {
    title: 'Écrivez-moi',
    intro: 'Une question sur un projet, un poste, une collaboration : votre message m’arrive directement.',
    technum: 'Un projet d’entreprise ? Voir TECHNUM',
    privacy: { before: 'Vos données servent à vous répondre.', href: '/politique-de-confidentialite', label: 'Politique de confidentialité' },
  },
  en: {
    title: 'Write to me',
    intro: 'A question about a project, a job, a collaboration: your message comes straight to me.',
    technum: 'A company project? See TECHNUM',
    privacy: { before: 'Your details are only used to reply.', href: '/en/privacy-policy', label: 'Privacy policy' },
  },
} as const;

export function ContactPage({ locale }: { locale: Locale }) {
  const copy = COPY[locale];

  return (
    <div className="page contact">
      <div className="page__intro">
        <h1>{copy.title}</h1>
        <p className="lead">{copy.intro}</p>
        <div className="contact__direct">
          <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          <a className="text-link" href={TECHNUM_CONTACT}>
            {copy.technum}
          </a>
        </div>
      </div>
      <div className="form">
        <ContactForm locale={locale} />
        <p className="form__note">
          {copy.privacy.before} <Link href={copy.privacy.href}>{copy.privacy.label}</Link>
        </p>
      </div>
    </div>
  );
}
