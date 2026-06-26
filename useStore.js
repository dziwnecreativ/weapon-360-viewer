import { create } from 'zustand'
import { LIGHT_PRESETS, DEFAULT_LIGHTS } from '../lib/presets.js'

// ----------------------------------------------------------------------------
// Store global : tout l'état du viewer passe par ici.
// On garde les objets THREE (modèle chargé, API impératives) hors du cycle
// de rendu React quand c'est possible, pour éviter les re-render inutiles.
// ----------------------------------------------------------------------------

export const useStore = create((set, get) => ({
  // --- Modèle ------------------------------------------------------------
  modelObject: null, // THREE.Object3D chargé (ou null)
  modelName: '',
  loading: false,
  error: null,

  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  setModel: (modelObject, modelName) =>
    set({ modelObject, modelName, loading: false, error: null }),
  clearModel: () => set({ modelObject: null, modelName: '' }),

  // --- Arrière-plan ------------------------------------------------------
  bgMode: 'color', // 'color' | 'gradient' | 'transparent'
  bgColor: '#1a1d24',
  bgGradientTop: '#2b3a55',
  bgGradientBottom: '#0d0f13',
  setBg: (patch) => set(patch),

  // --- Caméra / rendu ----------------------------------------------------
  fov: 45,
  toneMapping: 'ACESFilmic', // None | Linear | Reinhard | Cineon | ACESFilmic | AgX
  exposure: 1.0,
  masterIntensity: 1.0, // multiplicateur global d'éclairage
  showGrid: true,
  showFloor: true,
  floorColor: '#15171c',
  shadows: true,
  quality: '1080', // 720 | 1080 | 1440 | 4k
  setRender: (patch) => set(patch),

  // --- Lumières ----------------------------------------------------------
  lights: structuredClone(DEFAULT_LIGHTS),
  setLight: (key, patch) =>
    set((s) => ({ lights: { ...s.lights, [key]: { ...s.lights[key], ...patch } } })),
  setLightAxis: (key, axis, value) =>
    set((s) => {
      const pos = [...s.lights[key].position]
      pos[axis] = value
      return { lights: { ...s.lights, [key]: { ...s.lights[key], position: pos } } }
    }),
  applyLightPreset: (name) => {
    const preset = LIGHT_PRESETS[name]
    if (!preset) return
    set({ lights: structuredClone(preset.lights) })
  },

  // --- Turntable (rotation auto) ----------------------------------------
  turntableOn: false,
  turntableSpeed: 30, // degrés / seconde
  turntableDirection: 1, // 1 = droite, -1 = gauche
  turntableAxis: 'y', // 'x' | 'y' | 'z'
  setTurntable: (patch) => set(patch),
  toggleTurntable: () => set((s) => ({ turntableOn: !s.turntableOn })),

  // --- Enregistrement vidéo ---------------------------------------------
  recording: false,
  recordRequested: false, // signal pour démarrer dans la boucle de rendu
  recordDuration: 5, // secondes
  recordFps: 30, // 30 | 60
  recordFormat: 'webm', // 'webm' | 'mp4'
  recordProgress: 0, // 0..1
  recordStatus: '', // texte d'état affiché à l'UI
  setRecord: (patch) => set(patch),
  requestRecording: () => {
    if (get().recording || !get().modelObject) return
    set({ recordRequested: true, recording: true, recordProgress: 0, recordStatus: 'Préparation…' })
  },

  // --- UI ----------------------------------------------------------------
  hideUI: false,
  setHideUI: (hideUI) => set({ hideUI }),
  toggleHideUI: () => set((s) => ({ hideUI: !s.hideUI })),

  // --- API impératives enregistrées par la scène 3D ---------------------
  // (reset / fit / center caméra, screenshot). Stockées hors React.
  api: {
    resetCamera: () => {},
    fitCamera: () => {},
    centerModel: () => {},
    screenshot: () => {},
  },
  registerApi: (api) => set((s) => ({ api: { ...s.api, ...api } })),
}))
