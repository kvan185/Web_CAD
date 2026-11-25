'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import * as THREE from 'three';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function MayRangBangDienModel3D({ params, isAnimating = true }: Model3DProps) {
  // Scaling constant: 1 unit ~ 1000mm (scale = 0.001)
  const scale = 0.001;

  const [drumModel, setDrumModel] = useState<THREE.Group | null>(null);
  const [loading, setLoading] = useState(true);

  // Animated rotating drum ref
  const rotatingDrumRef = useRef<THREE.Group>(null);

  // Materials
  const drumSteelMat = new THREE.MeshStandardMaterial({
    color: '#334155',
    metalness: 0.88,
    roughness: 0.22,
    side: THREE.DoubleSide,
  });

  const shaftSteelMat = new THREE.MeshStandardMaterial({
    color: '#e2e8f0',
    metalness: 0.95,
    roughness: 0.15,
  });

  const heaterAmberMat = new THREE.MeshStandardMaterial({
    color: '#ea580c',
    metalness: 0.7,
    roughness: 0.35,
    emissive: '#c2410c',
    emissiveIntensity: 0.25,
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
      '/machines/may-rang-bang-dien/models/Trong_May_Rang_Bang_Dien.obj',
      (obj) => {
        if (!isMounted) return;

        obj.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            const name = child.name.toLowerCase();
            if (name.includes('truc') || name.includes('lap')) {
              child.material = shaftSteelMat;
            } else if (name.includes('dien') || name.includes('tro')) {
              child.material = heaterAmberMat;
            } else {
              child.material = drumSteelMat;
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
        setDrumModel(obj);
        setLoading(false);
      },
      undefined,
      (err) => {
        console.warn('[MayRangBangDien] Lỗi nạp OBJ:', err);
        if (isMounted) setLoading(false);
      }
    );

    return () => {
      isMounted = false;
    };
  }, []);

  // Animation: Rotate drum around X axis
  useFrame((_, delta) => {
    if (isAnimating && rotatingDrumRef.current) {
      rotatingDrumRef.current.rotation.x += delta * 1.5;
    }
  });

  return (
    <group position={[0, -0.1, 0]}>
      {/* 3D Drum Model loaded from FreeCAD */}
      <group ref={rotatingDrumRef}>
        {drumModel && <primitive object={drumModel} />}
      </group>

      {/* Electric Heating Elements Outer Halo (Cụm Điện Trở Nhiệt Ốp Ngoài) */}
      <group position={[0.55, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <mesh>
          <torusGeometry args={[0.52, 0.02, 16, 48]} />
          <primitive object={heaterAmberMat} />
        </mesh>
        <mesh position={[0, 0.3, 0]}>
          <torusGeometry args={[0.52, 0.02, 16, 48]} />
          <primitive object={heaterAmberMat} />
        </mesh>
        <mesh position={[0, -0.3, 0]}>
          <torusGeometry args={[0.52, 0.02, 16, 48]} />
          <primitive object={heaterAmberMat} />
        </mesh>
      </group>

      {/* Loading Indicator */}
      {loading && (
        <mesh position={[0, 0.5, 0]}>
          <octahedronGeometry args={[0.1, 2]} />
          <meshStandardMaterial color="#ea580c" wireframe />
        </mesh>
      )}

      {/* Workshop Grid */}
      <gridHelper
        args={[6, 12, '#ea580c', '#334155']}
        position={[0, -0.55, 0]}
      />
    </group>
  );
}
