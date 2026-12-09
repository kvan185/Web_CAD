'use client';

import React from 'react';
import RibbonMixerModel3D from '@/components/machines/RibbonMixerModel3D';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function MayTronMenModel3D({ isAnimating = true }: Model3DProps) {
  return (
    <RibbonMixerModel3D
      objUrl="/machines/may-tron-men/models/May_Tron_assembly.obj"
      logTag="MayTronMen"
      isAnimating={isAnimating}
    />
  );
}
