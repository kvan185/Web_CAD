'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ALL_MACHINES } from '@/machines/registry';
import { ALL_DRAWINGS } from '@/drawings/registry';
import { ALL_ACCESSORIES } from '@/phukien/registry';
import {
  Layers,
  Box,
  Cpu,
  FolderKanban,
  Terminal,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  FileText,
  Wrench,
  Search,
  ExternalLink,
  X,
} from 'lucide-react';

export default function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Accordion toggle states
  const [openDrawings, setOpenDrawings] = useState(() => pathname.startsWith('/drawings'));
  const [openMachines, setOpenMachines] = useState(() => pathname.startsWith('/machines'));
  const [openAccessories, setOpenAccessories] = useState(() => pathname.startsWith('/phu-kien'));

  // Filtering based on search query
  const query = searchQuery.trim().toLowerCase();

  const filteredDrawings = useMemo(() => {
    if (!query) return ALL_DRAWINGS;
    return ALL_DRAWINGS.filter(
      (d) =>
        d.name.toLowerCase().includes(query) ||
        d.filename.toLowerCase().includes(query) ||
        d.category.toLowerCase().includes(query)
    );
  }, [query]);

  const filteredMachines = useMemo(() => {
    if (!query) return ALL_MACHINES;
    return ALL_MACHINES.filter(
      (m) =>
        m.name.toLowerCase().includes(query) ||
        m.code.toLowerCase().includes(query)
    );
  }, [query]);

  const filteredAccessories = useMemo(() => {
    if (!query) return ALL_ACCESSORIES;
    return ALL_ACCESSORIES.filter(
      (a) =>
        a.name.toLowerCase().includes(query) ||
        a.code.toLowerCase().includes(query) ||
        a.category.toLowerCase().includes(query) ||
        a.material.toLowerCase().includes(query)
    );
  }, [query]);

  // Auto-expand when searching
  const showDrawings = query ? filteredDrawings.length > 0 : openDrawings;
  const showMachines = query ? filteredMachines.length > 0 : openMachines;
  const showAccessories = query ? filteredAccessories.length > 0 : openAccessories;

  return (
    <aside
      className={`bg-white border-r border-slate-200 flex flex-col h-screen select-none transition-all duration-300 z-30 flex-shrink-0 ${
        isCollapsed ? 'w-16' : 'w-72'
      }`}
    >
      {/* Brand & Logo Header */}
      <div
        className={`p-4 border-b border-slate-200 flex items-center justify-between bg-slate-50/50 ${
          isCollapsed ? 'px-3 justify-center' : ''
        }`}
      >
        <div className="flex items-center space-x-3 overflow-hidden">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 flex-shrink-0">
            <Layers className="w-5 h-5" />
          </div>
          {!isCollapsed && (
            <div className="truncate">
              <h1 className="font-bold text-sm tracking-wide text-slate-900 flex items-center space-x-1.5">
                <span>CAD-HST</span>
                <span className="text-[10px] font-mono bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded font-semibold border border-blue-200">
                  v1.0
                </span>
              </h1>
              <p className="text-[11px] text-slate-500 font-medium">Web-to-Factory CAD</p>
            </div>
          )}
        </div>

        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-200/60 transition"
          title={isCollapsed ? 'Mở rộng menu' : 'Thu gọn menu'}
        >
          {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* Quick Search in Sidebar */}
      {!isCollapsed && (
        <div className="px-3 pt-3 pb-1">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Lọc nhanh (DWG, phụ kiện)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-7 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-700 placeholder-slate-400 bg-slate-50 focus:bg-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Navigation Groups */}
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {/* Main Dashboard Link */}
        <Link
          href="/"
          title="Tổng Quan Dự Án"
          className={`flex items-center space-x-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition ${
            pathname === '/'
              ? 'bg-blue-600 text-white shadow-sm shadow-blue-600/30'
              : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
          } ${isCollapsed ? 'justify-center px-2' : ''}`}
        >
          <FolderKanban className="w-4 h-4 flex-shrink-0" />
          {!isCollapsed && <span>Tổng Quan Hệ Thống</span>}
        </Link>

        {/* ======================================================== */}
        {/* GROUP 1: BẢN VẼ KỸ THUẬT (2D/DWG) */}
        {/* ======================================================== */}
        <div className="rounded-xl border border-slate-200/80 bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div
            onClick={() => !isCollapsed && setOpenDrawings(!openDrawings)}
            className={`p-2.5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition ${
              openDrawings ? 'border-b border-slate-100 bg-slate-50/40' : ''
            } ${isCollapsed ? 'justify-center' : ''}`}
            title="Bản Vẽ Kỹ Thuật (34 bản vẽ DWG)"
          >
            <div className="flex items-center space-x-2 overflow-hidden">
              <FileText className="w-4 h-4 text-indigo-600 flex-shrink-0" />
              {!isCollapsed && (
                <span className="text-xs font-bold text-slate-800 truncate">
                  Bản Vẽ DWG
                </span>
              )}
            </div>

            {!isCollapsed && (
              <div className="flex items-center space-x-1.5 flex-shrink-0">
                <span className="font-mono text-[10px] bg-indigo-50 text-indigo-700 font-bold px-1.5 py-0.2 rounded border border-indigo-200">
                  {filteredDrawings.length}
                </span>
                {showDrawings ? (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                )}
              </div>
            )}
          </div>

          {!isCollapsed && showDrawings && (
            <div className="p-1.5 space-y-1 max-h-56 overflow-y-auto">
              {filteredDrawings.map((dwg) => {
                const href = `/drawings/${dwg.slug}`;
                const isActive = pathname === href;

                return (
                  <Link
                    key={dwg.slug}
                    href={href}
                    title={`${dwg.name} (${dwg.filename})`}
                    className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                      isActive
                        ? 'bg-indigo-50 text-indigo-900 font-semibold border border-indigo-200'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span className="truncate pr-2">{dwg.name}</span>
                    <span className="text-[9px] font-mono text-indigo-600 flex-shrink-0">
                      {dwg.filename.replace('.dwg', '')}
                    </span>
                  </Link>
                );
              })}

              {filteredDrawings.length === 0 && (
                <div className="text-[11px] text-slate-400 p-2 text-center">Không khớp từ khóa</div>
              )}
            </div>
          )}
        </div>

        {/* ======================================================== */}
        {/* GROUP 2: PHỤ KIỆN & VẬT TƯ TIÊU CHUẨN (25 MÓN) */}
        {/* ======================================================== */}
        <div className="rounded-xl border border-slate-200/80 bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div
            onClick={() => !isCollapsed && setOpenAccessories(!openAccessories)}
            className={`p-2.5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition ${
              openAccessories ? 'border-b border-slate-100 bg-slate-50/40' : ''
            } ${isCollapsed ? 'justify-center' : ''}`}
            title="Phụ Kiện Tiêu Chuẩn (25 chi tiết)"
          >
            <div className="flex items-center space-x-2 overflow-hidden">
              <Wrench className="w-4 h-4 text-emerald-600 flex-shrink-0" />
              {!isCollapsed && (
                <span className="text-xs font-bold text-slate-800 truncate">
                  Phụ Kiện 3D
                </span>
              )}
            </div>

            {!isCollapsed && (
              <div className="flex items-center space-x-1.5 flex-shrink-0">
                <Link
                  href="/phu-kien"
                  onClick={(e) => e.stopPropagation()}
                  className="font-mono text-[10px] bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold px-1.5 py-0.2 rounded border border-emerald-200 transition"
                  title="Mở Thư Viện Lưới 25 Phụ Kiện"
                >
                  {filteredAccessories.length}
                </Link>
                {showAccessories ? (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                )}
              </div>
            )}
          </div>

          {!isCollapsed && showAccessories && (
            <div className="p-1.5 space-y-1">
              {/* Quick Link to Gallery Hub */}
              <Link
                href="/phu-kien"
                className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                  pathname === '/phu-kien'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-emerald-700 hover:bg-emerald-50 bg-emerald-50/40'
                }`}
              >
                <span>Mở Thư Viện Lưới 25 Món</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>

              {/* Items List */}
              <div className="space-y-0.5 max-h-56 overflow-y-auto pt-1">
                {filteredAccessories.map((acc) => {
                  const href = `/phu-kien/${acc.slug}`;
                  const isActive = pathname === href;

                  return (
                    <Link
                      key={acc.slug}
                      href={href}
                      title={`${acc.name} (${acc.code})`}
                      className={`flex items-center justify-between px-2 py-1.5 rounded-md text-xs transition ${
                        isActive
                          ? 'bg-emerald-50 text-emerald-950 font-semibold border border-emerald-300'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      <span className="truncate pr-2 text-[11px]">{acc.name}</span>
                      <span className="text-[9px] font-mono text-slate-400 flex-shrink-0">
                        {acc.code}
                      </span>
                    </Link>
                  );
                })}

                {filteredAccessories.length === 0 && (
                  <div className="text-[11px] text-slate-400 p-2 text-center">Không khớp từ khóa</div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* ======================================================== */}
        {/* GROUP 3: MÔ HÌNH MÁY (3D STUDIO) */}
        {/* ======================================================== */}
        <div className="rounded-xl border border-slate-200/80 bg-white overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <div
            onClick={() => !isCollapsed && setOpenMachines(!openMachines)}
            className={`p-2.5 flex items-center justify-between cursor-pointer hover:bg-slate-50 transition ${
              openMachines ? 'border-b border-slate-100 bg-slate-50/40' : ''
            } ${isCollapsed ? 'justify-center' : ''}`}
            title="Mô Hình Máy (3D Studio)"
          >
            <div className="flex items-center space-x-2 overflow-hidden">
              <Box className="w-4 h-4 text-blue-600 flex-shrink-0" />
              {!isCollapsed && (
                <span className="text-xs font-bold text-slate-800 truncate">
                  Cụm Máy (Assembly)
                </span>
              )}
            </div>

            {!isCollapsed && (
              <div className="flex items-center space-x-1.5 flex-shrink-0">
                <span className="font-mono text-[10px] bg-slate-100 text-slate-600 font-bold px-1.5 py-0.2 rounded border border-slate-200">
                  {filteredMachines.length}
                </span>
                {showMachines ? (
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                )}
              </div>
            )}
          </div>

          {!isCollapsed && showMachines && (
            <div className="p-1.5 space-y-1">
              {filteredMachines.map((machine) => {
                const href = `/machines/${machine.slug}`;
                const isActive = pathname === href;

                return (
                  <Link
                    key={machine.slug}
                    href={href}
                    title={`${machine.name} (${machine.code})`}
                    className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                      isActive
                        ? 'bg-blue-50 text-blue-900 font-semibold border border-blue-200'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    <span className="truncate pr-2">{machine.name}</span>
                    <span className="text-[9px] font-mono text-slate-400 flex-shrink-0">
                      {machine.code}
                    </span>
                  </Link>
                );
              })}

              {filteredMachines.length === 0 && (
                <div className="text-[11px] text-slate-400 p-2 text-center">Đang cập nhật module máy</div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Footer Info */}
      <div
        className={`p-3 border-t border-slate-200 bg-slate-50 text-xs ${
          isCollapsed ? 'flex justify-center' : ''
        }`}
      >
        {isCollapsed ? (
          <span title="FreeCAD Flatpak: Online">
            <Terminal className="w-4 h-4 text-emerald-600" />
          </span>
        ) : (
          <>
            <div className="flex items-center space-x-2 text-slate-700 mb-0.5">
              <Terminal className="w-3.5 h-3.5 text-emerald-600" />
              <span className="text-[11px] font-medium">
                FreeCAD Flatpak: <strong className="text-emerald-600 font-bold">Online</strong>
              </span>
            </div>
            <p className="text-[10px] text-slate-500">Headless Solid Engine</p>
          </>
        )}
      </div>
    </aside>
  );
}
