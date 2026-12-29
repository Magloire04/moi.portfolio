import { createLoop, REDUCED_MOTION, Spring, stepAll } from './motion';
import { Sheet, tiltedSize, type Pose } from './sheet';

interface Box {
  x: number;
  y: number;
  width: number;
  height: number;
}

const LIVE = 'is-live';
const TALL_ENOUGH = '(min-height: 31.25rem)';
const ENTRANCE_STEP = 55;
/** Sans défilement depuis ce délai, en millisecondes, la feuille se redresse. */
const REST_DELAY = 110;

/**
 * Scène de l'accueil : les captures des projets sont empilées en perspective. Au défilement,
 * chacune quitte la pile et se redresse face au lecteur ; la plaque du dessous finit par
 * couvrir l'écran pour le contact. Renvoie la fonction qui retire tout.
 */
export function mountStack(scene: HTMLElement): () => void {
  if (typeof window.matchMedia !== 'function') return () => {};

  const find = (selector: string) => scene.querySelector<HTMLElement>(selector)!;
  const stage = find('.scene__stage');
  const pile = find('.pile');
  const dock = find('.dock');
  const active = find('.dock__active');
  const panels = [...scene.querySelectorAll<HTMLElement>('.scene__panel')];
  const buttons = [...scene.querySelectorAll<HTMLButtonElement>('.dock__button')];
  const shots = [...scene.querySelectorAll<HTMLElement>('.shot')];
  const sheets = [...shots, find('.scene__plate')].map((element) => new Sheet(element));
  const plate = sheets.length - 1;
  const last = panels.length - 1;
  // Le dernier panneau garde un tiers d'étape de plus, pour ne pas filer sous le pied de page.
  const span = panels.length + 0.35;

  const calm = window.matchMedia(REDUCED_MOTION);
  const tall = window.matchMedia(TALL_ENOUGH);
  const stop = new AbortController();
  const { signal } = stop;

  const pull = new Spring(0, 320, 28);
  // Pastille des projets : le bord qui avance est plus vif que celui qui suit, elle s'étire.
  const pill = { left: new Spring(0, 900, 58), right: new Spring(0, 900, 58) };

  let width = 0;
  let height = 0;
  let rest: Box = { x: 0, y: 0, width: 0, height: 0 };
  let boxes: Box[] = [];
  let state = 0;
  let offset = 0;
  let lean = 0;
  let restTimer = 0;
  let pointerY = 0;
  let entersAt = 0;

  /** Place d'un élément dans la scène, sans tenir compte de son mouvement. */
  function boxOf(element: HTMLElement): Box {
    let x = element.offsetWidth / 2;
    let y = element.offsetHeight / 2;
    for (
      let node: HTMLElement | null = element;
      node && node !== stage;
      node = node.offsetParent as HTMLElement | null
    ) {
      x += node.offsetLeft;
      y += node.offsetTop;
    }
    return { x, y, width: element.offsetWidth, height: element.offsetHeight };
  }

  function measure() {
    width = stage.clientWidth;
    height = stage.clientHeight;
    rest = boxOf(pile);
    boxes = shots.map(boxOf);
    // La plaque a la taille d'une feuille ; elle grandit par `transform` pour couvrir l'écran.
    const { width: w, height: h } = boxes[0];
    sheets[plate].element.style.width = `${w}px`;
    sheets[plate].element.style.height = `${h}px`;
    boxes.push({ x: w / 2, y: h / 2, width: w, height: h });
  }

  function poseOf(index: number): Pose {
    const box = boxes[index];
    const size = tiltedSize(box.width / box.height);
    const count = sheets.length;
    const gapShare = 0.115;
    const sheetWidth = Math.min(
      rest.width / size.width,
      rest.height / (size.height + gapShare * (count - 1) * 1.3),
    );
    const onPile = { tilt: 1, scale: sheetWidth / box.width };

    if (state === 0) {
      const gap = sheetWidth * gapShare * (1 + Math.max(0, offset) * 0.3);
      const y = rest.y + (index - (count - 1) / 2) * gap;
      // Les feuilles s'écartent autour du pointeur, comme une pile que l'on feuillette.
      const parted = Math.tanh((y - pointerY) / 50) * pull.value * gap * 0.42;
      return { ...onPile, x: rest.x, y: y + parted };
    }

    const own = index === plate ? last : index + 1;
    if (own === state) {
      if (index === plate) {
        const cover = Math.max(width / box.width, height / box.height) * 1.02;
        return { x: width / 2, y: height / 2, tilt: 0, scale: cover };
      }
      // Pendant le défilement, la feuille penche vers sa sortie. À l'arrêt, elle se redresse.
      return { x: box.x, y: box.y - lean * 16, tilt: lean * lean * 0.14, scale: 1 };
    }

    const reach = sheetWidth * size.height;
    return own < state
      ? { ...onPile, x: width * 0.62, y: -reach }
      : { ...onPile, x: width * 0.62, y: height + reach + (own - state) * 60 };
  }

  function draw() {
    sheets.forEach((sheet, index) => sheet.draw(boxes[index].x, boxes[index].y));
    const right = dock.clientWidth - pill.right.value;
    active.style.clipPath = `inset(5px ${right.toFixed(1)}px 5px ${pill.left.value.toFixed(1)}px round 99px)`;
  }

  const loop = createLoop((seconds, now) => {
    let isWaiting = false;
    stepAll([pull, pill.left, pill.right], seconds, calm.matches);
    sheets.forEach((sheet, index) => {
      sheet.aim(poseOf(index));
      // À l'arrivée, la pile se monte par le bas, une feuille après l'autre.
      if (!calm.matches && now < entersAt + (plate - index) * ENTRANCE_STEP) isWaiting = true;
      else stepAll(sheet.springs, seconds, calm.matches);
    });
    draw();
    return (
      isWaiting ||
      sheets.some((sheet) => sheet.isMoving()) ||
      [pull, pill.left, pill.right].some((spring) => spring.isMoving(0.01))
    );
  });

  const isLive = () => scene.classList.contains(LIVE);
  const stickyTop = () => Number.parseFloat(getComputedStyle(stage).top) || 0;
  const range = () => scene.offsetHeight - stage.offsetHeight;

  function aimPill(isInstant: boolean) {
    const button = buttons[state - 1];
    if (!button) return;
    const isForward = button.offsetLeft + 5 >= pill.left.target;
    pill.left.target = button.offsetLeft + 5;
    pill.right.target = button.offsetLeft + button.offsetWidth - 5;
    (isForward ? pill.right : pill.left).tune([900, 58]);
    (isForward ? pill.left : pill.right).tune([300, 32]);
    if (isInstant) {
      pill.left.settle();
      pill.right.settle();
    }
  }

  function show(index: number) {
    const wasHidden = !dock.classList.contains('is-on');
    state = index;
    entersAt = 0;
    scene.dataset.state = String(index);
    panels.forEach((panel, position) => panel.classList.toggle('is-on', position === index));
    dock.classList.toggle('is-on', index > 0 && index < last);
    buttons.forEach((button, order) => {
      if (order + 1 === index) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
    });
    aimPill(wasHidden);
  }

  function follow() {
    if (!isLive()) return;
    const travelled = (stickyTop() - scene.getBoundingClientRect().top) / range();
    const position = Math.max(0, Math.min(1, travelled)) * span;
    const index = Math.min(last, Math.floor(position));
    offset = Math.max(-1, Math.min(1, (position - index - 0.5) * 2));
    lean = offset;
    window.clearTimeout(restTimer);
    restTimer = window.setTimeout(() => {
      lean = 0;
      loop.wake();
    }, REST_DELAY);
    if (index !== state) show(index);
    loop.wake();
  }

  function go(index: number) {
    const top = scene.getBoundingClientRect().top + window.scrollY - stickyTop();
    window.scrollTo({ top: top + (range() * (index + 0.5)) / span, behavior: 'instant' });
    follow();
  }

  function start() {
    scene.classList.add(LIVE);
    measure();
    show(0);
    follow();
    sheets.forEach((sheet, index) => {
      const pose = poseOf(index);
      sheet.aim(pose);
      sheet.settle();
      if (state === 0 && !calm.matches) sheet.y.value = pose.y - height;
    });
    entersAt = performance.now();
    draw();
    loop.wake();
  }

  function rewind() {
    loop.stop();
    scene.classList.remove(LIVE);
    sheets.forEach(({ element }) => element.removeAttribute('style'));
  }

  function refresh() {
    if (!isLive()) return;
    measure();
    aimPill(true);
    follow();
  }

  stage.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse' || state !== 0) return;
      const origin = stage.getBoundingClientRect();
      const x = event.clientX - origin.left;
      pointerY = event.clientY - origin.top;
      pull.target =
        Math.abs(x - rest.x) < rest.width / 2 && Math.abs(pointerY - rest.y) < rest.height / 2 ? 1 : 0;
      loop.wake();
    },
    { signal },
  );
  stage.addEventListener(
    'pointerleave',
    () => {
      pull.target = 0;
      loop.wake();
    },
    { signal },
  );
  shots.forEach((shot, order) => {
    shot.addEventListener(
      'click',
      () => {
        if (isLive() && state === 0) go(order + 1);
      },
      { signal },
    );
  });
  buttons.forEach((button, order) => {
    button.addEventListener('click', () => go(order + 1), { signal });
  });
  // Au clavier, un lien atteint dans un panneau caché amène son panneau.
  scene.addEventListener(
    'focusin',
    (event) => {
      const index = panels.findIndex((panel) => panel.contains(event.target as Node));
      if (isLive() && index !== -1 && index !== state) go(index);
    },
    { signal },
  );
  window.addEventListener('scroll', follow, { passive: true, signal });
  window.addEventListener('resize', refresh, { signal });
  tall.addEventListener('change', () => (tall.matches ? start() : rewind()), { signal });

  if (tall.matches) start();
  document.fonts?.ready.then(() => {
    if (!signal.aborted) refresh();
  });

  return () => {
    stop.abort();
    window.clearTimeout(restTimer);
    rewind();
  };
}
