# MyApp — Document de référence produit et métier

> **Version :** 1.0  
> **Statut :** document de cadrage initial — vivant, à faire évoluer avec les décisions du propriétaire du projet.  
> **Marché prioritaire :** Sénégal.  
> **Nom du produit :** MyApp.

---

## 0. Instructions à l'agent de développement

Ce fichier est la référence produit et métier de MyApp. Avant toute tâche liée à MyApp, lis ce document ainsi que le fichier `AGENTS.md` situé à la racine du projet.

Règles obligatoires :

1. Utilise ce document pour comprendre la vision, les utilisateurs, les objectifs et les règles métier de MyApp.
2. Respecte les directives techniques et de développement de `AGENTS.md`.
3. Ne considère pas qu'une fonctionnalité décrite ici est déjà développée. Ce document décrit le produit attendu, pas l'état réel du code.
4. Analyse toujours le dépôt et les fonctionnalités réellement présentes avant de modifier le code.
5. Ne crée pas de fonctionnalités, de règles commerciales, de tarifs, d'intégrations ou de promesses qui ne sont pas définis ici ou validés par le propriétaire.
6. Lorsqu'une information est manquante, signale-la clairement et propose une hypothèse raisonnable. N'introduis pas cette hypothèse comme une décision définitive sans validation.
7. Ne développe que le module ou la tâche explicitement demandés. Ne commence pas spontanément les modules suivants.
8. Préserve la compatibilité avec les modules déjà réalisés et validés.
9. Toute opération financière ou de stock doit préserver l'intégrité des données. Les opérations liées doivent être atomiques lorsque cela est nécessaire.
10. N'utilise jamais de faux témoignages, de faux clients, de faux avis ou de faux résultats comme s'il s'agissait de données réelles.

En cas de contradiction entre ce document et une instruction récente explicite du propriétaire, signale la contradiction et demande quelle règle doit prévaloir avant une modification importante.

---

# 1. Présentation générale de MyApp

## 1.1 Nom

Le nom du produit est **MyApp**.

Le nom est retenu par le propriétaire du projet. Le slogan, l'identité visuelle définitive, le logo, le nom de domaine et la disponibilité juridique de la marque restent à définir ou à vérifier.

## 1.2 Nature du produit

MyApp est un **SaaS de gestion commerciale universel, modulaire et personnalisable**, destiné principalement aux petits et moyens commerces, boutiques, magasins, détaillants, grossistes et distributeurs au Sénégal.

Le produit doit permettre à un commerçant de gérer les principales opérations de son activité depuis une seule plateforme :

- enregistrer ses ventes ;
- gérer ses produits et ses stocks ;
- suivre ses dépenses et comprendre ses bénéfices ;
- suivre les crédits accordés aux clients et les remboursements ;
- organiser ses fournisseurs et ses approvisionnements ;
- consulter des analyses et recevoir des recommandations utiles.

MyApp doit être accessible aux commerçants qui ne possèdent pas de connaissances informatiques ou comptables avancées, tout en restant suffisamment complet pour accompagner des activités qui se développent.

## 1.3 Vision

Devenir un outil de gestion quotidien auquel les commerçants peuvent faire confiance pour mieux organiser leur activité, connaître leur situation commerciale et prendre de meilleures décisions.

À long terme, MyApp doit pouvoir accompagner plusieurs catégories de commerces et évoluer avec les besoins des utilisateurs, sans devoir reconstruire la plateforme pour chaque métier.

## 1.4 Mission

Rendre la gestion commerciale plus simple, plus claire et plus accessible en réunissant dans un même outil les opérations essentielles d'un commerce.

## 1.5 Positionnement

MyApp ne doit pas être présenté uniquement comme un logiciel de caisse ou un simple gestionnaire de stock.

Son positionnement est celui d'un **assistant de gestion commerciale** qui aide le commerçant à comprendre et piloter son activité.

Promesse de travail (formulation provisoire) :

> Gérez votre commerce simplement : vos ventes, vos stocks, vos dépenses et vos clients au même endroit.

Cette formulation est une base de travail. Elle pourra être améliorée après les entretiens avec des commerçants et les tests du produit.

---

# 2. Problèmes que MyApp cherche à résoudre

Les problèmes ci-dessous constituent les hypothèses de départ du projet. Ils doivent être confirmés et hiérarchisés en échangeant avec de vrais commerçants.

## 2.1 Gestion manuelle ou dispersée

Certains commerçants utilisent des cahiers, des feuilles, des calculatrices, des fichiers ou plusieurs outils séparés pour suivre leur activité.

Conséquences possibles :

- informations difficiles à retrouver ;
- erreurs de calcul ou de saisie ;
- perte d'historique ;
- difficulté à connaître les résultats d'une journée ou d'une période ;
- dépendance à une seule personne qui détient les informations.

## 2.2 Manque de visibilité sur les ventes

Le commerçant peut avoir du mal à connaître précisément :

- le montant total des ventes ;
- les montants réellement encaissés ;
- les ventes payées, partiellement payées ou non réglées ;
- les produits les plus vendus ;
- les périodes les plus actives ;
- l'évolution de son activité.

## 2.3 Mauvaise visibilité sur le stock

Les difficultés possibles comprennent :

- ne pas connaître la quantité réellement disponible ;
- découvrir trop tard une rupture de stock ;
- acheter trop de produits qui se vendent peu ;
- oublier les produits proches de leur date de péremption ;
- ne pas connaître les mouvements et corrections de stock.

## 2.4 Difficulté à comprendre les dépenses et les bénéfices

Le chiffre d'affaires n'est pas le bénéfice. Un commerçant peut vendre beaucoup sans savoir ce qu'il lui reste réellement après le coût des marchandises et les dépenses de fonctionnement.

MyApp doit aider à distinguer clairement :

- les ventes réalisées ;
- les sommes encaissées ;
- les montants encore dus par les clients ;
- le coût des marchandises vendues ;
- les dépenses de fonctionnement ;
- la marge et le résultat estimé ;
- les mouvements de trésorerie.

## 2.5 Suivi difficile des crédits clients

Certains commerces accordent des crédits ou acceptent des paiements différés. Le suivi manuel peut entraîner des oublis, des désaccords ou des difficultés à retrouver l'historique des remboursements.

## 2.6 Organisation des fournisseurs et des achats

Le commerçant peut manquer d'un historique centralisé de ses fournisseurs, de ses achats, des prix d'achat, des livraisons et des montants restant à payer.

## 2.7 Difficulté à prendre des décisions

Sans historique fiable, il est difficile de répondre à des questions simples :

- Quels produits se vendent le mieux ?
- Quels produits doivent être réapprovisionnés ?
- Quelles dépenses augmentent ?
- Quels clients ont encore un solde à payer ?
- Le commerce progresse-t-il ?

MyApp doit transformer les données enregistrées en informations faciles à comprendre, sans prétendre remplacer un comptable ou un conseiller professionnel.

---

# 3. Marché et clientèle cible

## 3.1 Marché prioritaire

Le marché de lancement visé est le Sénégal.

Les habitudes, les moyens de paiement, les contraintes de connexion, les besoins linguistiques et les pratiques commerciales locales doivent être pris en compte dans la conception du produit.

Le déploiement dans d'autres pays africains ou à l'international pourra être envisagé ultérieurement. Il ne doit pas compliquer inutilement la première version.

## 3.2 Clientèle cible

MyApp doit être conçu pour s'adapter notamment aux catégories suivantes :

1. Boutiques de quartier et commerces d'alimentation générale.
2. Magasins de vêtements et de chaussures.
3. Boutiques de cosmétiques et parfumeries.
4. Quincailleries et commerces de matériaux de construction.
5. Grossistes et distributeurs.
6. Épiceries, détaillants et magasins spécialisés.
7. Autres commerces de vente de produits pouvant utiliser les fonctions communes de gestion.

Cette liste n'est pas exhaustive. Le système doit pouvoir accueillir de nouvelles catégories sans refonte complète.

MyApp vise principalement les commerces qui vendent des produits. La prise en charge avancée des entreprises de services, de la production, de la restauration ou d'autres activités particulières devra faire l'objet d'une étude et d'une validation spécifiques.

## 3.3 Profils d'utilisateurs

Selon la taille du commerce, un compte pourra être utilisé par plusieurs personnes autorisées.

Profils à prévoir dans la conception :

- **Propriétaire / administrateur :** configure le commerce, gère les accès et consulte l'ensemble des données autorisées.
- **Responsable / manager :** supervise les opérations selon les permissions accordées.
- **Vendeur / caissier :** enregistre les ventes et consulte les informations nécessaires à son travail.
- **Gestionnaire de stock :** gère les produits et les mouvements de stock selon ses permissions.
- **Comptable / consultation :** consulte les rapports et les données autorisées sans nécessairement pouvoir les modifier.

Ces rôles constituent une proposition de base. Leur détail et leur disponibilité par abonnement restent à valider.

## 3.4 Besoins communs des utilisateurs

Quel que soit le secteur d'activité, chaque commerçant doit pouvoir :

- configurer les informations de son commerce ;
- créer et organiser son catalogue de produits ;
- enregistrer ses ventes ;
- retrouver ses opérations ;
- consulter des indicateurs compréhensibles ;
- gérer ses clients et fournisseurs ;
- contrôler les accès des membres de son équipe si cette fonction est activée.

---

# 4. Principe central : une plateforme, plusieurs métiers

## 4.1 Architecture fonctionnelle générale

MyApp doit être conçu autour de trois niveaux complémentaires.

### Niveau 1 — Noyau commun

Les fonctions utiles à la majorité des commerces :

- commerce et paramètres ;
- utilisateurs et permissions ;
- catalogue de produits ;
- catégories ;
- ventes ;
- clients ;
- fournisseurs ;
- mouvements de stock ;
- dépenses ;
- rapports ;
- historique des opérations.

### Niveau 2 — Adaptation par métier

Lors de la création de son commerce, l'utilisateur choisit son secteur d'activité. MyApp lui propose une configuration adaptée : champs, catégories, unités, options et modules pertinents.

Exemples :

- alimentation : gestion possible des dates de péremption et des unités de poids ou de volume ;
- vêtements : tailles, couleurs, modèles et variantes ;
- cosmétiques : marques, références, formats et, selon le besoin, dates de péremption ;
- quincaillerie : unités, longueurs, poids, lots ou ventes en différentes quantités ;
- grossiste : tarifs par quantité, conditionnements et clients professionnels.

Ces exemples décrivent les besoins possibles. Ils ne signifient pas que toutes ces fonctions sont déjà implémentées.

### Niveau 3 — Assistant intelligent

Une couche d'analyse pourra exploiter les données du commerce pour présenter :

- des résumés ;
- des tendances ;
- des alertes ;
- des suggestions de réapprovisionnement ;
- des anomalies à vérifier ;
- des recommandations compréhensibles.

L'assistant ne doit jamais inventer de chiffres ni présenter une supposition comme un fait.

## 4.2 Personnalisation par le commerçant

Le commerçant doit pouvoir personnaliser son espace dans des limites simples et contrôlées.

Personnalisations envisagées :

- créer, renommer et organiser ses catégories ;
- ajouter des champs personnalisés à certaines fiches ;
- définir ses unités de mesure ;
- créer des attributs ou variantes de produits ;
- activer ou désactiver certains modules disponibles ;
- configurer des seuils d'alerte ;
- adapter certaines listes à son activité.

La personnalisation ne doit pas permettre de casser les règles fondamentales du système, les calculs financiers ou les relations entre les données.

## 4.3 Configuration initiale

Lors de la création d'un commerce, le parcours devra recueillir progressivement les informations nécessaires :

- nom du commerce ;
- secteur d'activité ;
- coordonnées utiles ;
- devise ;
- préférences de fonctionnement ;
- modules ou options pertinents.

Le parcours doit rester court et compréhensible. Il ne faut pas demander toutes les informations avancées dès la première connexion.

---

# 5. Les six modules principaux

Les six modules constituent le périmètre fonctionnel de référence de MyApp. Ils doivent être développés progressivement, un par un, puis intégrés entre eux.

## MODULE 01 — Gestion des ventes

### Objectif

Permettre au commerçant d'enregistrer rapidement ses ventes, de suivre les recettes et de générer un reçu.

### Fonctionnalités attendues

- créer une nouvelle vente ;
- rechercher et sélectionner des produits ;
- ajouter plusieurs produits à une même vente ;
- indiquer les quantités ;
- prendre en compte les prix applicables ;
- calculer automatiquement les sous-totaux et le total ;
- appliquer une remise si cette possibilité est autorisée ;
- associer un client, lorsque cela est utile ;
- enregistrer le mode de paiement ;
- enregistrer les paiements complets ou partiels ;
- identifier le montant restant à payer ;
- conserver un historique consultable ;
- filtrer les ventes par date, statut ou autres critères utiles ;
- consulter les résultats journaliers et par période ;
- générer un reçu imprimable ou partageable.

### Modes de paiement

Le modèle de données doit pouvoir représenter plusieurs moyens de paiement configurables, par exemple :

- espèces ;
- paiement mobile ;
- virement ;
- carte ;
- autre moyen défini par le commerce.

Les intégrations directes avec Wave, Orange Money ou d'autres prestataires ne sont pas considérées comme acquises. Elles nécessiteront une étude technique, commerciale et réglementaire distincte.

### Règles métier importantes

- Une vente doit appartenir à un commerce précis.
- Une vente peut contenir plusieurs lignes de produits.
- Le total doit être calculé de manière fiable côté serveur.
- Le montant payé et le montant restant dû doivent être distincts.
- Une vente ne doit pas être supprimée silencieusement lorsqu'elle a un impact financier ou sur le stock. Prévoir une annulation ou une opération corrective traçable.
- Les modifications, annulations et remboursements doivent préserver l'historique.
- Une vente validée doit communiquer avec le module de stock lorsque celui-ci est activé et intégré.
- Une vente non totalement réglée doit pouvoir alimenter le suivi des dettes clients après activation de la fonction correspondante.

### Résultat attendu

Le commerçant sait ce qu'il a vendu, à quel prix, ce qu'il a encaissé et ce qui reste éventuellement à recevoir.

---

## MODULE 02 — Gestion des stocks

### Objectif

Permettre au commerçant de connaître les produits disponibles, les quantités et les mouvements de stock.

### Fonctionnalités attendues

- créer et modifier des fiches produits ;
- organiser les produits par catégories ;
- définir les références et codes produits si nécessaire ;
- définir les prix d'achat et de vente ;
- définir les unités de mesure ;
- enregistrer les quantités disponibles ;
- définir un seuil d'alerte ;
- afficher les produits en stock faible ;
- retrouver l'historique des mouvements ;
- enregistrer les entrées et sorties ;
- effectuer des corrections de stock justifiées ;
- gérer les pertes ou produits endommagés ;
- prévoir les variantes (taille, couleur, format, etc.) ;
- prendre en charge les lots ou dates de péremption lorsque l'activité l'exige.

### Exemples d'adaptation par métier

- vêtements : tailles, couleurs et variantes ;
- alimentation : unités de poids, volume et dates de péremption si nécessaire ;
- cosmétiques : marques, formats et références ;
- quincaillerie : unités diverses et conditionnements ;
- grossistes : lots, cartons, paquets et tarifs selon les quantités.

### Règles métier importantes

- Une quantité en stock doit être traçable à partir de mouvements.
- Une vente validée diminue le stock des produits suivis en stock.
- Une réception d'achat augmente le stock.
- Un retour accepté peut augmenter le stock selon l'état du produit et la règle choisie.
- Une perte ou une correction doit laisser une trace avec son motif et son auteur.
- Le système doit définir clairement si les stocks négatifs sont interdits ou autorisés par configuration. La règle initiale doit être décidée avant mise en production.
- Les opérations concurrentes ne doivent pas produire des quantités incohérentes.

### Résultat attendu

Le commerçant peut vérifier les quantités disponibles, repérer les ruptures et comprendre pourquoi le stock a changé.

---

## MODULE 03 — Gestion des dépenses et bénéfices

### Objectif

Aider le commerçant à suivre ses dépenses et à comprendre la rentabilité de son activité.

### Fonctionnalités attendues

- enregistrer une dépense ;
- choisir une catégorie de dépense ;
- saisir un montant, une date et une description ;
- associer un justificatif si nécessaire ;
- distinguer les dépenses ponctuelles et récurrentes si cette fonction est retenue ;
- consulter les dépenses par période et catégorie ;
- suivre le coût d'achat des produits ;
- consulter le chiffre d'affaires ;
- estimer la marge et le bénéfice ;
- consulter des rapports simples et compréhensibles.

### Règles financières essentielles

MyApp ne doit jamais confondre les notions suivantes :

- **Chiffre d'affaires :** valeur des ventes prises en compte sur une période, selon la méthode de calcul définie.
- **Encaissements :** sommes effectivement reçues.
- **Créances clients :** sommes restant dues par les clients.
- **Coût des marchandises vendues :** coût d'achat des produits effectivement vendus.
- **Dépenses de fonctionnement :** charges liées au fonctionnement du commerce.
- **Marge brute :** différence entre les ventes nettes et le coût des marchandises vendues.
- **Résultat estimé :** marge brute diminuée des dépenses de fonctionnement prises en compte.
- **Trésorerie :** mouvements d'argent réellement encaissés et décaissés.

Le montant total des achats de stock ne doit pas être automatiquement traité comme une dépense entièrement consommée pour calculer le bénéfice : les marchandises encore en stock n'ont pas toutes été vendues.

Les méthodes détaillées de calcul, les taxes, les amortissements et les obligations comptables ou fiscales devront être validés avec un professionnel compétent avant de présenter MyApp comme un outil de comptabilité réglementaire.

### Résultat attendu

Le commerçant comprend mieux ses recettes, ses dépenses, ses marges et les sommes réellement disponibles.

---

## MODULE 04 — Gestion des dettes clients

### Objectif

Permettre au commerçant de suivre les ventes à crédit, les paiements partiels, les remboursements et les soldes dus.

### Fonctionnalités attendues

- créer ou sélectionner une fiche client ;
- associer une dette à une vente ou à une opération autorisée ;
- enregistrer le montant initial dû ;
- enregistrer un paiement total ou partiel ;
- consulter le solde restant ;
- afficher l'historique des paiements ;
- consulter les dettes par client ;
- repérer les retards selon les échéances configurées ;
- enregistrer des notes utiles ;
- produire un relevé ou reçu de paiement ;
- prévoir des rappels au client, sous réserve du canal et du consentement appropriés.

### Règles métier importantes

- Chaque dette doit appartenir au commerce concerné.
- Chaque remboursement doit être enregistré comme une opération distincte.
- Le solde doit être calculé à partir du montant dû et des paiements enregistrés.
- Un paiement ne doit pas être comptabilisé deux fois.
- L'historique ne doit pas être effacé silencieusement.
- Les rappels ne doivent pas être envoyés sans configuration et autorisation appropriées.

### Résultat attendu

Le commerçant sait quels clients ont un solde, combien ils doivent et quels paiements ont déjà été effectués.

---

## MODULE 05 — Gestion des fournisseurs

### Objectif

Centraliser les informations des fournisseurs, les achats et les approvisionnements.

### Fonctionnalités attendues

- créer une fiche fournisseur ;
- enregistrer ses coordonnées et informations utiles ;
- associer des produits à un fournisseur lorsque nécessaire ;
- enregistrer une commande ou un achat ;
- préciser les produits, quantités et prix d'achat ;
- suivre les commandes en attente, reçues ou partiellement reçues ;
- enregistrer les réceptions ;
- mettre à jour les stocks à partir des réceptions ;
- conserver l'historique des achats ;
- suivre les montants payés et éventuellement les montants dus au fournisseur ;
- consulter les prix et les historiques d'approvisionnement.

### Règles métier importantes

- Une commande fournisseur n'augmente pas nécessairement le stock avant réception.
- Le stock doit être mis à jour au moment de la réception effective, selon la règle retenue.
- Les paiements au fournisseur doivent être distingués de la réception des marchandises.
- Les achats de marchandises doivent être reliés au stock et au calcul du coût des produits.
- Les corrections et réceptions doivent être historisées.

### Résultat attendu

Le commerçant connaît ses fournisseurs, ses achats, les marchandises reçues et les éventuels montants restant à payer.

---

## MODULE 06 — Assistant intelligent

### Objectif

Exploiter les données disponibles dans MyApp pour aider le commerçant à comprendre son activité et prendre des décisions plus éclairées.

### Fonctionnalités envisagées

- résumer les ventes de la journée ou d'une période ;
- signaler des produits souvent vendus ;
- repérer les produits en stock faible ;
- présenter les tendances à partir de l'historique disponible ;
- signaler une hausse inhabituelle de certaines dépenses ;
- repérer les créances en retard ;
- suggérer des vérifications ou des actions ;
- expliquer les indicateurs dans un langage simple ;
- répondre à des questions sur les données du commerce lorsque les informations nécessaires existent.

### Exemples de recommandations possibles

- « Le stock de ce produit est inférieur au seuil que vous avez défini. Pensez à vérifier votre prochain approvisionnement. »
- « Les ventes de cette catégorie sont plus élevées que lors de la période précédente comparable. »
- « Plusieurs paiements clients sont toujours en attente. Consultez la liste des soldes. »
- « Cette catégorie de dépenses a augmenté sur la période sélectionnée. Vérifiez les opérations enregistrées. »

Ces exemples ne doivent être affichés que si les données réelles du commerce les justifient.

### Règles de fiabilité

- Ne jamais inventer des ventes, des stocks, des dépenses ou des clients.
- Ne jamais fabriquer une prévision sans historique suffisant.
- Distinguer clairement les faits, les estimations et les recommandations.
- Expliquer, lorsque c'est possible, quelles données ont conduit à une recommandation.
- Signaler lorsque les données sont insuffisantes ou incomplètes.
- Ne pas modifier les ventes, les stocks, les prix ou les paiements de manière autonome.
- Demander une confirmation avant toute action qui modifie les données.
- Protéger strictement les données d'un commerce contre tout accès par un autre commerce.

L'assistant doit rester un outil d'aide à la décision. Il ne remplace pas un comptable, un juriste, un conseiller financier ou le jugement du commerçant.

### Résultat attendu

Le commerçant reçoit des explications et des conseils compréhensibles fondés sur les données disponibles de son propre commerce.

---

# 6. Relations et cohérence entre les modules

Les modules ne doivent pas fonctionner comme six applications indépendantes. Ils doivent partager des données communes et échanger des événements de manière cohérente.

Exemples de relations :

1. Une vente utilise les produits du catalogue.
2. Une vente validée diminue le stock suivi.
3. Une vente partiellement payée peut créer ou mettre à jour un solde client.
4. Un remboursement client réduit le solde restant dû et constitue un encaissement.
5. Une commande fournisseur décrit un achat prévu.
6. La réception des marchandises augmente le stock.
7. Les coûts d'achat contribuent au calcul du coût des marchandises vendues.
8. Une dépense de fonctionnement alimente les rapports financiers.
9. L'assistant intelligent lit les données autorisées des modules pour produire des analyses.

Toutes les opérations connectées doivent préserver la cohérence. Par exemple, la validation d'une vente et la diminution du stock associé ne doivent pas aboutir à un état partiellement enregistré en cas d'erreur.

---

# 7. Expérience utilisateur et interface

## 7.1 Principes de conception

MyApp doit présenter une interface :

- moderne ;
- professionnelle ;
- claire ;
- épurée ;
- cohérente ;
- facile à apprendre ;
- adaptée aux petits écrans.

La simplicité ne signifie pas supprimer les possibilités avancées. Elle consiste à présenter les bonnes informations au bon moment et à éviter de surcharger l'utilisateur.

## 7.2 Mobile-first

Le smartphone est un support prioritaire pour le marché visé.

Les pages, tableaux, formulaires, menus, fenêtres de dialogue, graphiques et opérations de vente doivent être testés sur des écrans mobiles.

L'application doit aussi rester confortable sur tablette et ordinateur.

## 7.3 Accessibilité et langage

- Le français est la langue initiale de l'interface.
- Les textes doivent être simples et compréhensibles.
- Les libellés doivent employer le vocabulaire habituel des commerçants.
- Une prise en charge du wolof pourra être étudiée ultérieurement.
- Les montants doivent être lisibles et afficher clairement la devise.
- Les erreurs doivent expliquer comment corriger le problème.

## 7.4 Connexion et performance

Le produit doit tenir compte des connexions mobiles parfois instables et des appareils modestes.

Priorités :

- pages légères ;
- chargement raisonnable ;
- requêtes efficaces ;
- états de chargement explicites ;
- gestion correcte des erreurs réseau ;
- protection contre la perte ou la duplication des opérations.

Une expérience hors ligne ou la synchronisation différée peut être envisagée, mais elle ne doit pas être promise ou développée sans conception spécifique, notamment pour les ventes, les paiements et les stocks.

## 7.5 Composants et cohérence visuelle

Conformément aux directives du projet :

- utiliser les composants Shadcn UI déjà disponibles dans `@/components/ui` ;
- utiliser `lucide-react` pour les icônes React ;
- utiliser les conventions et tokens de design déjà présents ;
- ne pas introduire une autre bibliothèque de composants ou d'icônes sans autorisation ;
- réutiliser les composants existants au lieu de les recréer.

Les règles techniques détaillées se trouvent dans `AGENTS.md`.

---

# 8. Landing page et présentation commerciale

La landing page doit expliquer rapidement à qui s'adresse MyApp, quel problème il résout et comment commencer.

La maquette de référence fournie au développement suit cette logique de conversion :

1. **Navigation simple et fixe :** logo, liens vers les sections importantes, témoignages, tarifs, FAQ et bouton d'action.
2. **Hero / résultat désiré :** promesse principale, explication courte et CTA visible.
3. **Bénéfices :** résultats attendus pour le commerçant, distincts de la simple liste des fonctionnalités.
4. **Exposition du problème :** situations concrètes que le commerçant rencontre sans un outil de gestion adapté.
5. **Témoignage :** retour authentique d'un utilisateur lorsqu'il sera disponible.
6. **Présentation de la solution :** explication simple en trois étapes ou avec une illustration claire.
7. **Témoignage complémentaire :** preuve réelle, jamais inventée.
8. **Démonstration vidéo :** vidéo courte montrant réellement l'utilisation de MyApp, lorsque disponible.
9. **Storytelling :** pourquoi MyApp a été créé et quel problème il cherche à résoudre.
10. **Tarifs :** offres lisibles, comparaison claire et CTA.
11. **Témoignage complémentaire :** retour vérifiable, lorsque disponible.
12. **FAQ :** réponses aux objections et questions fréquentes.
13. **Mur de témoignages / preuves sociales :** contenu authentique uniquement.
14. **CTA final :** invitation claire à essayer ou créer un compte.
15. **Footer :** identité, navigation et liens légaux nécessaires.

## 8.1 Règles de vérité pour la landing page

Pendant le développement, des données de démonstration peuvent être utilisées pour visualiser les interfaces.

Elles doivent être identifiables comme fictives dans le contexte de développement ou de démonstration.

Avant publication :

- remplacer les témoignages fictifs par des témoignages authentiques et autorisés ;
- remplacer les faux logos clients par des logos autorisés ;
- ne pas inventer de nombres d'utilisateurs, de taux de réussite ou de résultats ;
- ne pas afficher de faux avis ou de fausses notes ;
- utiliser une vraie vidéo de démonstration ou ne pas afficher de lecteur factice ;
- ne pas promettre des fonctions qui ne sont pas réellement disponibles ;
- vérifier les prix et les conditions commerciales avant leur publication.

## 8.2 Message principal à faire comprendre

MyApp s'adresse à plusieurs catégories de commerces. La landing page doit expliquer cette polyvalence sans rester vague.

Elle peut montrer des exemples de métiers compatibles, puis illustrer les fonctions communes : ventes, stocks, dépenses, clients, fournisseurs et analyses.

---

# 9. Modèle économique envisagé

## 9.1 Modèle

Le modèle envisagé est un abonnement SaaS, avec la possibilité d'une offre gratuite limitée et de formules payantes donnant accès à des fonctionnalités ou capacités supplémentaires.

## 9.2 Tarifs de travail

Les prix évoqués au cours du cadrage sont uniquement des hypothèses à tester auprès de commerçants :

| Offre envisagée | Prix indicatif par mois | Positionnement provisoire |
|---|---:|---|
| Gratuit | 0 FCFA | Découverte et besoins de base |
| Starter | 2 000 FCFA | Petit commerce et fonctions essentielles |
| Pro | 5 000 FCFA | Gestion plus complète et rapports |
| Business | 10 000 FCFA | Besoins avancés et équipe |

**Ces prix ne sont pas validés.** Ils ne doivent pas être intégrés comme tarifs définitifs sans décision du propriétaire et validation commerciale.

## 9.3 Éléments à définir avant commercialisation

- limites de l'offre gratuite ;
- nombre de produits autorisés par formule ;
- nombre d'utilisateurs ;
- nombre de commerces ou points de vente ;
- accès aux rapports avancés ;
- accès à l'assistant intelligent ;
- fréquence et conditions de sauvegarde ;
- assistance et support ;
- facturation mensuelle ou annuelle ;
- gestion des essais et renouvellements ;
- conditions de résiliation ;
- moyens de paiement disponibles au Sénégal.

## 9.4 Paiement des abonnements

Une solution de paiement adaptée au marché sénégalais devra être étudiée avant l'encaissement des abonnements en ligne.

Ne pas supposer qu'un fournisseur est disponible, autorisé ou compatible sans vérifier ses conditions actuelles, ses frais, ses exigences de compte marchand et ses API.

Le paiement des abonnements MyApp est distinct des moyens de paiement que les commerçants enregistrent pour leurs propres ventes.

---

# 10. Architecture produit et principes techniques

Cette section décrit les exigences de conception. L'agent doit toujours vérifier les technologies réellement présentes dans le dépôt avant de les utiliser ou de les modifier.

## 10.1 Architecture multi-tenant

MyApp est destiné à plusieurs commerces indépendants. Il doit donc être conçu comme une application multi-tenant.

Principes impératifs :

- chaque commerce possède son espace et ses données ;
- chaque donnée métier doit être reliée au bon commerce ;
- chaque requête doit vérifier le contexte du commerce et les permissions ;
- un utilisateur ne doit jamais accéder aux données d'un autre commerce sans autorisation explicite prévue par le système ;
- les contrôles doivent être réalisés côté serveur, et pas uniquement dans l'interface ;
- les accès administratifs doivent être limités et traçables.

## 10.2 Modèle de données à considérer

Le modèle devra couvrir progressivement les concepts suivants, sans imposer de créer toutes les tables dès le début :

- commerces / organisations ;
- membres et utilisateurs ;
- rôles et permissions ;
- paramètres du commerce ;
- catégories ;
- produits ;
- variantes et attributs ;
- unités de mesure ;
- mouvements de stock ;
- ventes ;
- lignes de vente ;
- paiements ;
- clients ;
- dettes et remboursements ;
- fournisseurs ;
- commandes fournisseurs ;
- réceptions et achats ;
- dépenses ;
- catégories de dépenses ;
- reçus et documents ;
- historiques et journaux d'activité ;
- configurations personnalisées ;
- rapports et données nécessaires à l'assistant intelligent.

La structure exacte doit être définie progressivement, en fonction du module développé et des relations réellement nécessaires.

## 10.3 Technologies

Les technologies évoquées dans le contexte de développement comprennent notamment :

- Next.js ;
- React ;
- TypeScript ;
- Tailwind CSS ;
- Shadcn UI ;
- Lucide React ;
- PostgreSQL ;
- Neon ;
- Drizzle ORM ;
- Better Auth ;
- pnpm ;
- Vercel ou une solution d'hébergement compatible.

Cette liste est indicative et doit être confrontée au `package.json`, aux fichiers de configuration et au code existant. L'agent ne doit ni supposer que tout est installé ni remplacer une technologie sans autorisation.

## 10.4 Architecture modulaire

Les six modules doivent pouvoir évoluer séparément tout en utilisant un noyau de données cohérent.

Les composants d'interface, fonctions métier, schémas de validation, accès aux données et règles d'autorisation doivent être organisés de manière compréhensible et maintenable.

Ne pas créer une architecture excessivement complexe dès le départ. Choisir une solution simple, sûre et extensible.

## 10.5 Intégrité des données

- utiliser des transactions de base de données lorsque plusieurs écritures doivent réussir ou échouer ensemble ;
- éviter les doublons de paiement ;
- conserver les historiques des opérations sensibles ;
- valider les données côté serveur ;
- gérer correctement les erreurs ;
- éviter les calculs financiers basés sur des nombres flottants non adaptés aux montants monétaires ;
- stocker et afficher les montants avec une précision cohérente ;
- enregistrer les dates et heures de manière cohérente, en tenant compte du fuseau horaire retenu ;
- prévoir des sauvegardes et une stratégie de restauration.

---

# 11. Localisation et réalités du marché sénégalais

## 11.1 Devise

La devise principale visée est le franc CFA de l'Union économique et monétaire ouest-africaine : **XOF**.

Les montants doivent être faciles à lire et les calculs doivent être exacts.

## 11.2 Langue

Le français est la langue initiale. Une version en wolof pourra être envisagée plus tard. Toute traduction devra préserver le sens des opérations commerciales et financières.

## 11.3 Moyens de paiement

L'application doit permettre d'enregistrer les moyens de paiement réellement utilisés par le commerce. Les moyens proposés doivent être configurables.

Les intégrations de paiement réelles sont des projets distincts à vérifier et à valider.

## 11.4 Appareils et connexion

L'application doit privilégier une utilisation efficace sur les smartphones courants et avec une connexion mobile qui peut être limitée ou instable.

La conception doit éviter les écrans trop lourds, les tableaux inutilisables sur mobile et les processus inutilement longs.

## 11.5 Cadre légal et données personnelles

Avant le lancement commercial, les obligations applicables au Sénégal devront être vérifiées avec des sources officielles et, si nécessaire, des professionnels compétents. Cela comprend notamment la protection des données personnelles, les conditions commerciales, les documents remis aux clients, les obligations fiscales et les règles de facturation applicables.

Ne jamais prétendre que MyApp est conforme à une obligation légale spécifique sans vérification documentée.

---

# 12. Sécurité, confidentialité et confiance

La confiance est fondamentale, car MyApp peut traiter des informations relatives aux ventes, aux clients, aux fournisseurs, aux stocks et aux finances des commerces.

Exigences :

- authentification fiable ;
- autorisation serveur pour chaque opération sensible ;
- séparation stricte des données entre commerces ;
- protection des secrets et variables d'environnement ;
- validation des données reçues ;
- limitation des accès selon le rôle ;
- traçabilité des actions importantes ;
- sauvegardes régulières ;
- procédure de restauration ;
- gestion prudente des exports ;
- absence de données sensibles dans les journaux techniques ;
- transparence sur l'utilisation des données par les fonctions d'intelligence artificielle.

Ne jamais exposer les données d'un commerce à un autre commerce, y compris dans les rapports, recherches, exports ou réponses de l'assistant intelligent.

---

# 13. Méthode de construction du produit

Le développement doit être progressif. Le propriétaire souhaite réaliser et comprendre personnellement chaque étape avec l'aide de l'agent de développement.

## 13.1 Ordre des modules

Ordre de travail retenu :

1. Gestion des ventes.
2. Gestion des stocks.
3. Gestion des dépenses et bénéfices.
4. Gestion des dettes clients.
5. Gestion des fournisseurs.
6. Assistant intelligent.

Cet ordre constitue le plan de référence. Les dépendances techniques devront être prises en compte : par exemple, la gestion des ventes devra préparer les intégrations futures avec les stocks et les dettes sans prétendre que ces modules sont déjà disponibles.

## 13.2 Cycle obligatoire pour chaque module

Pour chaque module, suivre cette démarche :

1. **Analyse :** examiner le dépôt, l'architecture et les fonctionnalités déjà présentes.
2. **Cadrage :** expliquer l'objectif, les utilisateurs, les cas d'utilisation et les règles métier.
3. **Plan :** présenter les fichiers à créer ou modifier et les étapes prévues.
4. **Validation :** attendre l'accord du propriétaire avant les modifications importantes.
5. **Développement :** réaliser uniquement le périmètre validé.
6. **Vérification :** tester les cas normaux, les erreurs, les permissions et les interactions avec les autres modules disponibles.
7. **Compte rendu :** expliquer les modifications, les commandes, les tests et les points restant à traiter.
8. **Validation finale :** ne passer au module suivant qu'après validation du propriétaire.

## 13.3 Apprentissage du propriétaire

Le propriétaire veut comprendre le travail effectué et apprendre en construisant le produit.

L'agent doit donc :

- expliquer les étapes en langage simple ;
- présenter les commandes avant leur exécution ;
- expliquer le rôle des fichiers importants ;
- justifier les choix techniques ;
- signaler clairement les erreurs et leurs causes ;
- éviter les modifications cachées ;
- ne pas lancer de refactoring massif sans accord ;
- ne pas prétendre qu'un test a réussi s'il n'a pas été exécuté.

---

# 14. MVP — Première version commercialisable

Le MVP doit résoudre un problème réel avec un périmètre réduit, utilisable et fiable.

Il ne faut pas essayer de développer toutes les fonctions avancées en même temps.

## 14.1 Principes du MVP

- permettre à un commerce de configurer son espace ;
- créer et organiser des produits ;
- enregistrer des ventes ;
- consulter l'historique des ventes ;
- obtenir des reçus simples ;
- suivre les quantités lorsque le stock est activé ;
- consulter des indicateurs utiles ;
- protéger les données de chaque commerce.

Le périmètre précis du premier lancement doit être décidé après analyse des dépendances et validation avec des commerçants.

## 14.2 Ce qui peut attendre

Selon les retours des utilisateurs et les moyens disponibles, les éléments suivants peuvent être ajoutés progressivement :

- analyses avancées par intelligence artificielle ;
- prévisions ;
- intégrations directes avec des opérateurs de paiement ;
- fonctionnement hors ligne avec synchronisation ;
- gestion multi-magasins avancée ;
- automatisations complexes ;
- intégrations externes ;
- fonctionnalités avancées de comptabilité.

Ne pas intégrer ces éléments au MVP uniquement parce qu'ils sont techniquement intéressants.

---

# 15. Validation commerciale et lancement

Le succès de MyApp ne doit pas être évalué uniquement par le nombre de fonctionnalités développées.

Il faut vérifier que les commerçants rencontrent réellement les problèmes visés et qu'ils trouvent le produit assez utile pour l'utiliser régulièrement et éventuellement payer.

## 15.1 Recherche terrain

Démarche envisagée :

- rencontrer environ 15 à 20 commerçants pour une première étude exploratoire ;
- interroger plusieurs catégories de commerces ;
- comprendre leur façon actuelle de gérer ventes, stock, dépenses, dettes et fournisseurs ;
- observer les difficultés récurrentes ;
- demander quels outils ils utilisent déjà ;
- comprendre ce qui les ferait adopter ou refuser MyApp ;
- tester les prototypes avec des utilisateurs réels.

Le nombre de 15 à 20 est un objectif de recherche initial, pas une preuve statistique représentative du marché sénégalais.

## 15.2 Pilote

Avant un lancement large, envisager un pilote avec un petit groupe de commerçants volontaires.

Observer notamment :

- s'ils arrivent à configurer leur commerce ;
- s'ils enregistrent réellement leurs opérations ;
- les fonctionnalités qu'ils utilisent le plus ;
- les erreurs et incompréhensions ;
- la fréquence d'utilisation ;
- leur disposition à payer ;
- les raisons de leur abandon éventuel.

## 15.3 Indicateurs à suivre

- commerces inscrits ;
- commerces ayant terminé la configuration ;
- commerces actifs chaque semaine ;
- ventes enregistrées par commerce ;
- utilisateurs actifs par commerce ;
- taux de retour après inscription ;
- conversion vers une formule payante ;
- résiliations ;
- problèmes signalés ;
- satisfaction et retours qualitatifs.

Ne jamais présenter ces indicateurs comme des résultats tant que les données réelles ne les confirment pas.

---

# 16. Décisions confirmées et éléments encore à valider

Cette section évite à l'agent de confondre les idées retenues avec les décisions déjà finalisées.

## 16.1 Décisions retenues à ce stade

- Le nom du SaaS est **MyApp**.
- MyApp est un SaaS de gestion commerciale.
- Le marché prioritaire est le Sénégal.
- Le produit doit pouvoir s'adapter à plusieurs catégories de commerces.
- L'architecture doit reposer sur un noyau commun et des modules adaptés aux métiers.
- Les commerçants doivent pouvoir personnaliser certaines parties de leur espace, avec des limites contrôlées.
- Les six modules de référence sont : ventes, stocks, dépenses et bénéfices, dettes clients, fournisseurs et assistant intelligent.
- Les modules seront construits un par un et validés avant de passer au suivant.
- L'interface doit être simple, professionnelle, moderne et mobile-first.
- La devise cible principale est le XOF.
- Le français est la langue initiale ; le wolof pourra être envisagé ultérieurement.
- Le propriétaire souhaite comprendre et réaliser personnellement chaque étape avec l'aide de l'agent.
- Les composants Shadcn UI existants dans `@/components/ui` doivent être réutilisés conformément à `AGENTS.md`.
- Les icônes doivent provenir de `lucide-react`, conformément à `AGENTS.md`.

## 16.2 Hypothèses à tester

- Les problèmes de gestion manuelle sont suffisamment fréquents et douloureux pour justifier l'adoption d'un SaaS.
- Les commerçants sont prêts à utiliser un outil numérique pour gérer leurs opérations quotidiennes.
- Une offre gratuite peut faciliter la découverte du produit.
- Les prix indicatifs de 2 000, 5 000 et 10 000 FCFA par mois peuvent correspondre à certains segments.
- Les analyses et recommandations intelligentes peuvent augmenter la valeur perçue.
- Les différentes catégories de commerces peuvent être servies par une architecture commune suffisamment configurable.

## 16.3 Décisions encore ouvertes

- Le secteur ou la zone du premier pilote.
- Les fonctionnalités exactes du MVP.
- Les tarifs définitifs et les limites de chaque offre.
- Les moyens de paiement utilisés pour régler les abonnements MyApp.
- Les éventuelles intégrations Wave, Orange Money ou autres.
- Les rôles et permissions définitifs.
- La gestion des stocks négatifs.
- Les règles exactes de retours, remboursements et annulations.
- Les règles de calcul financier détaillées.
- Les obligations légales et fiscales applicables aux reçus ou factures.
- Le fonctionnement hors ligne et la synchronisation.
- Le nom de domaine, le logo, le slogan et l'identité visuelle définitive.
- La disponibilité de la marque MyApp et les éventuels conflits de nom.
- Le calendrier et le budget de lancement.

---

# 17. Critères de réussite de MyApp

MyApp avance dans la bonne direction si :

1. Un commerçant comprend rapidement à quoi sert le produit.
2. Il peut configurer son commerce sans assistance complexe.
3. Il peut enregistrer une opération courante rapidement.
4. Les chiffres affichés correspondent aux opérations enregistrées.
5. Les stocks, paiements et soldes restent cohérents.
6. Il ne voit jamais les données d'un autre commerce.
7. L'application fonctionne confortablement sur son téléphone.
8. Les erreurs sont compréhensibles et récupérables.
9. Les commerçants pilotes l'utilisent réellement et expriment une valeur concrète.
10. Certains utilisateurs acceptent de payer parce que le service leur fait gagner du temps, réduit leurs erreurs ou améliore leur visibilité sur leur activité.

---

# 18. Rappel final à tout agent intervenant sur MyApp

MyApp doit être développé comme un véritable produit destiné à être utilisé par de vrais commerçants, et non comme une simple démonstration visuelle.

Chaque écran, chaque formulaire, chaque bouton, chaque calcul et chaque opération doit avoir une utilité réelle et un comportement cohérent.

Les données de démonstration doivent être clairement identifiées. Les statistiques, témoignages, avis et résultats commerciaux doivent être authentiques avant publication.

La priorité est de construire un produit simple à utiliser, fiable, sécurisé, utile et adapté aux réalités des commerçants sénégalais.

**Construis MyApp progressivement, respecte le code existant, explique ton travail et attends la validation du propriétaire aux étapes importantes.**


## IDENTITÉ VISUELLE ET SYSTÈME DE COULEURS DE MYAPP

### Direction artistique

MyApp adopte une identité visuelle professionnelle, moderne, minimaliste et élégante.

La palette repose sur quatre couleurs principales :

- Bleu profond : #17365D — identité principale, navigation et éléments structurants.
- Vert émeraude : #0D966B — actions principales, croissance et indicateurs positifs.
- Blanc cassé : #F6F8FA — arrière-plans et confort visuel.
- Ambre : #F2B84B — accents, mises en évidence et avertissements.

Couleurs complémentaires :
- Texte principal : #172033.
- Texte secondaire : #64748B.
- Bordures : #E2E8F0.
- Succès : #16A34A.
- Avertissement : #D97706.
- Erreur : #DC2626.
- Information : #2563EB.

### Règles d'application

1. Respecter cette palette sur l'ensemble de MyApp.
2. Centraliser les couleurs dans les variables CSS et les tokens de design existants.
3. Privilégier les composants Shadcn UI déjà installés.
4. Conserver une cohérence visuelle entre la landing page, le tableau de bord et tous les modules.
5. Ne pas attribuer arbitrairement une nouvelle couleur à chaque fonctionnalité.
6. Utiliser les couleurs sémantiques uniquement pour leur fonction.
7. Garantir une bonne lisibilité et un contraste accessible.
8. Prévoir la compatibilité avec un éventuel thème sombre.

Toute modification importante de l'identité visuelle doit être validée par le propriétaire du projet.