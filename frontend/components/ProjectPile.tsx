'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { mountPile } from '@/lib/pile';

/** Relie la liste des projets à la pile de captures affichée à côté. */
export function ProjectPile({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => (root.current ? mountPile(root.current) : undefined), []);

  return (
    <div className="index" ref={root}>
      {children}
    </div>
  );
}
