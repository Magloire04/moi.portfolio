import type { LocalizedText } from '@/lib/types';

export interface Milestone {
  when: LocalizedText;
  title: LocalizedText;
  detail?: LocalizedText;
}

/**
 * Contenus de la page Parcours, tirés du CV de décembre 2026. Si une valeur manque, la page
 * garde sa place et le dit. Le PDF public ne contient pas les références du CV d'origine :
 * ce sont les coordonnées d'autres personnes.
 */
export const profile: {
  photo: { src: string; width: number; height: number } | null;
  cv: string | null;
  milestones: Milestone[];
} = {
  photo: { src: '/profil/elisee-magloire-atonde.webp', width: 800, height: 1000 },
  cv: '/profil/cv-elisee-magloire-atonde.pdf',
  milestones: [
    {
      when: { fr: 'Depuis juin 2026', en: 'Since June 2026' },
      title: { fr: "Stagiaire développeur, Lab d'Innovation de l'ASIN", en: 'Intern developer, ASIN Innovation Lab' },
      detail: {
        fr: "Backend du volet transport de la plateforme des services universitaires, et contribution aux eServices du Portail National des Services. L'ASIN est l'Agence des Systèmes d'Information et du Numérique, à Cotonou.",
        en: "Backend for the transport part of the university services platform, and contributions to the eServices of the national services portal. ASIN is Benin's agency for information systems and digital services, in Cotonou.",
      },
    },
    {
      when: { fr: 'Avril 2026', en: 'April 2026' },
      title: { fr: 'Premier prix du DevLab 2025', en: 'First prize, DevLab 2025' },
      detail: {
        fr: 'Immersion à Bangalore, en Inde, avec le CDPI, sur les infrastructures publiques numériques : MOSIP et OpenG2P.',
        en: 'Immersion in Bangalore, India, with CDPI, on digital public infrastructure: MOSIP and OpenG2P.',
      },
    },
    {
      when: { fr: 'Depuis novembre 2025', en: 'Since November 2025' },
      title: { fr: 'Co-fondateur et CTO, CYPASS', en: 'Co-founder and CTO, CYPASS' },
      detail: {
        fr: "API REST Laravel 12 et signature numérique ECDSA P-384 par HSM, pour un service de cybersécurité destiné aux PME africaines. Projet accompagné par l'incubateur L'Envol, à Abomey-Calavi.",
        en: "Laravel 12 REST API and ECDSA P-384 digital signatures through an HSM, for a cybersecurity service aimed at African SMEs. Supported by the L'Envol incubator in Abomey-Calavi.",
      },
    },
    {
      when: { fr: 'Octobre à novembre 2025', en: 'October to November 2025' },
      title: { fr: 'Responsable communication digitale, La Grande Place Bénin', en: 'Digital communications manager, La Grande Place Bénin' },
      detail: {
        fr: "Communication numérique et contenu du site web de ce centre d'art et de culture, à Porto-Novo.",
        en: 'Digital communications and website content for this arts and culture centre in Porto-Novo.',
      },
    },
    {
      when: { fr: 'Mai à novembre 2025', en: 'May to November 2025' },
      title: { fr: 'Chef de projet web, CYA DIGITECH', en: 'Web project manager, CYA DIGITECH' },
      detail: {
        fr: 'Conception de solutions numériques, maintenance et formation en développement web, à Porto-Novo.',
        en: 'Design of digital solutions, maintenance and web development training, in Porto-Novo.',
      },
    },
    {
      when: { fr: 'Février à mai 2025', en: 'February to May 2025' },
      title: { fr: 'Gestionnaire de projet informatique, HODD GLOBAL', en: 'IT project manager, HODD GLOBAL' },
      detail: {
        fr: 'Développement de projets web, opérations informatiques et encadrement des stagiaires, à Porto-Novo.',
        en: 'Web project development, IT operations and intern supervision, in Porto-Novo.',
      },
    },
    {
      when: { fr: '2022 à 2025', en: '2022 to 2025' },
      title: { fr: 'Licence professionnelle en informatique, ESCAE-Bénin', en: "Professional bachelor's degree in computer science, ESCAE-Bénin" },
      detail: {
        fr: 'Spécialité Systèmes Informatique et Logiciel.',
        en: 'Specialised in computer systems and software.',
      },
    },
  ],
};
