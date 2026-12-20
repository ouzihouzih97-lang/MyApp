// CONTENU INSTITUTIONNEL : fondé sur les informations confirmées de MyApp
// (voir infos-saas.md). Aucun fondateur, chiffre ou témoignage fictif.
export const aboutContent = {
  hero: {
    badge: "À propos de MyApp",
    title: {
      lead: "Rendre la gestion commerciale",
      highlight: "plus simple.",
    },
    description:
      "MyApp est un assistant de gestion commerciale pensé pour les commerçants sénégalais. Ventes, stocks, dépenses, clients et fournisseurs : l'essentiel de votre activité réuni dans un outil clair, utilisable depuis votre téléphone.",
    actions: {
      primary: {
        label: "Découvrir les fonctionnalités",
        href: "/#fonctionnalites",
      },
      secondary: {
        label: "Voir comment ça marche",
        href: "/#comment-ca-marche",
      },
    },
    facts: [
      { label: "Marché prioritaire", value: "Sénégal" },
      { label: "Devise principale", value: "Franc CFA (XOF)" },
      { label: "Utilisation", value: "Depuis votre téléphone" },
    ],
  },
  pillars: {
    title: {
      lead: "Ce qui guide",
      highlight: "MyApp.",
    },
    description:
      "Une mission claire, une vision de long terme et un positionnement précis pour construire un outil réellement utile au quotidien.",
    items: [
      {
        icon: "mission",
        title: "Notre mission",
        description:
          "Rendre la gestion commerciale plus simple, plus claire et plus accessible en réunissant dans un même outil les opérations essentielles d'un commerce.",
      },
      {
        icon: "vision",
        title: "Notre vision",
        description:
          "Devenir un outil de gestion quotidien auquel les commerçants peuvent faire confiance pour mieux organiser leur activité, connaître leur situation commerciale et prendre de meilleures décisions.",
      },
      {
        icon: "positioning",
        title: "Notre positionnement",
        description:
          "Un assistant de gestion commerciale, et non un simple logiciel de caisse ou gestionnaire de stock : MyApp aide le commerçant à comprendre et à piloter son activité.",
      },
    ],
  },
  approach: {
    badge: "Notre approche",
    title: {
      lead: "Construire à partir du",
      highlight: "quotidien des commerçants.",
    },
    description:
      "MyApp ne part pas d'une liste de fonctionnalités à empiler. Le produit part des gestes réels du commerce, de la vente au comptoir au suivi du stock, pour rester simple et fiable.",
    steps: [
      {
        number: "01",
        title: "Partir du quotidien",
        description:
          "Les écrans et les libellés reprennent le vocabulaire courant des commerçants. Chaque action doit rester rapide, même en pleine activité.",
      },
      {
        number: "02",
        title: "Relier l'essentiel",
        description:
          "Ventes, stocks, dépenses, crédits clients et fournisseurs sont reliés dans un même espace, pour éviter les informations dispersées et les erreurs.",
      },
      {
        number: "03",
        title: "Construire progressivement",
        description:
          "Les modules sont développés et vérifiés un par un, puis testés avec de vrais commerces avant d'être considérés comme terminés.",
      },
    ],
    brandPanel: {
      monogram: "MA",
      name: "MyApp",
      role: "Assistant de gestion commerciale",
      modules: [
        "Ventes",
        "Stocks",
        "Dépenses et bénéfices",
        "Dettes clients",
        "Fournisseurs",
        "Assistant intelligent",
      ],
      note: "Les six modules de référence du produit.",
    },
  },
  commitments: {
    badge: "Nos engagements",
    title: {
      lead: "Des principes simples,",
      highlight: "au cœur du produit.",
    },
    description:
      "La confiance d'un commerçant ne se décrète pas : elle se construit par la clarté, la sécurité et le respect de ses données.",
    items: [
      {
        icon: "simplicity",
        title: "Simplicité et mobile-first",
        description:
          "L'interface est pensée pour être utilisée sur un téléphone, au comptoir ou en boutique, avec des libellés clairs et des erreurs compréhensibles.",
      },
      {
        icon: "transparency",
        title: "Transparence",
        description:
          "Aucune donnée fictive n'est présentée comme réelle. Les témoignages, chiffres et démonstrations ne seront publiés que lorsqu'ils seront authentiques.",
      },
      {
        icon: "privacy",
        title: "Confidentialité",
        description:
          "Chaque commerce dispose de son propre espace et n'accède qu'à ses propres données. Les informations financières et personnelles doivent être protégées.",
      },
      {
        icon: "adaptability",
        title: "Adaptabilité",
        description:
          "Un noyau commun et des modules configurables permettent d'accueillir plusieurs catégories de commerces sans reconstruire le produit pour chaque métier.",
      },
    ],
  },
  status: {
    badge: "Statut du produit",
    title: "MyApp est en cours de construction.",
    description:
      "Les modules sont développés progressivement et testés avec de vrais commerçants. Les fonctionnalités présentées décrivent le produit visé ; aucune souscription n'est encore ouverte.",
    cta: {
      label: "Voir les fonctionnalités prévues",
      href: "/#fonctionnalites",
    },
  },
} as const;
