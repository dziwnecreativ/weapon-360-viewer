import { Section, Slider, Toggle, ColorInput, Select } from '../ui/Controls.jsx'
import { useStore } from '../../store/useStore.js'
import { LIGHT_PRESETS } from '../../lib/presets.js'

const LABELS = {
  key: 'Directional (Key)',
  fill: 'Fill Light',
  rim: 'Rim Light',
  ambient: 'Ambient Light',
}

function LightControls({ lightKey }) {
  const light = useStore((s) => s.lights[lightKey])
  const setLight = useStore((s) => s.setLight)
  const setLightAxis = useStore((s) => s.setLightAxis)
  const recording = useStore((s) => s.recording)
  const hasPosition = lightKey !== 'ambient'

  return (
    <div className="light-block">
      <Toggle
        label={LABELS[lightKey]}
        checked={light.enabled}
        disabled={recording}
        onChange={(v) => setLight(lightKey, { enabled: v })}
      />
      {light.enabled && (
        <div className="light-body">
          <Slider
            label="Intensité"
            value={light.intensity}
            min={0}
            max={6}
            step={0.05}
            disabled={recording}
            onChange={(v) => setLight(lightKey, { intensity: v })}
          />
          <ColorInput
            label="Couleur"
            value={light.color}
            disabled={recording}
            onChange={(v) => setLight(lightKey, { color: v })}
          />
          {hasPosition && (
            <div className="xyz">
              {['X', 'Y', 'Z'].map((axisLabel, i) => (
                <Slider
                  key={axisLabel}
                  label={axisLabel}
                  value={light.position[i]}
                  min={-12}
                  max={12}
                  step={0.1}
                  disabled={recording}
                  onChange={(v) => setLightAxis(lightKey, i, v)}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default function LightingSection() {
  const applyLightPreset = useStore((s) => s.applyLightPreset)
  const recording = useStore((s) => s.recording)

  return (
    <Section title="Lighting">
      <Select
        label="Preset"
        value=""
        disabled={recording}
        onChange={(v) => v && applyLightPreset(v)}
        options={[{ value: '', label: 'Choisir un preset…' }, ...Object.keys(LIGHT_PRESETS)]}
      />
      <LightControls lightKey="key" />
      <LightControls lightKey="fill" />
      <LightControls lightKey="rim" />
      <LightControls lightKey="ambient" />
    </Section>
  )
}
