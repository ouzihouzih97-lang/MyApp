// ENGAGEMENT DE TRANSPARENCE : aucun témoignage fictif n'est affiché.
// Les premiers avis réels seront publiés après le pilote, avec l'accord des commerçants.
export const transparencyContent = {
  badge: "Notre engagement",
  quote:
    "Nous publierons ici uniquement de vrais retours de commerçants. Aucun témoignage fictif ne sera affiché pour donner une fausse impression d'utilisation.",
  author: {
    name: "L'équipe MyApp",
    role: "Engagement de transparence",
    initials: "MA",
    tone: "brand",
  },
  disclaimer:
    "Les premiers témoignages seront publiés après le pilote avec des commerçants volontaires.",
} as const;

// SUJETS À VALIDER : ces cartes ne sont pas des témoignages.
// Elles seront remplacées par de vrais avis après le pilote.
export const testimonialTopicsContent = {
  badge: "Témoignages",
  title: {
    lead: "Des retours authentiques,",
    highlight: "pas des faux avis.",
  },
  description:
    "Les témoignages seront publiés après le pilote avec de vrais commerçants. Voici les sujets que nous voulons valider avec eux.",
  topics: [
    {
      icon: "sales",
      title: "Gestion des ventes",
      description:
        "Enregistrer une vente, encaisser un paiement et retrouver l'historique.",
    },
    {
      icon: "stock",
      title: "Gestion des stocks",
      description:
        "Suivre les quantités, les seuils d'alerte et les mouvements de stock.",
    },
    {
      icon: "expenses",
      title: "Dépenses et bénéfices",
      description:
        "Distinguer chiffre d'affaires, encaissements, dépenses et bénéfice.",
    },
    {
      icon: "debts",
      title: "Dettes clients",
      description:
        "Suivre les crédits accordés, les paiements partiels et les remboursements.",
    },
    {
      icon: "suppliers",
      title: "Fournisseurs",
      description:
        "Centraliser les achats, les réceptions et les montants restant à payer.",
    },
    {
      icon: "assistant",
      title: "Assistant intelligent",
      description:
        "Recevoir des analyses compréhensibles à partir des données réelles du commerce.",
    },
  ],
  disclaimer:
    "Aucun témoignage fictif n'est affiché. Les avis seront publiés avec l'accord des commerçants.",
  cta: {
    label: "Commencer gratuitement",
    href: "/#inscription",
  },
} as const;

// CONTENU PROVISOIRE : réponses à valider (offre et fonctionnalités) avant la mise en production.
export const faqContent = {
  badge: "Questions fréquentes",
  title: {
    lead: "Vos questions,",
    highlight: "nos réponses.",
  },
  description:
    "Tout ce qu'il faut savoir avant de commencer avec MyApp, et pour utiliser l'application sereinement au quotidien.",
  items: [
    {
      id: "presentation",
      question: "Qu'est-ce que MyApp ?",
      answer:
        "MyApp est une application de gestion commerciale en ligne pensée pour les commerçants sénégalais. Elle réunit les opérations essentielles de votre activité : ventes, stocks, dépenses et bénéfices, dettes clients, fournisseurs et analyses. Chaque commerce dispose de son propre espace et de ses propres données.",
    },
    {
      id: "public",
      question: "À qui s'adresse MyApp ?",
      answer:
        "MyApp s'adresse principalement aux commerces qui vendent des produits : boutiques d'alimentation générale, magasins de vêtements et de chaussures, cosmétiques et parfumeries, quincailleries, grossistes, distributeurs, épiceries et détaillants. La liste n'est pas exhaustive et de nouvelles catégories pourront être ajoutées.",
    },
    {
      id: "competences",
      question: "Ai-je besoin de compétences techniques ?",
      answer:
        "Non. L'interface est pensée pour être utilisée au comptoir ou en boutique, sur un téléphone. Les libellés emploient le vocabulaire courant des commerçants et les erreurs expliquent comment les corriger. Aucune formation compliquée n'est nécessaire.",
    },
    {
      id: "suivi",
      question: "Que puis-je suivre avec MyApp ?",
      answer:
        "Vos ventes et vos encaissements, votre stock et ses mouvements, vos dépenses, votre marge et votre bénéfice estimé, les dettes de vos clients, vos fournisseurs et vos achats. MyApp distingue clairement ces notions pour éviter de confondre chiffre d'affaires, encaissements et bénéfice.",
    },
    {
      id: "prix",
      question: "Combien coûte MyApp ?",
      answer:
        "Le modèle prévu est un abonnement mensuel, avec une offre gratuite limitée et des formules payantes. Les tarifs affichés sont indicatifs et en cours de validation : ils ne constituent pas encore une offre commerciale définitive.",
    },
    {
      id: "demarrage",
      question: "Comment commencer ?",
      answer:
        "Lors de l'ouverture, vous créerez votre espace, choisirez votre secteur d'activité, ajouterez vos produits et vos prix, puis enregistrerez votre première vente. La configuration est progressive : seules les informations essentielles sont demandées au départ.",
    },
  ],
} as const;

// TARIFS INDICATIFS : hypothèses de travail à valider avec le propriétaire
// et à tester auprès de commerçants avant toute publication commerciale.
export const pricingContent = {
  badge: "Tarifs indicatifs",
  title: {
    lead: "Des offres simples, pensées pour",
    highlight: "votre commerce.",
  },
  description:
    "Le modèle prévu est un abonnement mensuel : une offre gratuite pour découvrir, puis des formules adaptées à la taille de votre commerce. Les montants affichés sont des tarifs indicatifs, en cours de validation.",
  plans: [
    {
      name: "Gratuit",
      badge: null,
      tagline: "Découverte et besoins de base.",
      price: 0,
      priceNote: "Par mois",
      features: ["Découverte de MyApp", "Besoins de base", "Premiers pas"],
      cta: {
        label: "Commencer gratuitement",
        href: "/#inscription",
      },
      highlighted: false,
    },
    {
      name: "Starter",
      badge: null,
      tagline: "Petit commerce et fonctions essentielles.",
      price: 2000,
      priceNote: "Par mois",
      features: [
        "Petit commerce",
        "Fonctions essentielles",
        "Gestion du quotidien",
      ],
      cta: {
        label: "Choisir Starter",
        href: "/#inscription",
      },
      highlighted: false,
    },
    {
      name: "Pro",
      badge: "Le plus complet",
      tagline: "Gestion plus complète et rapports.",
      price: 5000,
      priceNote: "Par mois",
      features: [
        "Gestion plus complète",
        "Rapports et suivi",
        "Pour les commerces qui se développent",
      ],
      cta: {
        label: "Choisir Pro",
        href: "/#inscription",
      },
      highlighted: true,
    },
    {
      name: "Business",
      badge: null,
      tagline: "Besoins avancés et équipe.",
      price: 10000,
      priceNote: "Par mois",
      features: [
        "Besoins avancés",
        "Travail en équipe",
        "Accompagnement renforcé",
      ],
      cta: {
        label: "Choisir Business",
        href: "/#inscription",
      },
      highlighted: false,
    },
  ],
  note: "Abonnement mensuel — tarifs indicatifs en cours de validation",
  reassurance:
    "Aucune souscription n'est encore ouverte ; les conditions définitives seront publiées avant le lancement.",
} as const;

// STORYTELLING DE MARQUE : aucun fondateur fictif n'est présenté.
// Cette histoire décrit la raison d'être du produit, pas une biographie inventée.
export const storyContent = {
  badge: "La raison d'être",
  title: {
    lead: "Pourquoi",
    highlight: "MyApp existe.",
  },
  founder: {
    name: "L'équipe MyApp",
    role: "Vision produit",
    initials: "MA",
  },
  paragraphs: [
    "MyApp part d'un constat simple : la gestion d'un commerce repose souvent sur des cahiers, des calculatrices et plusieurs outils séparés. Les informations se perdent, les erreurs s'accumulent et il devient difficile de savoir où en est réellement le commerce.",
    "Nous avons donc conçu un assistant de gestion commerciale qui rassemble les opérations essentielles : ventes, stocks, dépenses, dettes clients et fournisseurs. L'objectif n'est pas d'ajouter de la complexité, mais de rendre chaque information utile accessible en quelques gestes, depuis un téléphone.",
    "MyApp est pensé pour s'adapter à plusieurs métiers et pour évoluer avec les besoins des commerçants. Le produit est construit progressivement et testé avec de vrais commerces avant d'être considéré comme terminé.",
  ],
} as const;

export const demoContent = {
  badge: "Démo vidéo",
  title: {
    lead: "Découvrez MyApp en",
    highlight: "vidéo.",
  },
  description:
    "Une visite guidée pour voir comment enregistrer une vente, suivre votre stock et consulter vos rapports.",
  placeholder: {
    title: "Vidéo de démonstration en préparation",
    description:
      "Une vraie démonstration de MyApp sera publiée ici dès qu'elle sera disponible. Aucune vidéo fictive n'est affichée.",
  },
} as const;

export const solutionContent = {
  badge: "Comment ça marche",
  title: {
    lead: "Votre solution expliquée en toute",
    highlight: "simplicité.",
  },
  description:
    "Trois étapes suffisent pour passer d'une gestion dispersée à un commerce organisé avec MyApp.",
  steps: [
    {
      title: "Configurez votre commerce",
      description:
        "Choisissez votre secteur d'activité, puis ajoutez vos produits, vos catégories, vos prix et vos unités de mesure.",
    },
    {
      title: "Enregistrez vos opérations",
      description:
        "Vendez, encaissez, suivez vos dépenses et vos crédits clients. Le stock se met à jour automatiquement.",
    },
    {
      title: "Pilotez votre activité",
      description:
        "Consultez vos rapports, repérez les produits à réapprovisionner et prenez vos décisions depuis votre téléphone.",
    },
  ],
  cta: {
    label: "Commencer gratuitement",
    href: "/#inscription",
  },
  reassurance: "Aucune expérience technique requise",
} as const;

export const problemContent = {
  badge: "Le constat",
  title: {
    lead: "Gérer votre commerce ne devrait pas être",
    highlight: "un casse-tête.",
  },
  description:
    "Entre les ventes à noter, le stock à surveiller, les dépenses à comprendre et les clients à suivre, la gestion prend vite toute votre énergie.",
  without: {
    label: "Sans MyApp",
    title: "Ce qui vous complique la vie",
    items: [
      "Vous notez vos ventes dans un cahier, sur des feuilles ou dans plusieurs fichiers séparés.",
      "Vous ne savez pas toujours ce qu'il vous reste réellement en stock.",
      "Il est difficile de distinguer clairement chiffre d'affaires, encaissements et bénéfice.",
      "Vous perdez le fil des crédits accordés à vos clients.",
      "Vous manquez d'un historique clair pour décider quels produits commander.",
    ],
  },
  with: {
    label: "Avec MyApp",
    title: "Ce que vous y gagnez",
    items: [
      "Chaque vente est enregistrée en quelques secondes, avec le total calculé automatiquement.",
      "Votre stock se met à jour à chaque vente et vous alerte quand un produit devient bas.",
      "Vous distinguez clairement vos ventes, vos encaissements, vos dépenses et votre bénéfice.",
      "Vous savez à tout moment qui vous doit combien et quels paiements ont été reçus.",
      "Vous retrouvez vos fournisseurs, vos achats et vos historiques dans un seul espace.",
    ],
  },
} as const;

export const heroContent = {
  title: {
    lead: "Gérez votre commerce.",
    highlight: "Simplement.",
  },
  description:
    "MyApp est l'assistant de gestion commerciale des commerçants sénégalais : ventes, stocks, dépenses et clients réunis dans une seule application simple, utilisable depuis votre téléphone.",
  benefits: [
    "Enregistrez vos ventes en quelques secondes",
    "Suivez votre stock en temps réel",
    "Gardez une vue claire sur vos dépenses et vos clients",
  ],
  cta: {
    label: "Commencer gratuitement",
    href: "/#inscription",
  },
  proof: {
    message: "Ventes, stocks, dépenses et clients réunis dans un seul outil.",
    labels: ["Ventes", "Stocks", "Dépenses", "Clients"],
  },
} as const;
