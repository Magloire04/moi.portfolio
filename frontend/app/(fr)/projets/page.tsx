import type { Metadata } from 'next';
import { ProjectsIndexPage } from '@/components/pages/ProjectsIndexPage';
import { getProjects } from '@/lib/api';
import { STATIC_PAGE_PATH_PAIRS, toLanguageAlternates } from '@/lib/routes';

export const metadata: Metadata = {
  title: 'Projets',
  description:
    'Oeil 360° Finance, Dis oui, Après mon bac, CYPASS : contexte, choix techniques et résultat de mes projets.',
  alternates: toLanguageAlternates(STATIC_PAGE_PATH_PAIRS.projects),
};

export default async function ProjetsRoute() {
  const { data: projects } = await getProjects({ limit: 100 });

  return <ProjectsIndexPage locale="fr" projects={projects} />;
}
