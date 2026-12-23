# Objectif TOEIC

Application web installable (PWA) pour réviser le TOEIC un peu chaque jour, avec des révisions espacées
(algorithme FSRS, comme Anki). Aucune dépendance, aucun serveur : des fichiers statiques,
la progression reste sur l'appareil.

## Contenu
- 401 mots professionnels, avec exemple et prononciation
- 157 questions de grammaire (Part 5) expliquées en français
- 35 textes (Parts 6 et 7) avec corrigé
- Import de mots personnels, sauvegarde et restauration, rappel quotidien par le Calendrier

Le contenu est original : ce ne sont pas des sujets officiels.

## Mettre en ligne (GitHub Pages)
Settings → Pages → Source : « Deploy from a branch », branche `main`, dossier `/ (root)`.

## Installer sur iPhone
Ouvrir l'adresse dans Safari → Partager → « Sur l'écran d'accueil », puis faire les réglages depuis la nouvelle icône.

## Mettre à jour
Changer `CACHE` dans `sw.js` à chaque publication. Ne pas changer les identifiants des mots et des questions :
la progression y est liée.

## Visages des animations
Images dans `tetes/`, noms dans `tetes/liste.js`.
