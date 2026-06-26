// ----------------------------------------------------------------------------
// Presets de lumières et d'arrière-plan.
// Chaque lumière : { enabled, intensity, color, position:[x,y,z] }
// ----------------------------------------------------------------------------

export const DEFAULT_LIGHTS = {
  key: { enabled: true, intensity: 2.5, color: '#ffffff', position: [4, 6, 5] },
  fill: { enabled: true, intensity: 1.0, color: '#cdd6ff', position: [-5, 3, 4] },
  rim: { enabled: true, intensity: 2.0, color: '#ffffff', position: [-3, 5, -6] },
  ambient: { enabled: true, intensity: 0.4, color: '#ffffff', position: [0, 0, 0] },
}

export const LIGHT_PRESETS = {
  'Studio Soft': {
    lights: {
      key: { enabled: true, intensity: 2.2, color: '#fff6ea', position: [4, 6, 5] },
      fill: { enabled: true, intensity: 1.4, color: '#eaf0ff', position: [-5, 4, 4] },
      rim: { enabled: true, intensity: 1.2, color: '#ffffff', position: [-2, 5, -6] },
      ambient: { enabled: true, intensity: 0.6, color: '#ffffff', position: [0, 0, 0] },
    },
  },
  'Bright Product': {
    lights: {
      key: { enabled: true, intensity: 3.2, color: '#ffffff', position: [3, 7, 6] },
      fill: { enabled: true, intensity: 2.2, color: '#ffffff', position: [-6, 4, 5] },
      rim: { enabled: true, intensity: 1.8, color: '#ffffff', position: [-3, 6, -5] },
      ambient: { enabled: true, intensity: 0.9, color: '#ffffff', position: [0, 0, 0] },
    },
  },
  'Dark Dramatic': {
    lights: {
      key: { enabled: true, intensity: 3.5, color: '#ffe9c7', position: [6, 5, 3] },
      fill: { enabled: false, intensity: 0.4, color: '#3a4a7a', position: [-5, 2, 4] },
      rim: { enabled: true, intensity: 3.0, color: '#7aa2ff', position: [-4, 4, -6] },
      ambient: { enabled: true, intensity: 0.08, color: '#20243a', position: [0, 0, 0] },
    },
  },
  'Cartoon Clean': {
    lights: {
      key: { enabled: true, intensity: 2.8, color: '#ffffff', position: [3, 8, 4] },
      fill: { enabled: true, intensity: 2.4, color: '#ffffff', position: [-4, 5, 4] },
      rim: { enabled: false, intensity: 1.0, color: '#ffffff', position: [-3, 4, -5] },
      ambient: { enabled: true, intensity: 1.2, color: '#ffffff', position: [0, 0, 0] },
    },
  },
  'Fortnite Style': {
    lights: {
      key: { enabled: true, intensity: 3.0, color: '#fff2d6', position: [5, 7, 5] },
      fill: { enabled: true, intensity: 1.6, color: '#9ad7ff', position: [-6, 3, 4] },
      rim: { enabled: true, intensity: 3.2, color: '#ff7bd5', position: [-4, 5, -6] },
      ambient: { enabled: true, intensity: 0.5, color: '#bfe3ff', position: [0, 0, 0] },
    },
  },
  'Neutral Fab Style': {
    lights: {
      key: { enabled: true, intensity: 2.5, color: '#ffffff', position: [4, 6, 5] },
      fill: { enabled: true, intensity: 1.0, color: '#cdd6ff', position: [-5, 3, 4] },
      rim: { enabled: true, intensity: 2.0, color: '#ffffff', position: [-3, 5, -6] },
      ambient: { enabled: true, intensity: 0.4, color: '#ffffff', position: [0, 0, 0] },
    },
  },
}

export const BG_PRESETS = [
  { name: 'Blanc', color: '#ffffff' },
  { name: 'Noir', color: '#000000' },
  { name: 'Gris clair', color: '#d8dbe0' },
  { name: 'Bleu ciel', color: '#7ec8ff' },
  { name: 'Vert', color: '#3fbf6a' },
  { name: 'Rose', color: '#ff8fc8' },
  { name: 'Jaune', color: '#ffd23f' },
  { name: 'Rouge', color: '#e54b4b' },
  { name: 'Violet', color: '#8b5cf6' },
]

export const QUALITY_RESOLUTIONS = {
  '720': { w: 1280, h: 720, label: '720p' },
  '1080': { w: 1920, h: 1080, label: '1080p' },
  '1440': { w: 2560, h: 1440, label: '1440p' },
  '4k': { w: 3840, h: 2160, label: '4K' },
}
