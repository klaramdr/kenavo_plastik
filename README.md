# Kenavo Plastik

Site de démonstration du projet étudiant « Zéro déchets en rade de Brest » (M2 Gestion de projet, ISEN Brest).

## Structure
- `index.html` : le contenu des pages (accueil, sessions, récompenses, signaler un spot, etc.)
- `style.css` : tout le design (variables de couleurs et de polices en haut du fichier `:root`)
- `script.js` : la carte, les sessions, le Caviar, le formulaire référent, les signalements
- `img/` : les photos (WebP). Les auteurs ne sont pas identifiés : à créditer ou remplacer avant une mise en ligne publique.

## Lancer en local
Ouvrir `index.html` dans un navigateur, ou `python3 -m http.server` puis http://localhost:8000.

## Travailler à plusieurs
1. `git pull` avant de commencer
2. Une branche par modification : `git checkout -b ma-modif`
3. `git add . && git commit -m "Description courte"` puis `git push -u origin ma-modif`
4. Ouvrir une Pull Request sur GitHub, un camarade relit, on fusionne dans `main`

## Mise en ligne gratuite (GitHub Pages)
Settings > Pages > Source : branche `main`, dossier `/ (root)`.
.
