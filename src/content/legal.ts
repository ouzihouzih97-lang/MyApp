export type LegalBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: readonly string[] }
  | { kind: "details"; items: readonly { label: string; value: string }[] };

export type LegalSection = {
  id: string;
  title: string;
  blocks: readonly LegalBlock[];
};

export type LegalDocument = {
  slug:
    | "mentions-legales"
    | "politique-de-confidentialite"
    | "conditions-generales-de-vente";
  badge: string;
  title: string;
  description: string;
  metaDescription: string;
  updatedAt: string;
  sections: readonly LegalSection[];
};

export const legalMentions: LegalDocument = {
  slug: "mentions-legales",
  badge: "Informations légales",
  title: "Mentions légales",
  description:
    "Informations relatives à l'éditeur du site et du service MyApp, à son hébergement et aux conditions applicables aux contenus publiés.",
  metaDescription:
    "Consultez les mentions légales de MyApp : identification de l'éditeur, activité, hébergement Vercel, propriété intellectuelle et droit applicable.",
  updatedAt: "[Date de mise à jour]",
  sections: [
    {
      id: "editeur",
      title: "Éditeur du site",
      blocks: [
        {
          kind: "paragraph",
          text: "Le site vitrine et le service MyApp sont édités par :",
        },
        {
          kind: "details",
          items: [
            { label: "Dénomination ou nom", value: "[Raison sociale ou nom complet]" },
            { label: "Forme juridique", value: "[Forme juridique]" },
            { label: "Capital social", value: "[Capital social]" },
            { label: "Siège social", value: "[Adresse complète]" },
            { label: "NINEA", value: "[NINEA]" },
            { label: "RCCM", value: "[RCCM]" },
            { label: "Adresse électronique", value: "[Email de contact]" },
            { label: "Téléphone", value: "[Téléphone]" },
            {
              label: "Directeur de la publication",
              value: "[Nom et qualité du directeur de la publication]",
            },
          ],
        },
        {
          kind: "paragraph",
          text: "Le directeur de la publication est responsable de la rédaction des contenus publiés sur le site.",
        },
      ],
    },
    {
      id: "activite",
      title: "Activité",
      blocks: [
        {
          kind: "paragraph",
          text: "MyApp est un service de gestion commerciale en ligne (logiciel en tant que service, ou SaaS) destiné principalement aux commerçants et entreprises du Sénégal. Il réunit des outils de suivi des ventes, des stocks, des dépenses et bénéfices, des dettes clients et des fournisseurs, ainsi qu'un assistant d'analyse.",
        },
        {
          kind: "paragraph",
          text: "MyApp est un outil d'aide à la gestion. Il ne constitue pas un logiciel de comptabilité réglementaire et ne remplace pas les conseils d'un comptable, d'un juriste ou d'un conseiller financier.",
        },
      ],
    },
    {
      id: "hebergement",
      title: "Hébergement",
      blocks: [
        {
          kind: "paragraph",
          text: "Le site et l'application sont hébergés par :",
        },
        {
          kind: "details",
          items: [
            { label: "Hébergeur", value: "Vercel Inc." },
            {
              label: "Adresse",
              value: "440 N Barranca Ave #4133, Covina, CA 91723, États-Unis",
            },
            { label: "Site web", value: "vercel.com" },
            { label: "Contact", value: "privacy@vercel.com" },
          ],
        },
        {
          kind: "paragraph",
          text: "Les éventuels prestataires complémentaires (base de données, paiement, envoi de messages) sont décrits dans la politique de confidentialité et seront précisés avant l'ouverture commerciale du service.",
        },
      ],
    },
    {
      id: "propriete-intellectuelle",
      title: "Propriété intellectuelle",
      blocks: [
        {
          kind: "paragraph",
          text: "L'ensemble des éléments du site (textes, graphismes, logos, icônes, interfaces, code source et éléments visuels) est la propriété de [Raison sociale ou nom complet] ou de ses concédants, sauf mention contraire. Toute reproduction, représentation, adaptation ou exploitation, totale ou partielle, sans autorisation écrite préalable est interdite.",
        },
        {
          kind: "paragraph",
          text: "Les marques, noms de produits ou signes distinctifs de tiers éventuellement cités sur le site restent la propriété de leurs titulaires respectifs.",
        },
      ],
    },
    {
      id: "responsabilite",
      title: "Responsabilité et liens",
      blocks: [
        {
          kind: "paragraph",
          text: "L'éditeur s'efforce de fournir des informations à jour et exactes sur le site. Il ne peut toutefois garantir l'absence d'erreurs, d'omissions ou d'indisponibilités temporaires.",
        },
        {
          kind: "paragraph",
          text: "Les informations publiées sur le site vitrine sont fournies à titre indicatif et ne constituent pas une offre commerciale contractuelle, sauf mention expresse. Les conditions applicables aux abonnements sont définies dans les conditions générales de vente.",
        },
        {
          kind: "paragraph",
          text: "Le site peut contenir des liens vers des sites tiers. L'éditeur n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu, à leur disponibilité ou à leurs pratiques.",
        },
      ],
    },
    {
      id: "donnees-personnelles",
      title: "Données à caractère personnel",
      blocks: [
        {
          kind: "paragraph",
          text: "Les traitements de données à caractère personnel réalisés dans le cadre du site et du service sont décrits dans la politique de confidentialité, accessible depuis le pied de page du site.",
        },
        {
          kind: "paragraph",
          text: "Conformément à la loi n° 2008-12 du 25 janvier 2008 portant protection des données à caractère personnel, vous disposez de droits sur vos données, détaillés dans cette politique.",
        },
      ],
    },
    {
      id: "droit-applicable",
      title: "Droit applicable et juridiction",
      blocks: [
        {
          kind: "paragraph",
          text: "Le présent site et les présentes mentions légales sont soumis au droit sénégalais. En cas de litige, et à défaut de résolution amiable, les juridictions compétentes de Dakar seront saisies, sous réserve des règles impératives applicables aux consommateurs.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [
        {
          kind: "paragraph",
          text: "Pour toute question concernant le site ou les présentes mentions légales, vous pouvez écrire à [Email de contact] ou contacter l'éditeur à l'adresse suivante : [Adresse complète].",
        },
      ],
    },
  ],
};

export const privacyPolicy: LegalDocument = {
  slug: "politique-de-confidentialite",
  badge: "Protection des données",
  title: "Politique de confidentialité",
  description:
    "Découvrez comment MyApp collecte, utilise et protège vos données personnelles et celles enregistrées dans votre espace de gestion, conformément à la loi sénégalaise n° 2008-12.",
  metaDescription:
    "Politique de confidentialité de MyApp : données collectées, finalités, durées de conservation, sous-traitants, transferts hors du Sénégal, sécurité et droits des personnes.",
  updatedAt: "[Date de mise à jour]",
  sections: [
    {
      id: "preambule",
      title: "Préambule",
      blocks: [
        {
          kind: "paragraph",
          text: "La présente politique de confidentialité décrit la manière dont [Raison sociale ou nom complet] (« MyApp », « nous ») traite les données à caractère personnel dans le cadre de l'utilisation du site vitrine et du service de gestion commerciale MyApp.",
        },
        {
          kind: "paragraph",
          text: "Elle s'applique aux visiteurs du site, aux personnes qui créent un compte ou utilisent le service, ainsi qu'aux personnes dont les données sont enregistrées par un commerçant dans son espace MyApp.",
        },
        {
          kind: "paragraph",
          text: "MyApp applique la loi n° 2008-12 du 25 janvier 2008 portant protection des données à caractère personnel et son décret d'application n° 2008-721 du 30 juin 2008. Les traitements sont déclarés auprès de la Commission de protection des données personnelles (CDP) lorsque cette formalité est requise : [Numéro et date de déclaration CDP, ou « en cours »].",
        },
      ],
    },
    {
      id: "responsable",
      title: "Responsable du traitement",
      blocks: [
        {
          kind: "paragraph",
          text: "Le responsable du traitement des données liées au site vitrine et aux comptes utilisateurs est :",
        },
        {
          kind: "details",
          items: [
            { label: "Dénomination ou nom", value: "[Raison sociale ou nom complet]" },
            { label: "Siège social", value: "[Adresse complète]" },
            { label: "Adresse électronique", value: "[Email de contact]" },
            { label: "Téléphone", value: "[Téléphone]" },
          ],
        },
        {
          kind: "paragraph",
          text: "Lorsqu'un commerçant enregistre dans son espace MyApp des données concernant ses propres clients, fournisseurs ou collaborateurs, ce commerçant agit en qualité de responsable de traitement et MyApp intervient comme sous-traitant, sur ses instructions et pour les seuls besoins du service.",
        },
        {
          kind: "paragraph",
          text: "Les commerçants peuvent demander les informations relatives à ce traitement et aux garanties mises en place à l'adresse [Email de contact].",
        },
      ],
    },
    {
      id: "donnees-collectees",
      title: "Données collectées",
      blocks: [
        {
          kind: "paragraph",
          text: "Dans le cadre du site vitrine, MyApp peut traiter les données suivantes :",
        },
        {
          kind: "list",
          items: [
            "Données techniques de connexion générées par l'hébergement : adresse IP, type de navigateur et d'appareil, date et heure de consultation, pages demandées.",
            "Données transmises volontairement par email : nom, adresse électronique et contenu du message.",
          ],
        },
        {
          kind: "paragraph",
          text: "Dans le cadre du service MyApp, les données suivantes peuvent être traitées :",
        },
        {
          kind: "list",
          items: [
            "Données d'identification et de contact : nom, prénom, adresse électronique, numéro de téléphone et informations de connexion.",
            "Données relatives au commerce : nom du commerce, secteur d'activité, adresse, devise, paramètres et préférences.",
            "Données opérationnelles saisies dans le service : ventes, prix, stocks, dépenses, paiements, dettes clients, fournisseurs et achats.",
            "Données relatives aux clients et fournisseurs du commerçant : nom, coordonnées, historique des ventes, paiements et soldes, lorsque le commerçant choisit de les enregistrer.",
            "Données techniques d'utilisation et journaux : adresse IP, appareil, navigateur, date et heure des opérations, journaux de sécurité et d'audit.",
            "Données de paiement de l'abonnement : traitées par le prestataire de paiement [Prestataire de paiement et localisation]. MyApp ne conserve pas les numéros complets de carte bancaire.",
            "Données facultatives : informations ajoutées librement par l'utilisateur dans les champs libres ou les notes.",
          ],
        },
        {
          kind: "paragraph",
          text: "MyApp ne demande pas de données sensibles au sens de la loi n° 2008-12 (santé, opinions politiques, religieuses ou syndicales, vie sexuelle, origine raciale, sanctions). Le commerçant doit éviter d'enregistrer de telles données dans les champs libres.",
        },
      ],
    },
    {
      id: "finalites",
      title: "Finalités et bases légales",
      blocks: [
        {
          kind: "paragraph",
          text: "Les données sont traitées pour les finalités suivantes :",
        },
        {
          kind: "list",
          items: [
            "Fournir le service et exécuter les conditions générales de vente : création et gestion du compte, enregistrement des opérations, calculs, rapports et assistance. Base légale : exécution du contrat.",
            "Gérer la relation client, les demandes d'assistance et les réclamations. Base légale : exécution du contrat et intérêt légitime.",
            "Assurer la sécurité du service, prévenir la fraude et les usages abusifs, conserver les journaux techniques. Base légale : intérêt légitime et obligations légales.",
            "Respecter les obligations comptables, fiscales et légales applicables. Base légale : obligation légale.",
            "Envoyer des communications commerciales ou une lettre d'information. Base légale : consentement préalable, révocable à tout moment.",
            "Réaliser des statistiques d'utilisation agrégées ou anonymisées pour améliorer le service. Base légale : intérêt légitime.",
          ],
        },
        {
          kind: "paragraph",
          text: "Lorsque le traitement repose sur le consentement, celui-ci peut être retiré à tout moment, sans remettre en cause les traitements effectués avant ce retrait.",
        },
      ],
    },
    {
      id: "durees",
      title: "Durées de conservation",
      blocks: [
        {
          kind: "list",
          items: [
            "Données de compte et données du commerce : pendant la durée de l'abonnement, puis [Durée de conservation à préciser] après la résiliation ou la suppression du compte, sauf obligation légale contraire.",
            "Données opérationnelles du commerce : pendant la durée d'utilisation du service, puis [Durée de conservation à préciser] après la résiliation afin de permettre l'export des données.",
            "Journaux techniques et de sécurité : [Durée de conservation à préciser].",
            "Données de facturation et de paiement : [Durée de conservation à préciser], conformément aux obligations légales et fiscales.",
            "Messages reçus par email : [Durée de conservation à préciser].",
            "Données de prospection commerciale : jusqu'au retrait du consentement ou [Durée de conservation à préciser].",
          ],
        },
        {
          kind: "paragraph",
          text: "À l'expiration de ces durées, les données sont supprimées ou anonymisées de manière irréversible, sauf lorsqu'une obligation légale impose leur conservation plus longue.",
        },
      ],
    },
    {
      id: "destinataires",
      title: "Destinataires et sous-traitants",
      blocks: [
        {
          kind: "paragraph",
          text: "Les données sont accessibles aux personnes habilitées de MyApp et aux prestataires suivants, qui agissent sur instructions et présentent des garanties de confidentialité et de sécurité :",
        },
        {
          kind: "list",
          items: [
            "Hébergement du site et de l'application : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.",
            "Base de données et stockage : [Fournisseur de base de données et localisation].",
            "Paiement des abonnements : [Prestataire de paiement et localisation].",
            "Envoi d'emails transactionnels ou de notifications : [Prestataire email/SMS et localisation].",
            "Mesure d'audience : [Outil de mesure d'audience ou « aucun outil de mesure d'audience utilisé à ce jour »].",
          ],
        },
        {
          kind: "paragraph",
          text: "MyApp ne vend pas et ne loue pas les données personnelles. Les données peuvent être communiquées aux autorités judiciaires ou administratives lorsque la loi l'exige.",
        },
      ],
    },
    {
      id: "transferts",
      title: "Transferts hors du Sénégal",
      blocks: [
        {
          kind: "paragraph",
          text: "Certains prestataires, notamment Vercel Inc., sont établis en dehors du Sénégal, notamment aux États-Unis. Les données peuvent donc être transférées ou hébergées hors du territoire sénégalais.",
        },
        {
          kind: "paragraph",
          text: "Conformément aux articles 49 à 51 de la loi n° 2008-12, ces transferts sont encadrés par des garanties appropriées (mesures contractuelles, engagements de sécurité et de confidentialité) et, lorsque la loi l'exige, précédés d'une information ou d'une autorisation auprès de la CDP. [Précisions sur les garanties et formalités CDP à compléter].",
        },
        {
          kind: "paragraph",
          text: "Les données des clients enregistrées par un commerçant restent sous la responsabilité de ce commerçant, qui doit vérifier que leur traitement et leur transfert sont conformes à ses propres obligations.",
        },
      ],
    },
    {
      id: "securite",
      title: "Sécurité",
      blocks: [
        {
          kind: "paragraph",
          text: "MyApp met en œuvre des mesures techniques et organisationnelles raisonnables pour protéger les données contre l'accès non autorisé, la perte, l'altération ou la divulgation : contrôle d'accès, séparation des données entre commerces, chiffrement des échanges, sauvegardes, journalisation des opérations sensibles et limitation des accès aux personnes habilitées.",
        },
        {
          kind: "paragraph",
          text: "Malgré ces mesures, aucun système n'est totalement exempt de risque. En cas d'incident de sécurité, MyApp prend les mesures nécessaires pour limiter les conséquences et informe les personnes et autorités concernées conformément aux obligations applicables.",
        },
      ],
    },
    {
      id: "droits",
      title: "Vos droits",
      blocks: [
        {
          kind: "paragraph",
          text: "Conformément à la loi n° 2008-12, toute personne concernée dispose des droits suivants :",
        },
        {
          kind: "list",
          items: [
            "Droit d'information sur les traitements et les données traités.",
            "Droit d'accès : obtenir la confirmation que des données vous concernant sont traitées et en recevoir une copie.",
            "Droit de rectification : faire corriger des données inexactes, incomplètes ou équivoques.",
            "Droit de suppression : demander l'effacement des données lorsque leur conservation n'est plus justifiée.",
            "Droit d'opposition : vous opposer, pour des motifs légitimes, à un traitement vous concernant, et en particulier à la prospection commerciale.",
          ],
        },
        {
          kind: "paragraph",
          text: "Pour exercer ces droits, écrivez à [Email de contact] ou à [Adresse complète], en précisant votre identité et l'objet de votre demande. Une réponse vous sera adressée dans les délais prévus par la loi.",
        },
        {
          kind: "paragraph",
          text: "Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une plainte à la Commission de protection des données personnelles (CDP) : Complexe SICAP, Point E, 1er étage, Immeuble A, Avenue Cheikh Anta Diop x Canal IV, Dakar ; téléphone : +221 33 859 70 30 ; email : contact.cdp@cdp.sn ; site : cdp.sn.",
        },
        {
          kind: "paragraph",
          text: "Lorsque vos données sont enregistrées par un commerçant dans son espace MyApp, adressez votre demande à ce commerçant en priorité. MyApp l'assistera pour y répondre.",
        },
      ],
    },
    {
      id: "cookies",
      title: "Cookies et traceurs",
      blocks: [
        {
          kind: "paragraph",
          text: "Le site vitrine MyApp n'utilise pas de cookies publicitaires ni d'outils de mesure d'audience tiers à ce jour. Des cookies ou stockages techniques strictement nécessaires au fonctionnement et à la sécurité du service (par exemple, gestion de la session ou préférence de thème) peuvent être utilisés.",
        },
        {
          kind: "paragraph",
          text: "Si des outils de mesure d'audience ou des cookies non essentiels sont ajoutés, la présente politique sera mise à jour et votre consentement sera recueilli lorsque la loi l'exige.",
        },
        {
          kind: "paragraph",
          text: "Vous pouvez à tout moment configurer votre navigateur pour refuser ou supprimer les cookies, sans que cela affecte l'accès aux pages publiques du site.",
        },
      ],
    },
    {
      id: "mineurs",
      title: "Mineurs",
      blocks: [
        {
          kind: "paragraph",
          text: "Le service MyApp est destiné à des professionnels et n'est pas conçu pour les enfants. MyApp ne collecte pas sciemment de données personnelles concernant des mineurs de moins de 18 ans. Si vous constatez qu'un mineur a créé un compte, contactez-nous à [Email de contact] afin de procéder à sa suppression.",
        },
      ],
    },
    {
      id: "modifications",
      title: "Modification de la politique",
      blocks: [
        {
          kind: "paragraph",
          text: "La présente politique peut être mise à jour pour refléter l'évolution du service, des prestataires ou de la réglementation. La date de dernière mise à jour est indiquée en haut de la page. En cas de modification importante, les utilisateurs en seront informés par un moyen approprié, notamment par email ou par une notification dans le service.",
        },
      ],
    },
    {
      id: "contact",
      title: "Contact",
      blocks: [
        {
          kind: "paragraph",
          text: "Pour toute question relative à la protection de vos données personnelles, vous pouvez écrire à [Email de contact] ou par courrier à [Adresse complète].",
        },
        {
          kind: "details",
          items: [
            {
              label: "Point de contact données personnelles",
              value: "[Nom ou fonction du référent] — [Email de contact]",
            },
          ],
        },
      ],
    },
  ],
};

export const termsOfSale: LegalDocument = {
  slug: "conditions-generales-de-vente",
  badge: "Conditions commerciales",
  title: "Conditions générales de vente",
  description:
    "Conditions applicables aux abonnements au service de gestion commerciale MyApp : souscription, tarifs, paiement, rétractation, responsabilité et résiliation.",
  metaDescription:
    "Conditions générales de vente de MyApp : accès au service, offres et tarifs en FCFA, souscription, paiement, droit de rétractation, obligations et résiliation.",
  updatedAt: "[Date de mise à jour]",
  sections: [
    {
      id: "objet",
      title: "Objet",
      blocks: [
        {
          kind: "paragraph",
          text: "Les présentes conditions générales de vente (« CGV ») régissent les conditions dans lesquelles [Raison sociale ou nom complet] (« MyApp », « nous ») fournit le service MyApp, un logiciel de gestion commerciale en ligne accessible par abonnement, à ses clients (« le Client »).",
        },
        {
          kind: "paragraph",
          text: "Elles s'appliquent à compter du [Date d'entrée en vigueur des CGV] et prévalent sur tout autre document du Client, sauf dérogation écrite préalable.",
        },
        {
          kind: "paragraph",
          text: "Le service est proposé à titre professionnel aux commerçants et entreprises. Les dispositions protectrices applicables aux consommateurs, notamment en matière de rétractation, demeurent applicables lorsque le Client agit en qualité de consommateur au sens de la réglementation sénégalaise.",
        },
      ],
    },
    {
      id: "definitions",
      title: "Définitions",
      blocks: [
        {
          kind: "list",
          items: [
            "Service : l'application MyApp et les fonctionnalités accessibles en ligne, ainsi que les services associés.",
            "Compte : l'espace personnel du Client, incluant les utilisateurs autorisés et les données du commerce.",
            "Abonnement : la souscription à une offre du Service pour une durée déterminée.",
            "Client : la personne physique ou morale, professionnelle ou consommatrice, qui souscrit un Abonnement.",
            "Utilisateur : toute personne autorisée par le Client à accéder au Compte.",
            "Données du Client : les données saisies ou importées par le Client et ses Utilisateurs dans le Service.",
          ],
        },
      ],
    },
    {
      id: "acces-au-service",
      title: "Accès au service et compte",
      blocks: [
        {
          kind: "paragraph",
          text: "Le Service est accessible par internet depuis un navigateur ou un appareil compatible. Le Client et ses Utilisateurs sont responsables de la confidentialité de leurs identifiants et de toute activité réalisée depuis leur Compte.",
        },
        {
          kind: "paragraph",
          text: "Le Client s'engage à fournir des informations exactes et à les maintenir à jour. Toute utilisation non autorisée du Compte doit être signalée sans délai à [Email de contact].",
        },
        {
          kind: "paragraph",
          text: "MyApp met en œuvre les moyens raisonnables pour assurer l'accès au Service, sans garantir une disponibilité ininterrompue ni l'absence d'erreurs. Le Service peut être suspendu temporairement pour maintenance, mise à jour ou raison de sécurité.",
        },
      ],
    },
    {
      id: "offres-et-tarifs",
      title: "Offres et tarifs",
      blocks: [
        {
          kind: "paragraph",
          text: "Le Service est proposé selon plusieurs offres, dont une offre gratuite et des offres payantes, présentées sur la page Tarifs du site. Les caractéristiques et limites de chaque offre sont celles affichées au moment de la souscription.",
        },
        {
          kind: "paragraph",
          text: "Les tarifs sont exprimés en francs CFA de l'Union économique et monétaire ouest-africaine (XOF), par mois, taxes applicables le cas échéant. Les montants affichés à titre indicatif avant l'ouverture commerciale ne constituent pas une offre définitive : seuls les tarifs affichés au moment de la souscription font foi.",
        },
        {
          kind: "paragraph",
          text: "MyApp peut faire évoluer ses offres et ses tarifs. Toute modification tarifaire est notifiée au Client avant sa date d'effet et s'applique, sauf opposition de sa part, à compter du renouvellement mensuel suivant.",
        },
      ],
    },
    {
      id: "souscription-et-renouvellement",
      title: "Souscription et renouvellement",
      blocks: [
        {
          kind: "paragraph",
          text: "La souscription est réalisée en ligne via le parcours de création de compte. Le Client accepte expressément les présentes CGV avant la validation de sa souscription.",
        },
        {
          kind: "paragraph",
          text: "L'Abonnement est conclu pour une durée d'un mois, renouvelable automatiquement par périodes mensuelles successives, sauf résiliation notifiée par le Client avant la date de renouvellement.",
        },
        {
          kind: "paragraph",
          text: "L'offre gratuite ne donne lieu à aucun paiement et peut être soumise à des limitations de fonctionnalités ou de capacité indiquées sur le site.",
        },
        {
          kind: "paragraph",
          text: "Les modalités techniques de paiement et de facturation seront précisées avant l'ouverture de la souscription en ligne : [Modalités de facturation à préciser].",
        },
      ],
    },
    {
      id: "paiement",
      title: "Paiement",
      blocks: [
        {
          kind: "paragraph",
          text: "Les abonnements payants sont réglés mensuellement par les moyens de paiement proposés dans le Service : [Moyens de paiement acceptés].",
        },
        {
          kind: "paragraph",
          text: "Le paiement est dû à l'avance pour chaque période mensuelle. En cas de défaut de paiement, MyApp peut suspendre l'accès au Service après information du Client, sans supprimer ses données immédiatement.",
        },
        {
          kind: "paragraph",
          text: "Les prestataires de paiement traitent les données nécessaires au paiement conformément à leur propre politique de confidentialité. MyApp ne conserve pas les numéros complets de carte bancaire.",
        },
      ],
    },
    {
      id: "droit-de-retractation",
      title: "Droit de rétractation",
      blocks: [
        {
          kind: "paragraph",
          text: "Lorsqu'il agit en qualité de consommateur, le Client dispose d'un droit de rétractation de sept (7) jours ouvrables à compter de la conclusion du contrat, conformément à la loi n° 2008-08 du 25 janvier 2008 sur les transactions électroniques et au décret n° 2008-718 du 30 juin 2008 relatif au commerce électronique.",
        },
        {
          kind: "paragraph",
          text: "La rétractation peut être exercée par tout support durable, notamment par email à [Email de contact], sans indication de motif. Le Client doit alors cesser d'utiliser le Service.",
        },
        {
          kind: "paragraph",
          text: "Lorsque l'information relative au droit de rétractation n'a pas été communiquée dans les conditions prévues, le délai est porté à trois (3) mois.",
        },
        {
          kind: "paragraph",
          text: "Lorsque le Client a demandé expressément que le Service commence avant la fin du délai de rétractation, la partie du prix correspondant au service effectivement fourni jusqu'à la rétractation reste due. Les sommes reçues sont restituées dans les délais prévus par la loi. Les autres exceptions légales au droit de rétractation s'appliquent.",
        },
      ],
    },
    {
      id: "obligations-du-client",
      title: "Obligations du Client",
      blocks: [
        {
          kind: "list",
          items: [
            "Utiliser le Service conformément à sa destination, aux lois et règlements applicables et aux présentes CGV.",
            "Ne pas accéder ou tenter d'accéder aux données d'un autre commerce, ni perturber le fonctionnement du Service.",
            "Ne pas copier, revendre, sous-licencier, décompiler ou détourner le Service, sauf disposition légale impérative.",
            "S'assurer de l'exactitude des données saisies et disposer des droits nécessaires sur les données de ses propres clients, fournisseurs ou collaborateurs qu'il enregistre dans le Service.",
            "Informer les personnes concernées et respecter ses propres obligations en matière de protection des données personnelles.",
          ],
        },
        {
          kind: "paragraph",
          text: "Le Client reste responsable des décisions commerciales, comptables ou fiscales qu'il prend sur la base des informations fournies par le Service. MyApp est un outil d'aide à la gestion et ne remplace pas un comptable, un juriste ou un conseiller financier.",
        },
      ],
    },
    {
      id: "obligations-myapp",
      title: "Obligations de MyApp",
      blocks: [
        {
          kind: "list",
          items: [
            "Fournir le Service avec diligence et selon les caractéristiques de l'offre souscrite.",
            "Mettre en œuvre les mesures de sécurité décrites dans la politique de confidentialité.",
            "Assurer une assistance par email à [Email de contact], dans les conditions de l'offre souscrite.",
            "Conserver les données du Client selon les durées et modalités décrites dans la politique de confidentialité.",
          ],
        },
        {
          kind: "paragraph",
          text: "MyApp s'efforce d'assurer la continuité et la qualité du Service. Elle ne garantit pas une disponibilité absolue et peut interrompre temporairement le Service pour maintenance ou en cas d'événement échappant à son contrôle raisonnable.",
        },
      ],
    },
    {
      id: "donnees-et-confidentialite",
      title: "Données, confidentialité et réversibilité",
      blocks: [
        {
          kind: "paragraph",
          text: "Le Client concède à MyApp une licence non exclusive d'utilisation des Données du Client pour les seuls besoins de la fourniture du Service. Le Client demeure propriétaire de ses données.",
        },
        {
          kind: "paragraph",
          text: "Le traitement des données à caractère personnel est décrit dans la politique de confidentialité. Pour les données relatives aux clients et fournisseurs du Client, celui-ci agit en qualité de responsable de traitement et MyApp comme sous-traitant.",
        },
        {
          kind: "paragraph",
          text: "À la fin de l'Abonnement, le Client peut exporter ses données dans les formats proposés par le Service : [Formats d'export proposés]. MyApp conserve les données pendant [Durée de conservation à préciser] après la résiliation, sauf demande de suppression ou obligation légale contraire, puis les supprime ou les anonymise.",
        },
      ],
    },
    {
      id: "propriete-intellectuelle",
      title: "Propriété intellectuelle",
      blocks: [
        {
          kind: "paragraph",
          text: "MyApp et ses concédants conservent l'ensemble des droits de propriété intellectuelle sur le Service, son code, ses interfaces, ses textes, ses logos et sa documentation. Les présentes CGV ne confèrent au Client qu'un droit d'utilisation personnel, non exclusif, non cessible et limité à la durée de l'Abonnement.",
        },
        {
          kind: "paragraph",
          text: "Le Client ne peut reproduire, modifier, distribuer, revendre ou exploiter le Service en dehors des usages autorisés par les présentes CGV.",
        },
      ],
    },
    {
      id: "responsabilite",
      title: "Responsabilité",
      blocks: [
        {
          kind: "paragraph",
          text: "MyApp est responsable des dommages directs et prévisibles causés par un manquement à ses obligations, dans les limites permises par la loi. Dans la mesure autorisée par la réglementation applicable, sa responsabilité est limitée au montant des sommes effectivement versées par le Client au cours des douze (12) derniers mois précédant le fait générateur.",
        },
        {
          kind: "paragraph",
          text: "MyApp n'est pas responsable des dommages résultant d'une utilisation non conforme du Service, d'une erreur dans les données saisies par le Client, d'une perte de connexion, d'un fait d'un tiers, d'un cas de force majeure ou de la perte de données non sauvegardées par le Client.",
        },
        {
          kind: "paragraph",
          text: "Les limitations ci-dessus ne s'appliquent pas en cas de faute intentionnelle ou de dommage corporel, ni lorsque la loi applicable interdit une telle limitation.",
        },
      ],
    },
    {
      id: "force-majeure",
      title: "Force majeure",
      blocks: [
        {
          kind: "paragraph",
          text: "MyApp ne peut être tenue responsable d'un retard ou d'une inexécution résultant d'un événement échappant à son contrôle raisonnable, notamment une catastrophe naturelle, une pandémie, une panne générale d'internet ou d'électricité, une cyberattaque majeure, une décision administrative ou un conflit social. Les obligations sont suspendues pendant la durée de l'événement.",
        },
      ],
    },
    {
      id: "resiliation",
      title: "Résiliation",
      blocks: [
        {
          kind: "paragraph",
          text: "Le Client peut résilier son Abonnement à tout moment depuis son Compte ou par email à [Email de contact]. La résiliation prend effet à la fin de la période mensuelle en cours, sauf disposition légale ou commerciale plus favorable.",
        },
        {
          kind: "paragraph",
          text: "MyApp peut résilier ou suspendre l'Abonnement en cas de manquement grave du Client aux présentes CGV, de non-paiement ou d'utilisation illicite du Service, après information écrite lorsque les circonstances le permettent.",
        },
        {
          kind: "paragraph",
          text: "En cas de résiliation, le Client peut demander l'export de ses données avant la clôture de son Compte.",
        },
      ],
    },
    {
      id: "modification-cgv",
      title: "Modification des CGV",
      blocks: [
        {
          kind: "paragraph",
          text: "MyApp peut modifier les présentes CGV pour tenir compte de l'évolution du Service, des offres ou de la réglementation. Les modifications sont portées à la connaissance du Client avant leur entrée en vigueur. Le Client peut résilier son Abonnement s'il refuse les nouvelles conditions, sans préjudice des droits dont il bénéficie en qualité de consommateur.",
        },
      ],
    },
    {
      id: "droit-applicable",
      title: "Droit applicable et litiges",
      blocks: [
        {
          kind: "paragraph",
          text: "Les présentes CGV sont soumises au droit sénégalais. En cas de différend, les parties s'efforceront de trouver une solution amiable. À défaut d'accord, le litige sera porté devant les juridictions compétentes de Dakar, sous réserve des règles impératives applicables aux consommateurs.",
        },
        {
          kind: "paragraph",
          text: "Pour toute question relative aux présentes CGV, vous pouvez écrire à [Email de contact].",
        },
      ],
    },
  ],
};

export const legalDocuments = {
  mentionsLegales: legalMentions,
  privacyPolicy,
  termsOfSale,
} as const;
