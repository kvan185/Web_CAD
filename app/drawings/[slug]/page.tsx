'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { DRAWING_REGISTRY, getMasterDrawingGroup } from '@/drawings/registry';
import { getDrawingViewerUrl } from '@/drawings/viewerMap';
import SubDrawingsDock from '@/components/drawings/SubDrawingsDock';
import { ArrowLeft, Layers, Download, ChevronUp, ChevronDown } from 'lucide-react';

export default function DrawingDetailPage() {
  const params = useParams();
  const initialSlug = (params?.slug as string) || 'rang';

  const [activeSlug, setActiveSlug] = useState<string>(initialSlug);
  const [isDockOpen, setIsDockOpen] = useState<boolean>(true);

  useEffect(() => {
    if (params?.slug) {
      setActiveSlug(params.slug as string);
    }
  }, [params?.slug]);

  const group = getMasterDrawingGroup(initialSlug);
  const currentDrawing = DRAWING_REGISTRY[activeSlug] || DRAWING_REGISTRY[initialSlug];
  const parentDrawing = group ? DRAWING_REGISTRY[group.parentSlug] : null;

  const resolvedSlug = DRAWING_REGISTRY[activeSlug] ? activeSlug : initialSlug;
  const viewerSrc = getDrawingViewerUrl(resolvedSlug, currentDrawing?.filename);
  const isViewingParent = Boolean(group && activeSlug === group.parentSlug);

  return (
    <div className="w-full h-full flex flex-col bg-[#0f172a] text-slate-100 overflow-hidden select-none">
      <header className="h-14 px-4 bg-[#18202f] border-b border-slate-700/80 flex items-center justify-between flex-shrink-0 z-20 shadow-sm">
        <div className="flex items-center space-x-3 overflow-hidden">
          <Link
            href="/drawings"
            className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-600 transition flex-shrink-0"
            title="Quay lại danh mục bản vẽ"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Danh Mục</span>
          </Link>

          <div className="h-4 w-[1px] bg-slate-700 flex-shrink-0" />

          <div className="flex items-center space-x-2.5 overflow-hidden">
            {group && (
              <span
                className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border uppercase flex-shrink-0 ${
                  isViewingParent
                    ? 'bg-purple-900/60 text-purple-300 border-purple-500/50'
                    : 'bg-indigo-900/60 text-indigo-300 border-indigo-500/50'
                }`}
              >
                {isViewingParent ? 'Bản Vẽ Master' : 'Bản Vẽ Con Bóc Tách'}
              </span>
            )}
            <h1 className="text-sm font-bold text-white truncate max-w-xl" title={currentDrawing?.name}>
              {currentDrawing?.name || 'Bàn Soi Bản Vẽ Vector CAD-HST'}
            </h1>
          </div>
        </div>

        <div className="flex items-center space-x-2 flex-shrink-0 text-xs">
          {group && !isViewingParent && (
            <button
              onClick={() => setActiveSlug(group.parentSlug)}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/40 font-semibold transition cursor-pointer"
              title="Quay lại xem toàn cảnh Bản Vẽ Master lớn"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Xem Master Gốc</span>
            </button>
          )}

          {currentDrawing?.dwgUrl && (
            <a
              href={currentDrawing.dwgUrl}
              download
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-slate-600 font-semibold transition"
              title="Tải file AutoCAD .dwg"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Tải DWG</span>
            </a>
          )}

          {group && (
            <button
              onClick={() => setIsDockOpen(!isDockOpen)}
              className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition cursor-pointer ${
                isDockOpen
                  ? 'bg-indigo-600/20 text-indigo-300 border-indigo-500/50'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
              }`}
              title={isDockOpen ? 'Thu gọn thanh bản vẽ con' : 'Mở rộng thanh bản vẽ con'}
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {isDockOpen ? 'Ẩn Bản Vẽ Con' : `Hiện ${group.childSlugs.length} Bản Vẽ Con`}
              </span>
              {isDockOpen ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
            </button>
          )}
        </div>
      </header>

      <main className="flex-1 w-full relative bg-[#1c222c] overflow-hidden">
        <iframe
          key={viewerSrc}
          src={viewerSrc}
          className="w-full h-full border-0 block"
          title={currentDrawing?.name || 'CAD Viewer'}
        />
      </main>

      {group && (
        <SubDrawingsDock
          group={group}
          parentDrawing={parentDrawing}
          activeSlug={activeSlug}
          isViewingParent={isViewingParent}
          isOpen={isDockOpen}
          onToggle={setIsDockOpen}
          onSelectSlug={setActiveSlug}
        />
      )}
    </div>
  );
}
