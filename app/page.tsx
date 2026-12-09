'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ALL_MACHINES } from '@/machines/registry';
import { ALL_DRAWINGS } from '@/drawings/registry';
import { ALL_ACCESSORIES } from '@/phukien/registry';
import { ACTIVE_WATER_TOWER_PAIRS, ActiveTowerPair } from '@/components/layout/sidebarConfig';
import {
  Layers,
  Wrench,
  FileText,
  ArrowRight,
  Search,
  Sparkles,
  Command,
  ChevronRight,
  Zap,
} from 'lucide-react';

const TOWER_BTN_CLASS: Record<ActiveTowerPair['accentColor'], string> = {
  blue: 'bg-sky-600 hover:bg-sky-700',
  emerald: 'bg-emerald-600 hover:bg-emerald-700',
  purple: 'bg-purple-600 hover:bg-purple-700',
  orange: 'bg-orange-600 hover:bg-orange-700',
};

const QUICK_LINKS = [
  { href: '/phu-kien/xi-lon-loc-bui-inox', label: '🌪️ Cyclone Inox', hover: 'hover:text-emerald-700 hover:border-emerald-300 hover:bg-emerald-50/50' },
  { href: '/machines/chao-troi-cao-hang', label: '⚙️ Chảo Trôi Cạo Hàng', hover: 'hover:text-blue-700 hover:border-blue-300 hover:bg-blue-50/50' },
  { href: '/machines/may-tron-men', label: '🔄 Máy Trộn Men', hover: 'hover:text-blue-700 hover:border-blue-300 hover:bg-blue-50/50' },
  { href: '/drawings/buong-tron-va-truc-canh-dao', label: '📐 Bản Vẽ Buồng Trộn', hover: 'hover:text-indigo-700 hover:border-indigo-300 hover:bg-indigo-50/50' },
];

export default function DashboardPortal() {
  const [query, setQuery] = useState('');

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;

    const mMatches = ALL_MACHINES.filter(
      (m) => m.name.toLowerCase().includes(q) || m.code.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((m) => ({
        title: m.name,
        code: m.code,
        type: 'Cụm Máy 3D',
        href: `/machines/${m.slug}`,
        badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
      }));

    const aMatches = ALL_ACCESSORIES.filter(
      (a) => a.name.toLowerCase().includes(q) || a.code.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((a) => ({
        title: a.name,
        code: a.code,
        type: 'Phụ Kiện',
        href: `/phu-kien/${a.slug}`,
        badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      }));

    const dMatches = ALL_DRAWINGS.filter(
      (d) => d.name.toLowerCase().includes(q) || d.filename.toLowerCase().includes(q)
    )
      .slice(0, 3)
      .map((d) => ({
        title: d.name,
        code: d.filename,
        type: 'Bản Vẽ DWG',
        href: `/drawings/${d.slug}`,
        badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
      }));

    return [...mMatches, ...aMatches, ...dMatches];
  }, [query]);

  return (
    <div className="flex-1 flex flex-col justify-between p-6 md:p-10 bg-slate-50 select-none overflow-y-auto">
      <div className="max-w-4xl mx-auto w-full space-y-6 pt-4 md:pt-8 text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-100/70 border border-blue-200 text-blue-700 text-xs font-semibold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Hệ Sinh Thái Cơ Khí CAD-HST</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
            Trung Tâm Điều Hành Thiết Kế
          </h1>
          <p className="text-xs md:text-sm text-slate-500 max-w-lg mx-auto">
            Hệ thống tham số 3D Web-to-Factory & kho hồ sơ bóc tách xưởng sản xuất
          </p>
        </div>

        <div className="relative max-w-xl mx-auto">
          <div className="relative flex items-center">
            <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
            <input
              type="text"
              placeholder="Tìm kiếm nhanh máy, phụ kiện, bản vẽ (VD: Cyclone, Chảo, Trộn, DWG...)"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-3.5 rounded-2xl border border-slate-200 bg-white text-sm text-slate-900 placeholder-slate-400 shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
            />
            <div className="absolute right-4 flex items-center text-slate-400 text-xs font-mono">
              <Command className="w-3.5 h-3.5 mr-0.5" />
              <span>K</span>
            </div>
          </div>

          {searchResults && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl border border-slate-200 shadow-2xl p-2 z-50 text-left space-y-1">
              {searchResults.length === 0 ? (
                <div className="p-4 text-center text-xs text-slate-400">
                  Không tìm thấy mục nào khớp với &quot;{query}&quot;
                </div>
              ) : (
                searchResults.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setQuery('')}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition group"
                  >
                    <div className="flex items-center space-x-3 overflow-hidden">
                      <span
                        className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border flex-shrink-0 ${item.badgeBg}`}
                      >
                        {item.type}
                      </span>
                      <span className="font-semibold text-xs text-slate-800 truncate group-hover:text-blue-600 transition">
                        {item.title}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono text-slate-400 flex items-center space-x-1 flex-shrink-0">
                      <span>{item.code}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-500" />
                    </span>
                  </Link>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto w-full">
        <div className="p-4 md:p-5 rounded-3xl bg-gradient-to-r from-sky-500/10 via-sky-500/5 to-white border border-sky-300 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center space-x-3.5">
            <div className="relative flex-shrink-0">
              <div className="w-10 h-10 rounded-2xl bg-sky-600 text-white flex items-center justify-center shadow-md shadow-sky-500/20">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="animate-ping absolute top-0 right-0 h-3 w-3 rounded-full bg-sky-400 opacity-75" />
              <span className="absolute top-0 right-0 h-3 w-3 rounded-full bg-sky-600" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono font-extrabold uppercase bg-sky-600 text-white px-2 py-0.5 rounded-full tracking-wider">
                  CỤM THÁP NƯỚC
                </span>
                <h2 className="text-sm md:text-base font-extrabold text-slate-900">
                  Cụm Tháp Nước: Hệ Thống Tháp & Bồn Rửa Khói Sàn Tung Đa Tầng
                </h2>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Gom toàn bộ {ACTIVE_WATER_TOWER_PAIRS.length} bộ bản vẽ kỹ thuật 2D DWG và Cụm máy 3D Studio xử lý khói
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 flex-shrink-0">
            {ACTIVE_WATER_TOWER_PAIRS.map((pair) => (
              <div
                key={pair.machineSlug}
                className="flex flex-col gap-1 p-1.5 bg-sky-100/60 rounded-xl border border-sky-200"
              >
                <span className="text-[9px] font-bold text-sky-950 uppercase truncate">
                  {pair.title}
                </span>
                <Link
                  href={`/drawings/${pair.drawingSlug}`}
                  className="flex items-center space-x-1 px-2 py-1 rounded-lg bg-white hover:bg-sky-50 text-indigo-700 font-semibold text-[11px] shadow-sm transition"
                >
                  <FileText className="w-3 h-3 text-indigo-600 flex-shrink-0" />
                  <span className="truncate">Bản Vẽ DWG</span>
                </Link>
                <Link
                  href={`/machines/${pair.machineSlug}`}
                  className={`flex items-center space-x-1 px-2 py-1 rounded-lg text-white font-bold text-[11px] shadow-sm transition ${
                    TOWER_BTN_CLASS[pair.accentColor]
                  }`}
                >
                  <Layers className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">Cụm Máy 3D</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-6 my-6 md:my-8">
        <Link
          href="/machines"
          className="group relative p-6 rounded-3xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition">
                  Cụm Máy 3D
                </h3>
                <span className="font-mono text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                  {ALL_MACHINES.length} Máy
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Mô hình lắp ghép tham số, mô phỏng chuyển động và xuất file CNC/STEP.
              </p>
            </div>
          </div>
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600 group-hover:translate-x-1 transition">
            <span>Vào Phân Hệ Máy</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>

        <Link
          href="/phu-kien"
          className="group relative p-6 rounded-3xl bg-white border border-slate-200 hover:border-emerald-500 hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <Wrench className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-emerald-600 transition">
                  Phụ Kiện Xưởng
                </h3>
                <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  {ALL_ACCESSORIES.length} Chi Tiết
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Cyclone lắng bụi, gối đỡ, mô-tơ, bản lề, chân bệ tiêu chuẩn nhà máy.
              </p>
            </div>
          </div>
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition">
            <span>Mở Thư Viện Phụ Kiện</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>

        <Link
          href="/drawings"
          className="group relative p-6 rounded-3xl bg-white border border-slate-200 hover:border-indigo-500 hover:shadow-xl transition-all duration-300 flex flex-col justify-between space-y-6"
        >
          <div className="space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-200 text-indigo-600 flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-indigo-600 transition">
                  Bản Vẽ DWG
                </h3>
                <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full border border-indigo-200">
                  {ALL_DRAWINGS.length} Bản Vẽ
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Hồ sơ thiết kế 2D AutoCAD vector zoom 2000%, bóc tách kích thước gia công.
              </p>
            </div>
          </div>
          <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-indigo-600 group-hover:translate-x-1 transition">
            <span>Mở Kho Bản Vẽ 2D</span>
            <ArrowRight className="w-4 h-4" />
          </div>
        </Link>
      </div>

      <div className="max-w-4xl mx-auto w-full pt-4 border-t border-slate-200/80">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-2 text-xs font-semibold text-slate-500">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <span>Truy Cập Nhanh Trọng Điểm:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {QUICK_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-xs font-medium px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-slate-700 shadow-sm transition ${item.hover}`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
