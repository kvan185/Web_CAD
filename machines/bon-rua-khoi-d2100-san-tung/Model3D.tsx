'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function BonRuaKhoiSanTungD2100Model3D({ params, isAnimating = true }: Model3DProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Chuẩn hóa tỷ lệ: 1 unit = 400mm (scale = 0.0025)
  const scale = 0.0025;
  const jointGap = 0.1 * scale; // Khe hở kỹ thuật 0.1mm

  // 1. Kích thước cổ ống Ø45cm cao 5cm dày 1.5mm
  const D_ong = (params.chimneyDia || 450) * scale;
  const R_ong = D_ong / 2; // 225mm
  const H_ong = (params.pipeHeight || 50) * scale; // 50mm
  const t_ong = (params.pipeThick || 1.5) * scale; // 1.5mm
  const Rin_ong = R_ong - t_ong;
  const R_ong_mean = (R_ong + Rin_ong) / 2;

  // Góc khe hở giáp mí ống 0.1mm tại góc 0 độ
  const deltaThetaOng = Math.max(0.006, jointGap / R_ong_mean);
  const thetaStartOng = deltaThetaOng / 2;
  const thetaLengthOng = 2 * Math.PI - deltaThetaOng;

  // 2. Kích thước mặt ram (la 30x3mm uốn phẳng, hở 0.1mm)
  const R_ram_in = R_ong + jointGap;
  const laWidth = (params.ramWidth || 30) * scale; // 30mm
  const R_ram_out = R_ram_in + laWidth; // 255.1mm
  const t_ram = (params.ramThick || 3) * scale; // 3mm
  const R_ram_mean = (R_ram_in + R_ram_out) / 2;
  const ramY = H_ong - t_ram / 2; // Đặt ở mép trên đỉnh ống

  // Góc khe hở chỗ nối mặt ram 0.1mm tại góc 0 độ
  const deltaThetaRam = Math.max(0.006, jointGap / R_ram_mean);
  const thetaStartRam = deltaThetaRam / 2;
  const thetaLengthRam = 2 * Math.PI - deltaThetaRam;

  // 8 lỗ khoan Ø9mm trên mặt ram
  const numHoles = 8;
  const holeRadius = (9 / 2) * scale; // Bán kính lỗ 4.5mm
  const holeAngles = Array.from({ length: numHoles }, (_, i) => {
    // So le 22.5 độ để tránh trùng khe hở 0 độ
    return ((22.5 + i * 45) * Math.PI) / 180;
  });

  // 3. Kích thước nón côn thu đỉnh: Ø2100mm -> Ø450mm, cao H = 350mm (1 TẤM LIỀN - 1 ĐƯỜNG CẮT)
  const D_day_non = (params.diameter || 2100) * scale;
  const R_day_non = D_day_non / 2; // 1050mm
  const H_non = (params.coneTopHeight || 350) * scale; // 350mm
  const t_non = (params.wallThick || 1.5) * scale; // 1.5mm
  const Rin_day_non = R_day_non - t_non;
  const Rin_dinh_non = R_ong - t_non;
  const nonY = -H_non / 2;

  // Góc khe hở giáp mí nón côn thu tại góc 0 độ
  const deltaThetaNon = Math.max(0.005, jointGap / R_ong);
  const thetaStartNon = deltaThetaNon / 2;
  const thetaLengthNon = 2 * Math.PI - deltaThetaNon;

  useFrame((_, delta) => {
    if (isAnimating && groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  return (
    <group position={[0, H_non * 0.3, 0]}>
      <group ref={groupRef} position={[0, 0, 0]}>
        {/* ================= 1. NÓN CÔN THU ĐỈNH (1 TẤM LIỀN - 1 ĐƯỜNG GIÁP MÍ HỞ 0.1mm) ================= */}
        <group position={[0, nonY, 0]}>
          {/* Vỏ ngoài nón */}
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <cylinderGeometry
              args={[R_ong, R_day_non, H_non, 128, 1, true, thetaStartNon, thetaLengthNon]}
            />
            <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.18} side={THREE.DoubleSide} />
          </mesh>

          {/* Vỏ trong nón */}
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <cylinderGeometry
              args={[Rin_dinh_non, Rin_day_non, H_non, 128, 1, true, thetaStartNon, thetaLengthNon]}
            />
            <meshStandardMaterial color="#94a3b8" metalness={0.88} roughness={0.25} side={THREE.DoubleSide} />
          </mesh>

          {/* Mép vành đáy nón Ø2100 */}
          <mesh position={[0, -H_non / 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[Rin_day_non, R_day_non, 128, 1, thetaStartNon, thetaLengthNon]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.15} side={THREE.DoubleSide} />
          </mesh>

          {/* Mép vành trên nón Ø450 */}
          <mesh position={[0, H_non / 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[Rin_dinh_non, R_ong, 128, 1, thetaStartNon, thetaLengthNon]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.15} side={THREE.DoubleSide} />
          </mesh>

          {/* 1 Đường khe hở giáp mí nón côn (Hở 0.1mm viền đỏ thẳng hàng) */}
          <mesh
            position={[(R_day_non + R_ong) / 2, 0, 0]}
            rotation={[0, 0, -Math.atan2(R_day_non - R_ong, H_non)]}
          >
            <cylinderGeometry args={[0.0012, 0.0012, Math.hypot(R_day_non - R_ong, H_non), 8]} />
            <meshBasicMaterial color="#ef4444" />
          </mesh>
        </group>

        {/* ================= 2. CỔ ỐNG Ø450mm CAO 50mm ================= */}
        <group position={[0, H_ong / 2, 0]}>
          {/* Mặt ngoài ống Ø450mm */}
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <cylinderGeometry args={[R_ong, R_ong, H_ong, 128, 1, true, thetaStartOng, thetaLengthOng]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.92} roughness={0.18} side={THREE.DoubleSide} />
          </mesh>

          {/* Mặt lòng trong ống Ø447mm */}
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <cylinderGeometry args={[Rin_ong, Rin_ong, H_ong, 128, 1, true, thetaStartOng, thetaLengthOng]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.88} roughness={0.25} side={THREE.DoubleSide} />
          </mesh>

          {/* Mép vành trên thành ống */}
          <mesh position={[0, H_ong / 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[Rin_ong, R_ong, 128, 1, thetaStartOng, thetaLengthOng]} />
            <meshStandardMaterial color="#e2e8f0" metalness={0.95} roughness={0.15} side={THREE.DoubleSide} />
          </mesh>

          {/* Vạch chỉ thị khe giáp mí ống cao 5cm */}
          <mesh position={[R_ong, 0, 0]}>
            <cylinderGeometry args={[0.001, 0.001, H_ong, 8]} />
            <meshBasicMaterial color="#ef4444" />
          </mesh>
        </group>

        {/* ================= 3. MẶT RAM LA 30x3mm CÓ 8 LỖ Ø9mm (HỞ 0.1mm) ================= */}
        <group position={[0, ramY, 0]}>
          {/* Mặt trên thanh la mặt ram */}
          <mesh position={[0, t_ram / 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[R_ram_in, R_ram_out, 128, 1, thetaStartRam, thetaLengthRam]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.92} roughness={0.22} side={THREE.DoubleSide} />
          </mesh>

          {/* Mặt dưới thanh la mặt ram */}
          <mesh position={[0, -t_ram / 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[R_ram_in, R_ram_out, 128, 1, thetaStartRam, thetaLengthRam]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.92} roughness={0.22} side={THREE.DoubleSide} />
          </mesh>

          {/* Thành vành ngoài mặt ram */}
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <cylinderGeometry args={[R_ram_out, R_ram_out, t_ram, 128, 1, true, thetaStartRam, thetaLengthRam]} />
            <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.2} side={THREE.DoubleSide} />
          </mesh>

          {/* Thành vành trong mặt ram (hở 0.1mm so với ống) */}
          <mesh rotation={[0, Math.PI / 2, 0]}>
            <cylinderGeometry args={[R_ram_in, R_ram_in, t_ram, 128, 1, true, thetaStartRam, thetaLengthRam]} />
            <meshStandardMaterial color="#64748b" metalness={0.85} roughness={0.3} side={THREE.DoubleSide} />
          </mesh>

          {/* Vạch chỉ thị 1 khe nối mặt ram */}
          <mesh position={[R_ram_mean, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.001, 0.001, laWidth, 8]} />
            <meshBasicMaterial color="#ef4444" />
          </mesh>

          {/* 8 LỖ KHOAN Ø9mm XUYÊN SUỐT MẶT RAM (CHIA ĐỀU GÓC 45 ĐỘ) */}
          {holeAngles.map((angle, idx) => {
            const hx = R_ram_mean * Math.cos(angle);
            const hz = -R_ram_mean * Math.sin(angle);
            return (
              <group key={idx} position={[hx, 0, hz]}>
                {/* Lòng trong lỗ khoan Ø9mm màu kim loại gia công khoét rỗng */}
                <mesh>
                  <cylinderGeometry args={[holeRadius, holeRadius, t_ram * 1.05, 24]} />
                  <meshStandardMaterial color="#0f172a" metalness={0.3} roughness={0.8} />
                </mesh>
                {/* Miệng lỗ trên vát mép nhẹ */}
                <mesh position={[0, t_ram / 2 + 0.0002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[holeRadius * 0.9, holeRadius * 1.15, 24]} />
                  <meshBasicMaterial color="#0284c7" />
                </mesh>
                {/* Miệng lỗ dưới */}
                <mesh position={[0, -t_ram / 2 - 0.0002, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <ringGeometry args={[holeRadius * 0.9, holeRadius * 1.15, 24]} />
                  <meshBasicMaterial color="#0284c7" />
                </mesh>
              </group>
            );
          })}
        </group>
      </group>

      {/* Lưới tọa độ tham chiếu */}
      <gridHelper args={[6, 12, '#475569', '#334155']} position={[0, nonY - H_non / 2 - 0.08, 0]} />
    </group>
  );
}
