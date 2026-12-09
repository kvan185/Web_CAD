'use client';

import React, { useState, useRef, useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { Grid3X3, Loader2, AlertCircle, Eye } from 'lucide-react';
import { ThemeMode } from '@/lib/useTheme';
import { ModelPart } from '@/phukien/registry';
import MultiPartObjModel from './MultiPartObjModel';
import TileFloor from './TileFloor';

interface AccessoryViewerClientProps {
  modelUrl: string;
  category: string;
  materialName: string;
  theme?: ThemeMode;
  parts?: ModelPart[];
  customColor?: string;
  metalness?: number;
  roughness?: number;
  modelRotation?: [number, number, number];
  params?: Record<string, number>;
}

const VIEW_LABELS: Record<'iso' | 'front' | 'top' | 'side', string> = {
  iso: 'ISO',
  front: 'Đứng',
  top: 'Bằng',
  side: 'Cạnh',
};

export default function AccessoryViewerClient({
  modelUrl,
  category,
  theme = 'dark',
  parts,
  customColor,
  metalness,
  roughness,
  modelRotation,
  params,
}: AccessoryViewerClientProps) {
  const [showGrid, setShowGrid] = useState(true);
  const [showEdges, setShowEdges] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [floorTiles, setFloorTiles] = useState<[number, number]>([1, 1]);
  const [modelBounds, setModelBounds] = useState<{
    size: THREE.Vector3;
    center: THREE.Vector3;
  } | null>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);

  const isDark = theme === 'dark';

  const handleLoaded = useCallback((bounds: { size: THREE.Vector3; center: THREE.Vector3 }) => {
    setIsLoading(false);
    setModelBounds(bounds);

    const footprintX = bounds.size.x * 0.001;
    const footprintZ = bounds.size.z * 0.001;
    const heightY = bounds.size.y * 0.001;
    const maxDimMeters = Math.max(footprintX, footprintZ, heightY);

    setFloorTiles([
      Math.max(1, Math.ceil(footprintX / 0.6)),
      Math.max(1, Math.ceil(footprintZ / 0.6)),
    ]);

    if (controlsRef.current) {
      const controls = controlsRef.current;
      const targetY = heightY * 0.5;
      const camDist = Math.max(0.18, maxDimMeters * 2.5);

      controls.target.set(0, targetY, 0);
      controls.object.position.set(camDist * 0.85, targetY + camDist * 0.65, camDist * 0.85);
      controls.minDistance = 0.01;
      controls.maxDistance = Math.max(25, maxDimMeters * 10);
      controls.update();
    }
  }, []);

  const handleError = useCallback((err: string) => {
    setIsLoading(false);
    setLoadError(err);
  }, []);

  const setView = (type: 'iso' | 'front' | 'top' | 'side') => {
    if (!controlsRef.current) return;
    const controls = controlsRef.current;
    const heightY = modelBounds ? modelBounds.size.y * 0.001 : 1.0;
    const maxDimMeters = modelBounds
      ? Math.max(modelBounds.size.x, modelBounds.size.y, modelBounds.size.z) * 0.001
      : 1.0;
    const camDist = Math.max(0.18, maxDimMeters * 2.5);
    const targetY = heightY * 0.5;

    if (type === 'iso') {
      controls.object.position.set(camDist * 0.85, targetY + camDist * 0.65, camDist * 0.85);
    } else if (type === 'front') {
      controls.object.position.set(0, targetY, camDist * 1.2);
    } else if (type === 'top') {
      controls.object.position.set(0, targetY + camDist * 1.4, 0.0001);
    } else if (type === 'side') {
      controls.object.position.set(camDist * 1.2, targetY, 0);
    }
    controls.target.set(0, targetY, 0);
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

      <Canvas shadows camera={{ position: [0.8, 0.6, 0.8], fov: 40 }} gl={{ antialias: true, alpha: false }}>
        <color attach="background" args={[isDark ? '#080b12' : '#dce5ee']} />

        <ambientLight intensity={isDark ? 2.2 : 2.5} />
        <hemisphereLight args={['#ffffff', isDark ? '#334155' : '#cbd5e1', isDark ? 2.0 : 2.2]} />
        <directionalLight position={[10, 18, 12]} intensity={isDark ? 3.5 : 3.0} castShadow />
        <directionalLight position={[-10, 14, -10]} intensity={isDark ? 2.5 : 2.0} color="#ffffff" />
        <directionalLight position={[5, 12, 16]} intensity={isDark ? 2.8 : 2.2} color="#ffffff" />
        <directionalLight position={[0, -8, 0]} intensity={1.5} color={isDark ? '#475569' : '#e2e8f0'} />
        <pointLight position={[0, 4, 0]} intensity={isDark ? 2.0 : 1.5} color="#ffffff" />

        <MultiPartObjModel
          modelUrl={modelUrl}
          category={category}
          parts={parts}
          customColor={customColor}
          metalness={metalness}
          roughness={roughness}
          modelRotation={modelRotation}
          params={params}
          showEdges={showEdges}
          theme={theme}
          onLoaded={handleLoaded}
          onError={handleError}
        />

        {showGrid && <TileFloor tilesX={floorTiles[0]} tilesZ={floorTiles[1]} isDark={isDark} />}

        <OrbitControls
          ref={controlsRef}
          makeDefault
          target={[0, 0.5, 0]}
          minDistance={0.01}
          maxDistance={30}
          enableDamping
          dampingFactor={0.05}
          rotateSpeed={0.9}
          zoomSpeed={1.2}
          panSpeed={0.8}
          screenSpacePanning
          mouseButtons={{
            LEFT: THREE.MOUSE.ROTATE,
            MIDDLE: THREE.MOUSE.PAN,
            RIGHT: THREE.MOUSE.PAN,
          }}
        />
      </Canvas>

      <div
        className={`absolute bottom-5 left-5 flex items-center space-x-2 backdrop-blur-md rounded-xl px-3 py-2 shadow-2xl text-xs z-10 transition-colors ${
          isDark
            ? 'bg-slate-900/90 border border-slate-800 text-slate-200 shadow-cyan-950/20'
            : 'bg-white/90 border border-slate-300/80 text-slate-700'
        }`}
      >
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
              {VIEW_LABELS[v]}
            </button>
          ))}
        </div>

        <div className={`h-5 w-px ${isDark ? 'bg-slate-800' : 'bg-slate-300'}`} />

        <div
          className={`px-1 font-medium text-[11px] flex items-center space-x-1.5 ${
            isDark ? 'text-slate-400' : 'text-slate-500'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Xoay: Chuột Trái | Trượt: Chuột Phải / Giữa | Zoom: Con Lăn</span>
        </div>
      </div>
    </div>
  );
}
