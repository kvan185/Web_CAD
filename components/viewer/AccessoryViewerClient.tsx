'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, ContactShadows } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { OBJLoader } from 'three-stdlib';
import { Grid3X3, Loader2, AlertCircle, Eye } from 'lucide-react';
import { ThemeMode } from '@/lib/useTheme';
import { ModelPart } from '@/phukien/registry';

interface AccessoryViewerClientProps {
  modelUrl: string;
  category: string;
  materialName: string;
  theme?: ThemeMode;
  parts?: ModelPart[];
  customColor?: string;
  metalness?: number;
  roughness?: number;
}

function MultiPartModel({
  modelUrl,
  category,
  parts,
  customColor,
  metalness,
  roughness,
  showEdges,
  theme,
  onLoaded,
  onError,
}: {
  modelUrl: string;
  category: string;
  parts?: ModelPart[];
  customColor?: string;
  metalness?: number;
  roughness?: number;
  showEdges: boolean;
  theme: ThemeMode;
  onLoaded: () => void;
  onError: (err: string) => void;
}) {
  const [rootGroup, setRootGroup] = useState<THREE.Group | null>(null);
  const isDark = theme === 'dark';

  useEffect(() => {
    let isMounted = true;
    const loader = new OBJLoader();

    const loadSingleObj = (
      url: string,
      color: string,
      metal: number,
      rough: number
    ): Promise<THREE.Group> => {
      return new Promise((resolve, reject) => {
        loader.load(
          url,
          (obj) => {
            const pbrMat = new THREE.MeshStandardMaterial({
              color: color,
              metalness: metal,
              roughness: rough,
              side: THREE.DoubleSide,
            });

            const edgeColor = isDark ? '#334155' : '#1e293b';
            const edgeMat = new THREE.LineBasicMaterial({
              color: edgeColor,
              linewidth: 1,
            });

            obj.traverse((child) => {
              if ((child as THREE.Mesh).isMesh) {
                const m = child as THREE.Mesh;
                m.castShadow = true;
                m.receiveShadow = true;
                m.material = pbrMat;

                if (showEdges && m.geometry) {
                  try {
                    const edges = new THREE.EdgesGeometry(m.geometry, 25);
                    const line = new THREE.LineSegments(edges, edgeMat);
                    m.add(line);
                  } catch (e) {
                    // Ignore line errors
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
    };

    const run = async () => {
      try {
        const combined = new THREE.Group();

        if (parts && parts.length > 0) {
          // Load multiple parts with their distinct materials
          const loadedParts = await Promise.all(
            parts.map((p) =>
              loadSingleObj(p.url, p.color, p.metalness, p.roughness)
            )
          );
          if (!isMounted) return;
          loadedParts.forEach((lp) => combined.add(lp));
        } else {
          // Single model
          const defaultColor = customColor || (category.includes('Động Cơ') ? '#005596' : '#f1f5f9');
          const defaultMetal = metalness !== undefined ? metalness : 0.9;
          const defaultRough = roughness !== undefined ? roughness : 0.2;

          const singleObj = await loadSingleObj(
            modelUrl,
            defaultColor,
            defaultMetal,
            defaultRough
          );
          if (!isMounted) return;
          combined.add(singleObj);
        }

        // Bounding Box & Scale Normalization
        const box = new THREE.Box3().setFromObject(combined);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z);
        const targetDim = 2.0;
        const scale = maxDim > 0 ? targetDim / maxDim : 1;

        // Shift geometry so its center is 0 and bottom sits on y=0
        combined.position.x = -center.x;
        combined.position.y = -box.min.y;
        combined.position.z = -center.z;

        const wrapper = new THREE.Group();
        wrapper.scale.set(scale, scale, scale);
        wrapper.add(combined);

        setRootGroup(wrapper);
        onLoaded();
      } catch (err) {
        if (!isMounted) return;
        console.error('Lỗi nạp mô hình đa chi tiết:', err);
        onError('Không thể nạp tệp mô hình 3D.');
      }
    };

    run();

    return () => {
      isMounted = false;
    };
  }, [
    modelUrl,
    parts,
    category,
    customColor,
    metalness,
    roughness,
    showEdges,
    theme,
    onLoaded,
    onError,
  ]);

  if (!rootGroup) return null;

  return <primitive object={rootGroup} />;
}

export default function AccessoryViewerClient({
  modelUrl,
  category,
  theme = 'dark',
  parts,
  customColor,
  metalness,
  roughness,
}: AccessoryViewerClientProps) {
  const [showGrid, setShowGrid] = useState(true);
  const [showEdges, setShowEdges] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);

  const isDark = theme === 'dark';

  const setView = (type: 'iso' | 'front' | 'top' | 'side') => {
    if (!controlsRef.current) return;
    const controls = controlsRef.current;
    if (type === 'iso') {
      controls.object.position.set(2.4, 2.0, 2.6);
    } else if (type === 'front') {
      controls.object.position.set(0, 1.2, 3.5);
    } else if (type === 'top') {
      controls.object.position.set(0, 4.0, 0.01);
    } else if (type === 'side') {
      controls.object.position.set(3.5, 1.2, 0);
    }
    controls.target.set(0, 1.0, 0);
    controls.update();
  };

  return (
    <div
      className={`relative w-full h-full overflow-hidden select-none transition-colors duration-300 ${
        isDark
          ? 'bg-gradient-to-b from-[#090d16] via-[#0d1322] to-[#080b12]'
          : 'bg-gradient-to-b from-[#eaf0f6] to-[#d6e0ea]'
      }`}
    >
      {/* Loading Overlay */}
      {isLoading && !loadError && (
        <div
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center backdrop-blur-sm space-y-3 ${
            isDark ? 'bg-[#090d16]/80 text-cyan-400' : 'bg-slate-100/80 text-blue-600'
          }`}
        >
          <Loader2 className="w-8 h-8 animate-spin" />
          <p className="text-xs font-semibold tracking-wide font-mono">
            Đang nạp mô hình 3D phối màu đa chi tiết...
          </p>
        </div>
      )}

      {/* Error Overlay */}
      {loadError && (
        <div
          className={`absolute inset-0 z-20 flex flex-col items-center justify-center p-6 text-center space-y-2 ${
            isDark ? 'bg-[#090d16]/95 text-slate-200' : 'bg-slate-100/90 text-slate-800'
          }`}
        >
          <AlertCircle className="w-8 h-8 text-rose-500" />
          <p className="text-xs font-bold">{loadError}</p>
          <p className="text-[11px] text-slate-400 font-mono">Đường dẫn: {modelUrl}</p>
        </div>
      )}

      <Canvas
        shadows
        camera={{ position: [2.4, 2.0, 2.6], fov: 40 }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={[isDark ? '#080b12' : '#dce5ee']} />

        {/* Studio Lighting */}
        <ambientLight intensity={isDark ? 1.0 : 1.3} />
        <hemisphereLight
          args={[isDark ? '#e0f2fe' : '#ffffff', isDark ? '#020617' : '#94a3b8', isDark ? 1.2 : 1.4]}
        />
        <directionalLight position={[10, 18, 12]} intensity={isDark ? 2.8 : 2.2} castShadow />
        <directionalLight position={[-10, 14, -10]} intensity={isDark ? 2.0 : 1.4} color="#ffffff" />
        <directionalLight position={[0, -8, 0]} intensity={0.9} color={isDark ? '#0f172a' : '#e2e8f0'} />
        <pointLight position={[0, 4, 0]} intensity={isDark ? 1.2 : 0.8} color="#ffffff" />

        <MultiPartModel
          modelUrl={modelUrl}
          category={category}
          parts={parts}
          customColor={customColor}
          metalness={metalness}
          roughness={roughness}
          showEdges={showEdges}
          theme={theme}
          onLoaded={() => setIsLoading(false)}
          onError={(err) => {
            setIsLoading(false);
            setLoadError(err);
          }}
        />

        {/* Contact Shadow */}
        <ContactShadows
          position={[0, -0.01, 0]}
          opacity={isDark ? 0.7 : 0.45}
          scale={7}
          blur={1.8}
          far={3}
          color={isDark ? '#000000' : '#334155'}
        />

        {showGrid && (
          <Grid
            position={[0, -0.015, 0]}
            args={[8, 8]}
            cellSize={0.2}
            cellThickness={0.8}
            cellColor={isDark ? '#1e293b' : '#cbd5e1'}
            sectionSize={1}
            sectionThickness={1.6}
            sectionColor={isDark ? '#334155' : '#94a3b8'}
            fadeDistance={10}
          />
        )}

        <OrbitControls
          ref={controlsRef}
          makeDefault
          target={[0, 1.0, 0]}
          minDistance={0.5}
          maxDistance={12}
          dampingFactor={0.08}
        />
      </Canvas>

      {/* Floating Bottom Navigation */}
      <div
        className={`absolute bottom-5 left-5 flex items-center space-x-2 backdrop-blur-md rounded-xl px-3 py-2 shadow-2xl text-xs z-10 transition-colors ${
          isDark
            ? 'bg-slate-900/90 border border-slate-800 text-slate-200 shadow-cyan-950/20'
            : 'bg-white/90 border border-slate-300/80 text-slate-700'
        }`}
      >
        {/* Grid Toggle */}
        <button
          onClick={() => setShowGrid(!showGrid)}
          className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg font-semibold transition ${
            showGrid
              ? isDark
                ? 'bg-cyan-950/80 text-cyan-400 border border-cyan-800'
                : 'bg-blue-100 text-blue-700 border border-blue-200'
              : isDark
              ? 'hover:bg-slate-800 text-slate-400'
              : 'hover:bg-slate-100 text-slate-600'
          }`}
          title="Bật/Tắt lưới tọa độ"
        >
          <Grid3X3 className="w-4 h-4" />
          <span>Lưới CAD</span>
        </button>

        {/* CAD Edges Toggle */}
        <button
          onClick={() => setShowEdges(!showEdges)}
          className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg font-semibold transition ${
            showEdges
              ? isDark
                ? 'bg-blue-950/80 text-blue-400 border border-blue-800'
                : 'bg-indigo-100 text-indigo-700 border border-indigo-200'
              : isDark
              ? 'hover:bg-slate-800 text-slate-400'
              : 'hover:bg-slate-100 text-slate-600'
          }`}
          title="Bật/Tắt đường nét kỹ thuật viền đen"
        >
          <Eye className="w-4 h-4" />
          <span>Nét CAD</span>
        </button>

        <div className={`h-5 w-px ${isDark ? 'bg-slate-800' : 'bg-slate-300'}`} />

        {/* View Angles */}
        <div className="flex items-center space-x-1 font-semibold text-[11px]">
          <span className={`font-mono text-[10px] uppercase mr-1 ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
            Góc Nhìn:
          </span>
          {(['iso', 'front', 'top', 'side'] as const).map((v) => (
            <button
              key={v}
              onClick={() => setView(v)}
              className={`px-2 py-1 rounded transition uppercase ${
                isDark
                  ? 'hover:bg-slate-800 text-slate-300 active:bg-cyan-950'
                  : 'hover:bg-slate-100 text-slate-700 active:bg-blue-100'
              }`}
            >
              {v === 'iso' ? 'ISO' : v === 'front' ? 'Đứng' : v === 'top' ? 'Bằng' : 'Cạnh'}
            </button>
          ))}
        </div>

        <div className={`h-5 w-px ${isDark ? 'bg-slate-800' : 'bg-slate-300'}`} />

        <div className={`px-1 font-medium text-[11px] flex items-center space-x-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Xoay: Trái | Trượt: Phải | Zoom: Cuộn</span>
        </div>
      </div>
    </div>
  );
}
