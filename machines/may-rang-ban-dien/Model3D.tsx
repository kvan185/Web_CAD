'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import * as THREE from 'three';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function MayRangBanDienModel3D({ params, isAnimating = true }: Model3DProps) {
  // Scaling constant: 1 unit ~ 1000mm (scale = 0.001)
  const scale = 0.001;

  const [machineModel, setMachineModel] = useState<THREE.Group | null>(null);
  const [loading, setLoading] = useState(true);

  // Animated drum rotating ref inside the casing
  const drumRotationRef = useRef<THREE.Group>(null);

  // Realistic PBR materials following Section 1 & Section 2 of AGENTS.md
  const steelPlateMat = new THREE.MeshStandardMaterial({
    color: '#1e293b',
    metalness: 0.7,
    roughness: 0.35,
  });

  const inoxJacketMat = new THREE.MeshStandardMaterial({
    color: '#e2e8f0',
    metalness: 0.92,
    roughness: 0.2,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide,
  });

  const innerDrumMat = new THREE.MeshStandardMaterial({
    color: '#475569',
    metalness: 0.85,
    roughness: 0.25,
    side: THREE.DoubleSide,
  });

  const shaftSteelMat = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    metalness: 0.96,
    roughness: 0.12,
  });

  const brassTrimMat = new THREE.MeshStandardMaterial({
    color: '#eab308',
    metalness: 0.85,
    roughness: 0.25,
  });

  useEffect(() => {
    const loader = new OBJLoader();
    let isMounted = true;

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x0f172a,
      linewidth: 1,
      transparent: true,
      opacity: 0.4,
    });

    loader.load(
      '/machines/may-rang-ban-dien/models/May_Rang_Ban_Dien.obj',
      (obj) => {
        if (!isMounted) return;

        obj.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            // Assign material based on object name heuristics
            const name = child.name.toLowerCase();
            if (name.includes('ao') || name.includes('inox') || name.includes('hop')) {
              child.material = inoxJacketMat;
            } else if (name.includes('lap') || name.includes('truc')) {
              child.material = shaftSteelMat;
            } else if (name.includes('dong') || name.includes('kieng')) {
              child.material = brassTrimMat;
            } else if (name.includes('trong')) {
              child.material = innerDrumMat;
            } else {
              child.material = steelPlateMat;
            }

            child.castShadow = true;
            child.receiveShadow = true;

            // CAD Edge outlines
            if (child.geometry) {
              const edgesGeom = new THREE.EdgesGeometry(child.geometry, 28);
              const line = new THREE.LineSegments(edgesGeom, edgeMaterial);
              child.add(line);
            }
          }
        });

        obj.scale.set(scale, scale, scale);
        setMachineModel(obj);
        setLoading(false);
      },
      undefined,
      (err) => {
        console.warn('[MayRangBanDien] Lỗi nạp OBJ:', err);
        if (isMounted) setLoading(false);
      }
    );

    return () => {
      isMounted = false;
    };
  }, []);

  // Animation: Rotate roasting drum around central X axis
  useFrame((_, delta) => {
    if (isAnimating && drumRotationRef.current) {
      drumRotationRef.current.rotation.x += delta * 1.5;
    }
  });

  const R = (params.drumRadius || 450) * scale;
  const L = (params.drumLength || 1172) * scale;

  return (
    <group position={[0, -0.3, 0]}>
      {/* 3D Master Assembly loaded from FreeCAD */}
      {machineModel && <primitive object={machineModel} />}

      {/* Internal Rotating Drum Shaft and Ribs Simulation (when animating) */}
      <group ref={drumRotationRef} position={[0, R * 0.9, 0]}>
        {/* Central Heavy Shaft */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.03, 0.03, L * 1.25, 24]} />
          <primitive object={shaftSteelMat} />
        </mesh>

        {/* 10 Reinforcing Ribs (Spiders) radiating out */}
        {[0, 36, 72, 108, 144, 180, 216, 252, 288, 324].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          return (
            <mesh
              key={i}
              position={[
                (i % 2 === 0 ? 0.2 : -0.2) * L,
                Math.sin(rad) * (R * 0.45),
                Math.cos(rad) * (R * 0.45),
              ]}
              rotation={[rad, 0, 0]}
            >
              <cylinderGeometry args={[0.01, 0.01, R * 0.9, 12]} />
              <primitive object={innerDrumMat} />
            </mesh>
          );
        })}
      </group>

      {/* Loading Indicator */}
      {loading && (
        <mesh position={[0, 0.6, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.04, 24]} />
          <meshStandardMaterial color="#f59e0b" wireframe />
        </mesh>
      )}

      {/* Factory Workshop Floor Grid */}
      <gridHelper
        args={[8, 16, '#f59e0b', '#334155']}
        position={[0, -0.65, 0]}
      />
    </group>
  );
}
