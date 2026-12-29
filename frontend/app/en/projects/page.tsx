import type { Metadata } from 'next';
import { ProjectsIndexPage } from '@/components/pages/ProjectsIndexPage';
import { getProjects } from '@/lib/api';
import { buildPageMetadata } from '@/lib/metadata';
import { STATIC_PAGE_PATH_PAIRS } from '@/lib/routes';

export const metadata: Metadata = buildPageMetadata({
  locale: 'en',
  paths: STATIC_PAGE_PATH_PAIRS.projects,
  title: 'Projects',
  description:
    'Oeil 360° Finance, Dis oui, Après mon bac, CYPASS: the context, technical decisions and results of my projects.',
});

export default async function ProjectsRoute() {
  const { data: projects } = await getProjects({ limit: 100 });

  return <ProjectsIndexPage locale="en" projects={projects} />;
}
