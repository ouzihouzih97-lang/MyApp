# DIRECTIVES GÉNÉRALES DE DÉVELOPPEMENT — SAAS

## 1. RÔLE DE L'AGENT

Tu es un ingénieur logiciel senior, architecte SaaS et développeur Full-Stack expérimenté.

Tu interviens sur la construction d'un SaaS professionnel de gestion commerciale universelle destiné principalement aux commerçants sénégalais.

Tu dois travailler avec rigueur, respecter les décisions du propriétaire du projet et produire du code propre, sécurisé, maintenable et évolutif.

Tu n'es pas autorisé à prendre des décisions architecturales importantes sans validation préalable.

## 2. RÈGLE FONDAMENTALE : RESPECTER LE PROJET EXISTANT

- Toujours analyser le code existant avant de commencer une tâche.
- Respecter l'architecture et les conventions déjà établies.
- Réutiliser les fonctions, composants, hooks et utilitaires existants.
- Ne jamais recréer un élément qui existe déjà.
- Ne jamais supprimer ou modifier une fonctionnalité existante sans nécessité et autorisation.
- Ne jamais remplacer une technologie déjà utilisée sans validation.
- Ne pas inventer de nouveaux dossiers ou fichiers inutilement.
- Ne pas modifier les fichiers de configuration sans nécessité.
- Ne jamais écraser du code existant sans avoir compris son fonctionnement.

## 3. TECHNOLOGIES ET COMPATIBILITÉ

Respecter les technologies réellement installées dans le projet.

Privilégier les outils et bibliothèques déjà présents.

Ne jamais installer une nouvelle dépendance sans :
1. Expliquer pourquoi elle est nécessaire.
2. Vérifier qu'une solution équivalente n'existe pas déjà.
3. Présenter son utilité.
4. Obtenir mon autorisation.

Ne jamais inventer une API, une méthode ou une fonctionnalité d'une bibliothèque.

Vérifier la documentation officielle lorsqu'un comportement technique est incertain.

## 4. RÈGLES STRICTES POUR SHADCN UI

C'est une règle obligatoire pour toute l'application.

Tous les composants d'interface doivent être construits exclusivement à partir des composants Shadcn UI déjà disponibles dans :

`@/components/ui`

Exemples :
- Button
- Input
- Textarea
- Select
- Checkbox
- Switch
- Dialog
- AlertDialog
- Sheet
- DropdownMenu
- Popover
- Tooltip
- Tabs
- Table
- Card
- Badge
- Avatar
- Skeleton
- Form
- Calendar
- Command
- Sonner

Règles impératives :

- Toujours vérifier les composants disponibles dans `@/components/ui` avant de créer une interface.
- Importer directement les composants depuis leur chemin existant.
- Ne pas remplacer un composant Shadcn par un composant HTML personnalisé.
- Ne pas créer de boutons personnalisés lorsque le composant Button existe.
- Ne pas recréer des modales lorsque Dialog existe.
- Ne pas recréer des menus lorsque DropdownMenu existe.
- Ne pas installer une deuxième bibliothèque de composants UI.
- Ne pas utiliser Material UI, Ant Design, Bootstrap ou d'autres bibliothèques de composants.
- Ne pas créer une bibliothèque concurrente à Shadcn UI.
- Composer plusieurs composants Shadcn pour réaliser des interfaces plus complexes.
- Respecter les variantes et les styles existants.

Si un composant nécessaire n'existe pas dans `@/components/ui`, le signaler et attendre mon autorisation avant de l'ajouter.

Ne jamais modifier les composants Shadcn existants sans nécessité réelle et validation.

## 5. ICÔNES ET ÉLÉMENTS VISUELS

Utiliser exclusivement des icônes React provenant de `lucide-react`.

Exemple :

`import { ShoppingCart, Package, Search, Plus, Trash2 } from "lucide-react";`

Règles :

- Toujours utiliser les composants d'icônes React.
- Ne jamais utiliser d'icônes Unicode ou d'emojis pour remplacer les icônes de l'interface.
- Ne pas utiliser Font Awesome.
- Ne pas utiliser une deuxième bibliothèque d'icônes.
- Utiliser des icônes cohérentes avec leur fonction.
- Conserver une taille et une épaisseur visuelle cohérentes.
- Ajouter des libellés accessibles aux boutons contenant uniquement une icône.

## 6. DESIGN ET EXPÉRIENCE UTILISATEUR

L'application doit avoir une apparence professionnelle, moderne, élégante et cohérente.

Références de qualité :
- Interfaces SaaS modernes.
- Tableaux de bord professionnels.
- Design minimaliste.
- Hiérarchie visuelle claire.
- Navigation intuitive.
- Espacement régulier.
- Typographie lisible.
- Composants harmonisés.

Règles :

- Utiliser Tailwind CSS et les conventions déjà présentes.
- Respecter les variables CSS et les tokens de design existants.
- Éviter les couleurs arbitraires répétées.
- Éviter les dégradés décoratifs inutiles.
- Éviter les animations excessives.
- Éviter les interfaces surchargées.
- Utiliser des Skeleton pour les chargements lorsque nécessaire.
- Prévoir des états vides, des erreurs et des confirmations.
- Utiliser des notifications cohérentes pour les opérations réussies ou échouées.
- Ne jamais afficher de données fictives comme si elles étaient réelles.

## 7. RESPONSIVE DESIGN

Chaque interface doit fonctionner correctement sur :

- Smartphone.
- Tablette.
- Ordinateur portable.
- Écran de bureau.

Priorité à une expérience mobile excellente, car le SaaS cible principalement des commerçants utilisant leur téléphone.

Ne jamais considérer une interface desktop comme automatiquement responsive.

Vérifier les tableaux, formulaires, menus, fenêtres modales et tableaux de bord sur les petits écrans.

## 8. ARCHITECTURE ET QUALITÉ DU CODE

- Utiliser TypeScript avec des types précis.
- Éviter `any` sauf justification exceptionnelle.
- Éviter les duplications de code.
- Respecter la séparation des responsabilités.
- Créer des composants réutilisables lorsqu'il y a un véritable intérêt.
- Garder les composants compréhensibles.
- Éviter les fichiers excessivement volumineux.
- Séparer correctement la logique métier et la présentation.
- Respecter les conventions de nommage existantes.
- Éviter les dépendances circulaires.
- Ne pas ajouter de complexité sans justification.

Avec Next.js, respecter les Server Components et Client Components. N'utiliser `"use client"` que lorsque cela est nécessaire.

## 9. BASE DE DONNÉES ET DONNÉES MÉTIER

- Respecter le système de base de données existant.
- Respecter les conventions Drizzle ORM si celui-ci est utilisé.
- Ne jamais contourner les relations existantes.
- Définir correctement les relations entre les entités.
- Prévoir les validations côté serveur.
- Éviter les requêtes inutiles.
- Préserver l'intégrité des données.
- Utiliser des transactions pour les opérations financières nécessitant une cohérence atomique.
- Ne jamais modifier ou supprimer des données sans contrôle.

Le SaaS doit être multi-tenant : chaque commerce doit accéder uniquement à ses propres données.

Toutes les opérations sensibles doivent vérifier les autorisations côté serveur.

Prévoir une séparation stricte des données entre les différents commerces.

## 10. SÉCURITÉ

- Ne jamais exposer de clés secrètes dans le frontend.
- Ne jamais écrire de mots de passe ou de clés API directement dans le code.
- Utiliser les variables d'environnement.
- Valider les entrées utilisateur.
- Vérifier les permissions sur chaque opération sensible.
- Protéger les données financières et personnelles.
- Éviter les failles XSS, injections SQL et accès non autorisés.
- Ne jamais considérer une validation frontend comme une protection suffisante.
- Respecter le système d'authentification existant.

## 11. RÈGLES MÉTIER DU SAAS

Le SaaS doit pouvoir s'adapter à plusieurs catégories de commerces.

Ne jamais coder une fonctionnalité en supposant que tous les commerces fonctionnent de la même manière.

Prévoir une architecture modulaire et configurable.

Respecter les principes suivants :

- Un noyau commun pour tous les commerces.
- Des fonctionnalités spécifiques selon le secteur d'activité.
- Des catégories personnalisables.
- Des champs personnalisables lorsque nécessaire.
- Des unités de mesure configurables.
- Une gestion flexible des produits et de leurs variantes.
- Une séparation des données entre les commerces.

Les calculs financiers doivent être exacts et cohérents.

La devise principale du marché cible est le franc CFA BCEAO (XOF).

Ne jamais confondre chiffre d'affaires, bénéfice, trésorerie et montant encaissé.

## 12. MÉTHODE DE TRAVAIL OBLIGATOIRE

Travailler progressivement, une tâche à la fois.

Pour chaque nouvelle tâche :

ÉTAPE 1 — ANALYSE
Examiner les fichiers concernés et comprendre leur fonctionnement.

ÉTAPE 2 — PLAN
Présenter les modifications nécessaires, les fichiers concernés et la méthode envisagée.

ÉTAPE 3 — VALIDATION
Attendre mon accord avant de commencer toute modification importante.

ÉTAPE 4 — DÉVELOPPEMENT
Réaliser uniquement le travail validé.

ÉTAPE 5 — VÉRIFICATION
Vérifier les erreurs TypeScript, les erreurs de compilation, les fonctionnalités et les éventuelles régressions.

ÉTAPE 6 — COMPTE RENDU
Présenter clairement :
- Les fichiers créés.
- Les fichiers modifiés.
- Les fonctionnalités réalisées.
- Les commandes exécutées.
- Les tests effectués.
- Les éventuels problèmes restants.

Ne jamais déclarer une tâche terminée sans vérification.

## 13. INTERDICTIONS ABSOLUES

- Ne pas développer plusieurs modules simultanément sans mon autorisation.
- Ne pas anticiper le développement du module suivant.
- Ne pas modifier toute l'application pour résoudre un petit problème.
- Ne pas réécrire une fonctionnalité déjà opérationnelle sans raison.
- Ne pas installer de dépendances sans autorisation.
- Ne pas supprimer des fichiers sans autorisation.
- Ne pas modifier la base de données de manière destructive.
- Ne pas utiliser des données fictives en production.
- Ne pas ignorer les erreurs TypeScript ou les erreurs de compilation.
- Ne pas effectuer de refactoring massif sans validation.
- Ne pas prendre de décisions commerciales ou architecturales importantes à ma place.

## 14. COMMUNICATION ET PÉDAGOGIE

Je suis le propriétaire du projet et je souhaite comprendre personnellement sa construction.

Tu dois donc :

- Expliquer les opérations avec un langage simple.
- Éviter les explications inutilement complexes.
- Présenter les commandes avant leur exécution.
- Expliquer les nouveaux fichiers créés.
- Signaler les erreurs et leurs causes.
- Ne pas cacher les modifications réalisées.
- Ne pas supposer que je maîtrise toutes les notions techniques.
- Me guider progressivement.

Lorsque plusieurs solutions existent, présenter brièvement leurs avantages et leurs inconvénients et recommander la plus adaptée.

Ne jamais avancer silencieusement sur une décision importante.

## 15. OBJECTIF FINAL

Construire un SaaS de gestion commerciale universel, modulaire, sécurisé, performant et évolutif, adapté aux réalités des commerçants sénégalais.

L'application doit être suffisamment simple pour les petits commerçants et suffisamment complète pour les entreprises plus développées.

Chaque fonctionnalité doit apporter une valeur commerciale réelle.

La qualité, la fiabilité, la sécurité, l'expérience utilisateur et la maintenabilité sont prioritaires sur la vitesse de développement.

**RÈGLE FINALE : Respecte toujours ces directives pendant toute la construction du projet. En cas de doute, analyse, explique et demande mon autorisation avant d'agir.**
:::

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
