import { useRef } from 'react'
import { useStore } from '../store/useStore.js'
import { useImportModel } from '../lib/useImportModel.js'

export default function Toolbar() {
  const inputRef = useRef(null)
  const importModel = useImportModel()
  const api = useStore((s) => s.api)
  const turntableOn = useStore((s) => s.turntableOn)
  const toggleTurntable = useStore((s) => s.toggleTurntable)
  const requestRecording = useStore((s) => s.requestRecording)
  const recording = useStore((s) => s.recording)
  const hideUI = useStore((s) => s.hideUI)
  const toggleHideUI = useStore((s) => s.toggleHideUI)
  const hasModel = useStore((s) => !!s.modelObject)

  const onFile = (e) => {
    const file = e.target.files?.[0]
    if (file) importModel(file)
    e.target.value = ''
  }

  return (
    <header className="toolbar">
      <div className="brand">
        <span className="brand-mark" />
        <span className="brand-name">Weapon 360 Viewer</span>
      </div>

      <div className="toolbar-actions">
        <input
          ref={inputRef}
          type="file"
          accept=".glb,.gltf,.fbx,.obj"
          style={{ display: 'none' }}
          onChange={onFile}
        />
        <button className="btn primary" onClick={() => inputRef.current?.click()} disabled={recording}>
          Import Model
        </button>
        <button className="btn" onClick={api.resetCamera} disabled={!hasModel || recording}>
          Reset Camera
        </button>
        <button
          className={`btn ${turntableOn ? 'active' : ''}`}
          onClick={toggleTurntable}
          disabled={!hasModel || recording}
        >
          360 {turntableOn ? 'ON' : 'OFF'}
        </button>
        <button className="btn record" onClick={requestRecording} disabled={!hasModel || recording}>
          {recording ? 'Recording…' : 'Record Video'}
        </button>
        <button className="btn ghost" onClick={toggleHideUI} title="Cacher / afficher l'interface">
          {hideUI ? 'Afficher UI' : 'Cacher UI'}
        </button>
      </div>
    </header>
  )
}
