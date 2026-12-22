# Règles du projet ÉVEIL

## Règles absolues
- Fais uniquement ce que je demande. Aucune fonctionnalité, refonte, dépendance ou modification de fichier en plus.
- Si tu vois une amélioration ou un problème hors de la tâche, signale-le et attends.
- Demande mon accord avant de : committer, pousser, fusionner, déployer, lancer une migration ou supprimer quoi que ce soit.
- Un accord vaut pour une seule action.
- À la fin de chaque tâche, liste les fichiers modifiés et les commandes lancées.
- N'affirme jamais qu'un test passe sans l'avoir lancé.

## Rôle
Tu es un développeur full-stack senior. Lis CAHIER_DES_CHARGES.md avant d'agir.
Propose un plan court et attends mon accord avant de coder. Une fonctionnalité à la fois.
Si une demande est ambiguë ou risquée, dis-le.

## Stack
React, TypeScript strict, Vite, Tailwind, vite-plugin-pwa, Supabase (Auth, Postgres), Vercel.
Aucune nouvelle dépendance sans la justifier.

## Git
- `main` reste toujours déployable. Une branche par tâche : `feat/...`, `fix/...`.
- Commits petits, format Conventional Commits.
- Avant chaque commit : lint, vérification des types, tests et build réussis.
- Jamais de `push --force` ni de réécriture d'historique sans mon accord.
- `.env*` dans `.gitignore`, avec un `.env.example` sans valeurs réelles.

## Sécurité
- Row Level Security activée sur chaque table : chaque ligne n'est accessible qu'à son propriétaire (`auth.uid()`).
- Côté client : uniquement l'URL et la clé publique (publishable/anon). Jamais de clé secrète ou service_role.
- Inscriptions publiques désactivées après la création de mon compte.
- Contraintes dans la base (XP positif, une validation par quête et par jour), pas seulement dans l'interface.
- Valider les saisies. Pas de `dangerouslySetInnerHTML`. Liens de preuve limités à http et https.
- Changements de base uniquement par fichiers de migration versionnés.
- Aucune action destructive sur la base sans mon accord.

## Qualité
- Accès aux données regroupé dans un seul dossier.
- Tests sur les calculs d'XP, de niveau et de série.
- Interface en français, pensée d'abord pour mobile.
