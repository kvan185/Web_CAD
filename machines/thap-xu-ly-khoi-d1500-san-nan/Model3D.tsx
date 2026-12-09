'use client';

import React from 'react';
import * as THREE from 'three';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function ThapXuLyKhoiD1500SanNanModel3D({ params }: Model3DProps) {
  const scale = 0.001; // 1 unit = 1000mm

  const D = (params.diameter || 1500) * scale;
  const R = D / 2;
  const totalH = (params.totalHeight || 3728) * scale;
  const coneH = (params.coneHeight || 900) * scale;
  const bodyH = totalH - coneH - 0.4;
  const chimneyD = (params.chimneyDia || 400) * scale;
  const chimneyR = chimneyD / 2;

  const legH = coneH + 0.35;

  return (
    <group position={[0, -totalH / 2 + 0.4, 0]}>
      {/* 1. CHÂN BỆ ĐỠ THÁP Ø1500 */}
      <group position={[0, legH / 2 - coneH, 0]}>
        {[45, 135, 225, 315].map((angle, idx) => {
          const rad = (angle * Math.PI) / 180;
          const px = Math.cos(rad) * (R * 1.05);
          const pz = Math.sin(rad) * (R * 1.05);
          return (
            <mesh key={idx} position={[px, 0, pz]}>
              <boxGeometry args={[0.08, legH, 0.08]} />
              <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.4} />
            </mesh>
          );
        })}
      </group>

      {/* 2. ĐÁY CÔN THU NƯỚC & VAN XẢ CẶN Ø60 */}
      <group position={[0, -coneH / 2, 0]}>
        <mesh rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[R, coneH, 40, 1, true]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -coneH / 2 - 0.1, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.2, 20]} />
          <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* 3. THÂN THÁP Ø1500 (VỚI CÁC SÀN NAN BƯỚC 200MM) */}
      <group position={[0, bodyH / 2, 0]}>
        <mesh>
          <cylinderGeometry args={[R, R, bodyH, 40, 1, true]} />
          <meshStandardMaterial
            color="#e2e8f0"
            metalness={0.9}
            roughness={0.15}
            transparent={true}
            opacity={0.75}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* 3 TẦNG SÀN NAN SONG SONG BƯỚC 200MM */}
        {[-bodyH * 0.25, 0, bodyH * 0.25].map((stgY, idx) => (
          <group key={`grate-${idx}`} position={[0, stgY, 0]}>
            {/* Các thanh nan hộp 20x40 chạy song song cách nhau 200mm (0.2 unit) */}
            {[-0.5, -0.3, -0.1, 0.1, 0.3, 0.5].map((xOffset, nIdx) => {
              const halfChord = Math.sqrt(Math.max(0, R * R - xOffset * xOffset));
              return (
                <mesh key={`nan-${nIdx}`} position={[xOffset, 0, 0]}>
                  <boxGeometry args={[0.02, 0.03, halfChord * 1.9]} />
                  <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
                </mesh>
              );
            })}
            {/* Vành gân đỡ sàn nan */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <ringGeometry args={[R - 0.04, R - 0.01, 32]} />
              <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}
      </group>

      {/* 4. CỔ THOÁT KHÓI ĐỈNH */}
      <group position={[0, bodyH + 0.2, 0]}>
        <mesh>
          <coneGeometry args={[R, 0.4, 40, 1, true]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[chimneyR, chimneyR, 0.3, 32, 1, true]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* 5. CỤM XILƠN (CYCLONE) LẮNG BỤI CAO 700MM ĐẶT CẠNH */}
      <group position={[-(R + 0.7), -0.1, 0]}>
        {/* Thân xilơn hình trụ */}
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.25, 0.25, 0.35, 24]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.3} />
        </mesh>
        {/* Côn thu xilơn 350mm */}
        <mesh position={[0, -0.15, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.25, 0.35, 24]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.3} />
        </mesh>
        {/* Bình thu gom tro đáy cyclone */}
        <mesh position={[0, -0.4, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.15, 20]} />
          <meshStandardMaterial color="#475569" metalness={0.8} roughness={0.4} />
        </mesh>
        {/* Ống nối tiếp tuyến thổi khí từ cyclone sang thân tháp */}
        <mesh position={[0.42, 0.25, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 0.5, 18]} />
          <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.25} />
        </mesh>
      </group>
    </group>
  );
}
