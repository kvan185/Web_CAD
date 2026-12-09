'use client';

import React from 'react';
import * as THREE from 'three';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function BonXuLyKhoiAKuongD2000Model3D({ params }: Model3DProps) {
  return (
    <group position={[0, 0, 0]}>
      {/* KHÔNG GIAN RỖNG - SẴN SÀNG DỰNG LẠI TỪ ĐẦU */}
      <gridHelper args={[6, 12, '#475569', '#334155']} position={[0, 0, 0]} />
    </group>
  );
}
