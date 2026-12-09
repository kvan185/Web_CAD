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

export default function CoolingModel3D({ params, isAnimating = true }: Model3DProps) {
  // Scaling constant: 1 unit ~ 1000mm (scale = 0.001)
  const scale = 0.001;

  const [coolingModel, setCoolingModel] = useState<THREE.Group | null>(null);
  const [loading, setLoading] = useState(true);
  const rotatingArmRef = useRef<THREE.Group | null>(null);

  // Bảng phối màu vật liệu PBR đa sắc chân thực (Realistic Industrial Materials)
  const materials = useDisposableMaterials(() => {
    return {
      // 1. Thân bồn Inox 304 bán trong suốt để nhìn xuyên thấu vào cụm cánh cào và lưới bên trong
      inoxWallMat: new THREE.MeshStandardMaterial({
        color: '#e2e8f0',
        metalness: 0.88,
        roughness: 0.20,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
      }),

      // 2. Vành ống tròn Phi 30mm đỉnh và đáy: Inox sáng bóng
      pipeRingMat: new THREE.MeshStandardMaterial({
        color: '#f8fafc',
        metalness: 0.95,
        roughness: 0.14,
      }),

      // 3. Tấm lưới Inox sàng hạt Phi 1500mm tại giữa bụng bồn
      meshPlateMat: new THREE.MeshStandardMaterial({
        color: '#94a3b8',
        metalness: 0.90,
        roughness: 0.28,
        side: THREE.DoubleSide,
      }),

      // 4. Khung nan giằng hộp vuông 20x20mm đỡ dưới lưới
      ribsSteelMat: new THREE.MeshStandardMaterial({
        color: '#334155',
        metalness: 0.75,
        roughness: 0.38,
      }),

      // 5. Cụm 4 cánh cào ống cong Phi 40mm
      armPipeMat: new THREE.MeshStandardMaterial({
        color: '#f1f5f9',
        metalness: 0.94,
        roughness: 0.16,
      }),

      // 6. Thanh la Inox uốn xoắn và thanh la ngang: Màu đồng ánh kim nổi bật
      bladeGoldMat: new THREE.MeshStandardMaterial({
        color: '#f59e0b',
        metalness: 0.88,
        roughness: 0.22,
      }),

      // 7. Tấm ron gạt trắng sữa (Teflon / Silicone thực phẩm chống cọ xát)
      gasketMat: new THREE.MeshStandardMaterial({
        color: '#fef08a',
        metalness: 0.08,
        roughness: 0.65,
      }),

      // 8. Khối gang trụ cối tâm
      castIronMat: new THREE.MeshStandardMaterial({
        color: '#475569',
        metalness: 0.65,
        roughness: 0.48,
      }),

      // 9. Chóp nón Inox che bụi trụ cối tâm
      shroudMat: new THREE.MeshStandardMaterial({
        color: '#cbd5e1',
        metalness: 0.92,
        roughness: 0.18,
      }),

      // 10. Phễu chóp dưới và tấm đáy Inox
      bottomHopperMat: new THREE.MeshStandardMaterial({
        color: '#cbd5e1',
        metalness: 0.88,
        roughness: 0.24,
        side: THREE.DoubleSide,
      }),

      // 11. 3 Chân trụ hộp chữ nhật 10x5cm: Thép sơn tĩnh điện xám than
      chassisMat: new THREE.MeshStandardMaterial({
        color: '#1e293b',
        metalness: 0.70,
        roughness: 0.45,
      }),

      // 12. 3 Bánh xe trắng D80mm: Nhựa Nylon PA6 công nghiệp
      nylonWheelMat: new THREE.MeshStandardMaterial({
        color: '#ffffff',
        metalness: 0.05,
        roughness: 0.35,
      }),

      // 13. Phụ kiện cửa xả, cửa dọn bụi, bản lề, khóa gài và ống khói Inox
      accessoryMat: new THREE.MeshStandardMaterial({
        color: '#0284c7',
        metalness: 0.82,
        roughness: 0.28,
      }),

      // 14. Inox tiêu chuẩn cho các chi tiết còn lại
      inoxStandardMat: new THREE.MeshStandardMaterial({
        color: '#cbd5e1',
        metalness: 0.90,
        roughness: 0.22,
        side: THREE.DoubleSide,
      }),
    };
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
      '/machines/cooling/models/Cooling_Named_Assembly.obj',
      (obj) => {
        if (!isMounted) return;

        // Group xoay cho cụm cánh cào đảo chuẩn từ FreeCAD
        const rotatingGroup = new THREE.Group();
        rotatingGroup.name = 'Rotating_Sweeping_Arm_Assembly';
        rotatingArmRef.current = rotatingGroup;
        obj.add(rotatingGroup);

        const rotatingMeshes: THREE.Mesh[] = [];

        obj.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            const name = (child.name || '').toLowerCase();

            // Phân bổ vật liệu PBR đa sắc theo từng chi tiết bóc tách chuẩn xưởng
            if (name.includes('tam_inox_thanh_bon')) {
              child.material = materials.inoxWallMat;
            } else if (name.includes('ong_uon_vanh')) {
              child.material = materials.pipeRingMat;
            } else if (name.includes('tam_luoi')) {
              child.material = materials.meshPlateMat;
            } else if (name.includes('khung_hop_vuong')) {
              child.material = materials.ribsSteelMat;
            } else if (name.includes('cum_4_canh_cao')) {
              child.material = materials.armPipeMat;
              rotatingMeshes.push(child);
            } else if (name.includes('thanh_la_uon_xoan') || name.includes('thanh_la_nguyen_ngang')) {
              child.material = materials.bladeGoldMat;
              rotatingMeshes.push(child);
            } else if (name.includes('tam_ron_gat')) {
              child.material = materials.gasketMat;
              rotatingMeshes.push(child);
            } else if (name.includes('khoi_gang_tru_coi')) {
              child.material = materials.castIronMat;
              rotatingMeshes.push(child);
            } else if (name.includes('chop_non')) {
              child.material = materials.shroudMat;
              rotatingMeshes.push(child);
            } else if (name.includes('thanh_lap_dung')) {
              child.material = materials.armPipeMat;
              rotatingMeshes.push(child);
            } else if (name.includes('pheu_chop_duoi') || name.includes('tam_day_inox')) {
              child.material = materials.bottomHopperMat;
            } else if (name.includes('chan_tru_hop')) {
              child.material = materials.chassisMat;
            } else if (name.includes('banh_xe_trang')) {
              child.material = materials.nylonWheelMat;
            } else if (
              name.includes('mang_xa') ||
              name.includes('cua_don_bui') ||
              name.includes('ban_le') ||
              name.includes('khoa_gai') ||
              name.includes('ong_khoi')
            ) {
              child.material = materials.accessoryMat;
            } else {
              child.material = materials.inoxStandardMat;
            }

            child.castShadow = true;
            child.receiveShadow = true;

            // CAD Edge outlines sắc nét cho chi tiết
            if (child.geometry && child.geometry.attributes.position && child.geometry.attributes.position.count < 4000) {
              try {
                const edgesGeom = new THREE.EdgesGeometry(child.geometry, 28);
                const line = new THREE.LineSegments(edgesGeom, edgeMaterial);
                child.add(line);
              } catch (_) {}
            }
          }
        });

        // Gom toàn bộ chi tiết thuộc cụm cánh cào vào rotatingGroup
        rotatingMeshes.forEach((m) => {
          rotatingGroup.add(m);
        });

        // Chuyển đổi hệ tọa độ FreeCAD (trục đứng Z) sang Three.js (trục đứng Y)
        obj.rotation.x = -Math.PI / 2;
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
      edgeMaterial.dispose();
    };
  }, [materials]);

  useEffect(() => {
    return () => {
      disposeObject3D(coolingModel);
    };
  }, [coolingModel]);

  // Vận hành chuyển động: Cụm cánh cào thực tế từ FreeCAD quay đều quanh trục đứng bồn
  useFrame((_, delta) => {
    if (isAnimating && rotatingArmRef.current) {
      rotatingArmRef.current.rotation.z += delta * 0.8;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* 3D Master Assembly bóc tách 21 chi tiết đa sắc chuẩn xưởng từ FreeCAD */}
      {coolingModel && <primitive object={coolingModel} />}

      {/* Loading Indicator */}
      {loading && (
        <mesh position={[0, 0.5, 0]}>
          <torusGeometry args={[0.2, 0.03, 16, 50]} />
          <meshStandardMaterial color="#0284c7" wireframe />
        </mesh>
      )}
    </group>
  );
}
