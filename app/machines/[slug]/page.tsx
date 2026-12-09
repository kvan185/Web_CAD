'use client';

import React, { useState, useEffect } from 'react';
import { useParams, notFound } from 'next/navigation';
import { MACHINE_REGISTRY } from '@/machines/registry';
import dynamic from 'next/dynamic';
import { Layers, ShieldCheck, Play, Pause, Sliders, Sparkles, Scissors } from 'lucide-react';
import ParameterControl from '@/components/ui/ParameterControl';
import ExportModal from '@/components/ui/ExportModal';
import DrawingViewerModal from '@/components/ui/DrawingViewerModal';

interface MachineModel3DProps {
  params: Record<string, number>;
  isAnimating?: boolean;
}

const CadCanvas = dynamic(() => import('@/components/viewer/CadCanvas'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-200 text-blue-600 text-xs font-semibold space-y-2">
      <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
      <span className="font-mono">Đang khởi tạo 3D Studio...</span>
    </div>
  ),
});

// Lazy-loaded machine 3D modules (tránh nạp cả 13 cụm máy cùng lúc vào bundle ban đầu)
const MACHINE_MODELS: Record<string, React.ComponentType<MachineModel3DProps>> = {
  'may-boi': dynamic(() => import('@/machines/may-boi/Model3D'), { ssr: false }),
  'may-tron-bo': dynamic(() => import('@/machines/may-tron-bo/Model3D'), { ssr: false }),
  'cooling': dynamic(() => import('@/machines/cooling/Model3D'), { ssr: false }),
  'he-thong-can-dinh-luong': dynamic(() => import('@/machines/he-thong-can-dinh-luong/Model3D'), { ssr: false }),
  'chao-troi-cao-hang': dynamic(() => import('@/machines/chao-troi-cao-hang/Model3D'), { ssr: false }),
  'may-rang-ban-dien': dynamic(() => import('@/machines/may-rang-ban-dien/Model3D'), { ssr: false }),
  'may-rang-bang-dien': dynamic(() => import('@/machines/may-rang-bang-dien/Model3D'), { ssr: false }),
  'may-tron-men': dynamic(() => import('@/machines/may-tron-men/Model3D'), { ssr: false }),
  'may-rang-cui': dynamic(() => import('@/machines/may-rang-cui/Model3D'), { ssr: false }),
  'bon-rua-khoi-d2100-san-tung': dynamic(() => import('@/machines/bon-rua-khoi-d2100-san-tung/Model3D'), { ssr: false }),
  'bon-xu-ly-khoi-a-kuong-d2000': dynamic(() => import('@/machines/bon-xu-ly-khoi-a-kuong-d2000/Model3D'), { ssr: false }),
  'thap-xu-ly-khoi-d1500-san-nan': dynamic(() => import('@/machines/thap-xu-ly-khoi-d1500-san-nan/Model3D'), { ssr: false }),
  'thap-khoi-4m-xilon-bui': dynamic(() => import('@/machines/thap-khoi-4m-xilon-bui/Model3D'), { ssr: false }),
};

// Material Nesting detail views for machines
const MATERIAL_NESTING_VIEWS: Record<string, React.ComponentType> = {
  'bon-rua-khoi-d2100-san-tung': dynamic(
    () => import('@/machines/bon-rua-khoi-d2100-san-tung/MaterialNestingView'),
    { ssr: false }
  ),
};

export default function MachineDetailPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const machine = MACHINE_REGISTRY[slug];
  const DynamicModel = MACHINE_MODELS[slug];
  const MaterialView = MATERIAL_NESTING_VIEWS[slug];

  if (!machine) {
    notFound();
  }

  // Parameter State for the current machine
  const [currentParams, setCurrentParams] = useState<Record<string, number>>({
    ...(machine.defaultParams || {}),
  });
  const [isRotating, setIsRotating] = useState<boolean>(true);
  const [isParamsOpen, setIsParamsOpen] = useState<boolean>(true);
  const [viewMode, setViewMode] = useState<'cad' | 'interactive' | 'material'>('cad');

  // Reset when machine changes
  useEffect(() => {
    setCurrentParams({ ...(machine.defaultParams || {}) });
    setViewMode('cad');
  }, [slug, machine]);

  const handleParamChange = (id: string, value: number) => {
    setCurrentParams((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const handleResetParams = () => {
    setCurrentParams({ ...(machine.defaultParams || {}) });
  };

  return (
    <div className="relative flex-1 h-screen overflow-hidden bg-slate-200">
      {/* 1. Fullscreen Edge-to-Edge 3D Viewport / Material Nesting */}
      <div className="absolute inset-0 w-full h-full z-0">
        {viewMode === 'material' && MaterialView ? (
          <div className="w-full h-full pt-20">
            <MaterialView />
          </div>
        ) : viewMode === 'interactive' && machine.interactive3dUrl ? (
          <iframe
            src={machine.interactive3dUrl}
            className="w-full h-full border-0 block"
            title={machine.name}
          />
        ) : (
          <CadCanvas
            key={slug}
            tilesX={machine.floorTiles ? machine.floorTiles[0] : undefined}
            tilesZ={machine.floorTiles ? machine.floorTiles[1] : undefined}
          >
            {DynamicModel && (
              <DynamicModel params={currentParams} isAnimating={isRotating} />
            )}
          </CadCanvas>
        )}
      </div>

      {/* 2. Floating Top Navigation Bar */}
      <header className="absolute top-4 left-4 right-4 z-20 pointer-events-none flex items-center justify-between">
        {/* Machine Identity Pill */}
        <div className="pointer-events-auto bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl px-4 py-2.5 shadow-xl flex items-center space-x-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-extrabold text-slate-900 text-sm tracking-tight">{machine.name}</h2>
              <span className="font-mono text-[10px] font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-200">
                {machine.code}
              </span>
            </div>
            <div className="flex items-center space-x-2 text-[11px] text-slate-500 font-medium">
              <span>{machine.category}</span>
              <span>•</span>
              <span className="text-emerald-600 font-semibold flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{machine.material}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Floating Quick Action Controls */}
        <div className="pointer-events-auto bg-white/90 backdrop-blur-md border border-slate-200/90 rounded-2xl px-3 py-2 shadow-xl flex items-center space-x-2">
          {/* Toggle Material Nesting Mode */}
          {MaterialView && (
            <button
              onClick={() => {
                const nextMode = viewMode === 'material' ? 'cad' : 'material';
                setViewMode(nextMode);
                if (nextMode === 'material') {
                  setIsParamsOpen(false);
                }
              }}
              className={`flex items-center space-x-1.5 text-xs font-semibold px-3 py-2 rounded-xl border transition shadow-sm ${
                viewMode === 'material'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white border-amber-400 shadow-amber-500/25 ring-2 ring-amber-400/40'
                  : 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100'
              }`}
              title="Xem chi tiết phôi vật liệu và xếp phôi cuộn tôn 125.5cm"
            >
              <Scissors className="w-3.5 h-3.5" />
              <span>{viewMode === 'material' ? 'Về Mô Hình 3D' : 'Chi Tiết Vật Liệu'}</span>
            </button>
          )}

          {/* Toggle Interactive 3D Mode */}
          {machine.interactive3dUrl && (
            <button
              onClick={() => {
                const nextMode = viewMode === 'cad' ? 'interactive' : 'cad';
                setViewMode(nextMode);
                if (nextMode === 'interactive') {
                  setIsParamsOpen(false);
                }
              }}
              className={`flex items-center space-x-1.5 text-xs font-semibold px-3 py-2 rounded-xl border transition shadow-sm ${
                viewMode === 'interactive'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border-blue-500 shadow-blue-500/25 ring-2 ring-blue-400/40'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:bg-indigo-100'
              }`}
              title="Chuyển đổi giữa 3D CAD và 3D Studio Chuyên Sâu Tương Tác"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{viewMode === 'interactive' ? 'Về 3D CAD Tham Số' : '3D Studio Chuyên Sâu'}</span>
            </button>
          )}

          {/* Toggle Animation (only in CAD mode) */}
          {viewMode === 'cad' && (
            <button
              onClick={() => setIsRotating(!isRotating)}
              className="flex items-center space-x-1.5 text-xs text-slate-700 font-semibold bg-slate-50 hover:bg-slate-100 px-3 py-2 rounded-xl border border-slate-200 transition shadow-sm"
              title="Bật/Tắt xoay mô phỏng chuyển động"
            >
              {isRotating ? <Pause className="w-3.5 h-3.5 text-amber-600" /> : <Play className="w-3.5 h-3.5 text-emerald-600" />}
              <span>{isRotating ? 'Dừng Xoay' : 'Mô Phỏng Xoay'}</span>
            </button>
          )}

          {/* View 2D Technical Drawing Button */}
          <DrawingViewerModal
            drawingImageUrl={
              slug === 'may-rang-bang-dien'
                ? '/machines/may-rang-bang-dien/ban_ve_cum_trong.png'
                : '/drawings/tong_the_3_hinh_chieu_cum_may_rang.svg'
            }
            dwgDownloadUrl="/exports/rang.dwg"
            dxfDownloadUrl="/exports/rang.dxf"
          />

          {/* Toggle Parameter Panel Button */}
          <button
            onClick={() => setIsParamsOpen(!isParamsOpen)}
            className={`flex items-center space-x-1.5 text-xs font-semibold px-3 py-2 rounded-xl border transition shadow-sm ${
              isParamsOpen
                ? 'bg-blue-50 border-blue-300 text-blue-700'
                : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
            }`}
            title="Bật/Tắt bảng thông số cơ khí"
          >
            <Sliders className="w-3.5 h-3.5 text-blue-600" />
            <span>Thông Số ({machine.params.length})</span>
          </button>

          {/* Export Center Modal */}
          <ExportModal
            machineSlug={machine.slug}
            machineName={machine.name}
            params={currentParams}
          />
        </div>
      </header>

      {/* 3. Floating Right Parameter HUD Drawer */}
      <div
        className={`absolute top-20 right-4 bottom-5 z-20 pointer-events-auto transition-all duration-300 ease-out ${
          isParamsOpen
            ? 'w-[340px] opacity-100 translate-x-0'
            : 'w-0 opacity-0 translate-x-10 pointer-events-none'
        }`}
      >
        <ParameterControl
          params={currentParams}
          definitions={machine.params}
          onChange={handleParamChange}
          onReset={handleResetParams}
          onClose={() => setIsParamsOpen(false)}
        />
      </div>
    </div>
  );
}
