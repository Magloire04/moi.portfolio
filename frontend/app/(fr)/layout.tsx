import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { fontVariables } from '@/lib/fonts';
import { buildPageMetadata } from '@/lib/metadata';
import { SITE_URL, STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';
import '../globals.css';

const home = buildPageMetadata({
  locale: 'fr',
  paths: STATIC_PAGE_PATH_PAIRS.home,
  title: 'TECHNUM, Elisée Atonde, développeur full-stack',
  description:
    'Développement web sur-mesure au Bénin : applications de gestion, identité numérique, traçabilité, conformité APDP.',
});

// Ces valeurs décrivent l'accueil. Next.js les transmet telles quelles aux pages qui ne
// définissent pas les leurs : chaque autre page appelle donc aussi `buildPageMetadata`.
export const metadata: Metadata = {
  ...home,
  metadataBase: new URL(SITE_URL),
  title: { default: home.title, template: '%s | TECHNUM' },
};

export default function FrenchRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={fontVariables}>
      <body className="flex min-h-screen flex-col antialiased">
        <Header locale="fr" />
        <main className="flex-1">{children}</main>
        <Footer locale="fr" />
      </body>
    </html>
  );
}
