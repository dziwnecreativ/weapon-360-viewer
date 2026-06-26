import { Section, Toggle, Select, ColorInput } from '../ui/Controls.jsx'
import { useStore } from '../../store/useStore.js'
import { QUALITY_RESOLUTIONS } from '../../lib/presets.js'

export default function RenderQualitySection() {
  const showGrid = useStore((s) => s.showGrid)
  const showFloor = useStore((s) => s.showFloor)
  const floorColor = useStore((s) => s.floorColor)
  const shadows = useStore((s) => s.shadows)
  const quality = useStore((s) => s.quality)
  const setRender = useStore((s) => s.setRender)
  const recording = useStore((s) => s.recording)

  const qualityOptions = Object.entries(QUALITY_RESOLUTIONS).map(([value, r]) => ({
    value,
    label: `${r.label} (${r.w}×${r.h})`,
  }))

  return (
    <Section title="Render Quality">
      <Select
        label="Résolution export"
        value={quality}
        disabled={recording}
        onChange={(v) => setRender({ quality: v })}
        options={qualityOptions}
      />
      <Toggle
        label="Grille"
        checked={showGrid}
        disabled={recording}
        onChange={(v) => setRender({ showGrid: v })}
      />
      <Toggle
        label="Sol"
        checked={showFloor}
        disabled={recording}
        onChange={(v) => setRender({ showFloor: v })}
      />
      {showFloor && (
        <ColorInput
          label="Couleur du sol"
          value={floorColor}
          disabled={recording}
          onChange={(v) => setRender({ floorColor: v })}
        />
      )}
      <Toggle
        label="Ombres"
        checked={shadows}
        disabled={recording}
        onChange={(v) => setRender({ shadows: v })}
      />
      <p className="hint">La résolution s'applique à la vidéo et au screenshot (sortie 16:9).</p>
    </Section>
  )
}
