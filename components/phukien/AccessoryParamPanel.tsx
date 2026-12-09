'use client';

import React from 'react';
import { AccessoryParamDefinition } from '@/phukien/registry';
import { Sliders, RotateCcw } from 'lucide-react';

interface AccessoryParamPanelProps {
  paramDefinitions: AccessoryParamDefinition[];
  currentParams: Record<string, number>;
  isOpen: boolean;
  isDark: boolean;
  onToggle: (open: boolean) => void;
  onChange: (id: string, value: number) => void;
  onReset: () => void;
}

export default function AccessoryParamPanel({
  paramDefinitions,
  currentParams,
  isOpen,
  isDark,
  onToggle,
  onChange,
  onReset,
}: AccessoryParamPanelProps) {
  const diameterParams = paramDefinitions.filter((p) => p.id.startsWith('dia'));
  const heightParams = paramDefinitions.filter((p) => p.id.startsWith('h'));

  if (!isOpen) {
    return (
      <div className="absolute top-16 left-4 z-20">
        <button
          onClick={() => onToggle(true)}
          className={`flex items-center space-x-2 px-3.5 py-2 rounded-xl border shadow-lg backdrop-blur-md text-xs font-bold transition ${
            isDark
              ? 'bg-slate-900/90 border-slate-700 text-cyan-400 hover:border-cyan-500'
              : 'bg-white/90 border-slate-200 text-blue-600 hover:border-blue-500'
          }`}
        >
          <Sliders className="w-4 h-4" />
          <span>Chỉnh 2 Phi & Chiều Cao</span>
        </button>
      </div>
    );
  }

  const renderSliderGroup = (
    title: string,
    items: AccessoryParamDefinition[],
    accent: 'blue' | 'cyan',
    bordered = false
  ) => (
    <div className={bordered ? 'pt-2 border-t border-slate-700/40' : ''}>
      <div
        className={`text-[10px] font-bold uppercase tracking-wider mb-2 font-mono flex items-center justify-between ${
          accent === 'blue'
            ? isDark
              ? 'text-cyan-400'
              : 'text-blue-600'
            : isDark
            ? 'text-purple-400'
            : 'text-indigo-600'
        }`}
      >
        <span>{title}</span>
      </div>
      <div className="space-y-3">
        {items.map((p) => (
          <div key={p.id} className="space-y-1">
            <div className="flex justify-between items-center text-xs">
              <span className={`font-medium ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>
                {p.label}
              </span>
              <span
                className={`font-mono font-bold ${
                  accent === 'blue' ? 'text-emerald-400' : 'text-cyan-400'
                }`}
              >
                {currentParams[p.id] ?? p.defaultValue} {p.unit}
              </span>
            </div>
            <input
              type="range"
              min={p.min}
              max={p.max}
              step={p.step}
              value={currentParams[p.id] ?? p.defaultValue}
              onChange={(e) => onChange(p.id, Number(e.target.value))}
              className={`w-full h-1.5 bg-slate-700 rounded-lg appearance-none cursor-pointer ${
                accent === 'blue' ? 'accent-blue-500' : 'accent-cyan-500'
              }`}
            />
            <div className="flex justify-between text-[10px] text-slate-500 font-mono">
              <span>{p.min}mm</span>
              <span>{p.max}mm</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="absolute top-16 left-4 z-20 max-w-sm w-80">
      <div
        className={`p-4 rounded-2xl border shadow-2xl backdrop-blur-md transition-all duration-300 max-h-[calc(100vh-120px)] overflow-y-auto ${
          isDark
            ? 'bg-[#0b101e]/95 border-slate-700/80 text-slate-100 shadow-cyan-950/40'
            : 'bg-white/95 border-slate-200 text-slate-900 shadow-xl'
        }`}
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-700/40 mb-3">
          <div className="flex items-center space-x-2">
            <Sliders className={`w-4 h-4 ${isDark ? 'text-cyan-400' : 'text-blue-600'}`} />
            <span className="font-bold text-xs tracking-wide">Tùy Chỉnh Kích Thước</span>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={onReset}
              className={`flex items-center space-x-1 text-[11px] font-semibold px-2 py-1 rounded transition ${
                isDark
                  ? 'text-slate-400 hover:text-cyan-400 hover:bg-slate-800'
                  : 'text-slate-500 hover:text-blue-600 hover:bg-slate-100'
              }`}
              title="Khôi phục kích thước chuẩn xưởng"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Mặc định</span>
            </button>
            <button
              onClick={() => onToggle(false)}
              className={`text-xs p-1 rounded transition ${
                isDark
                  ? 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                  : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'
              }`}
              title="Thu gọn"
            >
              ✕
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {diameterParams.length > 0 &&
            renderSliderGroup('Kích Thước 2 Phi (Đường Kính)', diameterParams, 'blue')}
          {heightParams.length > 0 &&
            renderSliderGroup('Chiều Cao Các Đơn Vị (7 Đơn Vị)', heightParams, 'cyan', true)}
        </div>
      </div>
    </div>
  );
}
