import { useEffect, useRef } from 'react'
import { useThree, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'
import { useStore } from '../store/useStore.js'
import { fitCameraToObject } from '../lib/three-utils.js'
import { downloadBlob } from '../recording/recorder.js'

// Gère OrbitControls + les actions impératives caméra (reset / fit / center)
// et le screenshot PNG. Les fonctions sont enregistrées dans le store pour
// être appelées depuis la barre d'outils et le panneau.
export default function CameraController({ modelRef, apiRef }) {
  const { camera, gl, scene, controls } = useThree()
  const controlsRef = useRef(null)
  const initialCam = useRef(null) // état caméra de référence pour "Reset"
  const fov = useStore((s) => s.fov)
  const recording = useStore((s) => s.recording)
  const registerApi = useStore((s) => s.registerApi)

  // FOV dynamique.
  useEffect(() => {
    camera.fov = fov
    camera.updateProjectionMatrix()
  }, [fov, camera])

  useEffect(() => {
    const doFit = () => {
      const obj = modelRef.current
      if (!obj) return
      const res = fitCameraToObject(camera, obj, controlsRef.current, 1.4)
      if (res) {
        initialCam.current = {
          position: camera.position.clone(),
          target: controlsRef.current ? controlsRef.current.target.clone() : new THREE.Vector3(),
        }
      }
    }

    const doReset = () => {
      if (!initialCam.current) {
        doFit()
        return
      }
      camera.position.copy(initialCam.current.position)
      if (controlsRef.current) {
        controlsRef.current.target.copy(initialCam.current.target)
        controlsRef.current.update()
      }
    }

    const doCenter = () => {
      const obj = modelRef.current
      if (!obj) return
      // Recentre géométriquement le pivot sur l'origine puis recadre.
      const box = new THREE.Box3().setFromObject(obj)
      const center = new THREE.Vector3()
      box.getCenter(center)
      obj.position.sub(center)
      obj.updateMatrixWorld(true)
      doFit()
    }

    const doScreenshot = () => {
      // Rendu frais pour garantir un buffer à jour, puis export PNG.
      gl.render(scene, camera)
      gl.domElement.toBlob((blob) => {
        if (blob) downloadBlob(blob, 'weapon_screenshot.png')
      }, 'image/png')
    }

    // API exposée à la barre d'outils / panneau via le store.
    registerApi({
      resetCamera: doReset,
      fitCamera: doFit,
      centerModel: doCenter,
      screenshot: doScreenshot,
    })

    // API directe pour le cadrage auto à l'arrivée d'un nouveau modèle.
    if (apiRef) apiRef.current = { onNewModel: doFit }
  }, [camera, gl, scene, registerApi, modelRef, apiRef])

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enabled={!recording}
      enablePan
      enableDamping
      dampingFactor={0.08}
      minDistance={0.4}
      maxDistance={40}
    />
  )
}
