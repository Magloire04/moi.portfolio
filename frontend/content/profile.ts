import type { LocalizedText } from '@/lib/types';

export interface Milestone {
  when: LocalizedText;
  title: LocalizedText;
  detail?: LocalizedText;
}

/**
 * Contenus attendus pour la page Parcours. Tant qu'une valeur manque, la page garde sa place
 * et le dit. Fichiers à déposer dans `public/`, chemin à renseigner ici.
 */
export const profile: {
  photo: { src: string; width: number; height: number } | null;
  cv: string | null;
  milestones: Milestone[];
} = {
  photo: null,
  cv: null,
  milestones: [],
};
