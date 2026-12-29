// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { SIGNATURE_LENGTH, signAndVerify } from './signature';

describe('signAndVerify', () => {
  it('returns the 96 bytes of a valid ECDSA P-384 signature', async () => {
    const { bytes, isValid } = await signAndVerify('Elisée');

    expect(bytes).toHaveLength(SIGNATURE_LENGTH);
    expect(isValid).toBe(true);
  });
});
