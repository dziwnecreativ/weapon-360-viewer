import { FFmpeg } from '@ffmpeg/ffmpeg'
import { fetchFile, toBlobURL } from '@ffmpeg/util'

// ----------------------------------------------------------------------------
// Conversion expérimentale WebM -> MP4 via ffmpeg.wasm.
// Le coeur ffmpeg (~30 Mo) est téléchargé depuis un CDN au premier usage et
// converti en blob: local (compatible COEP). Si quoi que ce soit échoue,
// l'appelant garde le WebM comme export principal.
// ----------------------------------------------------------------------------

const CORE_VERSION = '0.12.6'
const BASE_URL = `https://unpkg.com/@ffmpeg/core@${CORE_VERSION}/dist/umd`

let ffmpeg = null
let loadingPromise = null

async function getFFmpeg(onLog) {
  if (ffmpeg) return ffmpeg
  if (loadingPromise) return loadingPromise

  loadingPromise = (async () => {
    const instance = new FFmpeg()
    if (onLog) instance.on('log', ({ message }) => onLog(message))
    await instance.load({
      coreURL: await toBlobURL(`${BASE_URL}/ffmpeg-core.js`, 'text/javascript'),
      wasmURL: await toBlobURL(`${BASE_URL}/ffmpeg-core.wasm`, 'application/wasm'),
    })
    ffmpeg = instance
    return instance
  })()

  return loadingPromise
}

// Convertit un blob WebM en blob MP4 (H.264). onProgress reçoit 0..1.
export async function convertWebmToMp4(webmBlob, { onProgress, onStatus } = {}) {
  onStatus?.('Chargement de ffmpeg.wasm…')
  const ff = await getFFmpeg()

  if (onProgress) {
    ff.on('progress', ({ progress }) => {
      if (Number.isFinite(progress)) onProgress(Math.min(Math.max(progress, 0), 1))
    })
  }

  onStatus?.('Conversion MP4…')
  await ff.writeFile('input.webm', await fetchFile(webmBlob))
  await ff.exec([
    '-i', 'input.webm',
    '-c:v', 'libx264',
    '-preset', 'veryfast',
    '-crf', '20',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    'output.mp4',
  ])
  const data = await ff.readFile('output.mp4')

  // Nettoyage du système de fichiers virtuel.
  try {
    await ff.deleteFile('input.webm')
    await ff.deleteFile('output.mp4')
  } catch {
    /* ignore */
  }

  return new Blob([data.buffer], { type: 'video/mp4' })
}
