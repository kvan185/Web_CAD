import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

export interface PbrMaterialSpec {
  color: string;
  metalness: number;
  roughness: number;
  transparent?: boolean;
  opacity?: number;
  side?: THREE.Side;
}

export function createPbrMaterial(spec: PbrMaterialSpec): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: spec.color,
    metalness: spec.metalness,
    roughness: spec.roughness,
    transparent: spec.transparent ?? false,
    opacity: spec.opacity ?? 1,
    side: spec.side ?? THREE.FrontSide,
  });
}

/** Bảng vật liệu PBR cơ khí chuẩn CAD-HST (tái sử dụng nhất quán giữa các dòng máy) */
export const CAD_PBR_PRESETS = {
  inoxMirror: { color: '#f8fafc', metalness: 0.95, roughness: 0.14, side: THREE.DoubleSide },
  inoxSatin: { color: '#cbd5e1', metalness: 0.9, roughness: 0.2, side: THREE.DoubleSide },
  inoxTransparentWall: {
    color: '#e2e8f0',
    metalness: 0.88,
    roughness: 0.2,
    transparent: true,
    opacity: 0.65,
    side: THREE.DoubleSide,
  },
  shaftSteel: { color: '#f1f5f9', metalness: 0.92, roughness: 0.12 },
  chassisSteel: { color: '#1e293b', metalness: 0.7, roughness: 0.45 },
  motorBlue: { color: '#0284c7', metalness: 0.6, roughness: 0.35 },
  bearingGreen: { color: '#16a34a', metalness: 0.65, roughness: 0.35 },
  brassGold: { color: '#f59e0b', metalness: 0.9, roughness: 0.2 },
  safetyRed: { color: '#dc2626', metalness: 0.75, roughness: 0.25, side: THREE.DoubleSide },
  nylonWhite: { color: '#ffffff', metalness: 0.05, roughness: 0.35 },
  zincBolt: { color: '#eab308', metalness: 0.85, roughness: 0.25 },
} as const satisfies Record<string, PbrMaterialSpec>;

/**
 * Khởi tạo bảng vật liệu PBR một lần duy nhất trong useMemo và tự động .dispose() khi unmount.
 */
export function useDisposableMaterials<T extends Record<string, THREE.Material>>(
  factory: () => T
): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const materials = useMemo(factory, []);

  useEffect(() => {
    return () => {
      Object.values(materials).forEach((mat) => mat.dispose());
    };
  }, [materials]);

  return materials;
}
