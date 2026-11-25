'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import * as THREE from 'three';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function ChaoTroiModel3D({ params, isAnimating = true }: Model3DProps) {
  // Scaling constant: 1 unit ~ 500mm
  const scale = 0.002;

  const [panModel, setPanModel] = useState<THREE.Group | null>(null);
  const [frameModel, setFrameModel] = useState<THREE.Group | null>(null);
  const [loading, setLoading] = useState(true);

  // Animated gate door ref
  const gateRef = useRef<THREE.Mesh>(null);
  const gateDir = useRef(1);

  // Materials
  const inoxBodyMat = new THREE.MeshStandardMaterial({
    color: '#f1f5f9',
    metalness: 0.94,
    roughness: 0.16,
    side: THREE.DoubleSide,
  });

  const inoxAngleMat = new THREE.MeshStandardMaterial({
    color: '#94a3b8',
    metalness: 0.88,
    roughness: 0.25,
    side: THREE.DoubleSide,
  });

  useEffect(() => {
    const loader = new OBJLoader();
    let isMounted = true;

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x1e293b,
      linewidth: 1,
      transparent: true,
      opacity: 0.4,
    });

    const loadPan = new Promise<THREE.Group>((resolve, reject) => {
      loader.load(
        '/machines/chao-troi-cao-hang/models/CUM_CHAO_TROI_PHI80CM_H65CM.obj',
        (obj) => resolve(obj),
        undefined,
        (err) => reject(err)
      );
    });

    const loadFrame = new Promise<THREE.Group>((resolve, reject) => {
      loader.load(
        '/machines/chao-troi-cao-hang/models/Khung_Tam_Giac_Vuong50x50_Phi80cm.obj',
        (obj) => resolve(obj),
        undefined,
        (err) => reject(err)
      );
    });

    Promise.all([loadPan, loadFrame])
      .then(([pan, frame]) => {
        if (!isMounted) return;

        pan.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.material = inoxBodyMat;
            child.castShadow = true;
            child.receiveShadow = true;
            if (child.geometry) {
              const edgesGeom = new THREE.EdgesGeometry(child.geometry, 25);
              const line = new THREE.LineSegments(edgesGeom, edgeMaterial);
              child.add(line);
            }
          }
        });

        frame.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            child.material = inoxAngleMat;
            child.castShadow = true;
            child.receiveShadow = true;
            if (child.geometry) {
              const edgesGeom = new THREE.EdgesGeometry(child.geometry, 25);
              const line = new THREE.LineSegments(edgesGeom, edgeMaterial);
              child.add(line);
            }
          }
        });

        pan.scale.set(scale, scale, scale);
        frame.scale.set(scale, scale, scale);

        setPanModel(pan);
        setFrameModel(frame);
        setLoading(false);
      })
      .catch((err) => {
        console.warn('[ChaoTroi] Lỗi nạp OBJ:', err);
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  // Animate gate slide slightly to show operation
  useFrame((_, delta) => {
    if (isAnimating && gateRef.current) {
      gateRef.current.position.y += delta * 0.05 * gateDir.current;
      if (gateRef.current.position.y > 0.08) gateDir.current = -1;
      if (gateRef.current.position.y < -0.01) gateDir.current = 1;
    }
  });

  return (
    <group position={[0, -0.4, 0]}>
      {/* 3D OBJ Models */}
      {panModel && <primitive object={panModel} />}
      {frameModel && <primitive object={frameModel} />}

      {/* Interactive Sliding Gate Door */}
      <mesh
        ref={gateRef}
        position={[0, -0.66, 0.02]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <planeGeometry args={[0.4, 0.7]} />
        <meshStandardMaterial
          color="#38bdf8"
          metalness={0.9}
          roughness={0.2}
          side={THREE.DoubleSide}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Loading Spinner */}
      {loading && (
        <mesh position={[0, 0.5, 0]}>
          <octahedronGeometry args={[0.1, 2]} />
          <meshStandardMaterial color="#0284c7" wireframe />
        </mesh>
      )}

      {/* Factory Floor Grid */}
      <gridHelper
        args={[5, 10, '#0284c7', '#334155']}
        position={[0, -0.77, 0]}
      />
    </group>
  );
}
