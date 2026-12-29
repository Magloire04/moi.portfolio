import Link from 'next/link';
import type { Locale } from '@/lib/types';

const COPY = {
  fr: {
    title: 'Mes services passent par TECHNUM',
    text: 'Applications, sites web, conformité : les prestations sont présentées sur bytechnum.com.',
    technum: 'Voir les services de TECHNUM',
    projects: { href: '/projets', label: 'Mes projets' },
  },
  en: {
    title: 'I offer my services through TECHNUM',
    text: 'Applications, websites, compliance: the services are presented on bytechnum.com, in French.',
    technum: 'See TECHNUM services',
    projects: { href: '/en/projects', label: 'My projects' },
  },
} as const;

/** L'adresse reste valable pour les anciens liens ; le détail vit sur bytechnum.com, sans doublon. */
export function ServicesPage({ locale }: { locale: Locale }) {
  const copy = COPY[locale];

  return (
    <div className="page page__intro">
      <h1>{copy.title}</h1>
      <p className="lead">{copy.text}</p>
      <div className="actions">
        <a className="btn btn--primary" href="https://bytechnum.com/services">
          {copy.technum}
        </a>
        <Link className="text-link" href={copy.projects.href}>
          {copy.projects.label}
        </Link>
      </div>
    </div>
  );
}
