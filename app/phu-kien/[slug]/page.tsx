'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ACCESSORY_REGISTRY } from '@/phukien/registry';
import { useThemeMode } from '@/lib/useTheme';
import AccessoryParamPanel from '@/components/phukien/AccessoryParamPanel';
import AccessorySpecPanel from '@/components/phukien/AccessorySpecPanel';
import { ArrowLeft, Moon, Sun } from 'lucide-react';

const AccessoryViewerClient = dynamic(
  () => import('@/components/viewer/AccessoryViewerClient'),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-cyan-400 text-xs font-semibold space-y-2">
        <div className="w-6 h-6 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin" />
        <span className="font-mono">Khởi tạo khung nhìn 3D...</span>
      </div>
    ),
  }
);

export default function AccessoryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [theme, setTheme] = useThemeMode();
  const slug = (params?.slug as string) || '';
  const item = ACCESSORY_REGISTRY[slug];

  const isDark = theme === 'dark';

  const [currentParams, setCurrentParams] = useState<Record<string, number>>(
    item?.defaultParams || {}
  );
  const [isParamsOpen, setIsParamsOpen] = useState<boolean>(true);

  useEffect(() => {
    if (item?.defaultParams) {
      setCurrentParams({ ...item.defaultParams });
    }
  }, [slug, item]);

  const handleParamChange = (id: string, value: number) => {
    setCurrentParams((prev) => ({ ...prev, [id]: value }));
  };

  const handleResetParams = () => {
    if (item?.defaultParams) {
      setCurrentParams({ ...item.defaultParams });
    }
  };

  if (!item) {
    return (
      <div
        className={`flex-1 flex flex-col items-center justify-center p-8 space-y-4 ${
          isDark ? 'bg-[#080c16] text-slate-200' : 'bg-slate-50 text-slate-800'
        }`}
      >
        <h2 className="text-xl font-bold">Không tìm thấy phụ kiện</h2>
        <p className="text-xs text-slate-500">
          Mã phụ kiện &apos;{slug}&apos; không tồn tại trong hệ thống.
        </p>
        <Link
          href="/phu-kien"
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Quay lại thư viện phụ kiện</span>
        </Link>
      </div>
    );
  }

  return (
    <div
      className={`flex-1 flex flex-col lg:flex-row h-screen overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#080c16]' : 'bg-slate-100'
      }`}
    >
      <div
        className={`flex-1 relative h-[50vh] lg:h-full border-r transition-colors ${
          isDark ? 'border-slate-800/80' : 'border-slate-200'
        }`}
      >
        <div
          className={`absolute top-4 left-4 z-10 flex items-center space-x-3 backdrop-blur-md px-3 py-2 rounded-xl border shadow-lg transition-colors ${
            isDark
              ? 'bg-[#0f172a]/90 border-slate-800 text-slate-200 shadow-cyan-950/20'
              : 'bg-white/90 border-slate-200 text-slate-700 shadow-sm'
          }`}
        >
          <button
            onClick={() => router.push('/phu-kien')}
            className={`flex items-center space-x-1.5 text-xs font-semibold transition ${
              isDark ? 'text-slate-300 hover:text-cyan-400' : 'text-slate-600 hover:text-blue-600'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Thư Viện</span>
          </button>
          <div className={`h-4 w-px ${isDark ? 'bg-slate-800' : 'bg-slate-200'}`} />
          <span
            className={`text-xs font-mono font-bold px-2 py-0.5 rounded border ${
              isDark
                ? 'bg-cyan-950/80 text-cyan-400 border-cyan-800/80'
                : 'bg-blue-50 text-blue-700 border-blue-200'
            }`}
          >
            {item.code}
          </span>
        </div>

        <div className="absolute top-4 right-4 z-10 flex items-center">
          <div
            className={`flex items-center p-1 rounded-xl border backdrop-blur-md shadow-md ${
              isDark ? 'bg-slate-900/90 border-slate-700' : 'bg-white/90 border-slate-200'
            }`}
          >
            <button
              onClick={() => setTheme('dark')}
              className={`p-1.5 rounded-lg text-xs transition ${
                isDark ? 'bg-cyan-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-slate-600'
              }`}
              title="Chuyển sang CAD Dark Mode"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme('light')}
              className={`p-1.5 rounded-lg text-xs transition ${
                !isDark ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Chuyển sang Industrial Clean"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {item.paramDefinitions && item.paramDefinitions.length > 0 && (
          <AccessoryParamPanel
            paramDefinitions={item.paramDefinitions}
            currentParams={currentParams}
            isOpen={isParamsOpen}
            isDark={isDark}
            onToggle={setIsParamsOpen}
            onChange={handleParamChange}
            onReset={handleResetParams}
          />
        )}

        <AccessoryViewerClient
          modelUrl={item.modelObj}
          category={item.category}
          materialName={item.material}
          theme={theme}
          parts={item.parts}
          customColor={item.customColor}
          metalness={item.metalness}
          roughness={item.roughness}
          modelRotation={item.modelRotation}
          params={currentParams}
        />
      </div>

      <AccessorySpecPanel item={item} currentParams={currentParams} isDark={isDark} />
    </div>
  );
}
