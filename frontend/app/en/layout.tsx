import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { fontVariables } from '@/lib/fonts';
import { buildPageMetadata } from '@/lib/metadata';
import { SITE_URL, STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';
import '../globals.css';

const home = buildPageMetadata({
  locale: 'en',
  paths: STATIC_PAGE_PATH_PAIRS.home,
  title: 'TECHNUM, Elisée Atonde, full-stack developer',
  description:
    'Custom web development from Benin: management applications, digital identity, traceability, data-protection compliance.',
});

// Ces valeurs décrivent l'accueil. Next.js les transmet telles quelles aux pages qui ne
// définissent pas les leurs : chaque autre page appelle donc aussi `buildPageMetadata`.
export const metadata: Metadata = {
  ...home,
  metadataBase: new URL(SITE_URL),
  title: { default: home.title, template: '%s | TECHNUM' },
};

export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body className="flex min-h-screen flex-col antialiased">
        <Header locale="en" />
        <main className="flex-1">{children}</main>
        <Footer locale="en" />
      </body>
    </html>
  );
}
