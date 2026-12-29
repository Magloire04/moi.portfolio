import type { LocalizedText } from '@/lib/types';

/**
 * Version courte des projets, pour l'accueil et la page Projets. Les faits viennent des fiches de l'API
 * (rôle, technologies) ; la capture est celle du site en ligne, recadrée et allégée.
 */
export interface ProjectImage {
  src: string;
  width: number;
  height: number;
}

export interface ProjectText {
  lead: LocalizedText;
  role: LocalizedText;
  stack: string;
  image: ProjectImage;
}

const SOLO: LocalizedText = {
  fr: 'Conception et développement en solo',
  en: 'Solo design and development',
};

export const projectBriefs: Record<string, ProjectText> = {
  'oeil-360-finance': {
    lead: {
      fr: 'Les revenus, les dépenses et les comptes en franc CFA, réunis dans une seule application.',
      en: 'Income, expenses and accounts in CFA francs, together in one application.',
    },
    role: SOLO,
    stack: 'Laravel 13, PHP 8.4, Auth0, MySQL',
    image: { src: '/projets/oeil-360-finance.webp', width: 1264, height: 750 },
  },
  'dis-oui': {
    lead: {
      fr: 'Une demande de rendez\u2011vous devenue petit jeu, sans compte à créer.',
      en: 'Asking someone out, turned into a small game, with no account to create.',
    },
    role: SOLO,
    stack: 'React 19, TypeScript, tRPC, Express, MySQL',
    image: { src: '/projets/dis-oui.webp', width: 1264, height: 750 },
  },
  'apres-bac': {
    lead: {
      fr: "Estimer ses chances de bourse et s'orienter, pour les bacheliers béninois.",
      en: 'Scholarship odds and study choices, for high school graduates in Benin.',
    },
    role: SOLO,
    stack: 'Spring Boot, Java 21, React 19, Docker',
    image: { src: '/projets/apres-bac.webp', width: 1264, height: 750 },
  },
  cypass: {
    lead: {
      fr: 'Certifier des documents numériques et vérifier leur authenticité.',
      en: 'Certifying digital documents and checking that they are authentic.',
    },
    role: { fr: 'Responsable technique, équipe de 5', en: 'Technical lead, team of 5' },
    stack: 'Nuxt.js, Vue.js',
    image: { src: '/projets/cypass.webp', width: 1264, height: 750 },
  },
};
