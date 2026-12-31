# Riri w Aichouchtou

Une expérience romantique interactive, cinématographique et entièrement statique, créée pour Aichouchti.

## Lancer le site

Aucune installation ni compilation n'est nécessaire.

```bash
cd juste-nous
python -m http.server 8000
```

Puis ouvre `http://localhost:8000` dans ton navigateur.

Le site est également prêt pour GitHub Pages, Netlify ou Vercel : il suffit de déployer le dossier `juste-nous/` tel quel.

## Personnaliser tout le contenu

**Tous les textes personnels sont dans `js/content.js`.** C'est le seul fichier à modifier pour changer :

| Section | Clé dans `content.js` |
| --- | --- |
| Surnoms, nom de la page, date de début, audio | `config` |
| Écran d'accueil & enveloppe | `intro` |
| Lettre & petit mot du cœur (`lettre.txt`) | `letter` |
| Photos, légendes & descriptions du musée | `gallery.memories` |
| Bouton « Voir toutes les photos » | `gallery.allPhotosLabel` |
| 6 vœux pour la nouvelle année | `wishes` |
| Finale, compteur « ensemble depuis… », message caché & secret du pied de page | `finale` |
| Dernière question & bouton « Non » insaisissable | `finalQuestion` |

### Ajouter ou remplacer des photos

1. Dépose tes `.jpg` dans `assets/images/memories/`.
2. Ajoute ou modifie un objet dans `gallery.memories` :

```js
{
  image: 'assets/images/memories/memory-09.jpg',
  title: 'Mois / année',
  date: 'Petit repère',
  description: 'Ce que tu veux raconter sur ce moment.',
  caption: 'Légende manuscrite sur le Polaroid'
}
```

Les 8 photos du musée proviennent du dossier `photos/`, redimensionnées et optimisées pour un chargement rapide.

Si une image est absente, un cadre élégant remplace automatiquement l'image (aucune icône cassée).

### Page « Toutes nos photos »

Le bouton **Voir toutes les photos** de la galerie ouvre `all-photos.html`, une page séparée qui rassemble les **58 photos** du dossier `photos/`, optimisées dans `assets/images/all/` et listées dans `js/all-photos-data.js`. Clique sur une photo pour l'agrandir (navigation `Échap`, `←`, `→`, balayage tactile).

Pour mettre à jour cette collection : ajoute les photos optimisées dans `assets/images/all/` et complète le tableau `window.JUSTE_NOUS_ALL_PHOTOS` dans `js/all-photos-data.js`.

### Compteur de temps

Le compteur de la finale affiche le temps écoulé depuis **`config.relationshipStart`** (`2026-03-31`, heure locale) : jours ensemble, heures, minutes et secondes. Modifie cette date dans `js/content.js` pour la personnaliser.

### Musique de fond

- Aucune lecture automatique : la musique démarre uniquement au clic sur le bouton en bas à gauche.
- Morceau actif : **« Raindance — Dave ft. Tems »** (`assets/audio/raindance-dave-ft-tems.mp3`, `config.audioAvailable: true`).
- Pour changer de morceau : remplace le fichier ou modifie `config.audioPrimary` / `config.audioFallback` dans `js/content.js`.
- Le bouton à côté contrôle le mute/unmute ; les petits effets sonores discrets respectent ce réglage.

### Polices & icônes

Les polices Google Fonts (**Cormorant Garamond**, **DM Sans**, **Caveat**) sont bundlées dans `assets/fonts/` et **Lucide Icons** dans `js/vendor/lucide.min.js` afin que le site fonctionne entièrement hors connexion. Une ligne commentée dans `index.html` permet de basculer sur le CDN Google Fonts si souhaité.

## Architecture

```
juste-nous/
├── index.html                # l'expérience principale
├── all-photos.html           # page avec toutes les photos
├── css/
│   ├── style.css             # palette, typographie, composants
│   ├── animations.css        # keyframes & prefers-reduced-motion
│   ├── responsive.css        # 360px → 1920px
│   └── all-photos.css        # grille & lightbox de la page photos
├── js/
│   ├── content.js            # ★ tout le contenu personnel éditable
│   ├── main.js               # bootstrap, utilitaires, navigation
│   ├── animations.js         # étoiles, révélations, compteur, célébration
│   ├── gallery.js            # Polaroids & lightbox du musée
│   ├── all-photos.js         # grille & lightbox de toutes les photos
│   ├── all-photos-data.js    # liste des 58 photos optimisées
│   ├── interactions.js       # enveloppe, vœux, question finale, secrets
│   ├── music.js              # lecteur audio & visualiseur
│   └── vendor/lucide.min.js
└── assets/
    ├── images/memories/      # memory-01.jpg … memory-08.jpg
    ├── images/all/           # photo-01.jpg … photo-58.jpg
    ├── audio/                # raindance-dave-ft-tems.mp3
    └── fonts/                # WOFF2 locaux
```

## Accessibilité & performance

- HTML sémantique, navigation au clavier (lightbox : `Échap`, `←`, `→`, `Tab`), `aria-*` sur les contrôles.
- `prefers-reduced-motion` respecté, animations allégées sur mobile.
- Images en `loading="lazy"`, assets locaux optimisés, aucun framework ni dépendance externe obligatoire.
