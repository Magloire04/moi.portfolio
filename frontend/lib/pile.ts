import { createLoop, REDUCED_MOTION, Spring, stepAll } from './motion';
import { Sheet, tiltedSize, type Pose } from './sheet';

/**
 * Pile de la page Projets : survoler ou atteindre un projet au clavier sort sa capture de la
 * pile et la redresse au-dessus des autres. Renvoie la fonction qui retire tout.
 */
export function mountPile(root: HTMLElement): () => void {
  const pile = root.querySelector<HTMLElement>('.pile');
  if (typeof window.matchMedia !== 'function' || !pile) return () => {};

  const rows = [...root.querySelectorAll<HTMLElement>('.index__row')];
  const sheets = [...pile.querySelectorAll<HTMLElement>('.pile__sheet')].map(
    (element) => new Sheet(element),
  );
  if (sheets.length === 0) return () => {};
  const calm = window.matchMedia(REDUCED_MOTION);
  const stop = new AbortController();
  const { signal } = stop;
  let chosen = 0;

  function poseOf(index: number): Pose {
    const { offsetWidth: width, offsetHeight: height } = sheets[index].element;
    const left = pile!.clientWidth / 2;
    if (index === chosen) return { x: left, y: height / 2, tilt: 0, scale: 1 };

    // Les autres gardent leur ordre, sous la feuille choisie.
    const size = tiltedSize(width / height);
    const order = index < chosen ? index : index - 1;
    const scale = Math.min(0.72, pile!.clientWidth / (width * size.width));
    const top = height + 28 + (width * scale * size.height) / 2;
    return { x: left, y: top + order * 38, tilt: 1, scale };
  }

  const loop = createLoop((seconds) => {
    const springs: Spring[] = sheets.flatMap((sheet) => sheet.springs);
    sheets.forEach((sheet, index) => sheet.aim(poseOf(index)));
    stepAll(springs, seconds, calm.matches);
    draw();
    return sheets.some((sheet) => sheet.isMoving());
  });

  function draw() {
    sheets.forEach((sheet) => {
      sheet.draw(sheet.element.offsetWidth / 2, sheet.element.offsetHeight / 2);
    });
  }

  function choose(index: number) {
    chosen = index;
    rows.forEach((row, order) => row.classList.toggle('is-chosen', order === index));
    sheets.forEach((sheet, order) => {
      sheet.element.style.zIndex = String(order === index ? sheets.length + 1 : sheets.length - order);
    });
    loop.wake();
  }

  function place() {
    sheets.forEach((sheet, index) => {
      sheet.aim(poseOf(index));
      sheet.settle();
    });
    draw();
  }

  rows.forEach((row, index) => {
    row.addEventListener(
      'pointerenter',
      (event) => {
        if (event.pointerType === 'mouse') choose(index);
      },
      { signal },
    );
    row.addEventListener('focusin', () => choose(index), { signal });
  });
  window.addEventListener('resize', place, { signal });

  root.classList.add('is-live');
  choose(0);
  place();

  return () => {
    stop.abort();
    loop.stop();
    root.classList.remove('is-live');
  };
}
