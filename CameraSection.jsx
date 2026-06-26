import { Section, Slider, Select } from '../ui/Controls.jsx'
import { useStore } from '../../store/useStore.js'

export default function CameraSection() {
  const fov = useStore((s) => s.fov)
  const toneMapping = useStore((s) => s.toneMapping)
  const exposure = useStore((s) => s.exposure)
  const masterIntensity = useStore((s) => s.masterIntensity)
  const setRender = useStore((s) => s.setRender)
  const recording = useStore((s) => s.recording)
  const api = useStore((s) => s.api)
  const hasModel = useStore((s) => !!s.modelObject)

  return (
    <Section title="Camera">
      <Slider
        label="FOV"
        value={fov}
        min={20}
        max={90}
        step={1}
        suffix="°"
        disabled={recording}
        onChange={(v) => setRender({ fov: v })}
      />
      <Select
        label="Tone mapping"
        value={toneMapping}
        disabled={recording}
        onChange={(v) => setRender({ toneMapping: v })}
        options={['None', 'Linear', 'Reinhard', 'Cineon', 'ACESFilmic', 'AgX']}
      />
      <Slider
        label="Exposition"
        value={exposure}
        min={0.1}
        max={3}
        step={0.05}
        disabled={recording}
        onChange={(v) => setRender({ exposure: v })}
      />
      <Slider
        label="Intensité scène"
        value={masterIntensity}
        min={0.1}
        max={3}
        step={0.05}
        disabled={recording}
        onChange={(v) => setRender({ masterIntensity: v })}
      />
      <div className="btn-row">
        <button className="btn" onClick={api.resetCamera} disabled={!hasModel || recording}>
          Reset Camera
        </button>
        <button className="btn" onClick={api.fitCamera} disabled={!hasModel || recording}>
          Fit Camera
        </button>
      </div>
    </Section>
  )
}
