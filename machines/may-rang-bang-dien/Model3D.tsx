'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import * as THREE from 'three';
import { createPbrMaterial, useDisposableMaterials } from '@/lib/three/materials';
import { attachCadEdges } from '@/lib/three/useObjAssembly';
import { disposeObject3D } from '@/lib/three/dispose';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function MayRangBangDienModel3D({ isAnimating = true }: Model3DProps) {
  const scale = 0.001;
  const [drumModel, setDrumModel] = useState<THREE.Group | null>(null);
  const [loading, setLoading] = useState(true);
  const rotatingDrumRef = useRef<THREE.Group | null>(null);

  const mats = useDisposableMaterials(() => ({
    outerDrum: createPbrMaterial({
      color: '#cbd5e1',
      metalness: 0.88,
      roughness: 0.2,
      transparent: true,
      opacity: 0.58,
      side: THREE.DoubleSide,
    }),
    shaftSteel: createPbrMaterial({ color: '#f8fafc', metalness: 0.96, roughness: 0.1 }),
    rearPlate: createPbrMaterial({ color: '#1e293b', metalness: 0.75, roughness: 0.35, side: THREE.DoubleSide }),
    spiderRibs: createPbrMaterial({ color: '#d97706', metalness: 0.92, roughness: 0.18 }),
    outerBlades: createPbrMaterial({ color: '#94a3b8', metalness: 0.88, roughness: 0.22, side: THREE.DoubleSide }),
    innerBlades: createPbrMaterial({ color: '#b91c1c', metalness: 0.75, roughness: 0.25, side: THREE.DoubleSide }),
    heaterGlow: new THREE.MeshStandardMaterial({
      color: '#ea580c',
      emissive: '#f97316',
      emissiveIntensity: 0.5,
      metalness: 0.8,
      roughness: 0.3,
    }),
    bearingGreen: createPbrMaterial({ color: '#15803d', metalness: 0.7, roughness: 0.35 }),
    frameChassis: createPbrMaterial({ color: '#0f172a', metalness: 0.65, roughness: 0.45 }),
  }));

  useEffect(() => {
    const loader = new OBJLoader();
    let isMounted = true;
    let loadedGroup: THREE.Group | null = null;

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x475569,
      linewidth: 1,
      transparent: true,
      opacity: 0.3,
    });

    loader.load(
      '/machines/may-rang-bang-dien/models/Trong_May_Rang_Bang_Dien.obj',
      (obj) => {
        if (!isMounted) {
          disposeObject3D(obj);
          edgeMaterial.dispose();
          return;
        }

        obj.traverse((child) => {
          if (!(child instanceof THREE.Mesh)) return;
          const name = child.name;

          if (name.includes('Vo_Trong')) {
            child.material = mats.outerDrum;
          } else if (name.includes('Truc_Chinh')) {
            child.material = mats.shaftSteel;
          } else if (name.includes('Day_Sau')) {
            child.material = mats.rearPlate;
          } else if (name.includes('Nan_Chong')) {
            child.material = mats.spiderRibs;
          } else if (name.includes('Ngoai_Thuan')) {
            child.material = mats.outerBlades;
          } else if (name.includes('Trong_Nguoc')) {
            child.material = mats.innerBlades;
          } else {
            child.material = mats.shaftSteel;
          }

          child.castShadow = true;
          child.receiveShadow = true;
          attachCadEdges(child, edgeMaterial, 30, 6000);
        });

        obj.position.set(-580, 0, 0);

        const rotationPivot = new THREE.Group();
        rotationPivot.add(obj);

        const orientedGroup = new THREE.Group();
        orientedGroup.rotation.y = -Math.PI / 2;
        orientedGroup.scale.set(scale, scale, scale);
        orientedGroup.add(rotationPivot);

        loadedGroup = orientedGroup;
        rotatingDrumRef.current = rotationPivot;
        setDrumModel(orientedGroup);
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
      disposeObject3D(loadedGroup);
      edgeMaterial.dispose();
    };
  }, [mats]);

  useFrame((_, delta) => {
    if (isAnimating && rotatingDrumRef.current) {
      rotatingDrumRef.current.rotation.x += delta * 1.2;
    }
  });

  const drumR = 0.455;
  const drumHalfL = 0.55;

  if (loading || !drumModel) {
    return (
      <group position={[0, 0, 0]}>
        <mesh position={[0, 0.6, 0]}>
          <octahedronGeometry args={[0.1, 2]} />
          <meshStandardMaterial color="#ea580c" wireframe />
        </mesh>
      </group>
    );
  }

  return (
    <group position={[0, 0, 0]}>
      <primitive object={drumModel} />

      <group position={[0, 0, 0]}>
        {[-60, -36, -12, 12, 36, 60].map((deg, i) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          const rHeater = drumR + 0.04;
          const xPos = Math.cos(rad) * rHeater;
          const yPos = Math.sin(rad) * rHeater;

          return (
            <group key={i} position={[xPos, yPos, 0]}>
              <mesh position={[0.02, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.007, 0.007, drumHalfL * 1.8, 16]} />
                <primitive object={mats.heaterGlow} />
              </mesh>
              <mesh position={[-0.02, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <cylinderGeometry args={[0.007, 0.007, drumHalfL * 1.8, 16]} />
                <primitive object={mats.heaterGlow} />
              </mesh>
              <mesh position={[0, 0, -drumHalfL * 0.9]}>
                <torusGeometry args={[0.02, 0.007, 12, 24, Math.PI]} />
                <primitive object={mats.heaterGlow} />
              </mesh>
            </group>
          );
        })}
      </group>

      <group position={[0, 0, 0]}>
        <mesh position={[0, -drumR - 0.1, -0.1]}>
          <boxGeometry args={[drumR * 1.8, 0.06, 1.65]} />
          <primitive object={mats.frameChassis} />
        </mesh>

        {[-drumR * 0.75, drumR * 0.75].map((x, xi) =>
          [-0.8, 0.6].map((z, zi) => (
            <mesh key={`${xi}-${zi}`} position={[x, -drumR - 0.22, z]}>
              <boxGeometry args={[0.06, 0.2, 0.06]} />
              <primitive object={mats.frameChassis} />
            </mesh>
          ))
        )}

        <mesh position={[0, -drumR * 0.55, 0.565]}>
          <boxGeometry args={[0.2, drumR * 0.9, 0.05]} />
          <primitive object={mats.frameChassis} />
        </mesh>
        <mesh position={[0, 0, 0.565]}>
          <boxGeometry args={[0.18, 0.08, 0.05]} />
          <primitive object={mats.bearingGreen} />
        </mesh>

        <mesh position={[0, -drumR * 0.55, -0.75]}>
          <boxGeometry args={[0.2, drumR * 0.9, 0.05]} />
          <primitive object={mats.frameChassis} />
        </mesh>
        <mesh position={[0, 0, -0.75]}>
          <boxGeometry args={[0.18, 0.08, 0.05]} />
          <primitive object={mats.bearingGreen} />
        </mesh>
      </group>
    </group>
  );
}
