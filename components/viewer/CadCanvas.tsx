'use client';

import React, { Suspense, useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { Grid3X3, Compass, Box, Eye } from 'lucide-react';
import TileFloor from './TileFloor';

interface CadCanvasProps {
  children: React.ReactNode;
  showGrid?: boolean;
  tilesX?: number;
  tilesZ?: number;
}

/** Căn giữa máy và neo đáy tiếp xúc chuẩn 100% mặt sàn Y = 0 */
function GroundedAssembly({
  children,
  onBoundsChange,
}: {
  children: React.ReactNode;
  onBoundsChange?: (size: THREE.Vector3, center: THREE.Vector3) => void;
}) {
  const outerRef = useRef<THREE.Group>(null);
  const innerRef = useRef<THREE.Group>(null);
  const lastSizeRef = useRef<THREE.Vector3>(new THREE.Vector3());

  useFrame(() => {
    if (!innerRef.current || !outerRef.current) return;
    const inner = innerRef.current;
    const outer = outerRef.current;

    inner.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(inner);
    if (box.isEmpty() || !isFinite(box.min.y) || !isFinite(box.max.y)) return;

    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center);
    box.getSize(size);

    const deltaY = 0 - box.min.y;
    const deltaX = 0 - center.x;
    const deltaZ = 0 - center.z;

    if (Math.abs(deltaY) > 0.002 || Math.abs(deltaX) > 0.002 || Math.abs(deltaZ) > 0.002) {
      outer.position.y += deltaY;
      outer.position.x += deltaX;
      outer.position.z += deltaZ;
    }

    if (
      size.x > 0.05 &&
      (Math.abs(size.x - lastSizeRef.current.x) > 0.02 ||
        Math.abs(size.y - lastSizeRef.current.y) > 0.02 ||
        Math.abs(size.z - lastSizeRef.current.z) > 0.02)
    ) {
      lastSizeRef.current.copy(size);
      if (onBoundsChange) {
        onBoundsChange(size, center);
      }
    }
  });

  return (
    <group ref={outerRef}>
      <group ref={innerRef}>{children}</group>
    </group>
  );
}

export default function CadCanvas({
  children,
  showGrid: initialShowGrid = true,
  tilesX,
  tilesZ,
}: CadCanvasProps) {
  const [showGrid, setShowGrid] = useState(initialShowGrid);
  const [machineBounds, setMachineBounds] = useState<{ size: THREE.Vector3; center: THREE.Vector3 } | null>(null);
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const cameraInitializedRef = useRef(false);
  const lastFramedDimRef = useRef(0);

  // Tính số lượng gạch sàn 60cm theo hình chiếu bằng (X, Z) của cụm máy (vừa 1 viên thì 1x1, lớn hơn tăng tương ứng)
  const autoTilesX = machineBounds ? Math.max(1, Math.ceil(machineBounds.size.x / 0.6)) : 5;
  const autoTilesZ = machineBounds ? Math.max(1, Math.ceil(machineBounds.size.z / 0.6)) : 5;
  const effectiveTilesX = tilesX !== undefined ? tilesX : autoTilesX;
  const effectiveTilesZ = tilesZ !== undefined ? tilesZ : autoTilesZ;

  const handleBoundsChange = React.useCallback((size: THREE.Vector3, center: THREE.Vector3) => {
    const maxDim = Math.max(size.x, size.y, size.z);
    // Bỏ qua nếu là hộp placeholder tạm thời khi đang tải (< 0.3m)
    if (maxDim < 0.3) return;

    setMachineBounds({ size: size.clone(), center: center.clone() });

    const prevDim = lastFramedDimRef.current;
    // Căn góc nhìn camera khi lần đầu nạp máy thật hoặc kích thước thay đổi > 25% (khi OBJ tải xong)
    if (!cameraInitializedRef.current || Math.abs(maxDim - prevDim) / Math.max(prevDim, 0.01) > 0.25) {
      cameraInitializedRef.current = true;
      lastFramedDimRef.current = maxDim;

      if (controlsRef.current) {
        const controls = controlsRef.current;
        const targetY = size.y * 0.5;
        // Căn khoảng cách phối cảnh 3/4: vừa vặn khối cụm máy (không quá to, không quá nhỏ)
        const camDist = Math.max(1.2, maxDim * 2.2);

        controls.target.set(0, targetY, 0);
        // Mặc định góc nhìn 3/4 phối cảnh Isometric 3D
        controls.object.position.set(camDist * 0.85, targetY + camDist * 0.65, camDist * 0.85);
        controls.minDistance = 0.05;
        controls.maxDistance = Math.max(30, maxDim * 15);
        controls.update();
      }
    }
  }, []);

  const setView = (type: 'iso' | 'front' | 'top' | 'side') => {
    if (!controlsRef.current) return;
    const controls = controlsRef.current;
    const heightY = machineBounds ? machineBounds.size.y : 0.8;
    const maxDim = machineBounds
      ? Math.max(machineBounds.size.x, machineBounds.size.y, machineBounds.size.z)
      : 1.5;
    const camDist = Math.max(1.2, maxDim * 2.2);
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

  // Căn cự ly camera khởi tạo góc 3/4 theo kích thước sàn máy
  const initSpan = Math.max(effectiveTilesX, effectiveTilesZ) * 0.6;
  const initCamDist = Math.max(1.8, initSpan * 1.8);
  const initTargetY = 0.5;

  return (
    <div className="relative w-full h-full bg-gradient-to-b from-[#eaf0f6] to-[#d6e0ea] overflow-hidden select-none">
      {/* 3D Canvas Edge-to-Edge */}
      <Canvas
        shadows
        camera={{
          position: [initCamDist * 0.85, initTargetY + initCamDist * 0.65, initCamDist * 0.85],
          fov: 38,
        }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#1e293b']} />

        {/* Studio Lighting - 360 Full Illumination */}
        <ambientLight intensity={1.8} />
        <hemisphereLight args={['#ffffff', '#64748b', 1.8]} />
        <directionalLight position={[10, 18, 12]} intensity={2.6} castShadow />
        <directionalLight position={[-10, 14, -10]} intensity={1.8} color="#ffffff" />
        <directionalLight position={[0, -8, 0]} intensity={1.0} color="#94a3b8" />
        <pointLight position={[0, 4, 0]} intensity={1.5} />

        <Suspense fallback={null}>
          <GroundedAssembly onBoundsChange={handleBoundsChange}>
            {children}
          </GroundedAssembly>

          {/* Nền sàn chuẩn các viên gạch nguyên 60cm */}
          {showGrid && <TileFloor tilesX={effectiveTilesX} tilesZ={effectiveTilesZ} />}

          {/* Thao tác chuột đồng bộ chuẩn cooling.html */}
          <OrbitControls
            ref={controlsRef}
            makeDefault
            target={[0, 0.4, 0]}
            minDistance={0.05}
            maxDistance={35}
            enableDamping={true}
            dampingFactor={0.05}
            rotateSpeed={0.9}
            zoomSpeed={1.2}
            panSpeed={0.8}
            screenSpacePanning={true}
            mouseButtons={{
              LEFT: THREE.MOUSE.ROTATE,
              MIDDLE: THREE.MOUSE.PAN,
              RIGHT: THREE.MOUSE.PAN,
            }}
          />
        </Suspense>
      </Canvas>

      {/* Floating Bottom Navigation & Camera Views */}
      <div className="absolute bottom-5 left-5 flex items-center space-x-2 bg-white/90 backdrop-blur-md border border-slate-300/80 rounded-xl px-3 py-2 shadow-xl text-xs text-slate-700">
        {/* Grid Toggle */}
        <button
          onClick={() => setShowGrid(!showGrid)}
          className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg font-semibold transition ${
            showGrid ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'hover:bg-slate-100 text-slate-600'
          }`}
          title="Bật/Tắt lưới tọa độ"
        >
          <Grid3X3 className="w-4 h-4" />
          <span>Lưới CAD</span>
        </button>

        <div className="h-5 w-px bg-slate-300" />

        {/* View Angle Presets */}
        <div className="flex items-center space-x-1 font-semibold text-[11px]">
          <span className="text-slate-400 font-mono text-[10px] uppercase mr-1">Góc Nhìn:</span>
          <button
            onClick={() => setView('iso')}
            className="px-2 py-1 rounded hover:bg-slate-100 text-slate-700 active:bg-blue-100 transition"
            title="Góc nhìn Isometric 3D"
          >
            ISO
          </button>
          <button
            onClick={() => setView('front')}
            className="px-2 py-1 rounded hover:bg-slate-100 text-slate-700 active:bg-blue-100 transition"
            title="Hình chiếu đứng (Front)"
          >
            Đứng
          </button>
          <button
            onClick={() => setView('top')}
            className="px-2 py-1 rounded hover:bg-slate-100 text-slate-700 active:bg-blue-100 transition"
            title="Hình chiếu bằng (Top)"
          >
            Bằng
          </button>
          <button
            onClick={() => setView('side')}
            className="px-2 py-1 rounded hover:bg-slate-100 text-slate-700 active:bg-blue-100 transition"
            title="Hình chiếu cạnh (Side)"
          >
            Cạnh
          </button>
        </div>

        <div className="h-5 w-px bg-slate-300" />

        <div className="px-1 text-slate-500 font-medium text-[11px] flex items-center space-x-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Xoay: Chuột Trái | Trượt: Chuột Phải / Giữa | Zoom: Con Lăn</span>
        </div>
      </div>
    </div>
  );
}
