'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ACCESSORY_REGISTRY } from '@/phukien/registry';
import { useThemeMode } from '@/lib/useTheme';
import {
  ArrowLeft,
  Anchor,
  ShieldCheck,
  Wrench,
  FileCode,
  CheckCircle2,
  Moon,
  Sun,
  Layers,
} from 'lucide-react';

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

  if (!item) {
    return (
      <div
        className={`flex-1 flex flex-col items-center justify-center p-8 space-y-4 ${
          isDark ? 'bg-[#080c16] text-slate-200' : 'bg-slate-50 text-slate-800'
        }`}
      >
        <h2 className="text-xl font-bold">Không tìm thấy phụ kiện</h2>
        <p className="text-xs text-slate-500">Mã phụ kiện &apos;{slug}&apos; không tồn tại trong hệ thống.</p>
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
      {/* CỘT TRÁI: KHUNG XEM 3D TƯƠNG TÁC THỜI GIAN THỰC */}
      <div
        className={`flex-1 relative h-[50vh] lg:h-full border-r transition-colors ${
          isDark ? 'border-slate-800/80' : 'border-slate-200'
        }`}
      >
        {/* Top Back Navigation Bar & Theme Switcher */}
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

        {/* Top Right Theme Toggle Switcher */}
        <div className="absolute top-4 right-4 z-10 flex items-center">
          <div
            className={`flex items-center p-1 rounded-xl border backdrop-blur-md shadow-md ${
              isDark ? 'bg-slate-900/90 border-slate-700' : 'bg-white/90 border-slate-200'
            }`}
          >
            <button
              onClick={() => setTheme('dark')}
              className={`p-1.5 rounded-lg text-xs transition ${
                isDark
                  ? 'bg-cyan-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
              title="Chuyển sang CAD Dark Mode"
            >
              <Moon className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setTheme('light')}
              className={`p-1.5 rounded-lg text-xs transition ${
                !isDark
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Chuyển sang Industrial Clean"
            >
              <Sun className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* 3D Canvas với hỗ trợ đa vật liệu & nét CAD */}
        <AccessoryViewerClient
          modelUrl={item.modelObj}
          category={item.category}
          materialName={item.material}
          theme={theme}
          parts={item.parts}
          customColor={item.customColor}
          metalness={item.metalness}
          roughness={item.roughness}
        />
      </div>

      {/* CỘT PHẢI: BẢNG THÔNG SỐ CƠ KHÍ & QUY CÁCH LẮP RÁP (ASSEMBLY SPECS) */}
      <div
        className={`w-full lg:w-[460px] h-[50vh] lg:h-full overflow-y-auto p-6 space-y-6 flex-shrink-0 border-l shadow-2xl transition-colors duration-300 ${
          isDark
            ? 'bg-[#0b101d] border-slate-800/80 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Header Info */}
        <div className={`space-y-2 border-b pb-5 ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
          <div className="flex items-center justify-between">
            <span
              className={`text-xs font-mono font-bold px-2.5 py-1 rounded-md border ${
                isDark
                  ? 'bg-cyan-950/80 text-cyan-400 border-cyan-800'
                  : 'bg-blue-50 text-blue-700 border-blue-200'
              }`}
            >
              {item.code}
            </span>
            <span
              className={`text-xs font-medium px-2.5 py-1 rounded-md ${
                isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-500'
              }`}
            >
              {item.category}
            </span>
          </div>
          <h1 className="text-xl font-extrabold leading-snug">
            {item.name}
          </h1>
          <div
            className={`flex items-center space-x-2 text-xs font-medium pt-1 ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
            <span>{item.material}</span>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-1.5">
          <h4
            className={`text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 ${
              isDark ? 'text-cyan-400' : 'text-slate-700'
            }`}
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>Công Năng Kỹ Thuật</span>
          </h4>
          <p
            className={`text-xs leading-relaxed p-3.5 rounded-xl border ${
              isDark
                ? 'bg-slate-900/80 border-slate-800 text-slate-300'
                : 'bg-slate-50 border-slate-100 text-slate-600'
            }`}
          >
            {item.description}
          </p>
        </div>

        {/* Assembly Specs (Mảng 3) */}
        <div
          className={`space-y-3 p-4 rounded-xl border ${
            isDark
              ? 'bg-[#101b33] border-cyan-900/60 text-cyan-100'
              : 'bg-indigo-50/70 border-indigo-100 text-indigo-950'
          }`}
        >
          <h4
            className={`text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 ${
              isDark ? 'text-cyan-400' : 'text-indigo-900'
            }`}
          >
            <Anchor className="w-4 h-4" />
            <span>Quy Cách Lắp Ráp Cụm Máy (Assembly)</span>
          </h4>
          <div className="space-y-2 text-xs">
            <div
              className={`flex justify-between items-center py-1 border-b ${
                isDark ? 'border-slate-800' : 'border-indigo-100/60'
              }`}
            >
              <span className={isDark ? 'text-slate-400' : 'text-indigo-700'}>Kiểu Gá Đặt:</span>
              <span className="font-bold font-mono capitalize text-emerald-400">
                {item.assemblyAnchor.type}
              </span>
            </div>
            {item.assemblyAnchor.mountingHoles && (
              <div
                className={`flex justify-between items-center py-1 border-b ${
                  isDark ? 'border-slate-800' : 'border-indigo-100/60'
                }`}
              >
                <span className={isDark ? 'text-slate-400' : 'text-indigo-700'}>Lỗ / Vị Trí Bắt:</span>
                <span className="font-semibold font-mono text-right">
                  {item.assemblyAnchor.mountingHoles}
                </span>
              </div>
            )}
            {item.assemblyAnchor.fitDimension && (
              <div
                className={`flex justify-between items-center py-1 border-b ${
                  isDark ? 'border-slate-800' : 'border-indigo-100/60'
                }`}
              >
                <span className={isDark ? 'text-slate-400' : 'text-indigo-700'}>Kích Thước Ăn Khớp:</span>
                <span className="font-semibold font-mono text-right">
                  {item.assemblyAnchor.fitDimension}
                </span>
              </div>
            )}
            {item.assemblyAnchor.note && (
              <div className={`pt-1 text-[11px] leading-relaxed ${isDark ? 'text-slate-300' : 'text-indigo-800'}`}>
                <span className="font-bold text-cyan-400">Ứng dụng xưởng: </span>
                {item.assemblyAnchor.note}
              </div>
            )}
          </div>
        </div>

        {/* Multi-part Breakdown (Đa chi tiết phối màu) */}
        {item.parts && item.parts.length > 0 && (
          <div className="space-y-2">
            <h4
              className={`text-xs font-bold uppercase tracking-wider flex items-center justify-between ${
                isDark ? 'text-cyan-400' : 'text-slate-700'
              }`}
            >
              <div className="flex items-center space-x-1.5">
                <Layers className="w-3.5 h-3.5" />
                <span>Cơ Cấu Lắp Ghép ({item.parts.length} Chi Tiết)</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-500 font-bold uppercase bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-800/60">
                Phối Màu Riêng
              </span>
            </h4>
            <div
              className={`p-2.5 rounded-xl border divide-y ${
                isDark
                  ? 'bg-slate-900/60 border-slate-800 divide-slate-800'
                  : 'bg-slate-50 border-slate-200 divide-slate-100'
              }`}
            >
              {item.parts.map((p, idx) => (
                <div key={idx} className="flex items-center justify-between py-1.5 text-xs">
                  <div className="flex items-center space-x-2">
                    <span
                      className="w-3 h-3 rounded-full border border-black/20 flex-shrink-0 shadow-sm"
                      style={{ backgroundColor: p.color }}
                    />
                    <span className={`font-medium ${isDark ? 'text-slate-200' : 'text-slate-700'}`}>
                      {p.name}
                    </span>
                  </div>
                  <span className={`text-[10px] font-mono ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                    PBR {Math.round(p.metalness * 100)}% Kim Loại
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Specifications Table */}
        <div className="space-y-3">
          <h4
            className={`text-xs font-bold uppercase tracking-wider flex items-center space-x-1.5 ${
              isDark ? 'text-cyan-400' : 'text-slate-700'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>Bảng Thông Số Kỹ Thuật Chi Tiết ({item.specifications.length})</span>
          </h4>
          <div
            className={`border rounded-xl overflow-hidden divide-y ${
              isDark
                ? 'border-slate-800 divide-slate-800/80 bg-slate-900/40'
                : 'border-slate-200 divide-slate-100 bg-white'
            }`}
          >
            {item.specifications.map((spec, idx) => (
              <div
                key={idx}
                className={`flex items-start justify-between p-3 text-xs transition ${
                  isDark ? 'hover:bg-slate-800/50' : 'hover:bg-slate-50'
                }`}
              >
                <span className={isDark ? 'text-slate-400' : 'text-slate-500 font-medium'}>
                  {spec.label}
                </span>
                <span
                  className={`font-bold font-mono text-right ml-3 ${
                    isDark ? 'text-cyan-300' : 'text-slate-800'
                  }`}
                >
                  {spec.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Cad File Source Reference */}
        <div
          className={`p-3 rounded-lg border text-[11px] font-mono flex items-center justify-between ${
            isDark
              ? 'bg-slate-900/80 border-slate-800 text-slate-400'
              : 'bg-slate-50 border-slate-200 text-slate-500'
          }`}
        >
          <span>Nguồn: CAD/PhuKien/{item.folder}</span>
          <span className="inline-flex items-center space-x-1 text-emerald-500 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>3D Ready</span>
          </span>
        </div>
      </div>
    </div>
  );
}
