import { Section, Select } from '../ui/Controls.jsx'
import { useStore } from '../../store/useStore.js'

export default function RecordingSection() {
  const recordDuration = useStore((s) => s.recordDuration)
  const recordFps = useStore((s) => s.recordFps)
  const recordFormat = useStore((s) => s.recordFormat)
  const recording = useStore((s) => s.recording)
  const recordProgress = useStore((s) => s.recordProgress)
  const recordStatus = useStore((s) => s.recordStatus)
  const setRecord = useStore((s) => s.setRecord)
  const requestRecording = useStore((s) => s.requestRecording)
  const hasModel = useStore((s) => !!s.modelObject)

  return (
    <Section title="Recording">
      <Select
        label="Durée"
        value={String(recordDuration)}
        disabled={recording}
        onChange={(v) => setRecord({ recordDuration: parseInt(v, 10) })}
        options={[
          { value: '3', label: '3 secondes' },
          { value: '4', label: '4 secondes' },
          { value: '5', label: '5 secondes' },
          { value: '10', label: '10 secondes' },
        ]}
      />
      <Select
        label="FPS"
        value={String(recordFps)}
        disabled={recording}
        onChange={(v) => setRecord({ recordFps: parseInt(v, 10) })}
        options={[
          { value: '30', label: '30 FPS' },
          { value: '60', label: '60 FPS' },
        ]}
      />
      <Select
        label="Format"
        value={recordFormat}
        disabled={recording}
        onChange={(v) => setRecord({ recordFormat: v })}
        options={[
          { value: 'webm', label: 'WebM (natif, stable)' },
          { value: 'mp4', label: 'MP4 (expérimental, ffmpeg.wasm)' },
        ]}
      />

      <button
        className="btn record block"
        disabled={!hasModel || recording}
        onClick={requestRecording}
      >
        {recording ? 'Enregistrement en cours…' : 'Record Video (360°)'}
      </button>

      {recording && (
        <div className="progress">
          <div className="progress-bar" style={{ width: `${Math.round(recordProgress * 100)}%` }} />
        </div>
      )}
      {recordStatus && <p className="status info">{recordStatus}</p>}

      <p className="hint">
        WebM est le format natif du navigateur, le plus stable et le plus fiable. Le MP4 passe par
        ffmpeg.wasm (téléchargé au premier usage, plus lourd) ; en cas d'échec, le WebM est exporté
        automatiquement.
      </p>
    </Section>
  )
}
