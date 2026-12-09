import * as THREE from 'three';

export interface DeformableMesh {
  mesh: THREE.Mesh;
  origPositions: Float32Array;
  section: number;
}

export interface SectionItem {
  group: THREE.Group;
  section: number;
}

const DEFORMABLE_SECTIONS = new Set([3, 4, 5, 7]);

export function isCycloneDeformableSection(section: number): boolean {
  return DEFORMABLE_SECTIONS.has(section);
}

export function getCycloneSectionId(url: string): number {
  if (
    url.includes('09_') ||
    url.includes('09b_') ||
    url.includes('09c_') ||
    url.includes('09d_') ||
    url.includes('09e_')
  ) {
    return 1; // Chân
  }
  if (
    url.includes('01_Mat_Bit') ||
    url.includes('02_Thung') ||
    url.includes('02b_') ||
    url.includes('02c_') ||
    url.includes('02d_')
  ) {
    return 2; // Thùng gom bụi đáy
  }
  if (url.includes('03_Con_Tang')) return 3; // Côn tăng đáy
  if (url.includes('04_Con_Giam')) return 4; // Côn giảm ly tâm
  if (url.includes('08_Bo_3_Thanh_Vuong')) return 5; // Thanh giằng xéo
  if (url.includes('05_Than_Tru_Chinh')) return 6; // Thân trụ chính
  if (url.includes('06_Chop_Giam')) return 7; // Chóp nón đỉnh
  if (url.includes('07_Co_Ong_Thang')) return 8; // Cổ ống đỉnh
  return 0;
}

interface DeformationContext {
  sectionItems: SectionItem[];
  deformableMeshes: DeformableMesh[];
  combined: THREE.Group;
  wrapper: THREE.Group;
  showEdges: boolean;
}

/**
 * Biến dạng hình học theo từng đỉnh (Vertex-wise Deformation) cho cụm Xilơn đa tầng
 * và neo chân tiếp xúc chính xác mặt đất Y = 0 ở tỷ lệ 1:1 (1 unit = 1000mm).
 */
export function applyCycloneDeformation(
  ctx: DeformationContext,
  params?: Record<string, number>
): void {
  const { sectionItems, deformableMeshes, combined, wrapper, showEdges } = ctx;
  if (!sectionItems.length || !params || Object.keys(params).length === 0) return;

  const diaThung = params.diaThung || 800;
  const diaThan = params.diaThan || 600;
  const hChan = params.hChan || 200;
  const hThung = params.hThung || 400;
  const hConTang = params.hConTang || 100;
  const hConGiam = params.hConGiam || 400;
  const hThan = params.hThan || 500;
  const hChop = params.hChop || 50;
  const hCo = params.hCo || 100;

  const sDiaThung = diaThung / 800;
  const sDiaThan = diaThan / 600;

  const z2 = hThung;
  const z3 = z2 + hConTang;
  const z4 = z3 + hConGiam;
  const z5 = z4 + hThan;
  const z6 = z5 + hChop;

  deformableMeshes.forEach(({ mesh, origPositions, section }) => {
    const posAttr = mesh.geometry.attributes.position;
    const arr = posAttr.array as Float32Array;
    const len = origPositions.length;

    if (section === 5) {
      for (let i = 0; i < len; i += 3) {
        const t = Math.max(0, Math.min(1, (origPositions[i + 2] - 400.0) / 500.0));
        const sR = sDiaThung * (1 - t) + sDiaThan * t;
        arr[i] = origPositions[i] * sR;
        arr[i + 1] = origPositions[i + 1] * sR;
        arr[i + 2] = z2 * (1 - t) + z4 * t;
      }
    } else if (section === 3) {
      for (let i = 0; i < len; i += 3) {
        const t = Math.max(0, Math.min(1, (origPositions[i + 2] - 400.0) / 100.0));
        const sR = sDiaThung * (1 - t) + 1.0 * t;
        arr[i] = origPositions[i] * sR;
        arr[i + 1] = origPositions[i + 1] * sR;
        arr[i + 2] = z2 * (1 - t) + z3 * t;
      }
    } else if (section === 4) {
      for (let i = 0; i < len; i += 3) {
        const t = Math.max(0, Math.min(1, (origPositions[i + 2] - 500.0) / 400.0));
        const sR = 1.0 * (1 - t) + sDiaThan * t;
        arr[i] = origPositions[i] * sR;
        arr[i + 1] = origPositions[i + 1] * sR;
        arr[i + 2] = z3 * (1 - t) + z4 * t;
      }
    } else if (section === 7) {
      for (let i = 0; i < len; i += 3) {
        const t = Math.max(0, Math.min(1, (origPositions[i + 2] - 1400.0) / 50.0));
        const sR = sDiaThan * (1 - t) + 1.0 * t;
        arr[i] = origPositions[i] * sR;
        arr[i + 1] = origPositions[i + 1] * sR;
        arr[i + 2] = z5 * (1 - t) + z6 * t;
      }
    }

    posAttr.needsUpdate = true;
    mesh.geometry.computeVertexNormals();
    if (mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    if (mesh.geometry.boundingSphere) mesh.geometry.computeBoundingSphere();

    if (showEdges) {
      mesh.children.forEach((child) => {
        if (child.name === 'cad-edge-lines') {
          const line = child as THREE.LineSegments;
          line.geometry.dispose();
          line.geometry = new THREE.EdgesGeometry(mesh.geometry, 25);
        }
      });
    }
  });

  sectionItems.forEach(({ group, section }) => {
    switch (section) {
      case 1:
        group.scale.set(sDiaThung, sDiaThung, hChan / 200);
        group.position.set(0, 0, 0);
        break;
      case 2:
        group.scale.set(sDiaThung, sDiaThung, hThung / 400);
        group.position.set(0, 0, 0);
        break;
      case 3:
      case 4:
      case 5:
      case 7:
        group.scale.set(1, 1, 1);
        group.position.set(0, 0, 0);
        break;
      case 6:
        group.scale.set(sDiaThan, sDiaThan, hThan / 500);
        group.position.set(0, 0, z4 - 900 * (hThan / 500));
        break;
      case 8:
        group.scale.set(1.0, 1.0, hCo / 100);
        group.position.set(0, 0, z6 - 1450 * (hCo / 100));
        break;
      default:
        break;
    }
  });

  wrapper.scale.set(1, 1, 1);
  combined.position.set(0, 0, 0);
  wrapper.updateMatrixWorld(true);
  combined.updateMatrixWorld(true);

  const localBox = new THREE.Box3().setFromObject(combined);
  const center = new THREE.Vector3();
  localBox.getCenter(center);

  const scale = 0.001;
  combined.position.x = -center.x;
  combined.position.y = -localBox.min.y;
  combined.position.z = -center.z;

  wrapper.scale.set(scale, scale, scale);
  wrapper.updateMatrixWorld(true);
}
