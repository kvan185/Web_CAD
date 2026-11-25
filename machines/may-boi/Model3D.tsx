'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function MayBoiModel3D({ params, isAnimating = true }: Model3DProps) {
  // Scaling constant: 1 unit ~ 650mm
  const scale = 0.0015;

  const L = (params.length || 1650) * scale;
  const W = (params.width || 450) * scale;
  const H = (params.height || 250) * scale;
  const d = ((params.shaftDiameter || 40) / 2) * scale;
  const motorElev = (params.motorElevation || 83) * scale;
  const t = Math.max((params.thickness || 3) * scale, 0.004);

  // Shaft rotation refs
  const shaft1Ref = useRef<THREE.Group>(null);
  const shaft2Ref = useRef<THREE.Group>(null);
  const shaft3Ref = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (isAnimating) {
      const speed = delta * 3.5;
      if (shaft1Ref.current) shaft1Ref.current.rotation.z += speed;
      if (shaft2Ref.current) shaft2Ref.current.rotation.z += speed;
      if (shaft3Ref.current) shaft3Ref.current.rotation.z -= speed;
    }
  });

  // Materials
  const inoxMaterial = new THREE.MeshStandardMaterial({
    color: '#f8fafc',
    metalness: 0.94,
    roughness: 0.16,
    side: THREE.DoubleSide,
  });

  const steelBlueMat = new THREE.MeshStandardMaterial({
    color: '#1d4ed8',
    metalness: 0.7,
    roughness: 0.35,
  });

  const motorBlueMat = new THREE.MeshStandardMaterial({
    color: '#005596',
    metalness: 0.75,
    roughness: 0.3,
  });

  const shaftSteelMat = new THREE.MeshStandardMaterial({
    color: '#e2e8f0',
    metalness: 0.96,
    roughness: 0.12,
  });

  const bearingGreenMat = new THREE.MeshStandardMaterial({
    color: '#15803d',
    metalness: 0.75,
    roughness: 0.35,
  });

  const puWheelMat = new THREE.MeshStandardMaterial({
    color: '#ea580c',
    metalness: 0.15,
    roughness: 0.5,
  });

  const aluminumHubMat = new THREE.MeshStandardMaterial({
    color: '#cbd5e1',
    metalness: 0.9,
    roughness: 0.2,
  });

  const boltZincMat = new THREE.MeshStandardMaterial({
    color: '#eab308',
    metalness: 0.92,
    roughness: 0.2,
  });

  const shaftLength = L + 200 * scale; // 100mm overhang each end

  // Positions of 3 shafts according to engineering specs
  const s1X = -W * 0.32;
  const s1Y = H * 0.55;
  const s2X = W * 0.32;
  const s2Y = H * 0.55;
  const s3X = 0;
  const s3Y = -H * 0.25;

  return (
    <group position={[0, 0, 0]}>
      {/* ======================================================== */}
      {/* 1. MÁNG CHỮ U INOX 304 ÚP NGƯỢC */}
      {/* ======================================================== */}
      <group position={[0, 0, 0]}>
        {/* Mặt lưng phẳng trên đỉnh */}
        <mesh position={[0, H / 2, 0]} receiveShadow castShadow>
          <boxGeometry args={[W, t, L]} />
          <primitive object={inoxMaterial} attach="material" />
          <Edges threshold={20} color="#334155" />
        </mesh>

        {/* Vách bên trái buông xuống */}
        <mesh position={[-W / 2 + t / 2, 0, 0]} receiveShadow castShadow>
          <boxGeometry args={[t, H, L]} />
          <primitive object={inoxMaterial} attach="material" />
          <Edges threshold={20} color="#334155" />
        </mesh>

        {/* Vách bên phải buông xuống */}
        <mesh position={[W / 2 - t / 2, 0, 0]} receiveShadow castShadow>
          <boxGeometry args={[t, H, L]} />
          <primitive object={inoxMaterial} attach="material" />
          <Edges threshold={20} color="#334155" />
        </mesh>

        {/* 2 Tấm bít đầu hồi Inox 4mm */}
        {[-L / 2 - t / 2, L / 2 + t / 2].map((yPos, i) => (
          <mesh key={i} position={[0, 0, yPos]} receiveShadow castShadow>
            <boxGeometry args={[W, H * 1.3, t * 1.3]} />
            <primitive object={inoxMaterial} attach="material" />
            <Edges threshold={20} color="#334155" />
          </mesh>
        ))}

        {/* 6 Gối đỡ UCFL 208 lắp âm mặt trong */}
        {[
          [s1X, s1Y, -L / 2 + 0.02],
          [s1X, s1Y, L / 2 - 0.02],
          [s2X, s2Y, -L / 2 + 0.02],
          [s2X, s2Y, L / 2 - 0.02],
          [s3X, s3Y, -L / 2 + 0.02],
          [s3X, s3Y, L / 2 - 0.02],
        ].map(([bx, by, bz], idx) => (
          <mesh key={idx} position={[bx, by, bz]} castShadow>
            <boxGeometry args={[W * 0.22, W * 0.12, 0.03]} />
            <primitive object={bearingGreenMat} attach="material" />
            <Edges threshold={25} color="#14532d" />
          </mesh>
        ))}
      </group>

      {/* ======================================================== */}
      {/* 2. CỤM 3 CÂY TRỤC LÁP Ø40MM & RĂNG CÀO CÀ PHÊ (XOAY ĐỒNG BỘ) */}
      {/* ======================================================== */}
      {/* Trục 1 (Trên Trái) */}
      <group position={[s1X, s1Y, 0]} ref={shaft1Ref}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[d, d, shaftLength, 24]} />
          <primitive object={shaftSteelMat} attach="material" />
        </mesh>
        {/* Răng cào cà phê bố trí so le */}
        {Array.from({ length: 8 }).map((_, rIdx) => {
          const zOffset = -L / 2 + ((rIdx + 1) * L) / 9;
          const angle = (rIdx * Math.PI) / 4;
          return (
            <mesh
              key={rIdx}
              position={[Math.sin(angle) * 0.07, Math.cos(angle) * 0.07, zOffset]}
              rotation={[0, 0, angle]}
              castShadow
            >
              <boxGeometry args={[0.012, 0.12, 0.02]} />
              <primitive object={inoxMaterial} attach="material" />
              <Edges threshold={25} color="#475569" />
            </mesh>
          );
        })}
      </group>

      {/* Trục 2 (Trên Phải) */}
      <group position={[s2X, s2Y, 0]} ref={shaft2Ref}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[d, d, shaftLength, 24]} />
          <primitive object={shaftSteelMat} attach="material" />
        </mesh>
        {Array.from({ length: 8 }).map((_, rIdx) => {
          const zOffset = -L / 2 + ((rIdx + 1) * L) / 9;
          const angle = (rIdx * Math.PI) / 4 + Math.PI / 2;
          return (
            <mesh
              key={rIdx}
              position={[Math.sin(angle) * 0.07, Math.cos(angle) * 0.07, zOffset]}
              rotation={[0, 0, angle]}
              castShadow
            >
              <boxGeometry args={[0.012, 0.12, 0.02]} />
              <primitive object={inoxMaterial} attach="material" />
              <Edges threshold={25} color="#475569" />
            </mesh>
          );
        })}
      </group>

      {/* Trục 3 (Dưới Giữa) */}
      <group position={[s3X, s3Y, 0]} ref={shaft3Ref}>
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[d, d, shaftLength, 24]} />
          <primitive object={shaftSteelMat} attach="material" />
        </mesh>
        {Array.from({ length: 8 }).map((_, rIdx) => {
          const zOffset = -L / 2 + ((rIdx + 1) * L) / 9;
          const angle = (rIdx * Math.PI) / 4 + Math.PI / 4;
          return (
            <mesh
              key={rIdx}
              position={[Math.sin(angle) * 0.07, Math.cos(angle) * 0.07, zOffset]}
              rotation={[0, 0, angle]}
              castShadow
            >
              <boxGeometry args={[0.012, 0.12, 0.02]} />
              <primitive object={inoxMaterial} attach="material" />
              <Edges threshold={25} color="#475569" />
            </mesh>
          );
        })}
      </group>

      {/* Cụm 3 Đĩa nhông xích truyền động ở đầu trước */}
      {[
        [s1X, s1Y],
        [s2X, s2Y],
        [s3X, s3Y],
      ].map(([px, py], nIdx) => (
        <mesh key={nIdx} position={[px, py, -shaftLength / 2 + 0.02]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.065, 0.065, 0.015, 20]} />
          <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.2} />
          <Edges threshold={20} color="#1e293b" />
        </mesh>
      ))}

      {/* ======================================================== */}
      {/* 3. BỆ MÔ-TƠ TREO 45x45CM & MÔ-TƠ MITSUBISHI 2.2KW */}
      {/* ======================================================== */}
      <group position={[0, H / 2 + motorElev, -L / 2 + W * 0.6]}>
        {/* Tấm sắt bệ 45x45cm */}
        <mesh receiveShadow castShadow>
          <boxGeometry args={[W * 0.9, 0.01, W * 0.9]} />
          <primitive object={steelBlueMat} attach="material" />
          <Edges threshold={20} color="#1e3a8a" />
        </mesh>

        {/* 4 Cột bu lông M12x100mm đứng tăng đơ */}
        {[
          [-W * 0.35, -W * 0.35],
          [W * 0.35, -W * 0.35],
          [-W * 0.35, W * 0.35],
          [W * 0.35, W * 0.35],
        ].map(([bx, bz], i) => (
          <group key={i} position={[bx, -motorElev / 2, bz]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.007, 0.007, motorElev, 12]} />
              <primitive object={shaftSteelMat} attach="material" />
            </mesh>
            {/* Tán đai ốc mạ vàng */}
            <mesh position={[0, motorElev / 2, 0]} castShadow>
              <cylinderGeometry args={[0.014, 0.014, 0.012, 6]} />
              <primitive object={boltZincMat} attach="material" />
            </mesh>
            <mesh position={[0, -motorElev / 2, 0]} castShadow>
              <cylinderGeometry args={[0.014, 0.014, 0.012, 6]} />
              <primitive object={boltZincMat} attach="material" />
            </mesh>
          </group>
        ))}

        {/* Mô-tơ giảm tốc Mitsubishi 2.2kW màu xanh */}
        <group position={[0, 0.12, 0]}>
          {/* Thân mô-tơ */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.09, 0.09, 0.22, 24]} />
            <primitive object={motorBlueMat} attach="material" />
            <Edges threshold={20} color="#003366" />
          </mesh>
          {/* Hộp số giảm tốc vuông */}
          <mesh position={[-0.14, 0, 0]} castShadow>
            <boxGeometry args={[0.1, 0.18, 0.16]} />
            <primitive object={motorBlueMat} attach="material" />
            <Edges threshold={20} color="#003366" />
          </mesh>
          {/* Hộp điện cực */}
          <mesh position={[0, 0.1, 0]} castShadow>
            <boxGeometry args={[0.08, 0.05, 0.08]} />
            <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.5} />
          </mesh>
          {/* Trục cốt ra */}
          <mesh position={[-0.22, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.02, 0.02, 0.08, 16]} />
            <primitive object={shaftSteelMat} attach="material" />
          </mesh>
        </group>
      </group>

      {/* ======================================================== */}
      {/* 4. CỤM 4 BÁNH XE PU LÕI NHÔM 6x2 INCH */}
      {/* ======================================================== */}
      {[
        [-W / 2 - 0.03, -H / 2 - 0.08, -L / 2 + 0.15],
        [W / 2 + 0.03, -H / 2 - 0.08, -L / 2 + 0.15],
        [-W / 2 - 0.03, -H / 2 - 0.08, L / 2 - 0.15],
        [W / 2 + 0.03, -H / 2 - 0.08, L / 2 - 0.15],
      ].map(([wx, wy, wz], wIdx) => (
        <group key={wIdx} position={[wx, wy, wz]}>
          {/* Càng thép chữ U mạ kẽm */}
          <mesh position={[0, 0.05, 0]} castShadow>
            <boxGeometry args={[0.05, 0.06, 0.08]} />
            <primitive object={aluminumHubMat} attach="material" />
            <Edges threshold={20} color="#475569" />
          </mesh>
          {/* Vành lốp PU màu cam */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.035, 24]} />
            <primitive object={puWheelMat} attach="material" />
          </mesh>
          {/* Lõi nhôm đúc sáng */}
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.038, 0.038, 0.037, 24]} />
            <primitive object={aluminumHubMat} attach="material" />
          </mesh>
        </group>
      ))}
    </group>
  );
}
