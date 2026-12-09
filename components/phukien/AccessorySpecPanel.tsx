'use client';

import React from 'react';
import { AccessoryMetadata } from '@/phukien/registry';
import { Anchor, ShieldCheck, Wrench, FileCode, CheckCircle2, Layers } from 'lucide-react';

interface AccessorySpecPanelProps {
  item: AccessoryMetadata;
  currentParams: Record<string, number>;
  isDark: boolean;
}

function resolveLiveSpecValue(
  label: string,
  fallbackValue: string,
  params: Record<string, number>
): string {
  if (label.includes('thân trụ lốc')) {
    return `Ø${params.diaThan || 600} mm (cao ${params.hThan || 500} mm)`;
  }
  if (label.includes('côn giảm ly tâm')) {
    return `Thu từ Ø${params.diaThan || 600} về Ø150 mm (cao ${params.hConGiam || 400} mm)`;
  }
  if (label.includes('thùng chứa lắng bụi')) {
    return `Ø${params.diaThung || 800} mm (cao ${params.hThung || 400} mm, tole 2mm)`;
  }
  if (label.includes('chân trụ giá đỡ')) {
    return `3 trụ tròn Ø90mm cao ${params.hChan || 200} mm có thanh giằng`;
  }
  if (label.includes('thoát khí sạch')) {
    return `Cổ ống thẳng Ø200 mm (cao ${params.hCo || 100} mm)`;
  }
  return fallbackValue;
}

export default function AccessorySpecPanel({
  item,
  currentParams,
  isDark,
}: AccessorySpecPanelProps) {
  const hasParams = Boolean(item.paramDefinitions && item.paramDefinitions.length > 0);
  const totalHeight =
    (currentParams.hChan || 200) +
    (currentParams.hThung || 400) +
    (currentParams.hConTang || 100) +
    (currentParams.hConGiam || 400) +
    (currentParams.hThan || 500) +
    (currentParams.hChop || 50) +
    (currentParams.hCo || 100);

  return (
    <div
      className={`w-full lg:w-[460px] h-[50vh] lg:h-full overflow-y-auto p-6 space-y-6 flex-shrink-0 border-l shadow-2xl transition-colors duration-300 ${
        isDark
          ? 'bg-[#0b101d] border-slate-800/80 text-slate-100'
          : 'bg-white border-slate-200 text-slate-900'
      }`}
    >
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
        <h1 className="text-xl font-extrabold leading-snug">{item.name}</h1>
        <div
          className={`flex items-center space-x-2 text-xs font-medium pt-1 ${
            isDark ? 'text-slate-300' : 'text-slate-600'
          }`}
        >
          <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
          <span>{item.material}</span>
        </div>
      </div>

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
          {item.specifications.map((spec, idx) => {
            const displayVal = hasParams
              ? resolveLiveSpecValue(spec.label, spec.value, currentParams)
              : spec.value;
            return (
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
                  {displayVal}
                </span>
              </div>
            );
          })}

          {hasParams && (
            <div
              className={`flex items-center justify-between p-3 text-xs font-bold transition ${
                isDark ? 'bg-cyan-950/40 text-cyan-300' : 'bg-blue-50 text-blue-900'
              }`}
            >
              <span>Tổng Chiều Cao Toàn Cụm (Live):</span>
              <span className="font-mono text-emerald-400 font-extrabold text-sm">
                {totalHeight} mm
              </span>
            </div>
          )}
        </div>
      </div>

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
  );
}
