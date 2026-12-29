'use client';

import { useEffect, useRef } from 'react';
import { createLoop, REDUCED_MOTION, Spring, stepAll } from '@/lib/motion';

const BASELINE = 20;
const DIP = 7;
const HOP = 13;

/**
 * Trait sous l'en-tête : un point saute d'une rubrique à l'autre et le trait se creuse
 * là où il se pose. Il suit le survol et le clavier, puis revient à la page en cours.
 */
export function NavMarker({ pathname }: { pathname: string }) {
  const svg = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const element = svg.current;
    const header = element?.closest('header');
    if (!element || !header || typeof window.matchMedia !== 'function') return;

    const [line, dot] = [element.querySelector('path')!, element.querySelector('circle')!];
    const calm = window.matchMedia(REDUCED_MOTION);
    const links = [...header.querySelectorAll<HTMLAnchorElement>('.masthead__links a')];
    const current = links.find((link) => link.getAttribute('aria-current') === 'page') ?? null;
    const stop = new AbortController();
    const { signal } = stop;
    const x = new Spring(0, 420, 34);
    const depth = new Spring(0, 620, 22);
    const size = new Spring(0, 520, 36);
    let from = 0;
    let isShown = false;

    const loop = createLoop((seconds) => {
      stepAll([x, depth, size], seconds, calm.matches);
      const distance = Math.abs(x.target - from);
      const progress = distance < 1 ? 1 : Math.min(1, Math.abs(x.value - from) / distance);
      const hop = Math.sin(progress * Math.PI) * Math.min(HOP, distance / 5);
      // Le trait ne se creuse qu'à l'arrivée du point.
      depth.target = isShown && progress > 0.86 ? DIP : 0;

      const at = (offset: number) => (x.value + offset).toFixed(1);
      const low = (BASELINE + depth.value).toFixed(1);
      line.setAttribute(
        'd',
        `M0 ${BASELINE}H${at(-24)}C${at(-12)} ${BASELINE} ${at(-11)} ${low} ${x.value.toFixed(1)} ${low}` +
          `C${at(11)} ${low} ${at(12)} ${BASELINE} ${at(24)} ${BASELINE}H${header.clientWidth}`,
      );
      dot.setAttribute('cx', x.value.toFixed(1));
      dot.setAttribute('cy', (BASELINE + depth.value - 6 - hop).toFixed(1));
      dot.setAttribute('r', Math.max(0, size.value).toFixed(2));
      return [x, depth, size].some((spring) => spring.isMoving());
    });

    const point = (link: HTMLAnchorElement | null) => {
      if (link && link.offsetParent !== null) {
        const box = link.getBoundingClientRect();
        from = x.value;
        x.target = box.left + box.width / 2 - header.getBoundingClientRect().left;
        if (!isShown) {
          x.settle();
          from = x.value;
        }
        isShown = true;
        size.target = 4.5;
      } else {
        isShown = false;
        size.target = 0;
      }
      loop.wake();
    };

    links.forEach((link) => {
      link.addEventListener('pointerenter', () => point(link), { signal });
      link.addEventListener('focus', () => point(link), { signal });
      link.addEventListener('blur', () => point(current), { signal });
    });
    header
      .querySelector('.masthead__links')
      ?.addEventListener('pointerleave', () => point(current), { signal });
    window.addEventListener('resize', () => point(current), { signal });
    document.fonts?.ready.then(() => {
      if (!signal.aborted) point(current);
    });
    point(current);

    return () => {
      stop.abort();
      loop.stop();
    };
  }, [pathname]);

  return (
    <svg ref={svg} className="masthead__marker" aria-hidden="true" focusable="false">
      <path />
      <circle r="0" />
    </svg>
  );
}
