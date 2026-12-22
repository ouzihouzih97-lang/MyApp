export const siteNavigation = {
  brand: {
    name: "MyApp",
    href: "/",
  },
  links: [
    { label: "Fonctionnalités", href: "/#fonctionnalites" },
    { label: "Comment ça marche", href: "/#comment-ca-marche" },
    { label: "Tarifs", href: "/#tarifs" },
    { label: "Témoignages", href: "/#temoignages" },
    { label: "FAQ", href: "/#faq" },
    { label: "À propos", href: "/a-propos" },
  ],
  cta: {
    label: "Commencer gratuitement",
    href: "/#inscription",
  },
} as const;

// CONTENU PROVISOIRE : réseaux sociaux pas encore disponibles.
// À remplacer par les vrais liens avant la mise en production.
export const siteFooter = {
  description:
    "Vos ventes, vos stocks, vos dépenses et vos clients réunis dans un assistant de gestion simple, utilisable depuis votre téléphone.",
  linksTitle: "Navigation",
  legal: {
    title: "Légal",
    items: [
      { label: "Mentions légales", href: "/mentions-legales" },
      {
        label: "Politique de confidentialité",
        href: "/politique-de-confidentialite",
      },
      {
        label: "Conditions générales de vente",
        href: "/conditions-generales-de-vente",
      },
    ],
  },
  social: {
    title: "Réseaux sociaux",
    // Les logos officiels sont affichés ; les liens seront ajoutés dès l'ouverture des comptes.
    networks: ["X", "Instagram"],
    note: "Liens à venir dès l'ouverture de nos pages.",
  },
  tagline: "Pensée pour les commerçants sénégalais.",
  copyright: "Tous droits réservés.",
} as const;
