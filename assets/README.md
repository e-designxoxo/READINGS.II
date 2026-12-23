# Lectures II — Hero

Version indépendante de `readings1`. Le premier écran et sa transition ont été reconstruits à partir de la gravure validée de l'Histoire et du commerce maritime.

## Aperçu

Ouvrir `index.html` dans un navigateur moderne, ou servir le dossier via `python3 -m http.server 8080`.

- The Engraving : fond bleu nuit, illustration agrandie, arrivée progressive du titre.
- The Passage : zoom au scroll, détails de gravure floutés entrant des deux côtés.
- The Revelation : dissolution vers le papier ivoire et titre « Fields of Knowledge ».

Le défilement natif est conservé. La transition est réversible. L'option système « réduire les animations » affiche les sections sans séquence épinglée.

## Sources actives

`index.html`, `hero.css`, `hero.js`, les images et polices locales référencées dans `assets/`.

Les fichiers de l'ancienne application sont conservés sans être chargés par le nouveau hero. L'ancien service worker n'est pas enregistré dans cette version. Publier sur un chemin séparé de readings1 pour conserver la version originale et éviter ses caches.

## Changer l’illustration sans effacer les anciennes

Deux fichiers sont disponibles dans `assets/` : `histoire.webp` (version précédente) et `histoire2.webp` (nouvelle illustration fournie). Cette dernière est utilisée par défaut.

Dans `index.html`, modifier uniquement le nom dans l’attribut `src` de l’image, à l’intérieur de `div class="engraving"` :

```html
<img src="assets/histoire2.webp" width="1672" height="941" alt="" fetchpriority="high">
```

Pour revenir à la première version, remplacer `histoire2.webp` par `histoire.webp`. Pour une troisième image, ajouter par exemple `assets/histoire3.webp` puis adapter le même attribut. Les textures de transition sont autonomes et les anciennes images restent disponibles. Les règles de cadrage sont dans `hero.css`, sous `.engraving img`, avec des réglages spécifiques pour le mobile.

Le titre LECTURES / 2026 est constitué de deux spans dans le même h1. Modifier leur texte et leur position sous `.title-word` et `.title-year` dans le CSS.

## GitHub Pages

Utiliser un nouveau dépôt et publier la branche main depuis la racine (/) via GitHub Pages. Aucun build ni dépendance npm n'est requis. La branche locale `original-readings1` conserve le point de départ.

## Vérification

`node tests/hero.test.cjs` vérifie les valeurs de transition, le retour arrière, le mode de mouvement réduit et les chemins des ressources. La vérification visuelle dans un navigateur reste à réaliser.

L'illustration est une adaptation de *History Instructing Youth* (1896) avec une allégorie du commerce maritime. Les textures sont extraites de notre illustration. Les licences OFL des polices figurent dans `assets/`.
