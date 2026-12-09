'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function MayRangCuiModel3D({ params, isAnimating = true }: Model3DProps) {
  const drumRotationRef = useRef<THREE.Group>(null);

  // Quy chuẩn tỷ lệ 3D: 1 unit ~ 1000mm (scale = 0.001)
  const scale = 0.001;

  const R = ((params.drumRadius || 450)) * scale; // Bán kính trống trong (0.45m)
  const L = ((params.drumLength || 1200)) * scale; // Chiều dài buồng trống (1.2m)
  const airGap = ((params.airGap || 20)) * scale; // Khe đệm khí cách nhiệt (0.02m)
  const shaftDia = ((params.shaftDia || 60)) * scale; // Trục láp chính Ø60 (0.06m)
  const R_outer = R + airGap; // Vỏ áo ngoài (0.47m)

  // Chiều cao tâm trục láp so với mặt sàn: bệ chân 0.12m + buồng đốt 0.40m + tâm trống
  const drumCenterY = 0.72;

  // Realistic PBR Materials theo AGENTS.md
  const materials = React.useMemo(() => {
    return {
      outerJacket: new THREE.MeshStandardMaterial({
        color: '#cbd5e1',
        metalness: 0.88,
        roughness: 0.22,
        transparent: true,
        opacity: 0.65,
        side: THREE.DoubleSide,
      }),
      innerDrum: new THREE.MeshStandardMaterial({
        color: '#475569',
        metalness: 0.85,
        roughness: 0.28,
        side: THREE.DoubleSide,
      }),
      shaftSteel: new THREE.MeshStandardMaterial({
        color: '#f8fafc',
        metalness: 0.95,
        roughness: 0.12,
      }),
      ribSteel: new THREE.MeshStandardMaterial({
        color: '#f59e0b',
        metalness: 0.90,
        roughness: 0.20,
      }),
      bladeSteel: new THREE.MeshStandardMaterial({
        color: '#94a3b8',
        metalness: 0.88,
        roughness: 0.24,
        side: THREE.DoubleSide,
      }),
      fireboxBrick: new THREE.MeshStandardMaterial({
        color: '#9a3412',
        metalness: 0.35,
        roughness: 0.70,
      }),
      chassisSteel: new THREE.MeshStandardMaterial({
        color: '#1e293b',
        metalness: 0.70,
        roughness: 0.45,
      }),
      frontPlate: new THREE.MeshStandardMaterial({
        color: '#831843',
        metalness: 0.75,
        roughness: 0.25,
      }),
      chimneyInox: new THREE.MeshStandardMaterial({
        color: '#e2e8f0',
        metalness: 0.92,
        roughness: 0.18,
      }),
      motorBlue: new THREE.MeshStandardMaterial({
        color: '#0284c7',
        metalness: 0.75,
        roughness: 0.35,
      }),
      bearingGreen: new THREE.MeshStandardMaterial({
        color: '#15803d',
        metalness: 0.70,
        roughness: 0.35,
      }),
    };
  }, []);

  useFrame((_, delta) => {
    if (isAnimating && drumRotationRef.current) {
      drumRotationRef.current.rotation.z += delta * 1.2;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* 1. KHUNG CHÂN BỆ ĐỠ DẦM U100 & CHÂN ĐẾ (TIẾP ĐẤT Y = 0) */}
      <group position={[0, 0, 0]}>
        <mesh position={[R_outer * 0.9, 0.08, 0]}>
          <boxGeometry args={[0.1, 0.12, L * 1.4]} />
          <primitive object={materials.chassisSteel} attach="material" />
        </mesh>
        <mesh position={[-R_outer * 0.9, 0.08, 0]}>
          <boxGeometry args={[0.1, 0.12, L * 1.4]} />
          <primitive object={materials.chassisSteel} attach="material" />
        </mesh>
        <mesh position={[0, 0.08, L * 0.6]}>
          <boxGeometry args={[R_outer * 1.9, 0.10, 0.1]} />
          <primitive object={materials.chassisSteel} attach="material" />
        </mesh>
        <mesh position={[0, 0.08, -L * 0.6]}>
          <boxGeometry args={[R_outer * 1.9, 0.10, 0.1]} />
          <primitive object={materials.chassisSteel} attach="material" />
        </mesh>
        {[-R_outer * 0.85, R_outer * 0.85].map((x, xi) =>
          [-L * 0.58, L * 0.58].map((z, zi) => (
            <mesh key={`foot-${xi}-${zi}`} position={[x, 0.02, z]}>
              <cylinderGeometry args={[0.05, 0.06, 0.04, 16]} />
              <primitive object={materials.chassisSteel} attach="material" />
            </mesh>
          ))
        )}
      </group>

      {/* 2. BUỒNG ĐỐT CỦI GẠCH SA-MỐT VÒM CONG ÔM ĐÁY TRỐNG */}
      <group position={[0, 0.14, 0]}>
        <mesh position={[0, 0.15, 0]}>
          <boxGeometry args={[R_outer * 2.05, 0.30, L * 1.05]} />
          <primitive object={materials.fireboxBrick} attach="material" />
        </mesh>
        <mesh position={[R_outer * 1.03, 0.15, 0]}>
          <boxGeometry args={[0.03, 0.20, 0.35]} />
          <primitive object={materials.chassisSteel} attach="material" />
        </mesh>
      </group>

      {/* 3. CỤM TRỐNG RANG QUAY & TRỤC LÁP (TÂM TẠI Y = drumCenterY) */}
      <group position={[0, drumCenterY, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[shaftDia / 2, shaftDia / 2, L * 1.6, 32]} />
          <primitive object={materials.shaftSteel} attach="material" />
        </mesh>

        <group ref={drumRotationRef}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[R, R, L, 48, 1, true]} />
            <primitive object={materials.innerDrum} attach="material" />
          </mesh>

          <mesh position={[0, 0, -L / 2]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[R, R, 0.012, 48]} />
            <primitive object={materials.innerDrum} attach="material" />
          </mesh>

          {[-L * 0.38, L * 0.38].map((zPos, sIdx) => (
            <group key={`spider-set-${sIdx}`} position={[0, 0, zPos]}>
              {Array.from({ length: 10 }).map((_, i) => {
                const angle = (i * Math.PI * 2) / 10;
                const ribLen = R - shaftDia / 2;
                return (
                  <group key={`rib-${i}`} rotation={[0, 0, angle]}>
                    <mesh position={[0, shaftDia / 2 + ribLen / 2, 0]}>
                      <cylinderGeometry args={[0.008, 0.008, ribLen, 16]} />
                      <primitive object={materials.ribSteel} attach="material" />
                    </mesh>
                  </group>
                );
              })}
            </group>
          ))}

          {Array.from({ length: 12 }).map((_, i) => {
            const frac = i / 12;
            const zPos = -L / 2 + frac * L;
            const rotAngle = frac * Math.PI * 3;
            return (
              <group key={`blade-${i}`} position={[0, 0, zPos]} rotation={[0, 0, rotAngle]}>
                <mesh position={[0, R * 0.82, 0]} rotation={[0.2, 0.3, 0]}>
                  <boxGeometry args={[0.08, 0.006, 0.06]} />
                  <primitive object={materials.bladeSteel} attach="material" />
                </mesh>
              </group>
            );
          })}
        </group>

        {/* Vỏ áo ngoài cách nhiệt Inox 304 bán trong suốt */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[R_outer, R_outer, L * 1.05, 48, 1, true]} />
          <primitive object={materials.outerJacket} attach="material" />
        </mesh>

        {/* Mặt bích trước đỏ gạch công nghiệp */}
        <mesh position={[0, 0, L * 0.53]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[R_outer * 1.05, R_outer * 1.05, 0.02, 48]} />
          <primitive object={materials.frontPlate} attach="material" />
        </mesh>

        {/* Cửa xả hạt cà phê lật bản lề */}
        <mesh position={[0, -R * 0.35, L * 0.545]}>
          <boxGeometry args={[R * 0.6, R * 0.5, 0.025]} />
          <primitive object={materials.frontPlate} attach="material" />
        </mesh>

        {/* Phễu nạp cà phê nhân đỉnh mặt trước */}
        <group position={[0, R_outer * 1.15, L * 0.42]}>
          <mesh>
            <cylinderGeometry args={[0.16, 0.08, 0.22, 24]} />
            <primitive object={materials.chimneyInox} attach="material" />
          </mesh>
        </group>

        {/* Ống khói thoát nhiệt lò củi Inox Ø200 phía sau */}
        <group position={[0, R_outer * 1.18, -L * 0.40]}>
          <mesh>
            <cylinderGeometry args={[0.10, 0.10, 0.45, 32]} />
            <primitive object={materials.chimneyInox} attach="material" />
          </mesh>
        </group>

        {/* Gối đỡ bạc đạn UCP211 & Trụ gá trước */}
        <mesh position={[0, -R_outer * 0.6, L * 0.68]}>
          <boxGeometry args={[0.22, R_outer * 0.8, 0.04]} />
          <primitive object={materials.chassisSteel} attach="material" />
        </mesh>
        <mesh position={[0, 0, L * 0.68]}>
          <boxGeometry args={[0.18, 0.09, 0.05]} />
          <primitive object={materials.bearingGreen} attach="material" />
        </mesh>

        {/* Gối đỡ bạc đạn sau & Mô tơ giảm tốc */}
        <mesh position={[0, -R_outer * 0.6, -L * 0.68]}>
          <boxGeometry args={[0.22, R_outer * 0.8, 0.04]} />
          <primitive object={materials.chassisSteel} attach="material" />
        </mesh>
        <mesh position={[0, 0, -L * 0.68]}>
          <boxGeometry args={[0.18, 0.09, 0.05]} />
          <primitive object={materials.bearingGreen} attach="material" />
        </mesh>
        <mesh position={[0, 0, -L * 0.82]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.22, 24]} />
          <primitive object={materials.motorBlue} attach="material" />
        </mesh>
      </group>
    </group>
  );
}
