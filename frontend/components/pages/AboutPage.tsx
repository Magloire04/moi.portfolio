import Image from 'next/image';
import type { CSSProperties } from 'react';
import { bio, methodPoints } from '@/content/about';
import { profile } from '@/content/profile';
import type { Locale, Settings } from '@/lib/types';

const NAME = 'Elisée Magloire ATONDE';
const CONTACT_EMAIL = 'elisee.atonde@bytechnum.com';

const COPY = {
  fr: {
    available: 'Disponible pour de nouveaux mandats',
    unavailable: 'Actuellement complet',
    products: (count: number) => `${count} projets en ligne`,
    cv: 'Télécharger mon CV (PDF)',
    cvSoon: 'CV en PDF : à venir',
    photo: 'Photo à venir',
    timeline: 'Mon parcours',
    timelineSoon: 'Les étapes de mon parcours arrivent ici.',
    method: 'Ma méthode',
  },
  en: {
    available: 'Available for new engagements',
    unavailable: 'Currently fully booked',
    products: (count: number) => `${count} projects online`,
    cv: 'Download my resume (PDF, in French)',
    cvSoon: 'PDF resume: coming soon',
    photo: 'Photo coming soon',
    timeline: 'My background',
    timelineSoon: 'The steps of my background will appear here.',
    method: 'My method',
  },
} as const;

export function AboutPage({
  locale,
  settings,
  projectCount,
}: {
  locale: Locale;
  settings?: Settings;
  projectCount?: number;
}) {
  const copy = COPY[locale];
  const { photo, cv, milestones } = profile;

  return (
    <div className="page">
      <div className="profile">
        <div className="profile__text">
          <h1>{NAME}</h1>
          <p className="lead">{bio[locale]}</p>
          <ul className="profile__facts">
            {settings && <li>{settings.availableForWork ? copy.available : copy.unavailable}</li>}
            {typeof projectCount === 'number' && <li>{copy.products(projectCount)}</li>}
          </ul>
          <div className="actions">
            {cv ? (
              <a className="btn btn--primary" href={cv} download>
                {copy.cv}
              </a>
            ) : (
              <p>{copy.cvSoon}</p>
            )}
            <a className="text-link" href={`mailto:${CONTACT_EMAIL}`}>
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
        {photo ? (
          <Image className="profile__photo" {...photo} alt={NAME} priority unoptimized />
        ) : (
          <p className="profile__photo slot">{copy.photo}</p>
        )}
      </div>

      <section className="section" aria-labelledby="timeline-title">
        <h2 id="timeline-title">{copy.timeline}</h2>
        {milestones.length > 0 ? (
          <ol className="timeline">
            {milestones.map((milestone) => (
              <li key={milestone.title.fr}>
                <p className="timeline__when">{milestone.when[locale]}</p>
                <div>
                  <h3>{milestone.title[locale]}</h3>
                  {milestone.detail && <p>{milestone.detail[locale]}</p>}
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="slot">{copy.timelineSoon}</p>
        )}
      </section>

      <section className="section" aria-labelledby="method-title">
        <h2 id="method-title">{copy.method}</h2>
        <ol className="sheets">
          {methodPoints.map((point, index) => (
            <li key={point.id} style={{ '--rank': index } as CSSProperties}>
              <h3>{point.title[locale]}</h3>
              <p>{point.body[locale]}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
