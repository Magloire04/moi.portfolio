import { createLoop, REDUCED_MOTION, Spring, stepAll } from './motion';
import { SIGNATURE_LENGTH, signAndVerify } from './signature';

export interface SealTexts {
  owner: string;
  verified: (name: string) => string;
  failed: string;
}

interface Box {
  target: HTMLElement;
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
  length: number;
}

type Color = [number, number, number];

const TURN = Math.PI * 2;
// Raideur et amortissement : fermer prend un dixième de seconde, ouvrir un quart.
const CLOSING = [2100, 92] as const;
const OPENING = { place: [520, 40], radius: [430, 34], length: [360, 28] } as const;
const DEEP_IN = [170, 24] as const;
const LIVE = 'is-live';
const TALL_ENOUGH = '(min-height: 31.25rem)';

const mix = (from: Color, to: Color, share: number): Color =>
  from.map((value, index) => Math.round(value + (to[index] - value) * share)) as Color;
const css = (color: Color) => `rgb(${color.join()})`;
const clamp = (value: number) => Math.max(0, Math.min(1, value));

/**
 * Scène de l'accueil : un sceau de 96 traits, un par octet d'une vraie signature ECDSA P-384,
 * s'ouvre comme un iris sur le nom, les projets, puis le contact.
 * Renvoie la fonction qui retire tout.
 */
export function mountSeal(scene: HTMLElement, texts: SealTexts): () => void {
  const canvas = scene.querySelector('canvas');
  if (typeof window.matchMedia !== 'function' || !canvas) return () => {};
  const context = canvas.getContext('2d');
  if (!context) return () => {};

  const find = <T extends HTMLElement>(selector: string) => scene.querySelector<T>(selector)!;
  const stage = find('.scene__stage');
  const deep = find('.scene__deep');
  const field = find<HTMLInputElement>('.sign__field');
  const status = find('.sign__status');
  const dock = find('.dock');
  const active = find('.dock__active');
  const panels = [...scene.querySelectorAll<HTMLElement>('.scene__panel')];
  const buttons = [...scene.querySelectorAll<HTMLButtonElement>('.dock__button')];
  const last = panels.length - 1;
  // Le dernier panneau garde un tiers d'étape de plus, pour ne pas filer sous le pied de page.
  const span = panels.length + 0.35;

  const calm = window.matchMedia(REDUCED_MOTION);
  const tall = window.matchMedia(TALL_ENOUGH);
  const stop = new AbortController();
  const { signal } = stop;

  const color = (name: string): Color => {
    const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim().slice(1);
    // Le compilateur CSS raccourcit #ffffff en #fff.
    const full = hex.length === 3 ? [...hex].map((digit) => digit + digit).join('') : hex;
    return [0, 2, 4].map((start) => Number.parseInt(full.slice(start, start + 2), 16)) as Color;
  };
  const ink = color('--color-ink');
  const blue = color('--color-accent');
  const ice = color('--color-paper-2');
  const white = color('--color-paper-3');
  const onDeep = color('--color-deep-rule-2');

  const x = new Spring(0, 1, 1);
  const y = new Spring(0, 1, 1);
  const radius = new Spring(0, 1, 1);
  const length = new Spring(0, 1, 1);
  const soft = new Spring(0, 420, 40);
  const filled = new Spring(0, 1, 1);
  const turn = new Spring(0, 260, 30);
  const mouse = { x: 0, y: 0, pull: new Spring(0, 320, 26) };
  // Pastille des projets : le bord qui avance est plus vif que celui qui suit, elle s'étire.
  const pillLeft = new Spring(0, 1, 1);
  const pillRight = new Spring(0, 1, 1);
  const rays = Array.from({ length: SIGNATURE_LENGTH }, () => new Spring(0, 520, 27));
  const nextLength = new Float64Array(SIGNATURE_LENGTH);
  const startsAt = new Float64Array(SIGNATURE_LENGTH);
  const moving = [x, y, radius, length, pillLeft, pillRight];
  const subtle = [soft, filled, turn, mouse.pull];

  let width = 0;
  let height = 0;
  let isSmall = false;
  let boxes: Box[] = [];
  let shown = 0;
  let wanted = 0;
  let squeeze = 0;
  let ticket = 0;
  let checkedFor = -1;

  function setRays(bytes: Uint8Array) {
    const now = performance.now();
    bytes.forEach((byte, index) => {
      nextLength[index] = 0.12 + (0.88 * byte) / 255;
      startsAt[index] = now + (calm.matches ? 0 : Math.min(index, SIGNATURE_LENGTH - index) * 2.5);
    });
    loop.wake();
  }

  async function sign(name: string, isAnnounced: boolean) {
    ticket += 1;
    const mine = ticket;
    try {
      const { bytes, isValid } = await signAndVerify(name);
      if (mine !== ticket || signal.aborted) return;
      if (isAnnounced) {
        checkedFor = isValid ? 0 : -1;
        status.textContent = isValid ? texts.verified(name) : texts.failed;
      }
      setRays(bytes);
    } catch {
      // Sans WebCrypto (page servie en HTTP), le sceau reste, l'essai disparaît.
      find('.sign').hidden = true;
      setRays(Uint8Array.from({ length: SIGNATURE_LENGTH }, (_, index) => (index * 73 + 41) % 256));
    }
  }

  function measure() {
    const origin = stage.getBoundingClientRect();
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    width = stage.clientWidth;
    height = stage.clientHeight;
    isSmall = width < 820;
    canvas!.width = width * ratio;
    canvas!.height = height * ratio;
    context!.setTransform(ratio, 0, 0, ratio, 0, 0);
    boxes = panels.map((panel, index) => {
      const target = panel.querySelector<HTMLElement>('[data-seal]')!;
      const w = target.offsetWidth;
      const h = target.offsetHeight;
      const rect = target.getBoundingClientRect();
      const box = {
        target,
        x: rect.left - origin.left + rect.width / 2,
        y: rect.top - origin.top + rect.height / 2,
        width: w,
        height: h,
      };
      const reach = Math.hypot(w, h) / 2;
      if (index === 0) {
        const intro = panel.querySelector<HTMLElement>('.intro')!;
        const room = isSmall
          ? Math.min(width * 0.47, intro.offsetTop / 2 - 6)
          : Math.min(height * 0.485, width * 0.4);
        return { ...box, radius: room * 0.73, length: room * 0.27 };
      }
      if (index === last) return { ...box, radius: reach + 30, length: isSmall ? 60 : 130 };
      return { ...box, radius: reach + (isSmall ? 12 : 20), length: isSmall ? 56 : 100 };
    });
  }

  function show(index: number) {
    shown = index;
    panels.forEach((panel, position) => {
      panel.classList.toggle('is-on', position === index);
      panel.classList.toggle('is-in', position === index);
      if (position !== index) boxes[position].target.style.clipPath = '';
    });
    const title = panels[index].querySelector('h2')?.textContent;
    const isProject = index > 0 && index < last;
    sign((isProject ? title : field.value.trim()) || texts.owner, false);
  }

  function plan() {
    if (
      wanted !== shown &&
      (calm.matches || (radius.value < (isSmall ? 40 : 62) && filled.value < 0.04))
    ) {
      show(wanted);
      x.target = boxes[shown].x;
      y.target = boxes[shown].y;
      x.settle();
      y.settle();
    }
    const isOpen = wanted === shown;
    const box = boxes[shown];
    x.target = box.x;
    y.target = box.y;
    radius.target = isOpen ? box.radius - squeeze : isSmall ? 22 : 34;
    length.target = isOpen ? box.length : isSmall ? 44 : 70;
    soft.target = isOpen && shown > 0 && shown < last ? 1 : 0;
    filled.target = isOpen && shown === last ? 1 : 0;
    x.tune(isOpen ? OPENING.place : CLOSING);
    y.tune(isOpen ? OPENING.place : CLOSING);
    radius.tune(isOpen ? OPENING.radius : CLOSING);
    length.tune(isOpen ? OPENING.length : CLOSING);
    filled.tune(filled.target ? DEEP_IN : CLOSING);
  }

  function draw() {
    const g = context!;
    const share = clamp(filled.value);
    const faded = clamp(soft.value);
    const cx = x.value;
    const cy = y.value;
    const r = Math.max(2, radius.value);
    const first = css(mix(mix(ink, ice, faded), white, share));
    const second = css(mix(mix(blue, ice, faded), onDeep, share));
    g.clearRect(0, 0, width, height);
    g.lineWidth = Math.max(1.6, Math.min(isSmall ? 5 : 9, (TURN * r * 0.52) / SIGNATURE_LENGTH));
    rays.forEach((ray, index) => {
      const angle = -Math.PI / 2 + ((index + 0.5) / SIGNATURE_LENGTH) * TURN + turn.value;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      let reach = Math.max(0, ray.value) * length.value;
      if (shown === 0 && !calm.matches) {
        const distance = Math.hypot(cx + cos * (r + reach) - mouse.x, cy + sin * (r + reach) - mouse.y);
        reach += Math.max(0, 1 - distance / 170) ** 2 * mouse.pull.value * 52;
      }
      g.strokeStyle = index < SIGNATURE_LENGTH / 2 ? first : second;
      g.beginPath();
      g.moveTo(cx + cos * r, cy + sin * r);
      g.lineTo(cx + cos * (r + reach), cy + sin * (r + reach));
      g.stroke();
    });

    // Signature vérifiée : un trait fait le tour du sceau.
    if (checkedFor >= 0 && shown === 0) {
      const drawn = 1 - (1 - Math.min(1, checkedFor / 0.45)) ** 3;
      g.globalAlpha = clamp((1.1 - checkedFor) / 0.3);
      g.strokeStyle = css(blue);
      g.lineWidth = isSmall ? 3 : 4;
      g.beginPath();
      g.arc(cx, cy, r - (isSmall ? 7 : 12), -Math.PI / 2, -Math.PI / 2 + drawn * TURN);
      g.stroke();
      g.globalAlpha = 1;
    }

    const box = boxes[shown];
    if (shown > 0 && shown < last) {
      const left = (cx - box.x + box.width / 2).toFixed(1);
      const top = (cy - box.y + box.height / 2).toFixed(1);
      box.target.style.clipPath = `circle(${r.toFixed(1)}px at ${left}px ${top}px)`;
    }
    const full = Math.hypot(width, height);
    const spread = share < 0.002 ? 0 : r * 0.98 + (full - r) * share * share;
    deep.style.clipPath = `circle(${spread.toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`;

    const right = dock.clientWidth - pillRight.value;
    active.style.clipPath = `inset(5px ${right.toFixed(1)}px 5px ${pillLeft.value.toFixed(1)}px round 99px)`;
  }

  const loop = createLoop((seconds, now) => {
    plan();
    let isWaiting = false;
    rays.forEach((ray, index) => {
      if (now >= startsAt[index] || calm.matches) ray.target = nextLength[index];
      else isWaiting = true;
    });
    stepAll([...moving, ...subtle, ...rays], seconds, calm.matches);
    if (checkedFor >= 0) {
      checkedFor += seconds;
      if (checkedFor > 1.1 || calm.matches) checkedFor = -1;
    }
    draw();
    return (
      isWaiting ||
      wanted !== shown ||
      checkedFor >= 0 ||
      moving.some((spring) => spring.isMoving()) ||
      [...subtle, ...rays].some((spring) => spring.isMoving(0.003))
    );
  });

  const isLive = () => scene.classList.contains(LIVE);
  const stickyTop = () => Number.parseFloat(getComputedStyle(stage).top) || 0;
  const range = () => scene.offsetHeight - stage.offsetHeight;

  function aimPill(isInstant: boolean) {
    const button = buttons[wanted - 1];
    if (!button) return;
    const isForward = button.offsetLeft + 5 >= pillLeft.target;
    pillLeft.target = button.offsetLeft + 5;
    pillRight.target = button.offsetLeft + button.offsetWidth - 5;
    (isForward ? pillRight : pillLeft).tune([900, 58]);
    (isForward ? pillLeft : pillRight).tune([300, 32]);
    if (isInstant) {
      pillLeft.settle();
      pillRight.settle();
    }
  }

  function follow() {
    if (!isLive()) return;
    const travelled = clamp((stickyTop() - scene.getBoundingClientRect().top) / range());
    const position = travelled * span;
    const index = Math.min(last, Math.floor(position));

    // Dès le premier cran de molette, le sceau tourne et se resserre vers le panneau suivant.
    const offset = Math.max(-1, Math.min(1, (position - index - 0.5) * 2));
    const isEdge = (index === 0 && offset < 0) || (index === last && offset > 0);
    squeeze = isEdge ? 0 : offset * offset * (isSmall ? 6 : 14);
    turn.target = position * 0.16;

    if (index !== wanted) {
      const wasHidden = !dock.classList.contains('is-on');
      wanted = index;
      panels[shown].classList.remove('is-in');
      dock.classList.toggle('is-on', index > 0 && index < last);
      buttons.forEach((button, order) => {
        if (order + 1 === index) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
      });
      aimPill(wasHidden);
    }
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
    wanted = 0;
    show(0);
    x.value = x.target = boxes[0].x;
    y.value = y.target = boxes[0].y;
    radius.value = radius.target = boxes[0].radius * 0.8;
    length.value = length.target = boxes[0].length;
    follow();
  }

  function rest() {
    loop.stop();
    scene.classList.remove(LIVE);
    boxes.forEach((box) => {
      box.target.style.clipPath = '';
    });
  }

  function refresh() {
    if (!isLive()) return;
    measure();
    aimPill(true);
    follow();
  }

  let typing: ReturnType<typeof setTimeout> | undefined;
  field.addEventListener(
    'input',
    () => {
      clearTimeout(typing);
      typing = setTimeout(() => {
        const name = field.value.trim();
        if (!name) status.textContent = '';
        sign(name || texts.owner, name !== '');
      }, 60);
    },
    { signal },
  );
  stage.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse' || shown !== 0) return;
      const origin = stage.getBoundingClientRect();
      mouse.x = event.clientX - origin.left;
      mouse.y = event.clientY - origin.top;
      mouse.pull.target = 1;
      loop.wake();
    },
    { signal },
  );
  stage.addEventListener(
    'pointerleave',
    () => {
      mouse.pull.target = 0;
      loop.wake();
    },
    { signal },
  );
  buttons.forEach((button, order) => {
    button.addEventListener('click', () => go(order + 1), { signal });
  });
  // Au clavier, un lien atteint dans un panneau caché amène son panneau.
  scene.addEventListener(
    'focusin',
    (event) => {
      const index = panels.findIndex((panel) => panel.contains(event.target as Node));
      if (isLive() && index !== -1 && index !== wanted) go(index);
    },
    { signal },
  );
  window.addEventListener('scroll', follow, { passive: true, signal });
  window.addEventListener('resize', refresh, { signal });
  tall.addEventListener('change', () => (tall.matches ? start() : rest()), { signal });

  if (tall.matches) start();
  document.fonts?.ready.then(() => {
    if (!signal.aborted) refresh();
  });

  return () => {
    clearTimeout(typing);
    stop.abort();
    rest();
  };
}
