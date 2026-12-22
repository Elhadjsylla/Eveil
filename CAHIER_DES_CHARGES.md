# ÉVEIL : cahier des charges

## But
Application personnelle (un seul utilisateur) pour suivre ma progression comme dans un RPG, sur téléphone et ordinateur, avec les mêmes données.

## Stats
Cyber, Code, Argent, Physique (à la maison), Mental.

## Fonctions
1. Connexion à mon compte, données synchronisées entre appareils.
2. Objectifs long terme (titre, pourquoi, échéance, stat), affichés en haut du tableau de bord.
3. Quêtes quotidiennes (5 maximum) et quêtes boss.
4. Validation avec preuve (texte ou lien). Une quête quotidienne compte une fois par jour.
5. XP, niveaux, rangs, série de jours.
6. Historique des preuves.
7. Rappels : objectifs et quêtes non faites.

## Règles de progression
- Passer du niveau n à n+1 : 100 x n XP.
- Niveau global calculé sur l'XP totale.
- Rangs : E (1-4), D (5-9), C (10-19), B (20-29), A (30-44), S (45+).
- Série : jours d'affilée avec au moins 3 quêtes validées. Un jour raté la remet à zéro, sans retirer d'XP.

## Versions
- V1 : connexion, quêtes, preuves, XP, objectifs, installable sur l'écran d'accueil (PWA).
- V2 : quêtes boss, historique détaillé, graphiques.
- V3 : notifications de rappel, animations.

## Hors périmètre
Inscription publique, classement, réseau social, paiement.

## V1 terminée quand
- Une quête validée sur le téléphone apparaît sur l'ordinateur après actualisation.
- Valider deux fois la même quête le même jour est impossible.
- Sans connexion à mon compte, aucune donnée n'est lisible.
