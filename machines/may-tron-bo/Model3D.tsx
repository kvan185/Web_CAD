'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import * as THREE from 'three';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function MayTronBoModel3D({ params, isAnimating = true }: Model3DProps) {
  // Scaling constant: 1 unit ~ 1000mm (scale = 0.001)
  const scale = 0.001;

  const [assemblyModel, setAssemblyModel] = useState<THREE.Group | null>(null);
  const [loading, setLoading] = useState(true);

  // Animated rotating shaft inside mixer
  const mixerShaftRef = useRef<THREE.Group>(null);

  // Materials
  const inoxBodyMat = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    metalness: 0.94,
    roughness: 0.16,
    side: THREE.DoubleSide,
  });

  const motorBlueMat = new THREE.MeshStandardMaterial({
    color: '#0284c7',
    metalness: 0.8,
    roughness: 0.3,
  });

  const steelFrameMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    metalness: 0.7,
    roughness: 0.45,
  });

  const bearingGreenMat = new THREE.MeshStandardMaterial({
    color: '#16a34a',
    metalness: 0.75,
    roughness: 0.35,
  });

  useEffect(() => {
    const loader = new OBJLoader();
    let isMounted = true;

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x0f172a,
      linewidth: 1,
      transparent: true,
      opacity: 0.35,
    });

    loader.load(
      '/machines/may-tron-bo/models/May_Tron_assembly.obj',
      (obj) => {
        if (!isMounted) return;

        obj.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            const name = child.name.toLowerCase();
            if (name.includes('mo_to') || name.includes('motor')) {
              child.material = motorBlueMat;
            } else if (name.includes('goi_do') || name.includes('ucp')) {
              child.material = bearingGreenMat;
            } else if (name.includes('khung') || name.includes('chan')) {
              child.material = steelFrameMat;
            } else {
              child.material = inoxBodyMat;
            }

            child.castShadow = true;
            child.receiveShadow = true;

            if (child.geometry) {
              const edgesGeom = new THREE.EdgesGeometry(child.geometry, 28);
              const line = new THREE.LineSegments(edgesGeom, edgeMaterial);
              child.add(line);
            }
          }
        });

        obj.scale.set(scale, scale, scale);
        setAssemblyModel(obj);
        setLoading(false);
      },
      undefined,
      (err) => {
        console.warn('[MayTronBo] Lỗi nạp OBJ:', err);
        if (isMounted) setLoading(false);
      }
    );

    return () => {
      isMounted = false;
    };
  }, []);

  // Animation: Rotate mixer blades
  useFrame((_, delta) => {
    if (isAnimating && mixerShaftRef.current) {
      mixerShaftRef.current.rotation.x += delta * 2.0;
    }
  });

  return (
    <group position={[0, -0.4, 0]}>
      {/* 3D Master Assembly loaded from CAD/May/MayTronBo */}
      {assemblyModel && <primitive object={assemblyModel} />}

      {/* Internal Rotating Twin Spiral Ribbon Simulation */}
      <group ref={mixerShaftRef} position={[0, 0.45, 0]}>
        {/* Central Inox Shaft */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.0325, 0.0325, 1.55, 32]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.96} roughness={0.12} />
        </mesh>
      </group>

      {/* Loading Indicator */}
      {loading && (
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshStandardMaterial color="#0284c7" wireframe />
        </mesh>
      )}

      {/* Factory Workshop Grid */}
      <gridHelper
        args={[6, 12, '#0284c7', '#334155']}
        position={[0, -0.75, 0]}
      />
    </group>
  );
}
