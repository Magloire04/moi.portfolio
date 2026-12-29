'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { mountSeal } from '@/lib/seal';
import type { Locale } from '@/lib/types';

const OWNER_NAME = 'Elisée Magloire ATONDE';

const TEXTS = {
  fr: {
    verified: (name: string) =>
      `« ${name} » : signature ECDSA P\u2011384 vérifiée. Rien n'est envoyé.`,
    failed: "La signature n'a pas pu être vérifiée.",
    dock: 'Choisir un projet',
  },
  en: {
    verified: (name: string) => `“${name}”: ECDSA P\u2011384 signature verified. Nothing is sent.`,
    failed: 'The signature could not be verified.',
    dock: 'Choose a project',
  },
} as const;

/** Enveloppe la scène : le contenu vient du serveur, le mouvement s'ajoute dans le navigateur. */
export function SealScene({
  locale,
  projects,
  children,
}: {
  locale: Locale;
  projects: string[];
  children: ReactNode;
}) {
  const scene = useRef<HTMLDivElement>(null);
  const texts = TEXTS[locale];

  useEffect(() => {
    if (!scene.current) return;
    const { verified, failed } = TEXTS[locale];
    return mountSeal(scene.current, { owner: OWNER_NAME, verified, failed });
  }, [locale]);

  return (
    <div className="scene" ref={scene}>
      <div className="scene__stage">
        <div className="scene__deep" aria-hidden="true" />
        <canvas aria-hidden="true" />
        {children}
        <nav className="dock" aria-label={texts.dock}>
          <ul className="dock__list">
            {projects.map((title) => (
              <li key={title}>
                <button type="button" className="dock__button">
                  {title}
                </button>
              </li>
            ))}
          </ul>
          {/* Copie claire des libellés, découpée à la forme de la pastille. */}
          <div className="dock__active" aria-hidden="true">
            {projects.map((title) => (
              <span key={title}>{title}</span>
            ))}
          </div>
        </nav>
      </div>
    </div>
  );
}
