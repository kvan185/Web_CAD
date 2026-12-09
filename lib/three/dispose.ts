import * as THREE from 'three';

/**
 * Giải phóng toàn bộ Geometry và Material của một cây Object3D để tránh rò rỉ VRAM GPU.
 */
export function disposeObject3D(root: THREE.Object3D | null | undefined): void {
  if (!root) return;
  const disposedMaterials = new Set<THREE.Material>();

  root.traverse((obj) => {
    const renderable = obj as THREE.Mesh | THREE.LineSegments;
    if (renderable.geometry) {
      renderable.geometry.dispose();
    }
    const mat = renderable.material;
    if (Array.isArray(mat)) {
      mat.forEach((m) => {
        if (m && !disposedMaterials.has(m)) {
          disposedMaterials.add(m);
          m.dispose();
        }
      });
    } else if (mat && !disposedMaterials.has(mat)) {
      disposedMaterials.add(mat);
      mat.dispose();
    }
  });
}
