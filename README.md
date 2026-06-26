# Weapon 360 Viewer

Un mini Sketchfab / Fab **100 % local** pour importer tes armes 3D, les afficher proprement, les faire tourner en 360° et **enregistrer une vidéo** de la rotation. Tout tourne dans le navigateur, aucun backend.

Stack : **React + Vite + Three.js + @react-three/fiber + @react-three/drei**, état géré avec **zustand**, enregistrement via **MediaRecorder (WebM)** + conversion **MP4 expérimentale (ffmpeg.wasm)**.

---

## Installation

```bash
npm install
```

## Lancer en développement

```bash
npm run dev
```

Puis ouvre l'URL affichée (par défaut `http://localhost:5173`).

## Build de production

```bash
npm run build
npm run preview
```

> ⚠️ **Important** : l'app a besoin des en-têtes **COOP / COEP** (`Cross-Origin-Opener-Policy: same-origin` + `Cross-Origin-Embedder-Policy: require-corp`) pour que la conversion MP4 (ffmpeg.wasm) fonctionne. Ces en-têtes sont déjà configurés dans `vite.config.js` pour `dev` **et** `preview`. Si tu héberges le dossier `dist/` ailleurs, il faudra reconfigurer ces en-têtes côté serveur. L'enregistrement **WebM** lui ne nécessite rien de spécial.

---

## Arborescence

```
weapon-360-viewer/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── store/
    │   └── useStore.js          # état global zustand (modèle, lumières, caméra, rendu, enregistrement…)
    ├── lib/
    │   ├── presets.js           # presets lumières + presets fond + résolutions export
    │   ├── three-utils.js       # centrage / normalisation taille / fit caméra
    │   ├── loaders.js           # chargement glb/gltf/fbx/obj + sanitize textures
    │   └── useImportModel.js    # hook d'import + gestion erreurs/loading
    ├── recording/
    │   ├── recorder.js          # MediaRecorder, mime/bitrate, état live lu par la boucle 3D
    │   └── ffmpegConvert.js     # conversion WebM -> MP4 via ffmpeg.wasm (CDN, lazy)
    ├── three/
    │   ├── Scene.jsx            # Canvas R3F + assemblage
    │   ├── Model.jsx            # affichage modèle + rotation turntable / 360 enregistrement
    │   ├── Lights.jsx           # key / fill / rim / ambient
    │   ├── Ground.jsx           # sol + grille
    │   ├── CameraController.jsx # OrbitControls + reset/fit/center/screenshot
    │   ├── RenderSettings.jsx   # tone mapping, exposition, fond (couleur/dégradé/transparent)
    │   └── Recorder.jsx         # capture de la scène 3D uniquement, résolution fixe
    └── components/
        ├── Toolbar.jsx          # barre du haut
        ├── SettingsPanel.jsx    # panneau de droite
        ├── ui/
        │   └── Controls.jsx     # Slider / Toggle / ColorInput / Select / Section
        └── sections/
            ├── ModelSection.jsx
            ├── BackgroundSection.jsx
            ├── CameraSection.jsx
            ├── LightingSection.jsx
            ├── TurntableSection.jsx
            ├── RecordingSection.jsx
            └── RenderQualitySection.jsx
```

---

## Utilisation rapide

1. **Import Model** (barre du haut ou glisser-déposer le fichier dans la fenêtre) : `.glb`, `.gltf`, `.fbx`, `.obj`. Le modèle est centré, redimensionné et la caméra se cale automatiquement.
2. Tourne autour à la souris, zoom à la molette, **Reset Camera** pour revenir à la vue par défaut.
3. **Background** : couleur unie + 9 presets, dégradé, ou transparent.
4. **Lighting** : 4 lumières réglables (on/off, intensité, couleur, position XYZ) + 6 presets dont *Fortnite Style*.
5. **Turntable** : rotation auto, vitesse, sens, axe Y/X/Z.
6. **Record Video** : durée (3/4/5/10 s), FPS (30/60), une rotation 360° complète propre, téléchargement auto.

### WebM vs MP4 (export vidéo)

- **WebM (MediaRecorder)** = format **natif du navigateur**, le plus **stable et rapide**. C'est l'export principal et recommandé. Fichier : `weapon_360_recording.webm`.
- **MP4 (ffmpeg.wasm)** = option **expérimentale**. La conversion se fait entièrement dans le navigateur (lente, gourmande). **Si la conversion échoue ou est trop lourde, l'app retombe automatiquement sur le WebM** sans perdre l'enregistrement.

> L'enregistrement capture **uniquement la scène 3D**, jamais l'interface. Pendant la capture la résolution est forcée (720p → 4K selon le réglage *Render Quality*) et les contrôles sont désactivés pour éviter les bugs.

---

## Notes techniques

- **Mémoire** : remplacer un modèle libère automatiquement l'ancien (géométries, matériaux, textures).
- **Robustesse** : message d'erreur si format invalide, loading pendant l'import, fallback matériau pour les `.obj` sans `.mtl`, recalcul des normales manquantes.
- **GLB conseillé** : pour les textures/Draco, privilégie un `.glb` auto-contenu (pas de décodeur Draco embarqué).
- **Fond transparent dans la vidéo** : le support de l'alpha en WebM dépend du navigateur et du lecteur utilisé.

## Bonus inclus

Screenshot PNG, Center Model, Fit Camera, vitesse de rotation modifiable en live, choix de l'axe (Y/X/Z), masquage de l'interface (bouton ou touche **H**).
