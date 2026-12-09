'use client';

import React, { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import * as THREE from 'three';
import { useDisposableMaterials } from '@/lib/three/materials';
import { disposeObject3D } from '@/lib/three/dispose';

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

  const materialsConfig = useDisposableMaterials(() => ({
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
  }));

  useEffect(() => {
    const loader = new OBJLoader();
    let isMounted = true;

    // Subsystems configuration with spatial offsets in the assembly
    // The assembly flows: HopHut -> 2x Grinders -> MangXa (NMRV) -> VitTaiXien (PF28) -> MayTronBo
    // Standard factory floor: Y = 0. All FreeCAD models are rotated via pivot (rx = -PI/2) to convert CAD Z-up to Three.js Y-up.
    const subsystems = [
      {
        id: 'hopper',
        name: 'Hộp Hút Cấp Liệu 3 Chân (Ø1000mm)',
        url: '/machines/he-thong-can-dinh-luong/models/HopHutHangChuaXay_3Chan.obj',
        // Feet touch floor at Y = 0 (FreeCAD Z_feet = -250mm -> Y_offset = 0.25)
        position: [-1.75, 0.25, 0] as [number, number, number],
        rotation: [0, 0, 0] as [number, number, number],
        scale: scale,
        mat: materialsConfig.hopper,
        color: '#cbd5e1',
      },
      {
        id: 'mixer',
        name: 'Thân Máy Trộn Bơ Inox 304 (1250x1000mm)',
        url: '/machines/he-thong-can-dinh-luong/models/Than_May_Tron.obj',
        // 4 legs touch floor at Y = 0 (FreeCAD Z_floor = -1350mm -> Y_offset = 1.35)
        // Length 1250mm along X (0.725 to 1.975), width 1000mm along Z (-0.50 to +0.50), top rim at Y = 1.85
        position: [1.35, 1.35, 0] as [number, number, number],
        rotation: [0, 0, 0] as [number, number, number],
        scale: scale,
        mat: materialsConfig.mixer,
        color: '#e2e8f0',
      },
      {
        id: 'grinder-1',
        name: 'Máy Xay Cà Phê Trục Ngang Số 1 (IEC 1HP)',
        url: '/machines/he-thong-can-dinh-luong/models/May_Xay_Cafe_Truc_Ngang.obj',
        // Mounted on frame bed at Y = 0.55 (FreeCAD Z_base = -115mm -> Y = 0.55 + 0.115 = 0.665)
        // Discharge chute at +X drops straight into collection trough at X = -0.65, Z = -0.28
        position: [-0.78, 0.665, -0.28] as [number, number, number],
        rotation: [0, 0, 0] as [number, number, number],
        scale: scale,
        mat: materialsConfig.grinder,
        color: '#334155',
      },
      {
        id: 'grinder-2',
        name: 'Máy Xay Cà Phê Trục Ngang Số 2 (IEC 1HP)',
        url: '/machines/he-thong-can-dinh-luong/models/May_Xay_Cafe_Truc_Ngang.obj',
        // Discharge chute at +X drops straight into collection trough at X = -0.65, Z = +0.28
        position: [-0.78, 0.665, 0.28] as [number, number, number],
        rotation: [0, 0, 0] as [number, number, number],
        scale: scale,
        mat: materialsConfig.grinder,
        color: '#334155',
      },
      {
        id: 'motor-mang-xa',
        name: 'Mô Tơ Giảm Tốc Trục Vít Máng Xả (NMRV 050)',
        url: '/machines/he-thong-can-dinh-luong/models/MoTo_Giam_Toc_Mang_Xa_NMRV050.obj',
        // Output hollow shaft drives trough auger along Z
        position: [-0.65, 0.45, 0.58] as [number, number, number],
        rotation: [0, -Math.PI / 2, 0] as [number, number, number],
        scale: scale,
        mat: materialsConfig.motorNmrv,
        color: '#0284c7',
      },
      {
        id: 'motor-vit-tai',
        name: 'Mô Tơ Giảm Tốc Trục Thẳng Vít Tải Xiên (PF28)',
        url: '/machines/he-thong-can-dinh-luong/models/MoTo_Giam_Toc_Vit_Tai_Xien_PF28.obj',
        // Mounted at head of screw conveyor, shaft aligned with conveyor axis
        position: [0.725, 1.95, 0] as [number, number, number],
        rotation: [0, 0, Math.atan2(1.60, 1.375) + Math.PI] as [number, number, number],
        scale: scale,
        mat: materialsConfig.motorPf28,
        color: '#0d9488',
      },
    ];

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x000000,
      linewidth: 1,
      transparent: true,
      opacity: 0.4,
    });

    const loadAll = async () => {
      const loaded: LoadedSubsystem[] = [];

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
              if (child.geometry && child.geometry.attributes.position && child.geometry.attributes.position.count < 3000) {
                try {
                  const edgesGeom = new THREE.EdgesGeometry(child.geometry, 28);
                  const line = new THREE.LineSegments(edgesGeom, edgeMaterial);
                  child.add(line);
                } catch (_) {}
              }
            }
          });

          // Pivot wrapper: converts FreeCAD coordinate system (Z up) to Three.js (Y up)
          const pivot = new THREE.Group();
          pivot.name = sub.id;
          pivot.position.set(...sub.position);
          pivot.rotation.set(...sub.rotation);

          group.rotation.x = -Math.PI / 2;
          group.scale.set(sub.scale, sub.scale, sub.scale);
          pivot.add(group);

          loaded.push({
            id: sub.id,
            name: sub.name,
            group: pivot,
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
      edgeMaterial.dispose();
    };
  }, [materialsConfig]);

  useEffect(() => {
    return () => {
      models.forEach((m) => disposeObject3D(m.group));
    };
  }, [models]);

  useFrame((_, delta) => {
    if (isAnimating && mixerShaftRef.current) {
      // Rotate screw conveyor auger inside the inclined pipe
      mixerShaftRef.current.rotation.y += delta * 3.0;
    }
  });

  // Inclined screw conveyor geometry calculation
  // Vector from bottom inlet [-0.65, 0.35, 0] to top outlet [0.725, 1.95, 0]
  const dX = 0.725 - -0.65; // 1.375m
  const dY = 1.95 - 0.35;   // 1.60m
  const conveyorLen = Math.sqrt(dX * dX + dY * dY); // ~2.11m
  const conveyorAngle = Math.atan2(dX, dY); // ~40.67 deg from vertical Y
  const midX = (-0.65 + 0.725) / 2; // 0.0375m
  const midY = (0.35 + 1.95) / 2;   // 1.15m

  return (
    <group position={[0, 0, 0]}>
      {/* 3D Loaded Subsystems */}
      {models.map((item) => (
        <primitive key={item.id} object={item.group} />
      ))}

      {/* Assembly Connecting Pipe: Vít Tải Xiên cấp liệu từ Máng Xả lên miệng Máy Trộn */}
      <group position={[midX, midY, 0]} rotation={[0, 0, -conveyorAngle]}>
        {/* Screw Conveyor Pipe Tube Inox 304 */}
        <mesh position={[0, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.075, 0.075, conveyorLen, 32]} />
          <meshStandardMaterial
            color="#94a3b8"
            metalness={0.9}
            roughness={0.25}
            transparent
            opacity={0.88}
          />
        </mesh>

        {/* Rotating Internal Auger Spiral */}
        <group ref={mixerShaftRef}>
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.02, 0.02, conveyorLen * 0.98, 16]} />
            <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.3} />
          </mesh>
        </group>

        {/* Screw Flanges Bích nối 2 đầu */}
        <mesh position={[0, conveyorLen / 2 - 0.02, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.025, 32]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, -conveyorLen / 2 + 0.02, 0]}>
          <cylinderGeometry args={[0.11, 0.11, 0.025, 32]} />
          <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>

      {/* Phễu nạp liệu đầu vào Vít Tải Xiên (Nhận bột từ Máng Xả) */}
      <mesh position={[-0.65, 0.35, 0]}>
        <cylinderGeometry args={[0.10, 0.075, 0.14, 24]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* Cổ rót xả liệu đầu ra Vít Tải Xiên (Rót thẳng vào lòng Máy Trộn Bơ) */}
      <mesh position={[0.725, 1.88, 0]}>
        <cylinderGeometry args={[0.075, 0.09, 0.12, 24]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* Assembly Connecting Trough: Máng Xả Thu Gom Bột Cà Phê dưới 2 Máy Xay */}
      <group position={[-0.65, 0.45, 0]}>
        {/* Thân máng U thu gom */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.26, 0.18, 1.10]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.2} />
        </mesh>
        {/* Phễu gom xả đáy ở giữa dẫn xuống Vít Tải */}
        <mesh position={[0, -0.12, 0]}>
          <coneGeometry args={[0.11, 0.12, 24]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.25} />
        </mesh>
      </group>

      {/* Khung Bệ Đỡ Thép Hộp 40x40 Đỡ Máng Xả & 2 Máy Xay từ mặt sàn Y = 0 */}
      <group position={[-0.65, 0, 0]}>
        {/* 4 Chân hộp đứng từ sàn Y = 0 lên bệ Y = 0.55 */}
        <mesh position={[-0.10, 0.275, -0.48]}>
          <boxGeometry args={[0.04, 0.55, 0.04]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.45} />
        </mesh>
        <mesh position={[0.10, 0.275, -0.48]}>
          <boxGeometry args={[0.04, 0.55, 0.04]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.45} />
        </mesh>
        <mesh position={[-0.10, 0.275, 0.48]}>
          <boxGeometry args={[0.04, 0.55, 0.04]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.45} />
        </mesh>
        <mesh position={[0.10, 0.275, 0.48]}>
          <boxGeometry args={[0.04, 0.55, 0.04]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.45} />
        </mesh>
        {/* Khung dầm ngang liên kết bệ máy */}
        <mesh position={[0, 0.54, 0]}>
          <boxGeometry args={[0.28, 0.03, 1.05]} />
          <meshStandardMaterial color="#334155" metalness={0.75} roughness={0.4} />
        </mesh>
        {/* Giằng chân sát sàn */}
        <mesh position={[0, 0.08, -0.48]}>
          <boxGeometry args={[0.24, 0.03, 0.04]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.45} />
        </mesh>
        <mesh position={[0, 0.08, 0.48]}>
          <boxGeometry args={[0.24, 0.03, 0.04]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.45} />
        </mesh>
      </group>

      {/* Loading Indicator in 3D Space */}
      {loading && (
        <mesh position={[0, 1.2, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial color="#38bdf8" wireframe />
        </mesh>
      )}
    </group>
  );
}
