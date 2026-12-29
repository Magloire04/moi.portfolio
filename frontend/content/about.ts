import type { LocalizedText } from '@/lib/types';

export interface MethodPoint {
  id: string;
  title: LocalizedText;
  body: LocalizedText;
}

export const bio: LocalizedText = {
  fr: "Je suis développeur full-stack, basé au Bénin, et je conçois des applications pour des clients institutionnels et privés en Afrique de l'Ouest sous la marque TECHNUM. Je travaille surtout avec Laravel et PHP, et avec React et TypeScript pour les produits récents : Dis oui, TraçaCajou, Après mon bac. L'identité numérique, la certification cryptographique et les paiements de masse m'intéressent particulièrement.",
  en: "I'm a full-stack developer based in Benin, building applications for institutional and private clients across West Africa under the TECHNUM brand. I mostly work with Laravel and PHP, and with React and TypeScript on recent products: Dis oui, TraçaCajou, Après mon bac. Digital identity, cryptographic certification and mass payments are what interest me most.",
};

export const methodPoints: MethodPoint[] = [
  {
    id: 'pr-workflow',
    title: { fr: 'Une pull request par changement, même en solo', en: 'A pull request for every change, even solo' },
    body: {
      fr: 'Chaque changement passe par une issue, une branche, une PR et une relecture, sur ce portfolio comme sur mes mandats clients. Chaque décision laisse ainsi une trace.',
      en: 'Every change goes through an issue, a branch, a PR, and a review, on this portfolio the same as on client work. Every decision leaves a trail.',
    },
  },
  {
    id: 'apdp',
    title: { fr: 'Les données personnelles dès la conception', en: 'Personal data, from the design stage' },
    body: {
      fr: "J'applique la loi béninoise n°2017-20 (APDP) avant d'écrire la première ligne : plusieurs projets en production la citent et la respectent.",
      en: "I apply Benin's data-protection law (n°2017-20, APDP) before writing the first line: several production projects name it and comply with it.",
    },
  },
  {
    id: 'real-crypto',
    title: { fr: 'De la cryptographie en production', en: 'Cryptography in production' },
    body: {
      fr: 'Signatures ECDSA P-384 pour des certificats vérifiables publiquement, JWT signés pour un PoC d\'identité numérique, Argon2id pour les mots de passe.',
      en: 'ECDSA P-384 signatures for publicly verifiable certificates, signed JWTs for a digital-identity PoC, Argon2id for passwords.',
    },
  },
  {
    id: 'tests-ci',
    title: { fr: 'Des tests à chaque changement', en: 'Tests on every change' },
    body: {
      fr: '222 tests automatisés couvrent Oeil 360° Finance et Dis oui. Chaque changement relance les tests et la recherche de secrets oubliés, y compris sur ce site, dont le code est public.',
      en: '222 automated tests cover Oeil 360° Finance and Dis oui. Every change runs the tests and a scan for leaked secrets, including on this site, whose code is public.',
    },
  },
];
