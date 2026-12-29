import Image from 'next/image';
import Link from 'next/link';
import { SealScene } from '@/components/home/SealScene';
import { homeProjects } from '@/content/home';
import { getDictionary } from '@/content/i18n';
import { getScreenshotUrl } from '@/lib/api';
import type { Locale, Project, Settings } from '@/lib/types';

const TECHNUM_URL = 'https://bytechnum.com';

const COPY = {
  fr: {
    lead: 'Développeur full-stack au Bénin, je conçois et sécurise des applications web.',
    projects: { href: '/projets', label: 'Voir mes projets' },
    background: { href: '/a-propos', label: 'Mon parcours' },
    signLabel: 'Signez avec votre nom',
    signPlaceholder: 'Votre nom',
    caseStudy: "Lire l'étude de cas",
    screenshot: (title: string) => `Page d'accueil de ${title}`,
    contactTitle: 'Écrivez-moi',
    contactLead: 'Pour un poste, une mission ou une question technique.',
    contactHref: '/contact',
    technum: "Un projet d'entreprise\u00a0? Voir TECHNUM",
  },
  en: {
    lead: 'Full-stack developer in Benin. I design and secure web applications.',
    projects: { href: '/en/projects', label: 'See my projects' },
    background: { href: '/en/about', label: 'My background' },
    signLabel: 'Sign with your name',
    signPlaceholder: 'Your name',
    caseStudy: 'Read the case study',
    screenshot: (title: string) => `${title} home page`,
    contactTitle: 'Write to me',
    contactLead: 'About a job, an assignment or a technical question.',
    contactHref: '/en/contact',
    technum: 'A business project? See TECHNUM',
  },
} as const;

function describe(project: Project, locale: Locale) {
  const short = homeProjects[project.slug];
  return {
    lead: short?.lead[locale] ?? project.tagline[locale],
    role: short?.role[locale] ?? project.role,
    stack: short?.stack ?? project.stack.join(', '),
    image: short?.image ?? {
      src: getScreenshotUrl(project.screenshots[0]),
      width: 1280,
      height: 800,
    },
  };
}

export function HomePage({
  locale,
  featuredProjects,
  settings,
}: {
  locale: Locale;
  featuredProjects: Project[];
  settings: Settings;
}) {
  const dictionary = getDictionary(locale);
  const copy = COPY[locale];

  return (
    <SealScene locale={locale} projects={featuredProjects.map((project) => project.title[locale])}>
      <section className="scene__panel scene__panel--hero" aria-labelledby="hero-title">
        <h1 id="hero-title" data-seal>
          <span>Elisée</span> <span>Magloire</span> <span>ATONDE</span>
        </h1>
        <div className="intro">
          <p className="lead">{copy.lead}</p>
          <div className="actions">
            <Link className="btn btn--primary" href={copy.projects.href}>
              {copy.projects.label}
            </Link>
            <Link className="text-link" href={copy.background.href}>
              {copy.background.label}
            </Link>
          </div>
        </div>
        <div className="sign">
          <label htmlFor="signature">{copy.signLabel}</label>
          <input
            id="signature"
            className="sign__field"
            type="text"
            maxLength={40}
            autoComplete="off"
            spellCheck={false}
            placeholder={copy.signPlaceholder}
          />
          <p className="sign__status" role="status" />
        </div>
      </section>

      {featuredProjects.map((project) => {
        const title = project.title[locale];
        const { lead, role, stack, image } = describe(project, locale);
        const href =
          locale === 'fr' ? `/projets/${project.slug}` : `/en/projects/${project.slug}`;

        return (
          <section
            key={project.id}
            className="scene__panel scene__panel--project"
            aria-labelledby={`project-${project.slug}`}
          >
            <div className="copy">
              <h2 id={`project-${project.slug}`}>{title}</h2>
              <p className="lead">{lead}</p>
              {role && <p className="copy__role">{role}</p>}
              <p className="copy__stack">{stack}</p>
              <Link className="text-link" href={href}>
                {copy.caseStudy} <span className="visually-hidden">{title}</span>
              </Link>
            </div>
            <div className="shot" data-seal>
              <Image
                src={image.src}
                alt={copy.screenshot(title)}
                width={image.width}
                height={image.height}
                unoptimized
              />
            </div>
          </section>
        );
      })}

      <section className="scene__panel scene__panel--contact" aria-labelledby="contact-title">
        <div className="copy" data-seal>
          <h2 id="contact-title">{copy.contactTitle}</h2>
          <p className="lead">{copy.contactLead}</p>
          <p>
            {settings.availableForWork
              ? dictionary.footer.availableForWork
              : dictionary.footer.notAvailableForWork}
            .
          </p>
          <div className="actions">
            <Link className="btn btn--light" href={copy.contactHref}>
              {dictionary.cta.contactMe}
            </Link>
            <a className="text-link" href={TECHNUM_URL}>
              {copy.technum}
            </a>
          </div>
        </div>
      </section>
    </SealScene>
  );
}
