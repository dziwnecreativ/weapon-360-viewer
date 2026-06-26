import { useEffect, useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useStore } from '../store/useStore.js'

const TONE_MAPPING = {
  None: THREE.NoToneMapping,
  Linear: THREE.LinearToneMapping,
  Reinhard: THREE.ReinhardToneMapping,
  Cineon: THREE.CineonToneMapping,
  ACESFilmic: THREE.ACESFilmicToneMapping,
  AgX: THREE.AgXToneMapping ?? THREE.ACESFilmicToneMapping,
}

// Génère une texture de dégradé vertical pour l'arrière-plan (visible aussi
// dans la vidéo enregistrée, contrairement à un dégradé CSS).
function makeGradientTexture(top, bottom) {
  const canvas = document.createElement('canvas')
  canvas.width = 16
  canvas.height = 256
  const ctx = canvas.getContext('2d')
  const grad = ctx.createLinearGradient(0, 0, 0, 256)
  grad.addColorStop(0, top)
  grad.addColorStop(1, bottom)
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, 16, 256)
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

// Applique tone mapping, exposition et arrière-plan de scène.
export default function RenderSettings() {
  const { gl, scene } = useThree()
  const toneMapping = useStore((s) => s.toneMapping)
  const exposure = useStore((s) => s.exposure)
  const bgMode = useStore((s) => s.bgMode)
  const bgColor = useStore((s) => s.bgColor)
  const bgGradientTop = useStore((s) => s.bgGradientTop)
  const bgGradientBottom = useStore((s) => s.bgGradientBottom)

  useEffect(() => {
    gl.toneMapping = TONE_MAPPING[toneMapping] ?? THREE.ACESFilmicToneMapping
    gl.toneMappingExposure = exposure
  }, [gl, toneMapping, exposure])

  const gradientTexture = useMemo(() => {
    if (bgMode !== 'gradient') return null
    return makeGradientTexture(bgGradientTop, bgGradientBottom)
  }, [bgMode, bgGradientTop, bgGradientBottom])

  useEffect(() => {
    if (bgMode === 'transparent') {
      scene.background = null
    } else if (bgMode === 'gradient') {
      scene.background = gradientTexture
    } else {
      scene.background = new THREE.Color(bgColor)
    }
    return () => {
      if (gradientTexture) gradientTexture.dispose()
    }
  }, [scene, bgMode, bgColor, gradientTexture])

  return null
}
