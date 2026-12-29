import type { LocalizedText } from '@/lib/types';

export interface LegalSection {
  id: string;
  heading: LocalizedText;
  /** Un retour à la ligne commence un nouveau paragraphe. */
  body: LocalizedText;
}

// Hardcoded to the date this content was actually last revised, not the build
// date: a redeploy for an unrelated reason (a new project added, say) must not
// silently move this date forward without the wording itself having changed.
export const LEGAL_LAST_UPDATED: LocalizedText = {
  fr: '29 décembre 2026',
  en: 'December 29, 2026',
};

export const privacyPolicyIntro: LocalizedText = {
  fr: 'Cette page explique quelles données ce site collecte, pourquoi, et comment faire valoir vos droits.',
  en: 'This page explains what data this site collects, why, and how to exercise your rights.',
};

export const privacyPolicySections: LegalSection[] = [
  {
    id: 'controller',
    heading: { fr: 'Qui est responsable de ce site', en: 'Who is responsible for this site' },
    body: {
      fr: 'Elisée Magloire ATONDE, qui exploite la marque TECHNUM à Porto-Novo, au Bénin. Contact : elisee.atonde@bytechnum.com.',
      en: 'Elisée Magloire ATONDE, who runs the TECHNUM brand in Porto-Novo, Benin. Contact: elisee.atonde@bytechnum.com.',
    },
  },
  {
    id: 'data-collected',
    heading: { fr: 'Données collectées', en: 'Data collected' },
    body: {
      fr: "La seule donnée personnelle collectée sur ce site provient du formulaire de contact : nom, adresse email, message, et projet d'intérêt si vous le renseignez. Ce site n'utilise ni cookie, ni traceur, ni outil d'analyse d'audience.\nComme tout serveur web, celui de l'hébergeur garde un journal technique des connexions (adresse IP, page demandée, date et heure), pour la sécurité du service.",
      en: 'The only personal data collected on this site comes from the contact form: name, email address, message, and project of interest if you provide one. This site uses no cookies, no trackers, and no audience-analytics tool.\nLike any web server, the host\'s server keeps a technical connection log (IP address, page requested, date and time) for the security of the service.',
    },
  },
  {
    id: 'purpose',
    heading: { fr: 'Pourquoi ces données sont collectées', en: 'Why this data is collected' },
    body: {
      fr: "Uniquement pour répondre à votre message. Aucune donnée du formulaire n'est utilisée à des fins commerciales, publicitaires, ou revendue à un tiers.",
      en: 'Solely to respond to your message. No form data is used for commercial or advertising purposes, or sold to any third party.',
    },
  },
  {
    id: 'recipients',
    heading: { fr: 'Qui y a accès', en: 'Who has access' },
    body: {
      fr: "Elisée Magloire ATONDE est seul destinataire de votre message. Il est enregistré sur le serveur du site, à Amsterdam, aux Pays-Bas.\nLa notification par e-mail passe par Resend, service de la société américaine Plus Five Five, Inc., qui l'envoie depuis l'Union européenne et agit comme sous-traitant technique. Vos données sont donc traitées hors du Bénin.",
      en: 'Elisée Magloire ATONDE is the sole recipient of your message. It is stored on the site\'s server in Amsterdam, the Netherlands.\nThe email notification goes through Resend, a service of the US company Plus Five Five, Inc., which sends it from the European Union and acts as a technical processor. Your data is therefore processed outside Benin.',
    },
  },
  {
    id: 'retention',
    heading: { fr: 'Durée de conservation', en: 'Retention period' },
    body: {
      fr: 'Les messages sont conservés le temps nécessaire pour traiter votre demande. Vous pouvez en demander la suppression à tout moment à l\'adresse ci-dessus.',
      en: 'Messages are kept for as long as needed to handle your request. You may request their deletion at any time at the address above.',
    },
  },
  {
    id: 'rights',
    heading: { fr: 'Vos droits', en: 'Your rights' },
    body: {
      fr: "Conformément à la loi béninoise n°2017-20 relative à la protection des données à caractère personnel, vous disposez d'un droit d'accès, de rectification, d'effacement et d'opposition sur vos données. Pour l'exercer, écrivez à elisee.atonde@bytechnum.com. Vous pouvez également saisir l'Autorité de Protection des Données à Caractère Personnel (APDP) du Bénin.",
      en: "Under Benin's law n°2017-20 on the protection of personal data, you have the right to access, rectify, erase, and object regarding your data. To exercise it, write to elisee.atonde@bytechnum.com. You may also file a complaint with Benin's Data Protection Authority (APDP).",
    },
  },
  {
    id: 'security',
    heading: { fr: 'Sécurité', en: 'Security' },
    body: {
      fr: 'Le site est servi entièrement en HTTPS. Le formulaire de contact est protégé par un piège à spam invisible (honeypot) qui ne collecte aucune donnée sur les visiteurs légitimes.',
      en: 'The site is served entirely over HTTPS. The contact form is protected by an invisible spam trap (honeypot) that collects no data from legitimate visitors.',
    },
  },
  {
    id: 'changes',
    heading: { fr: 'Modifications', en: 'Changes' },
    body: {
      fr: 'Cette politique peut être mise à jour ; la date en haut de page reflète la dernière révision.',
      en: 'This policy may be updated; the date at the top of the page reflects the latest revision.',
    },
  },
];

export const termsOfUseIntro: LocalizedText = {
  fr: 'Ces conditions régissent l\'utilisation du site moi.bytechnum.com.',
  en: 'These terms govern the use of the moi.bytechnum.com website.',
};

export const termsOfUseSections: LegalSection[] = [
  {
    id: 'purpose',
    heading: { fr: 'Objet', en: 'Purpose' },
    body: {
      fr: 'Le site moi.bytechnum.com présente le parcours et les projets d\'Elisée Magloire ATONDE. Il ne vend rien en ligne. Ces conditions s\'appliquent à toute personne qui le consulte.\nL\'identité de l\'éditeur et celle de l\'hébergeur figurent dans les mentions légales.',
      en: 'The website moi.bytechnum.com presents the background and projects of Elisée Magloire ATONDE. Nothing is sold online. These terms apply to anyone who visits it.\nThe publisher and the host are identified in the legal notice.',
    },
  },
  {
    id: 'access',
    heading: { fr: 'Accès au site', en: 'Access to the site' },
    body: {
      fr: 'Le site est gratuit et se consulte sans compte. Il peut être interrompu pour une maintenance ou une mise à jour, sans préavis.',
      en: 'The site is free and needs no account. It may be interrupted for maintenance or an update, without notice.',
    },
  },
  {
    id: 'projects-shown',
    heading: { fr: 'Projets présentés', en: 'Projects shown' },
    body: {
      fr: 'Chaque fiche indique mon rôle dans le projet. Certains projets sont des produits TECHNUM, d\'autres ont été réalisés en équipe ou pour un client.\nLes démonstrations en ligne ont leurs propres conditions d\'utilisation, à consulter sur leur site.',
      en: 'Each page states my role in the project. Some projects are TECHNUM products, others were built in a team or for a client.\nLive demos have their own terms of use, available on their own site.',
    },
  },
  {
    id: 'contact-form',
    heading: { fr: 'Formulaire de contact', en: 'Contact form' },
    body: {
      fr: 'Vous vous engagez à donner des informations exactes et à ne pas envoyer de message publicitaire, frauduleux ou malveillant.\nL\'envoi d\'un message ne crée aucun contrat. Une mission commence seulement après un accord écrit entre les deux parties.',
      en: 'You agree to give accurate information and not to send advertising, fraudulent or malicious messages.\nSending a message does not create a contract. Work starts only after a written agreement between both parties.',
    },
  },
  {
    id: 'ip',
    heading: { fr: 'Propriété intellectuelle', en: 'Intellectual property' },
    body: {
      fr: 'Vous pouvez partager un lien vers ce site et citer un court extrait en indiquant sa source. Toute autre reproduction des textes, de la photo de profil, du CV, des visuels ou de la marque TECHNUM demande un accord écrit.\nLe code source du site est visible sur GitHub à titre de démonstration. Cette publication ne donne aucun droit sur les contenus ni sur la marque.',
      en: 'You may share a link to this site and quote a short excerpt with its source. Any other reproduction of the text, profile photo, resume, visuals or TECHNUM brand requires written permission.\nThe site\'s source code can be viewed on GitHub as a demonstration. That publication grants no right over the content or the brand.',
    },
  },
  {
    id: 'liability',
    heading: { fr: 'Responsabilité', en: 'Liability' },
    body: {
      fr: 'Les informations sont vérifiées avant publication, mais une erreur ou un oubli reste possible. Le site est fourni en l\'état, sans garantie de disponibilité continue.\nLes sites tiers vers lesquels ce site renvoie restent sous la responsabilité de leurs éditeurs.',
      en: 'Information is checked before publication, but an error or omission remains possible. The site is provided as is, with no guarantee of continuous availability.\nThird-party sites linked from this site remain the responsibility of their publishers.',
    },
  },
  {
    id: 'changes',
    heading: { fr: 'Modification des conditions', en: 'Changes to these terms' },
    body: {
      fr: 'Ces conditions peuvent évoluer. La version applicable est celle en ligne au moment de votre visite, avec sa date en haut de page.',
      en: 'These terms may change. The version that applies is the one online when you visit, with its date at the top of the page.',
    },
  },
  {
    id: 'governing-law',
    heading: { fr: 'Droit applicable', en: 'Governing law' },
    body: {
      fr: 'Ces conditions sont soumises au droit béninois. En cas de désaccord, écrivez d\'abord à elisee.atonde@bytechnum.com pour chercher une solution amiable. À défaut, les juridictions compétentes du Bénin sont saisies.',
      en: 'These terms are governed by the law of Benin. If there is a disagreement, first write to elisee.atonde@bytechnum.com to look for an amicable solution. Failing that, the competent courts of Benin have jurisdiction.',
    },
  },
];

export const legalNoticeIntro: LocalizedText = {
  fr: "Qui édite et héberge le site moi.bytechnum.com.",
  en: 'Who publishes and hosts the website moi.bytechnum.com.',
};

export const legalNoticeSections: LegalSection[] = [
  {
    id: 'publisher',
    heading: { fr: 'Éditeur du site', en: 'Site publisher' },
    body: {
      fr: 'Le site moi.bytechnum.com est édité par Elisée Magloire ATONDE, développeur full-stack, qui exploite la marque TECHNUM.\nDomicile : Porto-Novo, Bénin.\nTéléphone : +229 01 50 61 73 00.\nE-mail : elisee.atonde@bytechnum.com.\nNuméro RCCM : à venir.',
      en: 'The website moi.bytechnum.com is published by Elisée Magloire ATONDE, full-stack developer, who runs the TECHNUM brand.\nAddress: Porto-Novo, Benin.\nPhone: +229 01 50 61 73 00.\nEmail: elisee.atonde@bytechnum.com.\nTrade register number (RCCM): to come.',
    },
  },
  {
    id: 'director',
    heading: { fr: 'Directeur de la publication', en: 'Publication director' },
    body: {
      fr: 'Elisée Magloire ATONDE.',
      en: 'Elisée Magloire ATONDE.',
    },
  },
  {
    id: 'host',
    heading: { fr: 'Hébergement', en: 'Hosting' },
    body: {
      fr: 'Spaceship, Inc., 4600 East Washington Street, Suite 300, Phoenix, AZ 85034, États-Unis.\nTéléphone : +1 602 772 3958.\nLe serveur se trouve à Amsterdam, aux Pays-Bas.',
      en: 'Spaceship, Inc., 4600 East Washington Street, Suite 300, Phoenix, AZ 85034, United States.\nPhone: +1 602 772 3958.\nThe server is located in Amsterdam, the Netherlands.',
    },
  },
  {
    id: 'ownership',
    heading: { fr: 'Propriété intellectuelle', en: 'Intellectual property' },
    body: {
      fr: 'Les textes, la mise en page, la photo de profil et la marque TECHNUM appartiennent à Elisée Magloire ATONDE. Les captures d\'écran, noms et logos des projets appartiennent à leurs propriétaires respectifs.\nLes conditions de réutilisation figurent dans les conditions générales d\'utilisation.',
      en: 'The text, layout, profile photo and TECHNUM brand belong to Elisée Magloire ATONDE. Project screenshots, names and logos belong to their respective owners.\nThe rules for reusing them are set out in the terms of use.',
    },
  },
  {
    id: 'data',
    heading: { fr: 'Données personnelles', en: 'Personal data' },
    body: {
      fr: 'La politique de confidentialité décrit les données reçues par le formulaire de contact et la façon d\'exercer vos droits.',
      en: 'The privacy policy describes the data received through the contact form and how to exercise your rights.',
    },
  },
  {
    id: 'report',
    heading: { fr: 'Signaler un contenu', en: 'Report content' },
    body: {
      fr: 'Pour signaler une erreur ou un contenu qui porte atteinte à vos droits, écrivez à elisee.atonde@bytechnum.com en indiquant l\'adresse de la page et le motif.',
      en: 'To report an error or content that infringes your rights, write to elisee.atonde@bytechnum.com with the address of the page and the reason.',
    },
  },
];
