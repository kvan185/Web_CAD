'use client';

import React, { useMemo } from 'react';
import { useLoader } from '@react-three/fiber';
import { OBJLoader } from 'three-stdlib';
import * as THREE from 'three';

interface ObjModelViewerProps {
  url: string;
  category?: string;
  materialType?: 'inox' | 'cast_iron' | 'steel' | 'nylon' | 'default';
  scale?: number;
}

export default function ObjModelViewer({
  url,
  category,
  materialType,
  scale: customScale,
}: ObjModelViewerProps) {
  const originalObj = useLoader(OBJLoader, url);

  const { clonedObj, scaleFactor, centerOffset } = useMemo(() => {
    const clone = originalObj.clone(true);

    // Compute bounding box
    const box = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    // Scale so the largest dimension fits ~2.2 scene units
    const maxDim = Math.max(size.x, size.y, size.z);
    const targetDim = 2.2;
    const factor = customScale || (maxDim > 0 ? targetDim / maxDim : 1);

    // Determine PBR material
    let matColor = '#cbd5e1';
    let metalness = 0.85;
    let roughness = 0.25;

    if (materialType === 'nylon' || category?.includes('Nylon')) {
      matColor = '#f1f5f9';
      metalness = 0.1;
      roughness = 0.6;
    } else if (
      materialType === 'cast_iron' ||
      category?.includes('Động Cơ') ||
      category?.includes('Gối Đỡ')
    ) {
      matColor = '#475569';
      metalness = 0.7;
      roughness = 0.45;
    } else if (category?.includes('Cụm Chế Tạo') || materialType === 'inox') {
      matColor = '#e2e8f0';
      metalness = 0.92;
      roughness = 0.18;
    } else if (category?.includes('Ống') || category?.includes('Cách Nhiệt')) {
      matColor = '#d1d5db';
      metalness = 0.8;
      roughness = 0.35;
    }

    const standardMat = new THREE.MeshStandardMaterial({
      color: matColor,
      metalness,
      roughness,
      side: THREE.DoubleSide,
    });

    clone.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.material = standardMat;
      }
    });

    return {
      clonedObj: clone,
      scaleFactor: factor,
      centerOffset: center.multiplyScalar(-1),
    };
  }, [originalObj, materialType, category, customScale]);

  return (
    <group scale={[scaleFactor, scaleFactor, scaleFactor]}>
      <primitive object={clonedObj} position={[centerOffset.x, centerOffset.y, centerOffset.z]} />
    </group>
  );
}
