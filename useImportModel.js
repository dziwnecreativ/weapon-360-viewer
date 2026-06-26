import { useCallback } from 'react'
import { useStore } from '../store/useStore.js'
import { loadModelFromFile, isSupported } from './loaders.js'

// Hook qui renvoie un gestionnaire de fichier : charge le modèle, gère le
// loading et les erreurs, et remplace proprement le modèle précédent.
export function useImportModel() {
  const setLoading = useStore((s) => s.setLoading)
  const setError = useStore((s) => s.setError)
  const setModel = useStore((s) => s.setModel)

  return useCallback(
    async (file) => {
      if (!file) return
      if (!isSupported(file.name)) {
        setError(`Format non supporté : ${file.name}. Utilise .glb, .gltf, .fbx ou .obj.`)
        return
      }
      setError(null)
      setLoading(true)
      try {
        const object = await loadModelFromFile(file)
        // Le remplacement déclenche le nettoyage mémoire de l'ancien modèle
        // (via l'effet de cleanup dans <Model>).
        setModel(object, file.name)
      } catch (err) {
        console.error(err)
        setError(err.message || 'Erreur de chargement du modèle.')
        setLoading(false)
      }
    },
    [setLoading, setError, setModel],
  )
}
