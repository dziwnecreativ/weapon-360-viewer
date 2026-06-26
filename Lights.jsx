import { useStore } from '../store/useStore.js'

// Quatre lumières façon studio : Key (Directional), Fill, Rim, Ambient.
// Toutes sont pilotées par le store (on/off, intensité, couleur, position).
// masterIntensity applique un multiplicateur global.
export default function Lights() {
  const lights = useStore((s) => s.lights)
  const master = useStore((s) => s.masterIntensity)
  const shadows = useStore((s) => s.shadows)
  const { key, fill, rim, ambient } = lights

  return (
    <>
      {ambient.enabled && <ambientLight intensity={ambient.intensity * master} color={ambient.color} />}

      {key.enabled && (
        <directionalLight
          position={key.position}
          intensity={key.intensity * master}
          color={key.color}
          castShadow={shadows}
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={0.5}
          shadow-camera-far={50}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
          shadow-bias={-0.0004}
        />
      )}

      {fill.enabled && (
        <directionalLight position={fill.position} intensity={fill.intensity * master} color={fill.color} />
      )}

      {rim.enabled && (
        <directionalLight position={rim.position} intensity={rim.intensity * master} color={rim.color} />
      )}
    </>
  )
}
