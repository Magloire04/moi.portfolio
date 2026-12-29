import type { Metadata } from 'next';
import { AboutPage } from '@/components/pages/AboutPage';
import { buildPageMetadata } from '@/lib/metadata';
import { STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';
import { getProjects, getSettings } from '@/lib/api';

export const metadata: Metadata = buildPageMetadata({
  locale: 'fr',
  paths: STATIC_PAGE_PATH_PAIRS.about,
  title: 'Parcours',
  description:
    'Développeur full-stack basé au Bénin, méthodologie par pull request, conformité APDP et cryptographie appliquée.',
});

export default async function AProposRoute() {
  const [{ data: projects }, settings] = await Promise.all([
    getProjects({ limit: 100 }),
    getSettings(),
  ]);

  return <AboutPage locale="fr" settings={settings} projectCount={projects.filter((p) => p.featured).length} />;
}
