'use client';

import React from 'react';
import * as THREE from 'three';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function ThapKhoi4mXilonBuiModel3D({ params }: Model3DProps) {
  const scale = 0.001; // 1 unit = 1000mm

  const D = (params.diameter || 1200) * scale;
  const R = D / 2;
  const totalH = (params.totalHeight || 4000) * scale; // 4m
  const chimneyD = (params.chimneyDia || 300) * scale;
  const chimneyR = chimneyD / 2;
  const xilonH = (params.xilonHeight || 700) * scale; // 700mm
  const ductH = (params.ductHeight || 1100) * scale; // 1100mm ống đứng tiếp tuyến

  const bodyH = totalH * 0.75;
  const coneH = totalH * 0.2;
  const legH = coneH + 0.35;

  return (
    <group position={[0, -totalH / 2 + 0.3, 0]}>
      {/* 1. CHÂN BỆ KHUNG GIẰNG CHỮ X CHỊU TẢI CHO THÁP CAO 4M */}
      <group position={[0, legH / 2 - coneH, 0]}>
        {[0, 90, 180, 270].map((angle, idx) => {
          const rad = (angle * Math.PI) / 180;
          const px = Math.cos(rad) * (R * 1.06);
          const pz = Math.sin(rad) * (R * 1.06);
          return (
            <mesh key={idx} position={[px, 0, pz]}>
              <boxGeometry args={[0.09, legH, 0.09]} />
              <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.4} />
            </mesh>
          );
        })}
        {/* Vành gân giằng */}
        <mesh position={[0, -legH / 3, 0]}>
          <ringGeometry args={[R * 0.98, R * 1.07, 32]} />
          <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.4} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* 2. ĐÁY CÔN THU NƯỚC LẮNG */}
      <group position={[0, -coneH / 2, 0]}>
        <mesh rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[R, coneH, 40, 1, true]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, -coneH / 2 - 0.1, 0]}>
          <cylinderGeometry args={[0.05, 0.05, 0.2, 20]} />
          <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>

      {/* 3. THÂN THÁP CAO ĐỨNG (HÃNG HST CHUẨN 4000MM) */}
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

        {/* 3 VÀNH GÂN TĂNG CỨNG THÂN VỎ */}
        {[-0.3, 0, 0.3].map((rY, idx) => (
          <mesh key={idx} position={[0, bodyH * rY, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[R + 0.006, 0.012, 10, 40]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.25} />
          </mesh>
        ))}

        {/* TẦNG DẬP BỤI VÀ SÀN TÁCH ẨM */}
        <mesh position={[0, bodyH * 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.1, R - 0.02, 32]} />
          <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.3} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* 4. CỔ THOÁT ĐỈNH THÁP Ø300 */}
      <group position={[0, bodyH + 0.25, 0]}>
        <mesh>
          <coneGeometry args={[R, 0.45, 40, 1, true]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} side={THREE.DoubleSide} />
        </mesh>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[chimneyR, chimneyR, 0.45, 32, 1, true]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.2} side={THREE.DoubleSide} />
        </mesh>
      </group>

      {/* 5. CỤM BUỒNG LẮNG XILƠN BỤI CAO 700MM & ỐNG NỐI ĐỨNG 1100MM */}
      <group position={[R + 0.85, 0.2, 0]}>
        {/* Thân Xilơn 700mm */}
        <mesh position={[0, 0.2, 0]}>
          <cylinderGeometry args={[0.28, 0.28, xilonH * 0.55, 24]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.3} />
        </mesh>
        {/* Nón thu bụi Xilơn */}
        <mesh position={[0, -xilonH * 0.25, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.28, xilonH * 0.45, 24]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.3} />
        </mesh>

        {/* Ống nối tiếp tuyến Ø250 uốn lượn có đoạn đứng 1100mm */}
        <group position={[-0.45, 0.2, 0]}>
          {/* Đoạn ống đứng cao 1100mm */}
          <mesh position={[0, ductH * 0.2, 0]}>
            <cylinderGeometry args={[0.125, 0.125, ductH * 0.6, 20]} />
            <meshStandardMaterial color="#64748b" metalness={0.9} roughness={0.25} />
          </mesh>
          {/* Cút co 90 độ nối vào tháp chính */}
          <mesh position={[-0.15, ductH * 0.5, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.125, 0.125, 0.35, 20]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.25} />
          </mesh>
        </group>
      </group>
    </group>
  );
}
