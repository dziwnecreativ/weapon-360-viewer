import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Les en-têtes COOP/COEP sont nécessaires pour ffmpeg.wasm (SharedArrayBuffer).
// Ils n'empêchent pas le reste de l'app de fonctionner : les modèles 3D sont
// chargés via des blob: locaux, donc rien n'est bloqué.
export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    // ffmpeg.wasm doit être chargé tel quel (pas de pré-bundle).
    exclude: ['@ffmpeg/ffmpeg', '@ffmpeg/util'],
  },
  server: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
  },
  preview: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
  },
})
