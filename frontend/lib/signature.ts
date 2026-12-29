/** Longueur d'une signature ECDSA P-384 : r (48 octets) puis s (48 octets). */
export const SIGNATURE_LENGTH = 96;

let keys: Promise<CryptoKeyPair> | undefined;

/**
 * Signe un texte dans le navigateur avec une clé créée sur place, puis vérifie la signature.
 * Rien n'est envoyé ni gardé.
 */
export async function signAndVerify(text: string): Promise<{ bytes: Uint8Array; isValid: boolean }> {
  keys ??= crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-384' }, false, [
    'sign',
    'verify',
  ]);
  const { privateKey, publicKey } = await keys;
  const algorithm = { name: 'ECDSA', hash: 'SHA-384' };
  const message = new TextEncoder().encode(text);
  const signature = await crypto.subtle.sign(algorithm, privateKey, message);
  const isValid = await crypto.subtle.verify(algorithm, publicKey, signature, message);
  return { bytes: new Uint8Array(signature), isValid };
}
