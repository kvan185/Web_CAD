'use client';

import React, { useEffect, useMemo } from 'react';
import * as THREE from 'three';

interface TileFloorProps {
  tilesX?: number;
  tilesZ?: number;
  isDark?: boolean;
}

/** Mặt sàn chuẩn các viên gạch nguyên 60cm x 60cm */
export default function TileFloor({ tilesX = 5, tilesZ = 5, isDark = false }: TileFloorProps) {
  const step = 0.6; // 60cm
  const sizeX = tilesX * step;
  const sizeZ = tilesZ * step;
  const halfX = sizeX / 2;
  const halfZ = sizeZ / 2;

  const lineGeometry = useMemo(() => {
    const points: THREE.Vector3[] = [];

    for (let i = 0; i <= tilesX; i++) {
      const x = Number((-halfX + i * step).toFixed(4));
      points.push(new THREE.Vector3(x, 0, -halfZ));
      points.push(new THREE.Vector3(x, 0, halfZ));
    }

    for (let j = 0; j <= tilesZ; j++) {
      const z = Number((-halfZ + j * step).toFixed(4));
      points.push(new THREE.Vector3(-halfX, 0, z));
      points.push(new THREE.Vector3(halfX, 0, z));
    }

    return new THREE.BufferGeometry().setFromPoints(points);
  }, [tilesX, tilesZ, halfX, halfZ, step]);

  useEffect(() => {
    return () => {
      lineGeometry.dispose();
    };
  }, [lineGeometry]);

  return (
    <group position={[0, -0.015, 0]}>
      <mesh position={[0, -0.005, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[sizeX, sizeZ]} />
        <meshStandardMaterial color={isDark ? '#1e293b' : '#334155'} roughness={0.88} metalness={0.15} />
      </mesh>

      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color={isDark ? '#475569' : '#64748b'} linewidth={1.5} />
      </lineSegments>
    </group>
  );
}
