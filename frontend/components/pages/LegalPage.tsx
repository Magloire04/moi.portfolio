import { LEGAL_LAST_UPDATED, type LegalSection } from '@/content/legal';
import type { Locale, LocalizedText } from '@/lib/types';

const UPDATED = { fr: 'Dernière mise à jour :', en: 'Last updated:' };

export function LegalPage({
  locale,
  title,
  intro,
  sections,
}: {
  locale: Locale;
  title: LocalizedText;
  intro: LocalizedText;
  sections: LegalSection[];
}) {
  return (
    <article className="page legal">
      <div className="page__intro">
        <h1>{title[locale]}</h1>
        <p className="lead">{intro[locale]}</p>
        <p className="legal__updated">
          {UPDATED[locale]} {LEGAL_LAST_UPDATED[locale]}
        </p>
      </div>
      <div className="chapters">
        {sections.map((section) => (
          <section key={section.id} className="chapter">
            <h2>{section.heading[locale]}</h2>
            {section.body[locale].split('\n').map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
