import { Section, Select, ColorInput } from '../ui/Controls.jsx'
import { useStore } from '../../store/useStore.js'
import { BG_PRESETS } from '../../lib/presets.js'

export default function BackgroundSection() {
  const bgMode = useStore((s) => s.bgMode)
  const bgColor = useStore((s) => s.bgColor)
  const bgGradientTop = useStore((s) => s.bgGradientTop)
  const bgGradientBottom = useStore((s) => s.bgGradientBottom)
  const setBg = useStore((s) => s.setBg)
  const recording = useStore((s) => s.recording)

  return (
    <Section title="Background">
      <Select
        label="Mode"
        value={bgMode}
        disabled={recording}
        onChange={(v) => setBg({ bgMode: v })}
        options={[
          { value: 'color', label: 'Couleur unie' },
          { value: 'gradient', label: 'Dégradé' },
          { value: 'transparent', label: 'Transparent' },
        ]}
      />

      {bgMode === 'color' && (
        <>
          <ColorInput
            label="Couleur"
            value={bgColor}
            disabled={recording}
            onChange={(v) => setBg({ bgColor: v })}
          />
          <div className="swatches">
            {BG_PRESETS.map((p) => (
              <button
                key={p.name}
                className="swatch"
                title={p.name}
                style={{ background: p.color }}
                disabled={recording}
                onClick={() => setBg({ bgMode: 'color', bgColor: p.color })}
              />
            ))}
          </div>
        </>
      )}

      {bgMode === 'gradient' && (
        <>
          <ColorInput
            label="Haut"
            value={bgGradientTop}
            disabled={recording}
            onChange={(v) => setBg({ bgGradientTop: v })}
          />
          <ColorInput
            label="Bas"
            value={bgGradientBottom}
            disabled={recording}
            onChange={(v) => setBg({ bgGradientBottom: v })}
          />
        </>
      )}

      {bgMode === 'transparent' && (
        <p className="hint">
          Fond transparent : exporté en WebM avec canal alpha (le rendu alpha dépend du navigateur et du
          lecteur vidéo).
        </p>
      )}
    </Section>
  )
}
