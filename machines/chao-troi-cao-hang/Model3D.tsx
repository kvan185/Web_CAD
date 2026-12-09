'use client';

import React from 'react';
import * as THREE from 'three';
import { CAD_PBR_PRESETS, createPbrMaterial, useDisposableMaterials } from '@/lib/three/materials';
import { attachCadEdges, useObjAssembly } from '@/lib/three/useObjAssembly';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function ChaoTroiModel3D(_props: Model3DProps) {
  const mats = useDisposableMaterials(() => ({
    inoxMirror: createPbrMaterial(CAD_PBR_PRESETS.inoxMirror),
    safetyRedDoor: createPbrMaterial(CAD_PBR_PRESETS.safetyRed),
    railSteel: createPbrMaterial({ color: '#475569', metalness: 0.85, roughness: 0.25 }),
    suspensionBracket: createPbrMaterial({ color: '#94a3b8', metalness: 0.82, roughness: 0.25 }),
    chassisSteel: createPbrMaterial(CAD_PBR_PRESETS.chassisSteel),
    structuralColumnBlue: createPbrMaterial({ color: '#0284c7', metalness: 0.78, roughness: 0.28 }),
    topCrossBeam: createPbrMaterial({ color: '#334155', metalness: 0.85, roughness: 0.25 }),
    uBoltGold: createPbrMaterial(CAD_PBR_PRESETS.brassGold),
    gussetOrange: createPbrMaterial({ color: '#ea580c', metalness: 0.75, roughness: 0.3 }),
  }));

  const { model: panModel, loading } = useObjAssembly({
    url: '/machines/chao-troi-cao-hang/models/Chao_Troi_Named_Assembly.obj',
    scale: 0.001,
    edgeColor: 0x334155,
    edgeOpacity: 0.35,
    logTag: 'ChaoTroi',
    onConfigure: (pan, edgeMaterial) => {
      pan.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        const name = (child.name || '').toLowerCase();
        if (child.geometry) child.geometry.computeVertexNormals();

        if (name.includes('cua_xa') || name.includes('canh_cua')) {
          child.material = mats.safetyRedDoor;
        } else if (name.includes('ray_v20') || name.includes('khung_3_ray')) {
          child.material = mats.railSteel;
        } else if (name.includes('la_treo')) {
          child.material = mats.suspensionBracket;
        } else if (name.includes('chan_day')) {
          child.material = mats.chassisSteel;
        } else if (name.includes('tru_dung')) {
          child.material = mats.structuralColumnBlue;
        } else if (name.includes('ngang_mieng')) {
          child.material = mats.topCrossBeam;
        } else if (name.includes('ty_chu_u')) {
          child.material = mats.uBoltGold;
        } else if (name.includes('gia_cuong') || name.includes('tam_giac_4x4')) {
          child.material = mats.gussetOrange;
        } else {
          child.material = mats.inoxMirror;
        }

        child.castShadow = true;
        child.receiveShadow = true;
        attachCadEdges(child, edgeMaterial, 25, 5000);
      });
    },
  });

  return (
    <group position={[0, 0, 0]}>
      {panModel && <primitive object={panModel} />}
      {loading && (
        <mesh position={[0, 0.5, 0]}>
          <octahedronGeometry args={[0.1, 2]} />
          <meshStandardMaterial color="#0284c7" wireframe />
        </mesh>
      )}
    </group>
  );
}
