'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import * as THREE from 'three';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function CoolingModel3D({ params, isAnimating = true }: Model3DProps) {
  // Scaling constant: 1 unit ~ 1000mm (scale = 0.001)
  const scale = 0.001;

  const [coolingModel, setCoolingModel] = useState<THREE.Group | null>(null);
  const [loading, setLoading] = useState(true);

  // Animated sweeping arm rotating on central vertical axis
  const sweepArmRef = useRef<THREE.Group>(null);

  // Realistic PBR materials
  const inoxShineMat = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    metalness: 0.94,
    roughness: 0.16,
    side: THREE.DoubleSide,
  });

  const perforatedMeshMat = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    metalness: 0.9,
    roughness: 0.25,
    wireframe: false,
    side: THREE.DoubleSide,
  });

  const motorBlueMat = new THREE.MeshStandardMaterial({
    color: '#0369a1',
    metalness: 0.8,
    roughness: 0.3,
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
      '/machines/cooling/models/Cooling.obj',
      (obj) => {
        if (!isMounted) return;

        obj.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.material = inoxShineMat;
            child.castShadow = true;
            child.receiveShadow = true;

            // CAD Edge outlines for crisp visibility
            if (child.geometry) {
              const edgesGeom = new THREE.EdgesGeometry(child.geometry, 28);
              const line = new THREE.LineSegments(edgesGeom, edgeMaterial);
              child.add(line);
            }
          }
        });

        obj.scale.set(scale, scale, scale);
        setCoolingModel(obj);
        setLoading(false);
      },
      undefined,
      (err) => {
        console.warn('[Cooling] Lỗi nạp OBJ:', err);
        if (isMounted) setLoading(false);
      }
    );

    return () => {
      isMounted = false;
    };
  }, []);

  // Animation: Rotate sweeping arms around vertical Y axis
  useFrame((_, delta) => {
    if (isAnimating && sweepArmRef.current) {
      sweepArmRef.current.rotation.y += delta * 1.2;
    }
  });

  return (
    <group position={[0, -0.3, 0]}>
      {/* 3D Model loaded from FreeCAD */}
      {coolingModel && <primitive object={coolingModel} />}

      {/* Dynamic Animated Central Sweeping Arm (Cụm 4 Cánh Cào Đảo) */}
      <group ref={sweepArmRef} position={[0, 0, 0]}>
        {/* Central Hub Trụ Cối */}
        <mesh position={[0, 0.05, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 0.25, 32]} />
          <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* 4 Sweeping Arms */}
        {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, idx) => (
          <group key={idx} rotation={[0, angle, 0]}>
            <mesh position={[0.35, 0.05, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.015, 0.015, 0.65, 16]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.15} />
            </mesh>
            {/* Rubber squeegee blade (Tấm ron gạt trắng sữa) */}
            <mesh position={[0.4, 0.01, 0]}>
              <boxGeometry args={[0.55, 0.04, 0.008]} />
              <meshStandardMaterial color="#fef08a" metalness={0.1} roughness={0.6} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Loading Indicator */}
      {loading && (
        <mesh position={[0, 0.5, 0]}>
          <torusGeometry args={[0.2, 0.03, 16, 50]} />
          <meshStandardMaterial color="#0284c7" wireframe />
        </mesh>
      )}

      {/* Factory Workshop Floor Grid */}
      <gridHelper
        args={[6, 12, '#0284c7', '#334155']}
        position={[0, -0.42, 0]}
      />
    </group>
  );
}
