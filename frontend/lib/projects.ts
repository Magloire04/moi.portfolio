import { projectBriefs, type ProjectImage } from '@/content/projects';
import { getScreenshotUrl } from './api';
import type { Locale, Project } from './types';

export interface ProjectBrief {
  lead: string;
  role: string | null;
  stack: string;
  image: ProjectImage;
}

/** Version courte d'un projet : le texte écrit pour le site, sinon la fiche de l'API. */
export function describeProject(project: Project, locale: Locale): ProjectBrief {
  const brief = projectBriefs[project.slug];
  return {
    lead: brief?.lead[locale] ?? project.tagline[locale],
    role: brief?.role[locale] ?? project.role,
    stack: brief?.stack ?? project.stack.join(', '),
    image: brief?.image ?? {
      src: getScreenshotUrl(project.screenshots[0]),
      width: 1264,
      height: 750,
    },
  };
}

export interface BodySection {
  title: string | null;
  text: string;
}

/**
 * Découpe le corps d'une fiche en parties titrées. Chaque paragraphe de l'API commence par son
 * titre (« Contexte : … ») ; un paragraphe sans titre court reste un simple paragraphe.
 */
export function splitBody(body: string): BodySection[] {
  return body
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => {
      const match = /^([^:.\n]{3,40}?)\s*:\s+([\s\S]+)$/.exec(paragraph);
      if (!match) return { title: null, text: paragraph };
      const [, title, text] = match;
      return { title, text: text.charAt(0).toLocaleUpperCase() + text.slice(1) };
    });
}
