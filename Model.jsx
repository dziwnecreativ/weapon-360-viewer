import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useStore } from '../store/useStore.js'
import { normalizeModel, disposeObject, setAxisRotation } from '../lib/three-utils.js'
import { liveRecording } from '../recording/recorder.js'

// Affiche le modèle chargé, gère la rotation automatique (turntable) et la
// rotation 360° parfaitement calée sur la durée pendant l'enregistrement.
export default function Model({ onModelReady }) {
  const modelObject = useStore((s) => s.modelObject)
  const turntableOn = useStore((s) => s.turntableOn)
  const turntableSpeed = useStore((s) => s.turntableSpeed)
  const turntableDirection = useStore((s) => s.turntableDirection)
  const turntableAxis = useStore((s) => s.turntableAxis)

  const groupRef = useRef(null)
  const prevLiveRef = useRef(false)

  // Normalise (centre + met à l'échelle) le modèle, et nettoie l'ancien.
  const normalized = useMemo(() => {
    if (!modelObject) return null
    return normalizeModel(modelObject)
  }, [modelObject])

  // Prévient le parent quand un nouveau modèle est prêt (pour cadrer la caméra).
  useEffect(() => {
    if (normalized && onModelReady) {
      // Laisse un tick pour que la matrice monde soit à jour.
      const id = requestAnimationFrame(() => onModelReady(normalized))
      return () => cancelAnimationFrame(id)
    }
  }, [normalized, onModelReady])

  // Nettoyage mémoire du modèle précédent au démontage / remplacement.
  useEffect(() => {
    return () => {
      if (normalized) disposeObject(normalized)
    }
  }, [normalized])

  useFrame((state, delta) => {
    const group = groupRef.current
    if (!group) return

    if (liveRecording.active) {
      // Au passage en mode enregistrement, on mémorise la rotation de départ.
      if (!prevLiveRef.current) {
        liveRecording.baseRotation = group.rotation[liveRecording.axis]
        prevLiveRef.current = true
      }
      const t = (state.clock.elapsedTime - liveRecording.startTime) / liveRecording.duration
      const clamped = Math.min(Math.max(t, 0), 1)
      const angle = clamped * Math.PI * 2 * liveRecording.direction
      setAxisRotation(group, liveRecording.axis, liveRecording.baseRotation + angle)
    } else {
      prevLiveRef.current = false
      if (turntableOn) {
        const speedRad = (turntableSpeed * Math.PI) / 180
        group.rotation[turntableAxis] += speedRad * turntableDirection * delta
      }
    }
  })

  if (!normalized) return null
  return <primitive ref={groupRef} object={normalized} />
}
