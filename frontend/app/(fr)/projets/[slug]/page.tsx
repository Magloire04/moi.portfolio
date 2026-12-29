import type { Metadata } from 'next';
import { ProjectDetailPage } from '@/components/pages/ProjectDetailPage';
import { getProject, getProjects } from '@/lib/api';
import { buildPageMetadata } from '@/lib/metadata';
import { getProjectPathPair } from '@/lib/routes';

export async function generateStaticParams() {
  const { data: projects } = await getProjects({ limit: 100 });
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);

  return buildPageMetadata({
    locale: 'fr',
    paths: getProjectPathPair(slug),
    title: `${project.title.fr}, étude de cas`,
    description: project.tagline.fr,
  });
}

export default async function ProjetDetailRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [project, { data: projects }] = await Promise.all([
    getProject(slug),
    getProjects({ limit: 100 }),
  ]);
  const position = projects.findIndex((other) => other.slug === slug);
  const next = projects[(position + 1) % projects.length];

  return (
    <ProjectDetailPage
      locale="fr"
      project={project}
      next={next.slug === slug ? undefined : next}
    />
  );
}
