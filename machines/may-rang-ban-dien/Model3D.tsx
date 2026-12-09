'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createPbrMaterial, useDisposableMaterials } from '@/lib/three/materials';
import { attachCadEdges, useObjAssembly } from '@/lib/three/useObjAssembly';

interface Model3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

export default function MayRangBanDienModel3D({ isAnimating = true }: Model3DProps) {
  const drumRotationRef = useRef<THREE.Group | null>(null);

  const mats = useDisposableMaterials(() => ({
    rubyRedPaint: createPbrMaterial({ color: '#991b1b', metalness: 0.65, roughness: 0.28 }),
    chassisSteel: createPbrMaterial({ color: '#1e293b', metalness: 0.6, roughness: 0.45 }),
    inoxMirror: createPbrMaterial({ color: '#f8fafc', metalness: 0.96, roughness: 0.14, side: THREE.DoubleSide }),
    brassGold: createPbrMaterial({ color: '#f59e0b', metalness: 0.92, roughness: 0.18 }),
    bearingGreen: createPbrMaterial({ color: '#15803d', metalness: 0.7, roughness: 0.35 }),
    zincBolt: createPbrMaterial({ color: '#94a3b8', metalness: 0.88, roughness: 0.22 }),
    outerJacket: createPbrMaterial({
      color: '#cbd5e1',
      metalness: 0.88,
      roughness: 0.2,
      transparent: true,
      opacity: 0.68,
      side: THREE.DoubleSide,
    }),
    innerDrum: createPbrMaterial({ color: '#475569', metalness: 0.85, roughness: 0.28, side: THREE.DoubleSide }),
    blades: createPbrMaterial({ color: '#64748b', metalness: 0.88, roughness: 0.22, side: THREE.DoubleSide }),
    shaftSteel: createPbrMaterial({ color: '#f1f5f9', metalness: 0.96, roughness: 0.1 }),
    ribGold: createPbrMaterial({ color: '#d97706', metalness: 0.9, roughness: 0.2 }),
    quartzGlass: new THREE.MeshPhysicalMaterial({
      color: '#7dd3fc',
      transparent: true,
      opacity: 0.45,
      roughness: 0.05,
      transmission: 0.85,
      thickness: 0.5,
    }),
  }));

  const { model: machineModel, loading } = useObjAssembly({
    url: '/machines/may-rang-ban-dien/models/May_Rang_Ban_Dien.obj',
    scale: 0.001,
    edgeColor: 0x475569,
    edgeOpacity: 0.35,
    logTag: 'MayRangBanDien',
    onConfigure: (obj, edgeMaterial) => {
      const rotatingDrumGroup = new THREE.Group();
      drumRotationRef.current = rotatingDrumGroup;
      obj.add(rotatingDrumGroup);

      const drumMeshes: THREE.Mesh[] = [];

      obj.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        const name = child.name.toLowerCase();

        if (name.includes('mat_may') || name.includes('cua_xa_hat')) {
          child.material = mats.rubyRedPaint;
        } else if (name.includes('chan_de') || name.includes('be_vuong_goc') || name.includes('thanh_la')) {
          child.material = mats.chassisSteel;
        } else if (name.includes('hop_') || name.includes('mieng_ra_hang') || name.includes('vanh_inox')) {
          child.material = mats.inoxMirror;
        } else if (name.includes('vien_dong') || name.includes('vangat') || name.includes('truc_lap_cua_xa')) {
          child.material = mats.brassGold;
        } else if (name.includes('goi_bac_dan') || name.includes('ucp')) {
          child.material = mats.bearingGreen;
        } else if (name.includes('bulong') || name.includes('m14')) {
          child.material = mats.zincBolt;
        } else if (name.includes('lop_ao')) {
          child.material = mats.outerJacket;
        } else if (name.includes('trong_hinh_tru') || name.includes('day_trong')) {
          child.material = mats.innerDrum;
        } else if (name.includes('canh_dao')) {
          child.material = mats.blades;
        } else if (name.includes('cay_lap')) {
          child.material = mats.shaftSteel;
        } else if (name.includes('cay_chong') || name.includes('he_thong_10')) {
          child.material = mats.ribGold;
        } else if (name.includes('kieng')) {
          child.material = mats.quartzGlass;
        } else {
          child.material = mats.inoxMirror;
        }

        child.castShadow = true;
        child.receiveShadow = true;
        attachCadEdges(child, edgeMaterial, 28, 3000);

        if (child.name.startsWith('Trong_')) {
          drumMeshes.push(child);
        }
      });

      drumMeshes.forEach((mesh) => rotatingDrumGroup.add(mesh));
    },
  });

  useFrame((_, delta) => {
    if (isAnimating && drumRotationRef.current) {
      drumRotationRef.current.rotation.y += delta * 1.5;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {machineModel && <primitive object={machineModel} />}
      {loading && (
        <mesh position={[0, 0.6, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.04, 24]} />
          <meshStandardMaterial color="#f59e0b" wireframe />
        </mesh>
      )}
    </group>
  );
}
