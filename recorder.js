import { QUALITY_RESOLUTIONS } from '../lib/presets.js'

// ----------------------------------------------------------------------------
// État "live" de l'enregistrement, partagé hors du cycle React.
// Le composant <Model> le lit dans useFrame pour piloter la rotation 360°
// exactement synchronisée avec la durée d'enregistrement.
// ----------------------------------------------------------------------------

export const liveRecording = {
  active: false, // true pendant la rotation enregistrée
  startTime: 0, // clock.elapsedTime au démarrage
  duration: 5, // secondes
  direction: 1, // 1 / -1
  axis: 'y', // 'x' | 'y' | 'z'
  baseRotation: 0, // rotation du modèle au démarrage
}

export function resolutionFor(quality) {
  return QUALITY_RESOLUTIONS[quality] || QUALITY_RESOLUTIONS['1080']
}

export function bitrateFor(quality) {
  switch (quality) {
    case '720':
      return 8_000_000
    case '1080':
      return 16_000_000
    case '1440':
      return 26_000_000
    case '4k':
      return 45_000_000
    default:
      return 16_000_000
  }
}

// Choisit le meilleur type MIME WebM disponible dans le navigateur.
// Si transparent === true, on privilégie un codec qui gère le canal alpha (VP9/VP8).
export function pickMimeType(transparent) {
  const candidates = transparent
    ? [
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm',
      ]
    : [
        'video/webm;codecs=vp9',
        'video/webm;codecs=vp8',
        'video/webm',
      ]
  for (const type of candidates) {
    if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(type)) {
      return type
    }
  }
  return 'video/webm'
}

// Déclenche le téléchargement d'un blob.
export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  // Laisse le temps au téléchargement de démarrer avant de révoquer.
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}
