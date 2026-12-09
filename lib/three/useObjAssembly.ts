'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { disposeObject3D } from './dispose';

export interface ObjAssemblyOptions {
  url: string;
  scale?: number;
  rotationX?: number;
  edgeColor?: number;
  edgeOpacity?: number;
  logTag?: string;
  onConfigure: (obj: THREE.Group, edgeMaterial: THREE.LineBasicMaterial) => void;
}

/**
 * Thêm viền nét CAD cho mesh có số đỉnh nhỏ hơn ngưỡng để giữ FPS mượt.
 */
export function attachCadEdges(
  mesh: THREE.Mesh,
  edgeMaterial: THREE.LineBasicMaterial,
  thresholdAngle = 25,
  maxVertices = 5000
): void {
  const posAttr = mesh.geometry?.attributes?.position;
  if (!posAttr || posAttr.count >= maxVertices) return;
  try {
    const edgesGeom = new THREE.EdgesGeometry(mesh.geometry, thresholdAngle);
    mesh.add(new THREE.LineSegments(edgesGeom, edgeMaterial));
  } catch {
    // Bỏ qua lỗi tạo lưới cạnh trên mesh không chuẩn
  }
}

/**
 * Hook dùng chung nạp mô hình OBJ từ FreeCAD, cấu hình vật liệu/nhóm xoay
 * và tự động giải phóng VRAM GPU (geometry + material) khi unmount.
 */
export function useObjAssembly({
  url,
  scale = 0.001,
  rotationX = -Math.PI / 2,
  edgeColor = 0x334155,
  edgeOpacity = 0.35,
  logTag = 'CAD-OBJ',
  onConfigure,
}: ObjAssemblyOptions): { model: THREE.Group | null; loading: boolean } {
  const [model, setModel] = useState<THREE.Group | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const onConfigureRef = useRef(onConfigure);

  useEffect(() => {
    onConfigureRef.current = onConfigure;
  });

  useEffect(() => {
    let isMounted = true;
    let loadedObj: THREE.Group | null = null;
    const loader = new OBJLoader();
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: edgeColor,
      linewidth: 1,
      transparent: true,
      opacity: edgeOpacity,
    });

    setLoading(true);

    loader.load(
      url,
      (obj) => {
        if (!isMounted) {
          disposeObject3D(obj);
          edgeMaterial.dispose();
          return;
        }

        onConfigureRef.current(obj, edgeMaterial);
        obj.rotation.x = rotationX;
        obj.scale.set(scale, scale, scale);

        loadedObj = obj;
        setModel(obj);
        setLoading(false);
      },
      undefined,
      (err) => {
        console.warn(`[${logTag}] Lỗi nạp OBJ:`, err);
        if (isMounted) setLoading(false);
      }
    );

    return () => {
      isMounted = false;
      disposeObject3D(loadedObj);
      edgeMaterial.dispose();
    };
  }, [url, scale, rotationX, edgeColor, edgeOpacity, logTag]);

  return { model, loading };
}
