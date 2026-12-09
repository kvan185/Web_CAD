'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ALL_MACHINES } from '@/machines/registry';
import { Layers, Search, ArrowRight, Sparkles } from 'lucide-react';

const ACTIVE_MACHINE_SLUGS = [
  'bon-rua-khoi-d2100-san-tung',
  'bon-xu-ly-khoi-a-kuong-d2000',
  'thap-xu-ly-khoi-d1500-san-nan',
  'thap-khoi-4m-xilon-bui',
];

export default function MachinesCatalogPage() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const list = ALL_MACHINES.filter((m) => !ACTIVE_MACHINE_SLUGS.includes(m.slug));
    const q = search.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.code.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50 select-none">
      {/* Header */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center space-x-1.5 text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            <Layers className="w-3.5 h-3.5" />
            <span>Phân Hệ A - Máy & Cụm Máy Hoàn Chỉnh</span>
          </div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Danh Mục Cụm Máy 3D ({ALL_MACHINES.length})
          </h1>
          <p className="text-xs text-slate-500">
            Mô hình 3D tham số hóa độc lập theo Router URL, kiểm tra chuyển động và không gian lắp ráp
          </p>
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Lọc theo tên, mã máy..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs bg-slate-50 focus:bg-white text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 shadow-sm transition"
          />
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filtered.map((m) => (
          <Link
            key={m.slug}
            href={`/machines/${m.slug}`}
            className="group p-5 rounded-2xl bg-white border border-slate-200 hover:border-blue-500 hover:shadow-lg transition-all flex flex-col justify-between space-y-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1.5">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                    {m.code}
                  </span>
                  {m.interactive3dUrl && (
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200 flex items-center space-x-1">
                      <Sparkles className="w-2.5 h-2.5 text-amber-500" />
                      <span>3D Studio</span>
                    </span>
                  )}
                </div>
                <span className="text-[11px] font-medium text-slate-400">{m.category}</span>
              </div>
              <h3 className="font-bold text-sm text-slate-900 group-hover:text-blue-600 transition">
                {m.name}
              </h3>
              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                {m.description}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold">
              <span className="text-[11px] text-slate-400 truncate max-w-[170px] font-normal">
                {m.material}
              </span>
              <span className="text-blue-600 flex items-center space-x-1 group-hover:translate-x-1 transition">
                <span>Vào 3D Studio</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
