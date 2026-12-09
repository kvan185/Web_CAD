'use client';

import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CAD_PBR_PRESETS, createPbrMaterial, useDisposableMaterials } from '@/lib/three/materials';
import { attachCadEdges, useObjAssembly } from '@/lib/three/useObjAssembly';

interface RibbonMixerModel3DProps {
  objUrl: string;
  logTag: string;
  isAnimating?: boolean;
}

export default function RibbonMixerModel3D({
  objUrl,
  logTag,
  isAnimating = true,
}: RibbonMixerModel3DProps) {
  const shaftRotationRef = useRef<THREE.Group | null>(null);

  const mats = useDisposableMaterials(() => ({
    inoxTransparentWall: new THREE.MeshStandardMaterial({
      color: '#e2e8f0',
      metalness: 0.85,
      roughness: 0.2,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
    ribbonBladesGold: createPbrMaterial({ ...CAD_PBR_PRESETS.brassGold, side: THREE.DoubleSide }),
    bearingGreen: createPbrMaterial({ color: '#15803d', metalness: 0.7, roughness: 0.35 }),
    motorBlue: createPbrMaterial({ color: '#0284c7', metalness: 0.78, roughness: 0.28 }),
    chassisSteel: createPbrMaterial(CAD_PBR_PRESETS.chassisSteel),
    nylonWheel: createPbrMaterial(CAD_PBR_PRESETS.nylonWhite),
    wheelGuardOrange: createPbrMaterial({ color: '#f97316', metalness: 0.4, roughness: 0.3 }),
    casterYoke: createPbrMaterial({ color: '#94a3b8', metalness: 0.85, roughness: 0.25 }),
    safetyRedLever: createPbrMaterial({ color: '#dc2626', metalness: 0.75, roughness: 0.25 }),
    brassGold: createPbrMaterial({ color: '#eab308', metalness: 0.92, roughness: 0.18 }),
    chainCoupling: createPbrMaterial({ color: '#334155', metalness: 0.85, roughness: 0.3 }),
    fastener: createPbrMaterial({ color: '#64748b', metalness: 0.88, roughness: 0.25 }),
    inoxMirror: createPbrMaterial(CAD_PBR_PRESETS.inoxMirror),
  }));

  const { model: assemblyModel, loading } = useObjAssembly({
    url: objUrl,
    scale: 0.001,
    edgeColor: 0x334155,
    edgeOpacity: 0.3,
    logTag,
    onConfigure: (obj, edgeMaterial) => {
      const rotatingShaftGroup = new THREE.Group();
      rotatingShaftGroup.name = 'Rotating_Mixer_Ribbon_Shaft';
      rotatingShaftGroup.position.set(0, 545.0, 0);
      shaftRotationRef.current = rotatingShaftGroup;
      obj.add(rotatingShaftGroup);

      const rotatingMeshes: THREE.Mesh[] = [];

      obj.traverse((child) => {
        if (!(child instanceof THREE.Mesh)) return;
        const name = (child.name || '').toLowerCase();
        if (child.geometry) child.geometry.computeVertexNormals();

        if (name.includes('bon_tron_inox')) {
          child.material = mats.inoxTransparentWall;
        } else if (name.includes('truc_lap_va_canh_dao')) {
          child.material = mats.ribbonBladesGold;
          if (child.geometry) child.geometry.translate(0, -545.0, 0);
          rotatingMeshes.push(child);
        } else if (name.includes('mo_to')) {
          child.material = mats.motorBlue;
        } else if (name.includes('goi_do') || name.includes('ucp')) {
          child.material = mats.bearingGreen;
        } else if (name.includes('khung_chan') || name.includes('be_do')) {
          child.material = mats.chassisSteel;
        } else if (name.includes('banh_xe_trang')) {
          child.material = mats.nylonWheel;
        } else if (name.includes('vong_dem_bao_ve')) {
          child.material = mats.wheelGuardOrange;
        } else if (name.includes('cang_va_cot')) {
          child.material = mats.casterYoke;
        } else if (
          name.includes('tay_gat') ||
          name.includes('tai_keo') ||
          name.includes('thanh_chong')
        ) {
          child.material = mats.safetyRedLever;
        } else if (name.includes('nhan_dong') || name.includes('tay_van')) {
          child.material = mats.brassGold;
        } else if (name.includes('khop_noi_xich')) {
          child.material = mats.chainCoupling;
        } else if (
          name.includes('bulong') ||
          name.includes('tan') ||
          name.includes('ty_ren') ||
          name.includes('lap_ren') ||
          name.includes('moi_han')
        ) {
          child.material = mats.fastener;
        } else {
          child.material = mats.inoxMirror;
        }

        child.castShadow = true;
        child.receiveShadow = true;
        attachCadEdges(child, edgeMaterial, 30, 3000);
      });

      rotatingMeshes.forEach((mesh) => rotatingShaftGroup.add(mesh));
    },
  });

  useFrame((_, delta) => {
    if (isAnimating && shaftRotationRef.current) {
      shaftRotationRef.current.rotation.x += delta * 1.5;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {assemblyModel && <primitive object={assemblyModel} />}
      {loading && (
        <mesh position={[0, 0.6, 0]}>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshStandardMaterial color="#0284c7" wireframe />
        </mesh>
      )}
    </group>
  );
}
