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
import {
  ACTIVE_DRAWING_SLUGS,
  ACTIVE_MACHINE_SLUGS,
  CARAMEN_DRAWING_SLUGS,
} from './sidebarConfig';
import SidebarAccordion from './SidebarAccordion';
import WaterTowerSection from './WaterTowerSection';

export default function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [openDrawings, setOpenDrawings] = useState(() => pathname.startsWith('/drawings'));
  const [openMachines, setOpenMachines] = useState(() => pathname.startsWith('/machines'));
  const [openAccessories, setOpenAccessories] = useState(() => pathname.startsWith('/phu-kien'));
  const [openThapNuoc, setOpenThapNuoc] = useState(true);
  const [openCaramen, setOpenCaramen] = useState(true);

  const query = searchQuery.trim().toLowerCase();

  const filteredDrawings = useMemo(() => {
    const list = ALL_DRAWINGS.filter((d) => !ACTIVE_DRAWING_SLUGS.has(d.slug));
    if (!query) return list;
    return list.filter(
      (d) =>
        d.name.toLowerCase().includes(query) ||
        d.filename.toLowerCase().includes(query) ||
        d.category.toLowerCase().includes(query)
    );
  }, [query]);

  const caramenDrawings = useMemo(
    () => filteredDrawings.filter((d) => CARAMEN_DRAWING_SLUGS.has(d.slug)),
    [filteredDrawings]
  );

  const otherDrawings = useMemo(
    () => filteredDrawings.filter((d) => !CARAMEN_DRAWING_SLUGS.has(d.slug)),
    [filteredDrawings]
  );

  const filteredMachines = useMemo(() => {
    const list = ALL_MACHINES.filter((m) => !ACTIVE_MACHINE_SLUGS.has(m.slug));
    if (!query) return list;
    return list.filter(
      (m) => m.name.toLowerCase().includes(query) || m.code.toLowerCase().includes(query)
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

  const showDrawings = query ? filteredDrawings.length > 0 : openDrawings;
  const showMachines = query ? filteredMachines.length > 0 : openMachines;
  const showAccessories = query ? filteredAccessories.length > 0 : openAccessories;

  return (
    <aside
      className={`bg-white border-r border-slate-200 flex flex-col h-screen select-none transition-all duration-300 z-30 flex-shrink-0 relative ${
        isCollapsed ? 'w-16' : 'w-72'
      }`}
    >
      <button
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-5 z-40 w-6 h-6 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center text-slate-400 hover:text-blue-600 hover:scale-110 hover:shadow-lg transition cursor-pointer"
        title={isCollapsed ? 'Mở rộng menu' : 'Thu gọn menu'}
      >
        {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>

      <div
        className={`h-16 border-b border-slate-200 flex items-center bg-slate-50/50 ${
          isCollapsed ? 'justify-center px-2' : 'justify-between px-4'
        }`}
      >
        <Link href="/" className="flex items-center space-x-3 overflow-hidden group" title="CAD-HST Dashboard">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 flex-shrink-0 group-hover:scale-105 transition-transform">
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
        </Link>
      </div>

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

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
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

        <WaterTowerSection
          pathname={pathname}
          isCollapsed={isCollapsed}
          isOpen={openThapNuoc}
          onToggle={() => setOpenThapNuoc(!openThapNuoc)}
        />

        <SidebarAccordion
          title="Bản Vẽ DWG"
          tooltip={`Bản Vẽ Kỹ Thuật (${ALL_DRAWINGS.length} bản vẽ DWG)`}
          icon={<FileText className="w-4 h-4 text-indigo-600 flex-shrink-0" />}
          badge={
            <span className="font-mono text-[10px] bg-indigo-50 text-indigo-700 font-bold px-1.5 py-0.2 rounded border border-indigo-200">
              {filteredDrawings.length}
            </span>
          }
          isOpen={showDrawings}
          isCollapsed={isCollapsed}
          onToggle={() => setOpenDrawings(!openDrawings)}
        >
          <div className="p-1.5 space-y-1 max-h-64 overflow-y-auto">
            {caramenDrawings.length > 0 && (
              <div className="mb-2 p-1.5 rounded-lg bg-gradient-to-b from-amber-50 to-orange-50/40 border border-amber-300 shadow-sm">
                <div
                  onClick={() => setOpenCaramen(!openCaramen)}
                  className="flex items-center justify-between px-1.5 pb-1 mb-1 border-b border-amber-200 cursor-pointer hover:bg-amber-100/50 rounded transition"
                  title="Bấm để đóng / thu nhỏ hoặc mở rộng Cụm Máng Hút Khí Caramen"
                >
                  <span className="text-[10px] font-bold text-amber-950 uppercase tracking-wide">
                    Cụm Máng Hút Khí Caramen
                  </span>
                  <div className="flex items-center space-x-1">
                    <span className="text-[9px] font-mono font-bold bg-amber-500 text-white px-1.5 py-0.2 rounded-full">
                      {caramenDrawings.length} BV
                    </span>
                    {openCaramen ? (
                      <ChevronDown className="w-3 h-3 text-amber-800" />
                    ) : (
                      <ChevronRight className="w-3 h-3 text-amber-800" />
                    )}
                  </div>
                </div>
                {openCaramen && (
                  <div className="space-y-0.5">
                    {caramenDrawings.map((dwg) => {
                      const href = `/drawings/${dwg.slug}`;
                      const isActive = pathname === href;
                      return (
                        <Link
                          key={dwg.slug}
                          href={href}
                          title={`${dwg.name} (${dwg.filename})`}
                          className={`flex items-center justify-between px-2 py-1 rounded-md text-[11px] transition ${
                            isActive
                              ? 'bg-amber-200 text-amber-950 font-bold border border-amber-300 shadow-sm'
                              : 'text-amber-950 hover:bg-amber-100/70'
                          }`}
                        >
                          <span className="truncate pr-1.5 font-medium">{dwg.name}</span>
                          <span className="text-[9px] font-mono text-amber-700 flex-shrink-0">
                            {dwg.filename.replace('.dwg', '')}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {otherDrawings.map((dwg) => {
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
        </SidebarAccordion>

        <SidebarAccordion
          title="Phụ Kiện 3D"
          tooltip={`Phụ Kiện Tiêu Chuẩn (${ALL_ACCESSORIES.length} chi tiết)`}
          icon={<Wrench className="w-4 h-4 text-emerald-600 flex-shrink-0" />}
          badge={
            <Link
              href="/phu-kien"
              onClick={(e) => e.stopPropagation()}
              className="font-mono text-[10px] bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold px-1.5 py-0.2 rounded border border-emerald-200 transition"
              title="Mở Thư Viện Lưới Phụ Kiện"
            >
              {filteredAccessories.length}
            </Link>
          }
          isOpen={showAccessories}
          isCollapsed={isCollapsed}
          onToggle={() => setOpenAccessories(!openAccessories)}
        >
          <div className="p-1.5 space-y-1">
            <Link
              href="/phu-kien"
              className={`flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                pathname === '/phu-kien'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-emerald-700 hover:bg-emerald-50 bg-emerald-50/40'
              }`}
            >
              <span>Mở Thư Viện Lưới {ALL_ACCESSORIES.length} Món</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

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
                    <span className="text-[9px] font-mono text-slate-400 flex-shrink-0">{acc.code}</span>
                  </Link>
                );
              })}

              {filteredAccessories.length === 0 && (
                <div className="text-[11px] text-slate-400 p-2 text-center">Không khớp từ khóa</div>
              )}
            </div>
          </div>
        </SidebarAccordion>

        <SidebarAccordion
          title="Cụm Máy (Assembly)"
          tooltip="Mô Hình Máy (3D Studio)"
          icon={<Box className="w-4 h-4 text-blue-600 flex-shrink-0" />}
          badge={
            <span className="font-mono text-[10px] bg-slate-100 text-slate-600 font-bold px-1.5 py-0.2 rounded border border-slate-200">
              {filteredMachines.length}
            </span>
          }
          isOpen={showMachines}
          isCollapsed={isCollapsed}
          onToggle={() => setOpenMachines(!openMachines)}
        >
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
                  <span className="text-[9px] font-mono text-slate-400 flex-shrink-0">{machine.code}</span>
                </Link>
              );
            })}

            {filteredMachines.length === 0 && (
              <div className="text-[11px] text-slate-400 p-2 text-center">Đang cập nhật module máy</div>
            )}
          </div>
        </SidebarAccordion>
      </div>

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
