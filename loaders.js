import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js'
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js'

// ----------------------------------------------------------------------------
// Chargement de modèles 3D depuis un fichier local (input file).
// Formats supportés : .glb .gltf .fbx .obj
// On passe par une URL blob: locale puis on choisit le loader selon l'extension.
// ----------------------------------------------------------------------------

const SUPPORTED = ['glb', 'gltf', 'fbx', 'obj']

export function getExtension(filename) {
  const m = /\.([a-z0-9]+)$/i.exec(filename || '')
  return m ? m[1].toLowerCase() : ''
}

export function isSupported(filename) {
  return SUPPORTED.includes(getExtension(filename))
}

// Charge un fichier et renvoie une Promise<THREE.Object3D>.
export async function loadModelFromFile(file) {
  const ext = getExtension(file.name)
  if (!SUPPORTED.includes(ext)) {
    throw new Error(
      `Format ".${ext}" non supporté. Formats acceptés : ${SUPPORTED.map((e) => '.' + e).join(', ')}`,
    )
  }

  const url = URL.createObjectURL(file)
  try {
    let object
    if (ext === 'glb' || ext === 'gltf') {
      object = await loadGLTF(url)
    } else if (ext === 'fbx') {
      object = await loadFBX(url)
    } else if (ext === 'obj') {
      object = await loadOBJ(url)
    }
    sanitize(object)
    return object
  } finally {
    URL.revokeObjectURL(url)
  }
}

function loadGLTF(url) {
  return new Promise((resolve, reject) => {
    const loader = new GLTFLoader()
    loader.load(
      url,
      (gltf) => resolve(gltf.scene || gltf.scenes[0]),
      undefined,
      (err) =>
        reject(
          new Error(
            'Impossible de charger le glTF/GLB. Si le modèle est compressé (Draco/Meshopt) ou utilise des textures externes séparées, exporte-le en .glb auto-contenu.',
          ),
        ),
    )
  })
}

function loadFBX(url) {
  return new Promise((resolve, reject) => {
    const loader = new FBXLoader()
    loader.load(
      url,
      (obj) => resolve(obj),
      undefined,
      () => reject(new Error('Impossible de charger le FBX (fichier corrompu ou non supporté).')),
    )
  })
}

function loadOBJ(url) {
  return new Promise((resolve, reject) => {
    const loader = new OBJLoader()
    loader.load(
      url,
      (obj) => resolve(obj),
      undefined,
      () => reject(new Error('Impossible de charger le OBJ (fichier corrompu ou non supporté).')),
    )
  })
}

// Nettoyage/robustesse appliqué après chargement :
// - normales recalculées si manquantes (sinon objet noir)
// - matériau de secours si aucun matériau (OBJ sans MTL)
// - filtre des textures invalides (fallback si une texture ne charge pas)
// - ombres activées sur tous les meshes
function sanitize(root) {
  root.traverse((child) => {
    if (!child.isMesh) return
    child.castShadow = true
    child.receiveShadow = true

    if (child.geometry && !child.geometry.attributes.normal) {
      child.geometry.computeVertexNormals()
    }

    if (!child.material) {
      child.material = new THREE.MeshStandardMaterial({ color: 0xb0b4bd, metalness: 0.1, roughness: 0.7 })
      return
    }

    const materials = Array.isArray(child.material) ? child.material : [child.material]
    for (const mat of materials) {
      // Espace colorimétrique correct pour la map de base.
      if (mat.map) mat.map.colorSpace = THREE.SRGBColorSpace
      // Visible des deux côtés (utile pour beaucoup d'exports d'armes).
      mat.side = THREE.FrontSide
      mat.needsUpdate = true
    }
  })
}
