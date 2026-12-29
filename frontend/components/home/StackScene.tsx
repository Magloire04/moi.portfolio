'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { mountStack } from '@/lib/stack';
import type { Locale } from '@/lib/types';

const DOCK_LABEL = { fr: 'Choisir un projet', en: 'Choose a project' };

/** Enveloppe la scène : le contenu vient du serveur, le mouvement s'ajoute dans le navigateur. */
export function StackScene({
  locale,
  projects,
  children,
}: {
  locale: Locale;
  projects: string[];
  children: ReactNode;
}) {
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => (scene.current ? mountStack(scene.current) : undefined), []);

  return (
    <div className="scene" ref={scene}>
      <div className="scene__stage">
        <div className="scene__plate" aria-hidden="true" />
        {children}
        <nav className="dock" aria-label={DOCK_LABEL[locale]}>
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
