import { Section, Slider, Toggle, Select } from '../ui/Controls.jsx'
import { useStore } from '../../store/useStore.js'

export default function TurntableSection() {
  const turntableOn = useStore((s) => s.turntableOn)
  const turntableSpeed = useStore((s) => s.turntableSpeed)
  const turntableDirection = useStore((s) => s.turntableDirection)
  const turntableAxis = useStore((s) => s.turntableAxis)
  const setTurntable = useStore((s) => s.setTurntable)
  const recording = useStore((s) => s.recording)
  const hasModel = useStore((s) => !!s.modelObject)

  return (
    <Section title="Turntable">
      <Toggle
        label="Rotation 360° auto"
        checked={turntableOn}
        disabled={recording}
        onChange={(v) => setTurntable({ turntableOn: v })}
      />
      <Slider
        label="Vitesse"
        value={turntableSpeed}
        min={5}
        max={180}
        step={1}
        suffix="°/s"
        disabled={recording}
        onChange={(v) => setTurntable({ turntableSpeed: v })}
      />
      <Select
        label="Sens"
        value={String(turntableDirection)}
        disabled={recording}
        onChange={(v) => setTurntable({ turntableDirection: parseInt(v, 10) })}
        options={[
          { value: '1', label: 'Droite →' },
          { value: '-1', label: '← Gauche' },
        ]}
      />
      <Select
        label="Axe de rotation"
        value={turntableAxis}
        disabled={recording}
        onChange={(v) => setTurntable({ turntableAxis: v })}
        options={[
          { value: 'y', label: 'Y (vertical, défaut)' },
          { value: 'x', label: 'X' },
          { value: 'z', label: 'Z' },
        ]}
      />
      <button
        className="btn primary block"
        disabled={!hasModel || recording}
        onClick={() => setTurntable({ turntableOn: true })}
      >
        Start 360 Preview
      </button>
      <p className="hint">La vitesse et le sens se règlent en direct pendant la preview.</p>
    </Section>
  )
}
