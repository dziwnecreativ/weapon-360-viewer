import { useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { useStore } from '../store/useStore.js'
import {
  liveRecording,
  resolutionFor,
  bitrateFor,
  pickMimeType,
  downloadBlob,
} from '../recording/recorder.js'
import { convertWebmToMp4 } from '../recording/ffmpegConvert.js'

// Enregistre UNIQUEMENT le canvas 3D (pas l'interface) via MediaRecorder.
// Pendant l'enregistrement :
//  - on force une résolution de sortie fixe (720p/1080p/1440p/4K) en 16:9
//  - le modèle fait exactement une rotation 360° calée sur la durée choisie
//  - une barre de progression est mise à jour
//  - à la fin : téléchargement WebM (ou conversion MP4 expérimentale)
export default function Recorder() {
  const { gl, camera, scene } = useThree()
  const rec = useRef({ recorder: null, chunks: [], stopping: false, saved: null })
  const lastProgress = useRef(0)

  const beginRecording = (now) => {
    const st = useStore.getState()
    const canvas = gl.domElement

    // Sauvegarde de l'état d'affichage courant pour restauration ensuite.
    rec.current.saved = {
      cssW: canvas.clientWidth,
      cssH: canvas.clientHeight,
      dpr: gl.getPixelRatio(),
      aspect: camera.aspect,
    }

    // Résolution de sortie fixe (16:9).
    const { w, h } = resolutionFor(st.quality)
    gl.setPixelRatio(1)
    gl.setSize(w, h, false) // change le buffer interne, garde la taille CSS
    camera.aspect = w / h
    camera.updateProjectionMatrix()

    // Flux vidéo depuis le canvas, au FPS demandé.
    const stream = canvas.captureStream(st.recordFps)
    const transparent = st.bgMode === 'transparent'
    const mimeType = pickMimeType(transparent)
    let recorder
    try {
      recorder = new MediaRecorder(stream, {
        mimeType,
        videoBitsPerSecond: bitrateFor(st.quality),
      })
    } catch {
      recorder = new MediaRecorder(stream)
    }

    const chunks = []
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data)
    }
    recorder.onstop = () => handleStop(chunks)
    rec.current.recorder = recorder
    rec.current.chunks = chunks
    rec.current.stopping = false

    // Paramètres de la rotation enregistrée (lus par <Model>).
    liveRecording.active = true
    liveRecording.startTime = now
    liveRecording.duration = st.recordDuration
    liveRecording.direction = st.turntableDirection
    liveRecording.axis = st.turntableAxis

    recorder.start(250) // chunks périodiques = plus robuste entre navigateurs
    lastProgress.current = 0
    useStore.setState({
      recordRequested: false,
      recordStatus: 'Enregistrement…',
      recordProgress: 0,
    })
  }

  const finishRecording = () => {
    liveRecording.active = false
    const r = rec.current.recorder
    if (r && r.state !== 'inactive') r.stop()
  }

  const restoreSize = () => {
    const saved = rec.current.saved
    if (!saved) return
    gl.setPixelRatio(saved.dpr)
    gl.setSize(saved.cssW, saved.cssH, true)
    camera.aspect = saved.cssW / saved.cssH
    camera.updateProjectionMatrix()
  }

  const handleStop = async (chunks) => {
    restoreSize()
    const st = useStore.getState()
    const webmBlob = new Blob(chunks, { type: 'video/webm' })

    if (st.recordFormat === 'mp4') {
      useStore.setState({ recordStatus: 'Conversion MP4 (expérimental)…', recordProgress: 1 })
      try {
        const mp4 = await convertWebmToMp4(webmBlob, {
          onProgress: (p) =>
            useStore.setState({
              recordProgress: p,
              recordStatus: `Conversion MP4… ${Math.round(p * 100)}%`,
            }),
          onStatus: (s) => useStore.setState({ recordStatus: s }),
        })
        downloadBlob(mp4, 'weapon_360_recording.mp4')
        useStore.setState({ recordStatus: 'Vidéo MP4 téléchargée ✓' })
      } catch (err) {
        console.error('Conversion MP4 échouée :', err)
        downloadBlob(webmBlob, 'weapon_360_recording.webm')
        useStore.setState({ recordStatus: 'Conversion MP4 impossible — WebM exporté à la place.' })
      }
    } else {
      downloadBlob(webmBlob, 'weapon_360_recording.webm')
      useStore.setState({ recordStatus: 'Vidéo WebM téléchargée ✓' })
    }

    rec.current = { recorder: null, chunks: [], stopping: false, saved: null }
    useStore.setState({ recording: false, recordProgress: 0 })
    setTimeout(() => {
      if (!useStore.getState().recording) useStore.setState({ recordStatus: '' })
    }, 4500)
  }

  useFrame((state) => {
    const now = state.clock.elapsedTime
    const st = useStore.getState()

    // Démarrage demandé par l'UI.
    if (st.recordRequested && !rec.current.recorder) {
      beginRecording(now)
      return
    }

    // Progression + arrêt automatique.
    if (liveRecording.active && rec.current.recorder && !rec.current.stopping) {
      const elapsed = now - liveRecording.startTime
      const p = Math.min(elapsed / liveRecording.duration, 1)
      if (p - lastProgress.current >= 0.02 || p >= 1) {
        lastProgress.current = p
        useStore.setState({ recordProgress: p })
      }
      if (elapsed >= liveRecording.duration) {
        rec.current.stopping = true
        finishRecording()
      }
    }
  })

  return null
}
