'use client';

import React from 'react';
import Link from 'next/link';
import { Box, ChevronDown, ChevronRight, FileText } from 'lucide-react';
import { ACTIVE_WATER_TOWER_PAIRS, ActiveTowerPair } from './sidebarConfig';

interface WaterTowerSectionProps {
  pathname: string;
  isCollapsed: boolean;
  isOpen: boolean;
  onToggle: () => void;
}

const ACCENT_ICON_CLASS: Record<ActiveTowerPair['accentColor'], string> = {
  blue: 'text-blue-600',
  emerald: 'text-emerald-600',
  purple: 'text-purple-600',
  orange: 'text-orange-600',
};

export default function WaterTowerSection({
  pathname,
  isCollapsed,
  isOpen,
  onToggle,
}: WaterTowerSectionProps) {
  return (
    <div className="rounded-xl border border-sky-300/80 bg-gradient-to-b from-sky-50/70 to-white overflow-hidden shadow-sm">
      <div
        onClick={() => !isCollapsed && onToggle()}
        className={`p-2.5 flex items-center justify-between cursor-pointer hover:bg-sky-100/90 transition bg-sky-100/60 ${
          isCollapsed ? 'justify-center' : ''
        }`}
        title="Bấm để đóng / thu nhỏ hoặc mở rộng Cụm Tháp Nước"
      >
        <div className="flex items-center space-x-2 overflow-hidden">
          <span className="relative flex h-2 w-2 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-600" />
          </span>
          {!isCollapsed && (
            <span className="text-xs font-bold text-sky-950 truncate flex items-center space-x-1.5">
              <span>Cụm Tháp Nước</span>
              <span className="text-[9px] font-mono font-extrabold bg-sky-600 text-white px-1.5 py-0.2 rounded-full uppercase tracking-wider">
                THÁP NƯỚC
              </span>
            </span>
          )}
        </div>

        {!isCollapsed && (
          <div className="flex items-center space-x-1.5 flex-shrink-0">
            <span className="font-mono text-[10px] bg-sky-200/70 text-sky-900 font-bold px-1.5 py-0.2 rounded border border-sky-300">
              {ACTIVE_WATER_TOWER_PAIRS.length} bộ
            </span>
            {isOpen ? (
              <ChevronDown className="w-3.5 h-3.5 text-sky-700" />
            ) : (
              <ChevronRight className="w-3.5 h-3.5 text-sky-700" />
            )}
          </div>
        )}
      </div>

      {!isCollapsed && isOpen && (
        <div className="p-1.5 space-y-2 bg-white/60 border-t border-sky-100">
          {ACTIVE_WATER_TOWER_PAIRS.map((pair) => {
            const drawingHref = `/drawings/${pair.drawingSlug}`;
            const machineHref = `/machines/${pair.machineSlug}`;
            const accentClass = ACCENT_ICON_CLASS[pair.accentColor];

            return (
              <div
                key={pair.machineSlug}
                className="space-y-1 bg-amber-50/50 p-1 rounded-lg border border-amber-200/60"
              >
                <div className="px-1.5 pt-0.5 text-[9px] font-bold text-amber-800 uppercase tracking-wider">
                  {pair.title}
                </div>
                <Link
                  href={drawingHref}
                  title={pair.drawingTitle}
                  className={`flex items-center space-x-2 px-2 py-1.5 rounded-md text-xs transition ${
                    pathname === drawingHref
                      ? 'bg-amber-200 text-amber-950 font-bold border border-amber-300 shadow-sm'
                      : 'text-slate-700 hover:text-amber-950 hover:bg-white/80'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" />
                  <div className="truncate flex-1">
                    <div className="truncate font-semibold text-[11px] text-slate-800">
                      {pair.drawingLabel}
                    </div>
                    <div className="text-[9px] font-mono text-indigo-600 font-medium">
                      {pair.drawingSubtitle}
                    </div>
                  </div>
                </Link>
                <Link
                  href={machineHref}
                  title={pair.machineTitle}
                  className={`flex items-center space-x-2 px-2 py-1.5 rounded-md text-xs transition ${
                    pathname === machineHref
                      ? 'bg-amber-200 text-amber-950 font-bold border border-amber-300 shadow-sm'
                      : 'text-slate-700 hover:text-amber-950 hover:bg-white/80'
                  }`}
                >
                  <Box className={`w-3.5 h-3.5 flex-shrink-0 ${accentClass}`} />
                  <div className="truncate flex-1">
                    <div className="truncate font-semibold text-[11px] text-slate-800">
                      {pair.machineLabel}
                    </div>
                    <div className={`text-[9px] font-mono font-medium ${accentClass}`}>
                      {pair.machineSubtitle}
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
