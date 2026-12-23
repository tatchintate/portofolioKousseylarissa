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

- `src/data/index.js` : liens, projets, couleurs, témoignages, coordonnées.
- `src/data/fr.js` et `src/data/en.js` : tous les textes. Garder la même structure dans les deux.

**Ajouter un projet** : une entrée dans `projects` (index.js), ses textes dans fr.js et en.js, puis :

- `public/img/projets/<id>.webp` et `<id>-mobile.webp` : captures de l'accueil ;
- `public/img/projets/<id>-d1.webp` à `-d3.webp` (1440 × 900), `-m1.webp` et `-m2.webp` (600 × 1298) ;
- `public/video/<id>.mp4` : visite filmée, 1280 × 800, sans son.

**Ajouter un témoignage** : compléter `testimonials` dans index.js. N'y mettre que de vrais avis.

**CV** : déposer le PDF dans `public/` et renseigner `cvUrl`.

## Hébergement

Les pages `/projets/...` sont gérées par React Router. `public/_redirects` s'en charge sur Netlify ;
ailleurs, rediriger toutes les adresses vers `index.html`.
