import Image from 'next/image';
import Link from 'next/link';
import { TestimonialQuote } from '@/components/TestimonialQuote';
import { getScreenshotUrl } from '@/lib/api';
import { describeProject, splitBody } from '@/lib/projects';
import type { Locale, Project } from '@/lib/types';

const COPY = {
  fr: {
    all: { href: '/projets', label: 'Tous les projets' },
    client: 'Client',
    role: 'Mon rôle',
    stack: 'Technologies',
    live: 'Démo en ligne',
    next: 'Projet suivant',
    screenshot: (title: string) => `Page d'accueil de ${title}`,
    path: (slug: string) => `/projets/${slug}`,
  },
  en: {
    all: { href: '/en/projects', label: 'All projects' },
    client: 'Client',
    role: 'My role',
    stack: 'Technologies',
    live: 'Live demo',
    next: 'Next project',
    screenshot: (title: string) => `${title} home page`,
    path: (slug: string) => `/en/projects/${slug}`,
  },
} as const;

export function ProjectDetailPage({
  locale,
  project,
  next,
}: {
  locale: Locale;
  project: Project;
  next?: Project;
}) {
  const copy = COPY[locale];
  const title = project.title[locale];
  const { lead, role, image } = describeProject(project, locale);
  const otherScreenshots = project.screenshots.slice(1);
  // Une fiche peut se citer elle-même comme adresse en ligne : le lien n'aurait alors aucun effet.
  const liveUrl = project.liveUrl?.includes(`/projets/${project.slug}`) ? null : project.liveUrl;

  return (
    <>
      <article className="page">
        <Link href={copy.all.href} className="text-link">
          {copy.all.label}
        </Link>

        <header className="case__head">
          <div className="case__title">
            <h1>{title}</h1>
            <p className="lead">{lead}</p>
            {liveUrl && (
              <a className="btn btn--primary" href={liveUrl} target="_blank" rel="noopener noreferrer">
                {copy.live}
              </a>
            )}
          </div>
          <div className="shot">
            <Image
              src={image.src}
              alt={copy.screenshot(title)}
              width={image.width}
              height={image.height}
              priority
              unoptimized
            />
          </div>
        </header>

        <dl className="case__facts">
          {project.clientName && (
            <div>
              <dt>{copy.client}</dt>
              <dd>{project.clientName}</dd>
            </div>
          )}
          {role && (
            <div>
              <dt>{copy.role}</dt>
              <dd>{role}</dd>
            </div>
          )}
          <div>
            <dt>{copy.stack}</dt>
            <dd>
              <ul>
                {project.stack.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <div className="chapters">
          {splitBody(project.body[locale]).map((section) => (
            <section key={section.text} className="chapter">
              {section.title && <h2>{section.title}</h2>}
              <p>{section.text}</p>
            </section>
          ))}
        </div>

        {otherScreenshots.map((screenshot) => (
          <Image
            key={screenshot}
            src={getScreenshotUrl(screenshot)}
            alt={title}
            width={1200}
            height={675}
            unoptimized
          />
        ))}

        {project.testimonials.length > 0 && (
          <div className="quotes">
            {project.testimonials.map((testimonial) => (
              <TestimonialQuote key={testimonial.id} testimonial={testimonial} locale={locale} />
            ))}
          </div>
        )}
      </article>

      {next && <NextProject locale={locale} project={next} />}
    </>
  );
}

function NextProject({ locale, project }: { locale: Locale; project: Project }) {
  const copy = COPY[locale];
  const { image } = describeProject(project, locale);

  return (
    <Link className="next" href={copy.path(project.slug)}>
      <span className="wrap next__inner">
        <span className="next__text">
          <span>{copy.next}</span> <span className="next__title">{project.title[locale]}</span>
        </span>
        <span className="shot" aria-hidden="true">
          <Image src={image.src} alt="" width={image.width} height={image.height} unoptimized />
        </span>
      </span>
    </Link>
  );
}
