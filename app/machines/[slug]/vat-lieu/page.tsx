'use client';

import React from 'react';
import { useParams, notFound } from 'next/navigation';
import Link from 'next/link';
import { MACHINE_REGISTRY } from '@/machines/registry';
import { ArrowLeft, Box } from 'lucide-react';
import MaterialNestingView from '@/machines/bon-rua-khoi-d2100-san-tung/MaterialNestingView';

export default function MachineMaterialPage() {
  const params = useParams();
  const slug = params?.slug as string;
  const machine = MACHINE_REGISTRY[slug];

  if (!machine) {
    notFound();
  }

  return (
    <div className="relative w-full h-screen flex flex-col bg-slate-900">
      {/* Top Bar with Return link */}
      <div className="absolute top-4 left-4 z-30">
        <Link
          href={`/machines/${slug}`}
          className="flex items-center space-x-2 bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 px-3 py-1.5 rounded-xl shadow-lg text-xs font-semibold backdrop-blur-md transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Về Mô Hình 3D</span>
        </Link>
      </div>

      <div className="flex-1 w-full h-full">
        {slug === 'bon-rua-khoi-d2100-san-tung' ? (
          <MaterialNestingView />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 text-sm">
            <Box className="w-8 h-8 mb-2 opacity-50" />
            <span>Chưa có dữ liệu xếp phôi cho dòng máy này.</span>
          </div>
        )}
      </div>
    </div>
  );
}
