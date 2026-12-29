import { describe, expect, it } from 'vitest';
import { Spring, stepAll } from './motion';

describe('Spring', () => {
  it('stays stable and reaches its target within 150 ms when it closes the seal', () => {
    const spring = new Spring(500, 2100, 92);
    spring.target = 34;
    for (let time = 0; time < 0.15; time += 0.016) stepAll([spring], 0.016, false);

    expect(Math.abs(spring.value - 34)).toBeLessThan(25);
  });

  it('jumps to its target when the visitor asks for less motion', () => {
    const spring = new Spring(0, 400, 30);
    spring.target = 80;
    stepAll([spring], 0.016, true);

    expect(spring.value).toBe(80);
    expect(spring.isMoving()).toBe(false);
  });
});
