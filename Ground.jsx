import { Grid } from '@react-three/drei'
import { useStore } from '../store/useStore.js'

// Sol + grille. Le sol reçoit les ombres ; la grille est purement visuelle
// (elle n'apparaît pas forcément utile à l'enregistrement mais reste optionnelle).
export default function Ground() {
  const showFloor = useStore((s) => s.showFloor)
  const showGrid = useStore((s) => s.showGrid)
  const floorColor = useStore((s) => s.floorColor)
  const shadows = useStore((s) => s.shadows)

  return (
    <group>
      {showFloor && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.15, 0]} receiveShadow={shadows}>
          <planeGeometry args={[60, 60]} />
          <meshStandardMaterial color={floorColor} roughness={0.95} metalness={0.0} />
        </mesh>
      )}

      {showGrid && (
        <Grid
          position={[0, -1.14, 0]}
          args={[60, 60]}
          cellSize={0.5}
          cellThickness={0.6}
          cellColor="#3a3f4b"
          sectionSize={2.5}
          sectionThickness={1.1}
          sectionColor="#566177"
          fadeDistance={28}
          fadeStrength={1.4}
          followCamera={false}
          infiniteGrid
        />
      )}
    </group>
  )
}
