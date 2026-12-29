'use client';

import { useEffect } from 'react';

/** Remplit les boutons depuis l'endroit où entre le pointeur, en cercle, comme le sceau. */
export function ButtonFill() {
  useEffect(() => {
    const place = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLElement>('.btn');
      if (!button || (event.relatedTarget instanceof Node && button.contains(event.relatedTarget))) {
        return;
      }
      const box = button.getBoundingClientRect();
      button.style.setProperty('--from-x', `${(event.clientX - box.left).toFixed(0)}px`);
      button.style.setProperty('--from-y', `${(event.clientY - box.top).toFixed(0)}px`);
    };

    document.addEventListener('pointerover', place);
    document.addEventListener('pointerout', place);
    return () => {
      document.removeEventListener('pointerover', place);
      document.removeEventListener('pointerout', place);
    };
  }, []);

  return null;
}
