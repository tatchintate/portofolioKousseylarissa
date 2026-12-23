# Portfolio de Larissa Koussey

Site monopage en React 19, Vite 8 et Tailwind CSS 4.

## Lancer le projet

```bash
npm install
npm run dev      # développement
npm run build    # version de production dans dist/
npm run lint
```

## Modifier le contenu

Tous les textes, projets et liens sont dans `src/data/index.js`.

- **Ajouter un projet** : ajouter une entrée à `projects`, puis déposer deux captures dans
  `public/img/projets/` : `<id>.webp` (1440 × 900) et `<id>-mobile.webp` (480 × 1039).
- **Couleurs d'un projet** : dans `theme`, `night` est la couleur de la page et `light` celle du projecteur.
- **CV** : déposer le PDF dans `public/` et renseigner `cvUrl`. Le bouton apparaît alors dans « Parcours ».
