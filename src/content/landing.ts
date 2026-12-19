// CONTENU TEMPORAIRE : témoignages fictifs utilisés comme emplacements.
// À remplacer par de vrais avis clients (avec leur accord) avant la mise en production.
export const featuredTestimonialContent = {
  quote:
    "Avant, je notais mes ventes sur un cahier le soir. Aujourd'hui, je sais en un coup d'œil ce que j'ai vendu dans la journée et ce qu'il me reste en stock.",
  author: {
    name: "Awa Diop",
    role: "Gérante d'une boutique de cosmétiques · Dakar",
    initials: "AD",
    tone: "indigo",
  },
  disclaimer:
    "Témoignage fictif temporaire — à remplacer par un avis client réel.",
} as const;

// CONTENU TEMPORAIRE : témoignages fictifs utilisés comme emplacements.
// À remplacer par de vrais avis clients (avec leur accord) avant la mise en production.
export const wallOfLoveContent = {
  badge: "Témoignages",
  title: {
    lead: "Ce que les commerçants disent de",
    highlight: "MyApp.",
  },
  description:
    "Des commerçants comme vous racontent comment MyApp simplifie leur gestion au quotidien.",
  testimonials: [
    {
      name: "Ibrahima Fall",
      role: "Alimentation générale · Thiès",
      initials: "IF",
      tone: "violet",
      quote:
        "Je ne perds plus le fil des crédits accordés à mes clients. Je vois tout de suite qui a payé et qui doit encore. C'est un vrai soulagement au quotidien.",
    },
    {
      name: "Fatou Sow",
      role: "Quincaillerie · Saint-Louis",
      initials: "FS",
      tone: "sky",
      quote:
        "Je sais enfin quand un article commence à manquer. Je commande au bon moment et j'évite les ruptures comme les surplus.",
    },
    {
      name: "Mamadou Ba",
      role: "Boutique de téléphones · Touba",
      initials: "MB",
      tone: "emerald",
      quote:
        "Enregistrer une vente prend quelques secondes, même quand il y a du monde en boutique. Le total de la journée est déjà prêt.",
    },
    {
      name: "Aminata Ndiaye",
      role: "Prêt-à-porter · Rufisque",
      initials: "AN",
      tone: "indigo",
      quote:
        "Je gère mes ventes et mes petits crédits depuis mon téléphone. J'ai arrêté de recopier des chiffres le soir.",
    },
    {
      name: "Cheikh Gueye",
      role: "Grossiste en produits alimentaires · Kaolack",
      initials: "CG",
      tone: "violet",
      quote:
        "Pour la première fois, je vois clairement mon chiffre d'affaires et mon bénéfice. Ça m'aide à décider quels produits commander en priorité.",
    },
    {
      name: "Sokhna Diagne",
      role: "Boutique de cosmétiques naturels · Mbour",
      initials: "SD",
      tone: "emerald",
      quote:
        "Mes clients me demandent souvent s'il reste un produit : je vérifie en un instant, sans fouiller dans les cartons.",
    },
  ],
  disclaimer:
    "Témoignages fictifs temporaires — contenu de démonstration à remplacer par de vrais avis clients.",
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
        "MyApp est une application de gestion commerciale conçue pour les commerçants sénégalais. Elle réunit vos ventes, votre stock, vos clients et vos rapports dans un seul outil simple, utilisable depuis votre téléphone.",
    },
    {
      id: "public",
      question: "À qui s'adresse MyApp ?",
      answer:
        "MyApp s'adapte à de nombreux commerces : boutiques, alimentations, cosmétiques, quincailleries ou encore vente de produits en gros ou au détail. Vous configurez vos produits, vos catégories et vos unités de mesure selon votre activité.",
    },
    {
      id: "competences",
      question: "Ai-je besoin de compétences techniques ?",
      answer:
        "Non. MyApp est pensée pour être utilisée directement au comptoir ou en boutique, sur un téléphone. Enregistrer une vente, consulter votre stock ou retrouver un client se fait en quelques gestes simples, sans formation compliquée.",
    },
    {
      id: "suivi",
      question: "Que puis-je suivre avec MyApp ?",
      answer:
        "Vous enregistrez vos ventes et vos encaissements, votre stock se met à jour automatiquement, vous savez qui vous doit combien et vous consultez votre chiffre d'affaires et votre bénéfice dans des rapports clairs.",
    },
    {
      id: "prix",
      question: "Combien coûte MyApp ?",
      answer:
        "MyApp fonctionne avec un paiement unique et un accès à vie, sans abonnement ni frais mensuels. Les formules disponibles et leurs montants en FCFA sont présentés dans la section Tarifs.",
    },
    {
      id: "demarrage",
      question: "Comment commencer ?",
      answer:
        "Créez votre espace, ajoutez vos produits et vos prix, puis enregistrez votre première vente. Tout se passe depuis votre téléphone, et vous pouvez commencer à suivre votre activité dès le premier jour.",
    },
  ],
} as const;

// CONTENU TEMPORAIRE : tarifs, prix barrés et listes de fonctionnalités provisoires.
// À remplacer par l'offre commerciale réelle (montants en FCFA) avant la mise en production.
export const pricingContent = {
  badge: "Offre de lancement",
  title: {
    lead: "Gagnez en liberté, sans",
    highlight: "abonnement.",
  },
  description:
    "Un paiement unique pour utiliser MyApp à vie. Pas de frais mensuels, pas de renouvellement : vous gardez le contrôle de votre budget.",
  plans: [
    {
      name: "Essentiel",
      badge: null,
      tagline: "Pour organiser votre commerce au quotidien.",
      priceBefore: 24900,
      priceAfter: 14900,
      priceNote: "Paiement unique",
      features: [
        "Enregistrement des ventes en quelques secondes",
        "Suivi du stock à jour automatiquement",
        "Gestion des crédits accordés à vos clients",
        "Tableau de bord clair de votre activité",
      ],
      cta: {
        label: "Choisir Essentiel",
        href: "/#inscription",
      },
      highlighted: false,
    },
    {
      name: "Pro",
      badge: "Le plus avantageux",
      tagline: "Pour piloter votre commerce avec des outils complets.",
      priceBefore: 39900,
      priceAfter: 24900,
      priceNote: "Paiement unique",
      features: [
        "Tout ce que contient l'offre Essentiel",
        "Chiffre d'affaires et bénéfice détaillés",
        "Alertes lorsque votre stock devient bas",
        "Catégories et unités de mesure personnalisables",
        "Sauvegarde sécurisée de vos données",
        "Mises à jour incluses à vie",
      ],
      cta: {
        label: "Choisir Pro",
        href: "/#inscription",
      },
      highlighted: true,
    },
  ],
  note: "Accès à vie — sans abonnement",
  reassurance: "Un paiement unique, pas de frais cachés",
} as const;

// CONTENU TEMPORAIRE : histoire fictive utilisée comme emplacement.
// À remplacer par l'histoire réelle du fondateur avant la mise en production.
export const storyContent = {
  title: {
    lead: "L'histoire derrière",
    highlight: "MyApp.",
  },
  founder: {
    name: "Moussa Ndiaye",
    role: "Fondateur de MyApp",
    initials: "MN",
  },
  paragraphs: [
    "J'ai grandi entre les cartons de marchandises et les cahiers de comptes de la boutique familiale, à Dakar. Pendant des années, j'ai vu mes parents gérer leurs ventes avec un cahier, une calculatrice et beaucoup de mémoire.",
    "Les erreurs étaient inévitables : un crédit oublié, une rupture de stock remarquée trop tard, des soirées entières passées à recopier les ventes de la journée. Quand j'ai voulu les aider avec un tableur, l'outil était trop compliqué à utiliser sur un téléphone, au moment de servir un client.",
    "J'ai donc construit MyApp : une application simple, pensée pour les commerçants sénégalais, qui enregistre chaque vente en quelques secondes, met le stock à jour et montre clairement où en est le commerce. C'est ce même outil que je mets aujourd'hui entre les mains des commerçants.",
  ],
} as const;

export const demoContent = {
  badge: "Démo vidéo",
  title: {
    lead: "Découvrez MyApp en",
    highlight: "3 minutes.",
  },
  description:
    "Une visite guidée simple pour voir comment enregistrer une vente, suivre votre stock et piloter votre commerce.",
  placeholder: {
    title: "Vidéo de démonstration en préparation",
    description: "Elle sera disponible ici très bientôt.",
  },
} as const;

export const solutionContent = {
  title: {
    lead: "Votre solution expliquée en toute",
    highlight: "simplicité.",
  },
  description:
    "Trois étapes suffisent pour passer d'une gestion sur cahier à un commerce bien organisé avec MyApp.",
  steps: [
    {
      title: "Créez votre espace",
      description:
        "Choisissez votre type de commerce, puis ajoutez vos produits, vos prix et vos unités de mesure en quelques minutes.",
    },
    {
      title: "Vendez et encaissez",
      description:
        "Enregistrez chaque vente en quelques secondes. Le stock et les totaux de la journée se mettent à jour automatiquement.",
    },
    {
      title: "Gardez le contrôle",
      description:
        "Suivez votre stock, vos crédits clients et votre chiffre d'affaires dans des rapports clairs, depuis votre téléphone.",
    },
  ],
  cta: {
    label: "Commencer gratuitement",
    href: "/#inscription",
  },
  reassurance: "Aucune expérience technique requise",
} as const;

export const problemContent = {
  title: {
    lead: "Gérer votre commerce ne devrait pas être",
    highlight: "un casse-tête.",
  },
  description:
    "Entre les ventes à noter, le stock à surveiller et les clients à suivre, la gestion prend vite toute votre énergie.",
  without: {
    label: "Sans MyApp",
    title: "Ce qui vous complique la vie",
    items: [
      "Vous calculez vos ventes de tête ou sur un cahier, avec des erreurs et des oublis.",
      "Vous ne savez pas toujours ce qu'il vous reste en stock.",
      "Vous perdez le fil des crédits accordés à vos clients.",
      "Vous ne savez pas vraiment si votre commerce gagne de l'argent ce mois-ci.",
      "Vous ressaisissez vos ventes le soir, sur un cahier ou un tableur.",
    ],
  },
  with: {
    label: "Avec MyApp",
    title: "Ce que vous y gagnez",
    items: [
      "Chaque vente est enregistrée en quelques secondes, avec un total calculé automatiquement.",
      "Votre stock se met à jour à chaque vente : vous voyez ce qu'il reste d'un coup d'œil.",
      "Vous savez à tout moment qui vous doit combien et ce qui a déjà été réglé.",
      "Vous suivez votre chiffre d'affaires et votre bénéfice dans des rapports clairs.",
      "Votre activité est à jour en continu, sans ressaisie ni double travail.",
    ],
  },
} as const;

export const heroContent = {
  title: {
    lead: "Gérez votre commerce avec",
    highlight: "simplicité.",
  },
  description:
    "MyApp réunit vos ventes, votre stock et vos clients dans une seule application simple, pensée pour les commerçants sénégalais.",
  benefits: [
    "Encaissez vos ventes rapidement",
    "Suivez votre stock en temps réel",
    "Sachez où en est votre commerce",
  ],
  cta: {
    label: "Commencer gratuitement",
    href: "/#inscription",
  },
  proof: {
    message:
      "Rejoignez les commerçants qui simplifient leur gestion avec MyApp.",
    avatars: [
      {
        initials: "AD",
        className:
          "bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300",
      },
      {
        initials: "FS",
        className:
          "bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300",
      },
      {
        initials: "MB",
        className:
          "bg-sky-100 text-sky-700 dark:bg-sky-500/20 dark:text-sky-300",
      },
      {
        initials: "ND",
        className:
          "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300",
      },
    ],
  },
} as const;
