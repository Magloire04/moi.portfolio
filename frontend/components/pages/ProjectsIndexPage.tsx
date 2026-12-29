import Image from 'next/image';
import Link from 'next/link';
import { ProjectPile } from '@/components/ProjectPile';
import { describeProject } from '@/lib/projects';
import type { Locale, Project } from '@/lib/types';

const COPY = {
  fr: {
    title: 'Projets',
    intro: 'Pour chacun : le contexte, mes choix techniques et le résultat.',
    screenshot: (title: string) => `Page d'accueil de ${title}`,
  },
  en: {
    title: 'Projects',
    intro: 'For each one: the context, my technical decisions and the result.',
    screenshot: (title: string) => `${title} home page`,
  },
} as const;

export function ProjectsIndexPage({ locale, projects }: { locale: Locale; projects: Project[] }) {
  const copy = COPY[locale];
  const entries = projects.map((project) => ({
    project,
    title: project.title[locale],
    href: locale === 'fr' ? `/projets/${project.slug}` : `/en/projects/${project.slug}`,
    ...describeProject(project, locale),
  }));

  return (
    <div className="page">
      <div className="page__intro">
        <h1>{copy.title}</h1>
        <p className="lead">{copy.intro}</p>
      </div>

      <ProjectPile>
        <ul className="index__list">
          {entries.map(({ project, title, href, lead, role, stack, image }) => (
            <li key={project.id} className="index__row">
              <div className="shot index__shot">
                <Image
                  src={image.src}
                  alt={copy.screenshot(title)}
                  width={image.width}
                  height={image.height}
                  unoptimized
                />
              </div>
              <h2>
                <Link href={href}>{title}</Link>
              </h2>
              <p>{lead}</p>
              {role && <p className="copy__role">{role}</p>}
              {stack && <p className="copy__stack">{stack}</p>}
            </li>
          ))}
        </ul>
        <div className="pile" aria-hidden="true">
          {entries.map(({ project, image }) => (
            <div key={project.id} className="pile__sheet">
              <Image src={image.src} alt="" width={image.width} height={image.height} unoptimized />
            </div>
          ))}
        </div>
      </ProjectPile>
    </div>
  );
}
