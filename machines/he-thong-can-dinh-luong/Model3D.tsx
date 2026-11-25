'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import * as THREE from 'three';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

interface LoadedSubsystem {
  id: string;
  name: string;
  group: THREE.Group;
  color: string;
}

export default function HeThongCanDinhLuongModel3D({ params, isAnimating = true }: Model3DProps) {
  // Scaling constant: 1 unit ~ 1000mm (scale = 0.001)
  const scale = 0.001;

  const [models, setModels] = useState<LoadedSubsystem[]>([]);
  const [loading, setLoading] = useState(true);
  const mixerShaftRef = useRef<THREE.Group>(null);

  // Materials definition matching factory finish
  const materialsConfig: Record<string, THREE.MeshStandardMaterial> = {
    hopper: new THREE.MeshStandardMaterial({
      color: '#cbd5e1',
      metalness: 0.92,
      roughness: 0.22,
      side: THREE.DoubleSide,
    }),
    mixer: new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      metalness: 0.94,
      roughness: 0.18,
      side: THREE.DoubleSide,
    }),
    grinder: new THREE.MeshStandardMaterial({
      color: '#334155',
      metalness: 0.75,
      roughness: 0.35,
    }),
    motorNmrv: new THREE.MeshStandardMaterial({
      color: '#0284c7',
      metalness: 0.8,
      roughness: 0.3,
    }),
    motorPf28: new THREE.MeshStandardMaterial({
      color: '#0d9488',
      metalness: 0.8,
      roughness: 0.3,
    }),
    steelFrame: new THREE.MeshStandardMaterial({
      color: '#1e293b',
      metalness: 0.7,
      roughness: 0.45,
    }),
  };

  useEffect(() => {
    const loader = new OBJLoader();
    let isMounted = true;

    // Subsystems configuration with spatial offsets in the assembly
    // The assembly flows: HopHut -> 2x Grinders -> MangXa (NMRV) -> VitTaiXien (PF28) -> MayTronBo
    const subsystems = [
      {
        id: 'hopper',
        name: 'Hộp Hút Cấp Liệu 3 Chân (Ø1000mm)',
        url: '/machines/he-thong-can-dinh-luong/models/HopHutHangChuaXay_3Chan.obj',
        position: [-1.8, 0, 0] as [number, number, number],
        rotation: [0, 0, 0] as [number, number, number],
        scale: scale,
        mat: materialsConfig.hopper,
        color: '#cbd5e1',
      },
      {
        id: 'mixer',
        name: 'Thân Máy Trộn Bơ Inox 304 (1250x1000mm)',
        url: '/machines/he-thong-can-dinh-luong/models/Than_May_Tron.obj',
        position: [1.2, 0, 0] as [number, number, number],
        rotation: [0, 0, 0] as [number, number, number],
        scale: scale,
        mat: materialsConfig.mixer,
        color: '#e2e8f0',
      },
      {
        id: 'grinder-1',
        name: 'Máy Xay Cà Phê Trục Ngang Số 1 (IEC 1HP)',
        url: '/machines/he-thong-can-dinh-luong/models/May_Xay_Cafe_Truc_Ngang.obj',
        position: [-0.6, 0.4, -0.3] as [number, number, number],
        rotation: [0, Math.PI / 2, 0] as [number, number, number],
        scale: scale,
        mat: materialsConfig.grinder,
        color: '#334155',
      },
      {
        id: 'grinder-2',
        name: 'Máy Xay Cà Phê Trục Ngang Số 2 (IEC 1HP)',
        url: '/machines/he-thong-can-dinh-luong/models/May_Xay_Cafe_Truc_Ngang.obj',
        position: [-0.6, 0.4, 0.3] as [number, number, number],
        rotation: [0, -Math.PI / 2, 0] as [number, number, number],
        scale: scale,
        mat: materialsConfig.grinder,
        color: '#334155',
      },
      {
        id: 'motor-mang-xa',
        name: 'Mô Tơ Giảm Tốc Trục Vít Máng Xả (NMRV 050)',
        url: '/machines/he-thong-can-dinh-luong/models/MoTo_Giam_Toc_Mang_Xa_NMRV050.obj',
        position: [-0.6, -0.2, 0.7] as [number, number, number],
        rotation: [0, 0, 0] as [number, number, number],
        scale: scale,
        mat: materialsConfig.motorNmrv,
        color: '#0284c7',
      },
      {
        id: 'motor-vit-tai',
        name: 'Mô Tơ Giảm Tốc Trục Thẳng Vít Tải Xiên (PF28)',
        url: '/machines/he-thong-can-dinh-luong/models/MoTo_Giam_Toc_Vit_Tai_Xien_PF28.obj',
        position: [0.3, 1.1, 0] as [number, number, number],
        rotation: [0, 0, -Math.PI / 6] as [number, number, number],
        scale: scale,
        mat: materialsConfig.motorPf28,
        color: '#0d9488',
      },
    ];

    const loadAll = async () => {
      const loaded: LoadedSubsystem[] = [];
      const edgeMaterial = new THREE.LineBasicMaterial({
        color: 0x000000,
        linewidth: 1,
        transparent: true,
        opacity: 0.4,
      });

      for (const sub of subsystems) {
        try {
          const group = await new Promise<THREE.Group>((resolve, reject) => {
            loader.load(
              sub.url,
              (obj) => resolve(obj),
              undefined,
              (err) => reject(err)
            );
          });

          // Apply PBR material and CAD Edges to all child meshes
          group.traverse((child) => {
            if (child instanceof THREE.Mesh) {
              child.material = sub.mat;
              child.castShadow = true;
              child.receiveShadow = true;

              // CAD Wireframe Edges
              if (child.geometry) {
                const edgesGeom = new THREE.EdgesGeometry(child.geometry, 28);
                const line = new THREE.LineSegments(edgesGeom, edgeMaterial);
                child.add(line);
              }
            }
          });

          group.position.set(...sub.position);
          group.rotation.set(...sub.rotation);
          group.scale.set(sub.scale, sub.scale, sub.scale);

          loaded.push({
            id: sub.id,
            name: sub.name,
            group,
            color: sub.color,
          });
        } catch (error) {
          console.warn(`[3D Loader] Lỗi nạp cụm ${sub.name}:`, error);
        }
      }

      if (isMounted) {
        setModels(loaded);
        setLoading(false);
      }
    };

    loadAll();

    return () => {
      isMounted = false;
    };
  }, []);

  useFrame((_, delta) => {
    if (isAnimating && mixerShaftRef.current) {
      // Rotate screw conveyor or mixer components
      mixerShaftRef.current.rotation.x += delta * 1.5;
    }
  });

  return (
    <group position={[0, -0.3, 0]}>
      {/* 3D Loaded Subsystems */}
      {models.map((item) => (
        <primitive key={item.id} object={item.group} />
      ))}

      {/* Assembly Connecting Pipe (Vít Tải Xiên dẫn liệu từ Máng Xả -> Máy Trộn) */}
      <group position={[-0.15, 0.45, 0]} rotation={[0, 0, -Math.PI / 4.5]}>
        {/* Screw Conveyor Pipe Tube Inox */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.07, 0.07, 1.8, 32]} />
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.9}
            roughness={0.25}
            transparent
            opacity={0.85}
          />
        </mesh>
        {/* Screw Flange Bích nối */}
        <mesh position={[0, 0.9, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.02, 32]} />
          <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.9, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.02, 32]} />
          <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>

      {/* Assembly Connecting Trough (Máng Xả Thu Gom Bột Cà Phê dưới 2 Máy Xay) */}
      <mesh position={[-0.6, -0.05, 0]}>
        <boxGeometry args={[0.35, 0.18, 1.2]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* Loading Indicator in 3D Space */}
      {loading && (
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#38bdf8" wireframe />
        </mesh>
      )}

      {/* Base Factory Floor Grid */}
      <gridHelper
        args={[10, 20, '#3b82f6', '#334155']}
        position={[0, -0.85, 0]}
      />
    </group>
  );
}
