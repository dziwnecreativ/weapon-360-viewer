import * as THREE from 'three'

// ----------------------------------------------------------------------------
// Utilitaires THREE : nettoyage mémoire, centrage/mise à l'échelle, cadrage caméra.
// ----------------------------------------------------------------------------

const TARGET_SIZE = 2.2 // taille (plus grande dimension) visée après normalisation

// Libère géométries, matériaux et textures d'un objet pour éviter les fuites mémoire.
export function disposeObject(object) {
  if (!object) return
  object.traverse((child) => {
    if (child.geometry) child.geometry.dispose()
    if (child.material) {
      const materials = Array.isArray(child.material) ? child.material : [child.material]
      for (const mat of materials) {
        for (const key of Object.keys(mat)) {
          const value = mat[key]
          if (value && value.isTexture) value.dispose()
        }
        mat.dispose()
      }
    }
  })
}

// Centre le modèle à l'origine et le redimensionne à une taille raisonnable.
// On enveloppe l'objet dans un groupe pour pouvoir le faire tourner proprement.
export function normalizeModel(object) {
  const box = new THREE.Box3().setFromObject(object)
  if (box.isEmpty()) return object

  const size = new THREE.Vector3()
  const center = new THREE.Vector3()
  box.getSize(size)
  box.getCenter(center)

  const maxDim = Math.max(size.x, size.y, size.z) || 1
  const scale = TARGET_SIZE / maxDim

  // Recentre : on translate l'objet pour que son centre soit à (0,0,0).
  object.position.sub(center)
  object.updateMatrixWorld(true)

  // Groupe pivot : applique l'échelle et sert d'axe de rotation stable.
  const pivot = new THREE.Group()
  pivot.add(object)
  pivot.scale.setScalar(scale)
  pivot.updateMatrixWorld(true)
  return pivot
}

// Place la caméra pour voir entièrement l'objet, et recentre les contrôles dessus.
export function fitCameraToObject(camera, object, controls, offset = 1.4) {
  const box = new THREE.Box3().setFromObject(object)
  if (box.isEmpty()) return

  const size = new THREE.Vector3()
  const center = new THREE.Vector3()
  box.getSize(size)
  box.getCenter(center)

  const maxDim = Math.max(size.x, size.y, size.z)
  const fov = (camera.fov * Math.PI) / 180
  let distance = (maxDim / 2 / Math.tan(fov / 2)) * offset

  // Direction de vue : 3/4 face, légèrement en plongée (look produit).
  const dir = new THREE.Vector3(1, 0.55, 1).normalize()
  camera.position.copy(center).add(dir.multiplyScalar(distance))
  camera.near = distance / 100
  camera.far = distance * 100
  camera.updateProjectionMatrix()
  camera.lookAt(center)

  if (controls) {
    controls.target.copy(center)
    controls.update()
  }
  return { center, distance }
}

// Applique une rotation sur l'axe demandé.
export function setAxisRotation(object, axis, angle) {
  object.rotation[axis] = angle
}
