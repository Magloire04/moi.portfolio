import type { Metadata } from 'next';
import { SITE_URL, STATIC_PAGE_PATH_PAIRS, toLanguageAlternates } from './routes';
import type { Locale } from './types';

const AUTHOR_NAME = 'Elisée Magloire ATONDE';
const AUTHOR_ID = `${SITE_URL}/#auteur`;

const SHARING = {
  fr: { locale: 'fr_FR', alt: `${AUTHOR_NAME}, développeur full-stack au Bénin` },
  en: { locale: 'en_US', alt: `${AUTHOR_NAME}, full-stack developer in Benin` },
} as const;

/**
 * Métadonnées complètes d'une page. Next.js remplace `openGraph` et `alternates` en bloc au
 * lieu de les fusionner avec ceux du layout : chaque page doit donc fournir les siens.
 */
export function buildPageMetadata({
  locale,
  paths,
  title,
  description,
}: {
  locale: Locale;
  paths: { fr: string; en: string };
  title: string;
  description: string;
}) {
  const { languages } = toLanguageAlternates(paths);
  const sharing = SHARING[locale];
  const image = {
    url: `${SITE_URL}/partage/apercu-${locale}.jpg`,
    width: 1200,
    height: 630,
    alt: sharing.alt,
  };

  return {
    title,
    description,
    alternates: {
      canonical: languages[locale],
      languages: { ...languages, 'x-default': languages.fr },
    },
    openGraph: {
      type: 'website',
      siteName: AUTHOR_NAME,
      locale: sharing.locale,
      url: languages[locale],
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  } satisfies Metadata;
}

/** Données structurées de l'accueil : le nom du site et son auteur, pour les moteurs de recherche. */
export function buildHomeStructuredData(locale: Locale) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#site`,
        url: `${SITE_URL}/`,
        name: AUTHOR_NAME,
        inLanguage: ['fr', 'en'],
        author: { '@id': AUTHOR_ID },
      },
      {
        '@type': 'Person',
        '@id': AUTHOR_ID,
        name: AUTHOR_NAME,
        url: `${SITE_URL}${STATIC_PAGE_PATH_PAIRS.about[locale]}`,
        image: `${SITE_URL}/profil/elisee-magloire-atonde.webp`,
        jobTitle: locale === 'fr' ? 'Développeur full-stack' : 'Full-stack developer',
        address: { '@type': 'PostalAddress', addressCountry: 'BJ' },
        brand: { '@type': 'Brand', name: 'TECHNUM', url: 'https://bytechnum.com' },
      },
    ],
  };
}

/** Échappe `<` pour qu'aucune valeur ne puisse fermer la balise script qui contient le JSON. */
export function serializeStructuredData(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
