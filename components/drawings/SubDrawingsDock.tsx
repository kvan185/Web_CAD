'use client';

import React from 'react';
import { DRAWING_REGISTRY, DrawingMetadata, MasterDrawingGroup } from '@/drawings/registry';
import { Layers, CheckCircle2, FileText, X, ChevronUp } from 'lucide-react';

interface SubDrawingsDockProps {
  group: MasterDrawingGroup;
  parentDrawing: DrawingMetadata | null;
  activeSlug: string;
  isViewingParent: boolean;
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  onSelectSlug: (slug: string) => void;
}

export default function SubDrawingsDock({
  group,
  parentDrawing,
  activeSlug,
  isViewingParent,
  isOpen,
  onToggle,
  onSelectSlug,
}: SubDrawingsDockProps) {
  if (!isOpen) {
    return (
      <button
        onClick={() => onToggle(true)}
        className="fixed bottom-4 right-6 z-30 flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xl shadow-indigo-950/80 border border-indigo-400/50 text-xs font-bold transition cursor-pointer"
        title="Mở thanh các bản vẽ con trong cụm"
      >
        <Layers className="w-4 h-4" />
        <span>
          Hiện {group.title} ({group.childSlugs.length})
        </span>
        <ChevronUp className="w-4 h-4" />
      </button>
    );
  }

  return (
    <section className="bg-[#111827] border-t border-slate-700 flex flex-col flex-shrink-0 z-20 shadow-2xl transition-all duration-200">
      <div className="px-4 py-2 bg-[#18202f] border-b border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <h3 className="text-xs font-bold text-slate-200 tracking-wide uppercase">
            {group.title}
          </h3>
          <span className="text-[10px] font-mono px-2 py-0.2 rounded bg-indigo-900/50 text-indigo-300 border border-indigo-700/50">
            1 Master + {group.childSlugs.length} Bản Vẽ Con
          </span>
        </div>
        <div className="flex items-center space-x-3">
          <p className="text-[11px] text-slate-400 hidden md:block">
            Click vào thẻ bên dưới để chuyển đổi góc soi bản vẽ tương ứng
          </p>
          <button
            onClick={() => onToggle(false)}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-medium transition cursor-pointer"
            title="Đóng / Thu nhỏ thanh này"
          >
            <X className="w-3.5 h-3.5" />
            <span>Thu nhỏ</span>
          </button>
        </div>
      </div>

      <div className="p-3 overflow-x-auto flex items-center space-x-3 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent">
        {parentDrawing && (
          <div
            onClick={() => onSelectSlug(group.parentSlug)}
            className={`flex-shrink-0 w-64 p-2.5 rounded-xl border transition-all duration-200 cursor-pointer flex space-x-3 items-center group ${
              isViewingParent
                ? 'bg-purple-950/50 border-purple-400 ring-2 ring-purple-500/40 shadow-lg shadow-purple-950/50'
                : 'bg-slate-900/70 border-slate-700/80 hover:border-purple-400/70 hover:bg-slate-800/80'
            }`}
            title="Xem bản vẽ Master toàn cảnh"
          >
            <div className="w-16 h-16 rounded-lg bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center flex-shrink-0 relative">
              {parentDrawing.previewImage ? (
                <img
                  src={parentDrawing.previewImage}
                  alt={parentDrawing.name}
                  className="w-full h-full object-contain p-1 group-hover:scale-105 transition-transform"
                />
              ) : (
                <Layers className="w-6 h-6 text-purple-400" />
              )}
              {isViewingParent && (
                <div className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-purple-400 ring-2 ring-slate-900" />
              )}
            </div>

            <div className="flex-1 overflow-hidden space-y-1">
              <div className="flex items-center space-x-1.5">
                <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-purple-900/80 text-purple-200 border border-purple-600/50">
                  MASTER LỚN
                </span>
                {isViewingParent && (
                  <span className="text-[9px] text-purple-400 font-semibold flex items-center space-x-0.5">
                    <CheckCircle2 className="w-3 h-3 inline" />
                    <span>Đang xem</span>
                  </span>
                )}
              </div>
              <h4 className="text-xs font-bold text-white truncate" title={parentDrawing.name}>
                {parentDrawing.name}
              </h4>
              <p className="text-[10px] text-slate-400 truncate">Toàn bộ tổ hợp hệ thống</p>
            </div>
          </div>
        )}

        <div className="h-12 w-[1px] bg-slate-800 flex-shrink-0" />

        {group.childSlugs.map((child, index) => {
          const childDrawing = DRAWING_REGISTRY[child.slug];
          const isSelected = activeSlug === child.slug;

          return (
            <div
              key={child.slug}
              onClick={() => onSelectSlug(child.slug)}
              className={`flex-shrink-0 w-64 p-2.5 rounded-xl border transition-all duration-200 cursor-pointer flex space-x-3 items-center group ${
                isSelected
                  ? 'bg-indigo-950/60 border-indigo-400 ring-2 ring-indigo-500/40 shadow-lg shadow-indigo-950/50'
                  : 'bg-slate-900/70 border-slate-700/80 hover:border-indigo-400/70 hover:bg-slate-800/80'
              }`}
              title={`Xem bản vẽ: ${childDrawing?.name || child.roleLabel}`}
            >
              <div className="w-16 h-16 rounded-lg bg-slate-950 border border-slate-800 overflow-hidden flex items-center justify-center flex-shrink-0 relative">
                {childDrawing?.previewImage ? (
                  <img
                    src={childDrawing.previewImage}
                    alt={childDrawing.name}
                    className="w-full h-full object-contain p-1 group-hover:scale-105 transition-transform"
                  />
                ) : (
                  <FileText className="w-6 h-6 text-indigo-400" />
                )}
                {isSelected && (
                  <div className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-indigo-400 ring-2 ring-slate-900" />
                )}
              </div>

              <div className="flex-1 overflow-hidden space-y-1">
                <div className="flex items-center space-x-1.5">
                  <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-indigo-900/80 text-indigo-200 border border-indigo-600/50 truncate">
                    {child.roleLabel.split(':')[0] || `Bản vẽ con #${index + 1}`}
                  </span>
                  {isSelected && (
                    <span className="text-[9px] text-indigo-400 font-semibold flex items-center space-x-0.5">
                      <CheckCircle2 className="w-3 h-3 inline" />
                      <span>Đang xem</span>
                    </span>
                  )}
                </div>
                <h4
                  className="text-xs font-bold text-white truncate"
                  title={childDrawing?.name || child.roleLabel}
                >
                  {childDrawing?.name || child.roleLabel}
                </h4>
                <p className="text-[10px] text-slate-400 truncate" title={child.roleLabel}>
                  {child.roleLabel}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
