import { useRef } from 'react'
import { Section } from '../ui/Controls.jsx'
import { useStore } from '../../store/useStore.js'
import { useImportModel } from '../../lib/useImportModel.js'

export default function ModelSection() {
  const inputRef = useRef(null)
  const importModel = useImportModel()
  const modelName = useStore((s) => s.modelName)
  const loading = useStore((s) => s.loading)
  const error = useStore((s) => s.error)
  const recording = useStore((s) => s.recording)
  const api = useStore((s) => s.api)
  const hasModel = useStore((s) => !!s.modelObject)

  const onFile = (e) => {
    const file = e.target.files?.[0]
    if (file) importModel(file)
    e.target.value = '' // permet de réimporter le même fichier
  }

  return (
    <Section title="Model">
      <input
        ref={inputRef}
        type="file"
        accept=".glb,.gltf,.fbx,.obj"
        style={{ display: 'none' }}
        onChange={onFile}
      />
      <button className="btn primary block" onClick={() => inputRef.current?.click()} disabled={recording}>
        Importer un modèle
      </button>

      <p className="hint">Formats : .glb, .gltf, .fbx, .obj — .glb auto-contenu recommandé.</p>

      {loading && <p className="status loading">Chargement du modèle…</p>}
      {error && <p className="status error">{error}</p>}
      {modelName && !loading && (
        <p className="status ok" title={modelName}>
          Chargé : {modelName}
        </p>
      )}

      <div className="btn-row">
        <button className="btn" onClick={api.centerModel} disabled={!hasModel || recording}>
          Center Model
        </button>
        <button className="btn" onClick={api.fitCamera} disabled={!hasModel || recording}>
          Fit Camera
        </button>
      </div>
      <button className="btn block" onClick={api.screenshot} disabled={!hasModel || recording}>
        Screenshot PNG
      </button>
    </Section>
  )
}
