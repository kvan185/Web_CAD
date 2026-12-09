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

export default function MayBoiModel3D({ params, isAnimating = true }: Model3DProps) {
  // Scaling constant: 1 unit ~ 1000mm (0.001)
  const scale = 0.001;

  const [assemblyModel, setAssemblyModel] = useState<THREE.Group | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const animationRef = useRef<THREE.Group>(null);

  // Dynamic sliders scaling relative to standard CAD spec (1650 x 450 x 250)
  const scaleX = (params.width || 450) / 450;
  const scaleY = (params.height || 250) / 250;
  const scaleZ = (params.length || 1650) / 1650;

  // Realistic mechanical PBR materials matching CAD-HST standard
  const materials = useDisposableMaterials(() => {
    return {
      inoxBody: new THREE.MeshStandardMaterial({
        color: '#f8fafc',
        metalness: 0.65,
        roughness: 0.22,
        side: THREE.DoubleSide,
      }),
      motorBlue: new THREE.MeshStandardMaterial({
        color: '#0284c7', // Mitsubishi industrial blue
        metalness: 0.6,
        roughness: 0.35,
      }),
      bearingGreen: new THREE.MeshStandardMaterial({
        color: '#16a34a', // ASAHI UCFL casting green
        metalness: 0.65,
        roughness: 0.35,
      }),
      puOrange: new THREE.MeshStandardMaterial({
        color: '#ea580c', // Heavy-duty cast PU orange
        metalness: 0.15,
        roughness: 0.45,
      }),
      aluminumHub: new THREE.MeshStandardMaterial({
        color: '#cbd5e1', // Machined aluminum wheel core
        metalness: 0.85,
        roughness: 0.2,
      }),
      shaftSteel: new THREE.MeshStandardMaterial({
        color: '#f1f5f9', // Polished solid C45 steel shaft
        metalness: 0.92,
        roughness: 0.12,
      }),
      bedSteel: new THREE.MeshStandardMaterial({
        color: '#1e3a8a', // SS400 structural navy coating
        metalness: 0.55,
        roughness: 0.4,
      }),
      sprocketSteel: new THREE.MeshStandardMaterial({
        color: '#334155', // Hardened drive sprocket steel
        metalness: 0.8,
        roughness: 0.25,
      }),
      boltZinc: new THREE.MeshStandardMaterial({
        color: '#eab308', // Grade 8.8 yellow zinc-plated bolt
        metalness: 0.85,
        roughness: 0.25,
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
      opacity: 0.25,
    });

    loader.load(
      '/machines/may-boi/models/May_Boi_Named_Assembly.obj',
      (obj) => {
        if (!isMounted) return;

        obj.traverse((child) => {
          if (child instanceof THREE.Mesh) {
            const name = (child.name || '').toLowerCase();

            if (name.includes('mo_tua') || name.includes('motor')) {
              // Ẩn mô-tơ cũ của file OBJ để thay bằng cụm mô-tơ tham số chuẩn cơ khí
              child.visible = false;
            } else if (name.includes('goi_do') || name.includes('ucfl')) {
              child.material = materials.bearingGreen;
            } else if (name.includes('vo_banh_xe') || name.includes('pu')) {
              child.material = materials.puOrange;
            } else if (name.includes('loi_nhom') || name.includes('hub')) {
              child.material = materials.aluminumHub;
            } else if (name.includes('truc_lap') || name.includes('shaft')) {
              child.material = materials.shaftSteel;
            } else if (name.includes('be_sat') || name.includes('thanh_la')) {
              child.material = materials.bedSteel;
            } else if (name.includes('nhong_xich') || name.includes('sprocket')) {
              child.material = materials.sprocketSteel;
            } else if (name.includes('bu_long')) {
              child.material = materials.boltZinc;
            } else {
              // Máng U và Tấm bít đầu hồi: Inox 304 sáng bóng
              child.material = materials.inoxBody;
            }

            child.castShadow = true;
            child.receiveShadow = true;

            // Crisp technical edges for structural plates
            if (child.geometry && child.geometry.attributes.position && child.geometry.attributes.position.count < 3000) {
              try {
                const edgesGeom = new THREE.EdgesGeometry(child.geometry, 28);
                const line = new THREE.LineSegments(edgesGeom, edgeMaterial);
                child.add(line);
              } catch (_) {}
            }
          }
        });

        obj.scale.set(scale, scale, scale);
        setAssemblyModel(obj);
        setLoading(false);
      },
      undefined,
      (err) => {
        console.warn('[MayBoi] Error loading OBJ:', err);
        if (isMounted) setLoading(false);
      }
    );

    return () => {
      isMounted = false;
    };
  }, [materials]);

  const [motorParts, setMotorParts] = useState<{
    gearbox: THREE.Group | null;
    shaft: THREE.Group | null;
    motor: THREE.Group | null;
  }>({ gearbox: null, shaft: null, motor: null });

  useEffect(() => {
    const loader = new OBJLoader();
    let isMounted = true;

    // Load 3 chi tiết mô-tơ xưởng Mitsubishi 2.2kW
    const basePath = '/phukien/MoToGiamTocMitsubishi2k2_DungChoMayBoi/models/';
    const gearboxMat = new THREE.MeshStandardMaterial({
      color: '#475569', // Gang xám đúc xịn Mitsubishi
      metalness: 0.75,
      roughness: 0.35,
    });
    const motorElecMat = new THREE.MeshStandardMaterial({
      color: '#0284c7', // Xanh công nghiệp Mitsubishi
      metalness: 0.65,
      roughness: 0.3,
    });
    const shaftOutMat = new THREE.MeshStandardMaterial({
      color: '#f8fafc', // Thép C45 mài bóng
      metalness: 0.95,
      roughness: 0.15,
    });

    loader.load(basePath + '01_Vo_Hop_So_Chan_De.obj', (obj) => {
      if (!isMounted) return;
      obj.traverse((c) => {
        if (c instanceof THREE.Mesh) {
          c.material = gearboxMat;
          c.castShadow = true;
          c.receiveShadow = true;
        }
      });
      setMotorParts((prev) => ({ ...prev, gearbox: obj }));
    });

    loader.load(basePath + '02_Cot_Truc_Ra_Phi35.obj', (obj) => {
      if (!isMounted) return;
      obj.traverse((c) => {
        if (c instanceof THREE.Mesh) {
          c.material = shaftOutMat;
          c.castShadow = true;
        }
      });
      setMotorParts((prev) => ({ ...prev, shaft: obj }));
    });

    loader.load(basePath + '03_Dong_Co_Dien_2k2.obj', (obj) => {
      if (!isMounted) return;
      obj.traverse((c) => {
        if (c instanceof THREE.Mesh) {
          c.material = motorElecMat;
          c.castShadow = true;
          c.receiveShadow = true;
        }
      });
      setMotorParts((prev) => ({ ...prev, motor: obj }));
    });

    return () => {
      isMounted = false;
      gearboxMat.dispose();
      motorElecMat.dispose();
      shaftOutMat.dispose();
    };
  }, []);

  useEffect(() => {
    return () => {
      disposeObject3D(assemblyModel);
    };
  }, [assemblyModel]);

  useEffect(() => {
    return () => {
      disposeObject3D(motorParts.gearbox);
      disposeObject3D(motorParts.shaft);
      disposeObject3D(motorParts.motor);
    };
  }, [motorParts]);

  const motorShaftRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (isAnimating && animationRef.current) {
      // Rung vận hành cơ khí nhẹ
      animationRef.current.position.y = Math.sin(Date.now() * 0.008) * 0.0006;
    }
    if (isAnimating && motorShaftRef.current) {
      // Quay cốt trục mô-tơ và nhông xích
      motorShaftRef.current.rotation.x += delta * 4.0;
    }
  });

  // Tọa độ bệ sắt treo mô-tơ: X = 0, Y_bed = 0.437 (437mm), Z_center = 0.595 (595mm)
  const bedY = 0.437;
  const bedZ = 0.595;

  return (
    <group position={[0, 0, 0]}>
      {/* 1. Complete Multi-Part Solid Assembly from Factory FreeCAD */}
      {assemblyModel && (
        <group ref={animationRef} scale={[scaleX, scaleY, scaleZ]}>
          <primitive object={assemblyModel} />

          {/* ======================================================== */}
          {/* CỤM MÔ-TƠ GIẢM TỐC CHUẨN XƯỞNG MITSUBISHI GM-LJB 2.2kW  */}
          {/* Nằm trên bệ treo 45x45cm - Xoay 90 độ hướng đầu hồi     */}
          {/* ======================================================== */}
          <group position={[0, bedY, bedZ]} rotation={[0, Math.PI / 2, 0]} scale={[scale, scale, scale]}>
            {/* 1. Vỏ hộp số gang xám đúc 1/30 & bệ chân đế 20mm */}
            {motorParts.gearbox && <primitive object={motorParts.gearbox} />}

            {/* 2. Động cơ điện 2.2kW có khía tản nhiệt & hộp cực */}
            {motorParts.motor && <primitive object={motorParts.motor} />}

            {/* 3. Cốt trục ra Ø35mm & Nhông to Ø240mm (36 răng) theo bản vẽ mục 9 & 10 */}
            <group ref={motorShaftRef} position={[-290, 160, 0]}>
              {/* Cốt trục ra mài bóng rãnh then 10mm */}
              {motorParts.shaft && (
                <group position={[290, -160, 0]}>
                  <primitive object={motorParts.shaft} />
                </group>
              )}

              {/* ======================================================== */}
              {/* ĐĨA NHÔNG TO Ø240MM (36 RĂNG / 36R) CHUẨN BẢN VẼ KY THUẬT */}
              {/* ======================================================== */}
              <group position={[-25, 0, 0]}>
                {/* May-ơ (Hub) gá cốt Ø35mm nhô ra ngoài */}
                <mesh position={[-12, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                  <cylinderGeometry args={[38, 38, 28, 24]} />
                  <primitive object={materials.sprocketSteel} attach="material" />
                </mesh>

                {/* Bu-lông lục giác chìm M8 cấy hãm then cavet trên may-ơ */}
                <mesh position={[-12, 38, 0]} castShadow>
                  <cylinderGeometry args={[5, 5, 8, 6]} />
                  <primitive object={materials.boltZinc} attach="material" />
                </mesh>

                {/* Thân đĩa nhông chính D240mm dày 9.5mm */}
                <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
                  <cylinderGeometry args={[115, 115, 9.5, 36]} />
                  <primitive object={materials.sprocketSteel} attach="material" />
                </mesh>

                {/* Vành gờ bậc đỡ răng nhông */}
                <mesh rotation={[0, 0, Math.PI / 2]}>
                  <cylinderGeometry args={[100, 100, 11, 36]} />
                  <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
                </mesh>

                {/* 36 Răng nhông gia công vát côn chuẩn sên xích bước 50 */}
                {Array.from({ length: 36 }).map((_, rIdx) => {
                  const angle = (rIdx * Math.PI * 2) / 36;
                  const toothR = 117;
                  return (
                    <group
                      key={rIdx}
                      position={[0, Math.cos(angle) * toothR, Math.sin(angle) * toothR]}
                      rotation={[angle, 0, 0]}
                    >
                      {/* Thân răng nhông vát nhọn */}
                      <mesh castShadow>
                        <boxGeometry args={[9.5, 10, 8]} />
                        <primitive object={materials.sprocketSteel} attach="material" />
                      </mesh>
                      {/* Đỉnh vát răng kim loại sáng tôi cứng */}
                      <mesh position={[0, 5, 0]}>
                        <coneGeometry args={[4.2, 5, 4]} />
                        <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.15} />
                      </mesh>
                    </group>
                  );
                })}

                {/* 4 Lỗ tròn khoét giảm trọng lượng Ø38mm trên thân đĩa nhông */}
                {[0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2].map((holeAngle, hIdx) => (
                  <mesh
                    key={hIdx}
                    position={[
                      0,
                      Math.cos(holeAngle) * 65,
                      Math.sin(holeAngle) * 65,
                    ]}
                    rotation={[0, 0, Math.PI / 2]}
                  >
                    <cylinderGeometry args={[19, 19, 10, 20]} />
                    <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.3} />
                  </mesh>
                ))}
              </group>
            </group>

            {/* 4 Bu lông M12 mạ vàng bắt chân đế đúc dày 20mm */}
            {[
              [-205, -75],
              [-45, -75],
              [-205, 75],
              [-45, 75],
            ].map(([bx, bz], i) => (
              <mesh key={i} position={[bx, 22, bz]} castShadow>
                <cylinderGeometry args={[12, 12, 16, 6]} />
                <primitive object={materials.boltZinc} attach="material" />
              </mesh>
            ))}
          </group>
        </group>
      )}

      {/* 2. Loading Skeleton Indicator */}
      {loading && (
        <mesh position={[0, 0.35, 0]}>
          <boxGeometry args={[0.45, 0.75, 1.85]} />
          <meshStandardMaterial color="#0284c7" wireframe />
        </mesh>
      )}
    </group>
  );
}
