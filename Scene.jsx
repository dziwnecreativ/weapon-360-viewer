import { useCallback, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { useStore } from '../store/useStore.js'
import Model from './Model.jsx'
import Lights from './Lights.jsx'
import Ground from './Ground.jsx'
import CameraController from './CameraController.jsx'
import RenderSettings from './RenderSettings.jsx'
import Recorder from './Recorder.jsx'

// Conteneur de la scène 3D. Le canvas est l'unique surface capturée à
// l'enregistrement (l'UICSS autour n'est pas filmée).
export default function Scene() {
  const shadows = useStore((s) => s.shadows)
  const modelRef = useRef(null) // dernier modèle normalisé (pivot)
  const cameraApiRef = useRef(null)

  const handleModelReady = useCallback((obj) => {
    modelRef.current = obj
    // Cadre la caméra automatiquement sur le nouveau modèle.
    if (cameraApiRef.current) cameraApiRef.current.onNewModel()
  }, [])

  return (
    <Canvas
      shadows={shadows}
      dpr={[1, 2]}
      gl={{
        preserveDrawingBuffer: true, // requis pour screenshot + capture stable
        alpha: true, // fond transparent possible
        antialias: true,
      }}
      camera={{ position: [3, 2, 3], fov: 45, near: 0.1, far: 1000 }}
    >
      <RenderSettings />
      <Lights />
      <Ground />
      <Model onModelReady={handleModelReady} />
      <CameraController modelRef={modelRef} apiRef={cameraApiRef} />
      <Recorder />
    </Canvas>
  )
}
