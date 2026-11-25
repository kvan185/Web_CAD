'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ALL_ACCESSORIES, ACCESSORY_CATEGORIES } from '@/phukien/registry';
import { useThemeMode } from '@/lib/useTheme';
import {
  Box,
  Search,
  Wrench,
  Layers,
  ArrowRight,
  ShieldCheck,
  Anchor,
  Moon,
  Sun,
  Sparkles,
} from 'lucide-react';

export default function PhuKienGalleryPage() {
  const [theme, setTheme] = useThemeMode();
  const [selectedCategory, setSelectedCategory] = useState<string>('Tất Cả');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const isDark = theme === 'dark';

  const filteredItems = useMemo(() => {
    return ALL_ACCESSORIES.filter((item) => {
      const matchCat = selectedCategory === 'Tất Cả' || item.category === selectedCategory;
      const matchSearch =
        searchQuery.trim() === '' ||
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.material.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div
      className={`flex-1 overflow-y-auto p-8 space-y-6 transition-colors duration-300 ${
        isDark ? 'bg-[#080c16] text-slate-100' : 'bg-slate-50 text-slate-900'
      }`}
    >
      {/* Header Banner */}
      <div
        className={`relative overflow-hidden rounded-2xl p-8 border shadow-lg transition-all ${
          isDark
            ? 'bg-gradient-to-r from-[#0f172a] via-[#111e38] to-[#0a0f1d] border-slate-800 text-white shadow-cyan-950/20'
            : 'bg-gradient-to-r from-blue-700 via-indigo-700 to-slate-900 text-white border-blue-600 shadow-md'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <div
              className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-mono font-medium border ${
                isDark
                  ? 'bg-cyan-950/70 border-cyan-800/80 text-cyan-300'
                  : 'bg-white/10 border-white/20 text-blue-200'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span>Mảng 3B • Thư Viện Vật Tư & Phụ Kiện Tiêu Chuẩn Chuẩn Xưởng</span>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Thư Viện 25 Phụ Kiện & Chi Tiết Cơ Khí
            </h1>
            <p className={`text-sm leading-relaxed ${isDark ? 'text-slate-300' : 'text-slate-200'}`}>
              Linh kiện gối đỡ, mô-tơ giảm tốc, bu-lông đai ốc, cụm xilơn và máng inox chuẩn xưởng.
              Tích hợp hiển thị 3D thời gian thực và sẵn sàng lắp ráp vào các cụm máy.
            </p>
          </div>

          {/* Theme Switcher Toggle (CAD Dark vs Industrial Clean) */}
          <div className="flex-shrink-0 self-start md:self-center">
            <div
              className={`flex items-center p-1 rounded-xl border backdrop-blur-md ${
                isDark ? 'bg-slate-900/80 border-slate-700' : 'bg-white/20 border-white/30'
              }`}
            >
              <button
                onClick={() => setTheme('dark')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  isDark
                    ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30'
                    : 'text-white/80 hover:text-white'
                }`}
                title="Giao diện Dark Mode CAD kỹ thuật"
              >
                <Moon className="w-3.5 h-3.5" />
                <span>CAD Dark</span>
              </button>
              <button
                onClick={() => setTheme('light')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  !isDark
                    ? 'bg-white text-blue-900 shadow-md'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                title="Giao diện Industrial Clean sáng xưởng"
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Industrial</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div
        className={`flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 rounded-xl border transition-colors ${
          isDark
            ? 'bg-[#0f172a] border-slate-800 shadow-sm'
            : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        {/* Category Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('Tất Cả')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
              selectedCategory === 'Tất Cả'
                ? isDark
                  ? 'bg-cyan-500 text-slate-950 shadow-sm font-bold'
                  : 'bg-blue-600 text-white shadow-sm'
                : isDark
                ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            Tất Cả ({ALL_ACCESSORIES.length})
          </button>
          {ACCESSORY_CATEGORIES.map((cat) => {
            const count = ALL_ACCESSORIES.filter((i) => i.category === cat).length;
            const isCatActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                  isCatActive
                    ? isDark
                      ? 'bg-cyan-500 text-slate-950 shadow-sm font-bold'
                      : 'bg-blue-600 text-white shadow-sm'
                    : isDark
                    ? 'bg-slate-800 hover:bg-slate-700 text-slate-300'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72 flex-shrink-0">
          <Search className={`w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
          <input
            type="text"
            placeholder="Tìm theo tên, mã hiệu..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-9 pr-3 py-1.5 rounded-lg border text-xs transition focus:outline-none focus:ring-1 ${
              isDark
                ? 'bg-slate-900 border-slate-700 text-slate-200 placeholder-slate-500 focus:ring-cyan-500 focus:border-cyan-500'
                : 'bg-white border-slate-200 text-slate-800 placeholder-slate-400 focus:ring-blue-500 focus:border-blue-500'
            }`}
          />
        </div>
      </div>

      {/* Grid of 25 Accessories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredItems.map((item) => (
          <Link
            key={item.slug}
            href={`/phu-kien/${item.slug}`}
            className={`group p-5 rounded-2xl border transition-all flex flex-col justify-between space-y-4 ${
              isDark
                ? 'bg-[#0f172a] border-slate-800 hover:border-cyan-500/70 hover:shadow-xl hover:shadow-cyan-950/30'
                : 'bg-white border-slate-200 hover:border-blue-400 hover:shadow-md'
            }`}
          >
            <div className="space-y-3">
              {/* Header Badges */}
              <div className="flex items-center justify-between">
                <span
                  className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                    isDark
                      ? 'bg-cyan-950/80 text-cyan-400 border-cyan-800/80'
                      : 'bg-blue-50 text-blue-700 border-blue-200'
                  }`}
                >
                  {item.code}
                </span>
                <span className={`text-[11px] font-medium ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                  {item.category}
                </span>
              </div>

              {/* Title */}
              <h3
                className={`text-base font-bold transition leading-snug ${
                  isDark
                    ? 'text-slate-100 group-hover:text-cyan-400'
                    : 'text-slate-900 group-hover:text-blue-600'
                }`}
              >
                {item.name}
              </h3>

              {/* Material */}
              <div
                className={`text-xs font-medium flex items-center space-x-1.5 ${
                  isDark ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                <span className="truncate">{item.material}</span>
              </div>

              {/* Description */}
              <p
                className={`text-xs line-clamp-2 leading-relaxed ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              >
                {item.description}
              </p>

              {/* Specs Chips */}
              <div className={`space-y-1 pt-1 border-t ${isDark ? 'border-slate-800' : 'border-slate-100'}`}>
                {item.specifications.slice(0, 3).map((spec, idx) => (
                  <div key={idx} className="flex justify-between text-[11px]">
                    <span className={isDark ? 'text-slate-500' : 'text-slate-400'}>{spec.label}:</span>
                    <span
                      className={`font-semibold font-mono ${
                        isDark ? 'text-cyan-300' : 'text-slate-700'
                      }`}
                    >
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Assembly Info */}
            <div
              className={`pt-3 border-t flex items-center justify-between text-xs ${
                isDark ? 'border-slate-800 text-slate-400' : 'border-slate-100 text-slate-600'
              }`}
            >
              <div
                className={`flex items-center space-x-1.5 font-medium text-[11px] ${
                  isDark ? 'text-indigo-400' : 'text-indigo-600'
                }`}
              >
                <Anchor className="w-3.5 h-3.5" />
                <span className="capitalize">Gá: {item.assemblyAnchor.type}</span>
              </div>
              <span
                className={`inline-flex items-center space-x-1 font-semibold group-hover:translate-x-0.5 transition ${
                  isDark ? 'text-cyan-400' : 'text-blue-600'
                }`}
              >
                <span>Xem 3D</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div
          className={`p-12 text-center rounded-2xl border border-dashed space-y-2 ${
            isDark
              ? 'bg-[#0f172a] border-slate-800 text-slate-400'
              : 'bg-white border-slate-200 text-slate-700'
          }`}
        >
          <p className="text-sm font-semibold">Không tìm thấy phụ kiện nào phù hợp</p>
          <p className="text-xs text-slate-500">Vui lòng thử từ khóa khác hoặc xóa bộ lọc danh mục.</p>
        </div>
      )}
    </div>
  );
}
