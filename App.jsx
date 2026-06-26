import { useEffect } from 'react'
import Scene from './three/Scene.jsx'
import Toolbar from './components/Toolbar.jsx'
import SettingsPanel from './components/SettingsPanel.jsx'
import { useStore } from './store/useStore.js'
import { useImportModel } from './lib/useImportModel.js'

export default function App() {
  const hideUI = useStore((s) => s.hideUI)
  const setHideUI = useStore((s) => s.setHideUI)
  const loading = useStore((s) => s.loading)
  const hasModel = useStore((s) => !!s.modelObject)
  const recording = useStore((s) => s.recording)
  const importModel = useImportModel()

  // Raccourci clavier : H pour cacher/afficher l'interface.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key.toLowerCase() === 'h' && !e.metaKey && !e.ctrlKey) {
        const tag = document.activeElement?.tagName
        if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return
        useStore.getState().toggleHideUI()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Glisser-déposer un fichier directement dans le viewer.
  const onDrop = (e) => {
    e.preventDefault()
    const file = e.dataTransfer.files?.[0]
    if (file) importModel(file)
  }

  return (
    <div className={`app ${hideUI ? 'ui-hidden' : ''}`}>
      {!hideUI && <Toolbar />}

      <main className="workspace">
        <section
          className="viewer"
          onDrop={onDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          <Scene />

          {!hasModel && !loading && (
            <div className="overlay empty">
              <div className="empty-card">
                <h2>Importe une arme 3D</h2>
                <p>Glisse un fichier ici, ou clique sur « Import Model ».</p>
                <p className="formats">.glb · .gltf · .fbx · .obj</p>
              </div>
            </div>
          )}

          {loading && (
            <div className="overlay loading-overlay">
              <div className="spinner" />
              <span>Chargement du modèle…</span>
            </div>
          )}

          {recording && (
            <div className="rec-badge">
              <span className="rec-dot" /> REC
            </div>
          )}

          {hideUI && (
            <button className="show-ui-btn" onClick={() => setHideUI(false)}>
              Afficher l'interface (H)
            </button>
          )}
        </section>

        {!hideUI && <SettingsPanel />}
      </main>
    </div>
  )
}
