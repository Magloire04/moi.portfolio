import { describe, expect, it } from 'vitest';
import { splitBody } from './projects';

describe('splitBody', () => {
  it('turns each labelled paragraph into a titled section', () => {
    expect(splitBody('Contexte : suivre ses finances.\n\nResult: a public v1.')).toEqual([
      { title: 'Contexte', text: 'Suivre ses finances.' },
      { title: 'Result', text: 'A public v1.' },
    ]);
  });

  it('keeps a paragraph without a short label as it is', () => {
    const text = 'Une phrase complète. Avec une précision : la voici.';

    expect(splitBody(text)).toEqual([{ title: null, text }]);
  });
});
