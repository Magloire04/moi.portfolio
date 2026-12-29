import { Spring } from './motion';

/** Inclinaison d'une feuille posée sur la pile, vue de trois quarts. */
const PITCH = 58;
const TURN = -42;

/** Encombrement d'une feuille inclinée, en part de sa largeur. */
export function tiltedSize(ratio: number): { width: number; height: number } {
  const pitch = (PITCH * Math.PI) / 180;
  const turn = (-TURN * Math.PI) / 180;
  return {
    width: Math.cos(turn) + Math.sin(turn) / ratio,
    height: (Math.sin(turn) + Math.cos(turn) / ratio) * Math.cos(pitch),
  };
}

export interface Pose {
  x: number;
  y: number;
  /** 1 : couchée sur la pile. 0 : redressée, face au lecteur. */
  tilt: number;
  scale: number;
}

/** Une feuille de la pile : quatre ressorts, écrits dans `transform`. */
export class Sheet {
  readonly x = new Spring(0, 420, 36);
  readonly y = new Spring(0, 420, 36);
  readonly tilt = new Spring(1, 340, 31);
  readonly scale = new Spring(1, 420, 38);
  readonly springs = [this.x, this.y, this.tilt, this.scale];

  constructor(readonly element: HTMLElement) {}

  aim({ x, y, tilt, scale }: Pose): void {
    this.x.target = x;
    this.y.target = y;
    this.tilt.target = tilt;
    this.scale.target = scale;
  }

  settle(): void {
    this.springs.forEach((spring) => spring.settle());
  }

  isMoving(): boolean {
    return (
      this.x.isMoving(0.2) ||
      this.y.isMoving(0.2) ||
      this.tilt.isMoving(0.001) ||
      this.scale.isMoving(0.001)
    );
  }

  /** `left` et `top` : centre de la feuille dans la mise en page, avant tout mouvement. */
  draw(left = 0, top = 0): void {
    const tilt = this.tilt.value;
    this.element.style.transform =
      `translate(${(this.x.value - left).toFixed(1)}px, ${(this.y.value - top).toFixed(1)}px) ` +
      `rotateX(${(PITCH * tilt).toFixed(2)}deg) rotateZ(${(TURN * tilt).toFixed(2)}deg) ` +
      `scale(${this.scale.value.toFixed(4)})`;
  }
}
