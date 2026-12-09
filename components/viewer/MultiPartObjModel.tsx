'use client';

import React, { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OBJLoader } from 'three-stdlib';
import { ThemeMode } from '@/lib/useTheme';
import { ModelPart } from '@/phukien/registry';
import {
  DeformableMesh,
  SectionItem,
  applyCycloneDeformation,
  getCycloneSectionId,
  isCycloneDeformableSection,
} from '@/lib/cad/cycloneDeformation';
import { disposeObject3D } from '@/lib/three/dispose';

interface MultiPartObjModelProps {
  modelUrl: string;
  category: string;
  parts?: ModelPart[];
  customColor?: string;
  metalness?: number;
  roughness?: number;
  modelRotation?: [number, number, number];
  params?: Record<string, number>;
  showEdges: boolean;
  theme: ThemeMode;
  onLoaded: (bounds: { size: THREE.Vector3; center: THREE.Vector3 }) => void;
  onError: (err: string) => void;
}

export default function MultiPartObjModel({
  modelUrl,
  category,
  parts,
  customColor,
  metalness,
  roughness,
  modelRotation,
  params,
  showEdges,
  theme,
  onLoaded,
  onError,
}: MultiPartObjModelProps) {
  const [rootGroup, setRootGroup] = useState<THREE.Group | null>(null);
  const sectionItemsRef = useRef<SectionItem[]>([]);
  const deformableMeshesRef = useRef<DeformableMesh[]>([]);
  const combinedRef = useRef<THREE.Group | null>(null);
  const wrapperRef = useRef<THREE.Group | null>(null);
  const isDark = theme === 'dark';

  const onLoadedRef = useRef(onLoaded);
  const onErrorRef = useRef(onError);
  const showEdgesRef = useRef(showEdges);
  const paramsRef = useRef(params);

  useEffect(() => {
    onLoadedRef.current = onLoaded;
    onErrorRef.current = onError;
    showEdgesRef.current = showEdges;
    paramsRef.current = params;
  });

  useEffect(() => {
    if (!params || !combinedRef.current || !wrapperRef.current) return;
    applyCycloneDeformation(
      {
        sectionItems: sectionItemsRef.current,
        deformableMeshes: deformableMeshesRef.current,
        combined: combinedRef.current,
        wrapper: wrapperRef.current,
        showEdges: showEdgesRef.current,
      },
      params
    );
  }, [params]);

  useEffect(() => {
    if (!combinedRef.current) return;
    combinedRef.current.traverse((child) => {
      if (child.name === 'cad-edge-lines') {
        child.visible = showEdges;
      }
    });
  }, [showEdges]);

  useEffect(() => {
    let isMounted = true;
    let loadedWrapper: THREE.Group | null = null;
    const loader = new OBJLoader();

    const loadSingleObj = (
      url: string,
      color: string,
      metal: number,
      rough: number
    ): Promise<THREE.Group> =>
      new Promise((resolve, reject) => {
        loader.load(
          url,
          (obj) => {
            const pbrMat = new THREE.MeshStandardMaterial({
              color,
              metalness: metal,
              roughness: rough,
              side: THREE.DoubleSide,
            });
            const edgeMat = new THREE.LineBasicMaterial({
              color: isDark ? '#334155' : '#1e293b',
              linewidth: 1,
            });

            obj.traverse((child) => {
              if ((child as THREE.Mesh).isMesh) {
                const m = child as THREE.Mesh;
                if (m.geometry) m.geometry.computeVertexNormals();
                m.castShadow = true;
                m.receiveShadow = true;
                m.material = pbrMat;

                if (m.geometry) {
                  try {
                    const edges = new THREE.EdgesGeometry(m.geometry, 25);
                    const line = new THREE.LineSegments(edges, edgeMat);
                    line.name = 'cad-edge-lines';
                    line.visible = showEdgesRef.current;
                    m.add(line);
                  } catch {
                    // Bỏ qua lỗi lưới cạnh
                  }
                }
              }
            });

            resolve(obj);
          },
          undefined,
          reject
        );
      });

    const run = async () => {
      try {
        const combined = new THREE.Group();
        const sectionItems: SectionItem[] = [];
        const deformableMeshes: DeformableMesh[] = [];

        if (parts && parts.length > 0) {
          const loadedParts = await Promise.all(
            parts.map((p) => loadSingleObj(p.url, p.color, p.metalness, p.roughness))
          );
          if (!isMounted) {
            loadedParts.forEach((lp) => disposeObject3D(lp));
            return;
          }

          loadedParts.forEach((lp, idx) => {
            const secId = getCycloneSectionId(parts[idx].url);
            const sGroup = new THREE.Group();
            sGroup.add(lp);
            sectionItems.push({ group: sGroup, section: secId });
            combined.add(sGroup);

            if (isCycloneDeformableSection(secId)) {
              lp.traverse((child) => {
                if ((child as THREE.Mesh).isMesh) {
                  const m = child as THREE.Mesh;
                  if (m.geometry?.attributes.position) {
                    deformableMeshes.push({
                      mesh: m,
                      origPositions: new Float32Array(m.geometry.attributes.position.array),
                      section: secId,
                    });
                  }
                }
              });
            }
          });
        } else {
          const defaultColor =
            customColor || (category.includes('Động Cơ') ? '#005596' : '#f1f5f9');
          const defaultMetal = metalness !== undefined ? metalness : 0.9;
          const defaultRough = roughness !== undefined ? roughness : 0.2;

          const singleObj = await loadSingleObj(modelUrl, defaultColor, defaultMetal, defaultRough);
          if (!isMounted) {
            disposeObject3D(singleObj);
            return;
          }
          combined.add(singleObj);
        }

        const rot = modelRotation || ([-Math.PI / 2, 0, 0] as [number, number, number]);
        combined.rotation.set(rot[0], rot[1], rot[2]);
        combined.updateMatrixWorld(true);

        const wrapper = new THREE.Group();
        wrapper.add(combined);
        loadedWrapper = wrapper;

        sectionItemsRef.current = sectionItems;
        deformableMeshesRef.current = deformableMeshes;
        combinedRef.current = combined;
        wrapperRef.current = wrapper;

        const box = new THREE.Box3().setFromObject(combined);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const scale = 0.001;
        combined.position.set(-center.x, -box.min.y, -center.z);
        wrapper.scale.set(scale, scale, scale);
        wrapper.updateMatrixWorld(true);

        if (paramsRef.current && Object.keys(paramsRef.current).length > 0) {
          applyCycloneDeformation(
            {
              sectionItems,
              deformableMeshes,
              combined,
              wrapper,
              showEdges: showEdgesRef.current,
            },
            paramsRef.current
          );
        }

        setRootGroup(wrapper);
        onLoadedRef.current({ size, center });
      } catch (err) {
        if (!isMounted) return;
        console.error('Lỗi nạp mô hình đa chi tiết:', err);
        onErrorRef.current('Không thể nạp tệp mô hình 3D.');
      }
    };

    run();

    return () => {
      isMounted = false;
      disposeObject3D(loadedWrapper);
    };
  }, [modelUrl, parts, category, customColor, metalness, roughness, modelRotation, isDark]);

  if (!rootGroup) return null;
  return <primitive object={rootGroup} />;
}
