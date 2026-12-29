/** Ressort amorti : il garde sa vitesse quand la cible change en route. */
export class Spring {
  value: number;
  target: number;
  speed = 0;

  constructor(
    value: number,
    public stiffness: number,
    public damping: number,
  ) {
    this.value = value;
    this.target = value;
  }

  step(seconds: number): void {
    this.speed +=
      ((this.target - this.value) * this.stiffness - this.speed * this.damping) * seconds;
    this.value += this.speed * seconds;
  }

  settle(): void {
    this.value = this.target;
    this.speed = 0;
  }

  tune([stiffness, damping]: readonly [number, number]): void {
    this.stiffness = stiffness;
    this.damping = damping;
  }

  isMoving(precision = 0.05): boolean {
    return Math.abs(this.target - this.value) > precision || Math.abs(this.speed) > precision * 10;
  }
}

export interface Loop {
  wake: () => void;
  stop: () => void;
}

/** Appelle `frame` à chaque image tant qu'elle renvoie vrai, puis s'arrête. */
export function createLoop(frame: (seconds: number, now: number) => boolean): Loop {
  let request = 0;
  let previous = 0;

  const run = (now: number) => {
    const seconds = Math.max(0, Math.min(0.032, (now - previous) / 1000));
    previous = now;
    request = frame(seconds, now) ? requestAnimationFrame(run) : 0;
  };

  return {
    wake() {
      if (request === 0) {
        previous = performance.now();
        request = requestAnimationFrame(run);
      }
    },
    stop() {
      cancelAnimationFrame(request);
      request = 0;
    },
  };
}

/** Avance les ressorts en quatre pas, pour rester stable quand ils sont raides. */
export function stepAll(springs: Spring[], seconds: number, isCalm: boolean): void {
  for (const spring of springs) {
    if (isCalm) {
      spring.settle();
    } else {
      for (let part = 0; part < 4; part += 1) spring.step(seconds / 4);
    }
  }
}

export const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
