'use client';

import React, { useState } from 'react';
import { Layers, Scissors, CheckCircle, Info, ZoomIn, ZoomOut, RotateCcw, Box, ArrowRight } from 'lucide-react';

export default function MaterialNestingView() {
  const [zoom, setZoom] = useState<number>(1);
  const [activePart, setActivePart] = useState<'all' | 'pipe' | 'ram' | 'cone'>('all');
  const [viewStep, setViewStep] = useState<'flat' | 'roll'>('flat');

  // 1. Thông số cuộn tôn thương mại
  const coilWidth = 1255; // Khổ cuộn tôn 125.5cm = 1255mm

  // 2. Chi tiết 1: Ống Ø45cm cao 5cm dày 1.5mm
  const pipeDia = 450;
  const pipeThick = 1.5;
  const pipeHeight = 50;
  const pipeMeanDia = pipeDia - pipeThick; // 448.5mm
  const pipeFlatLength = Number((Math.PI * pipeMeanDia).toFixed(1)); // 1409.0mm
  const jointGap = 0.1; // Khe hở kỹ thuật 0.1mm
  const pipeWeightKg = Number(((pipeFlatLength / 1000) * (pipeHeight / 1000) * (pipeThick / 1000) * 7930).toFixed(3)); // ~0.838kg

  // 3. Chi tiết 2: Mặt ram la 30x3mm uốn phẳng (hở 0.1mm)
  const ramInDia = pipeDia + jointGap * 2; // 450.2mm
  const ramWidth = 30; // 30mm
  const ramThick = 3.0; // 3mm
  const ramOutDia = Number((ramInDia + ramWidth * 2).toFixed(1)); // 510.2mm
  const ramMeanDia = Number((ramInDia + ramWidth).toFixed(1)); // 480.2mm (PCD)
  const ramFlatLength = Number((Math.PI * ramMeanDia).toFixed(1)); // 1508.6mm
  const ramWeightKg = Number(((ramFlatLength / 1000) * (ramWidth / 1000) * (ramThick / 1000) * 7930).toFixed(3)); // ~1.077kg
  
  // Thông số 8 lỗ khoan Ø9mm trên mặt ram la 30
  const ramHoleCount = 8;
  const ramHoleDia = 9; // Ø9mm
  const ramHoleChordDist = Number((2 * (ramMeanDia / 2) * Math.sin(Math.PI / ramHoleCount)).toFixed(1)); // 183.8mm (khoảng cách tâm-tâm dây cung)
  const ramHoleArcPitch = Number((ramFlatLength / ramHoleCount).toFixed(1)); // 188.6mm (khoảng cách bước theo cung)
  const ramHoleEdgeOffset = Number((ramHoleArcPitch / 2).toFixed(1)); // 94.3mm (lề từ mép mối nối đến lỗ đầu tiên)
  const ramHolesFlat = Array.from({ length: ramHoleCount }, (_, i) => ({
    idx: i + 1,
    x: Number((ramHoleEdgeOffset + i * ramHoleArcPitch).toFixed(1)),
    y: ramWidth / 2, // 15mm
  }));

  // 4. Chi tiết 3: Nón côn thu Ø2100 -> Ø450, cao H = 350mm (2 Mảnh quạt)
  const coneBigDia = 2100;
  const coneSmallDia = 450;
  const coneHeight = 350;
  const deltaR = (coneBigDia - coneSmallDia) / 2; // 825mm
  const coneSlopeLen = Number(Math.sqrt(deltaR * deltaR + coneHeight * coneHeight).toFixed(1)); // 896.2mm
  const coneRout = Number((coneSlopeLen * (coneBigDia / 2) / deltaR).toFixed(1)); // 1140.6mm
  const coneRin = Number((coneRout - coneSlopeLen).toFixed(1)); // 244.4mm
  const coneHalfAngleDeg = Number(((360 * (coneBigDia / 2) / coneRout) / 2).toFixed(1)); // 165.7 độ
  const coneArcBigHalf = Number(((Math.PI * coneBigDia) / 2 - jointGap).toFixed(1)); // 3298.6mm
  const coneArcSmallHalf = Number(((Math.PI * coneSmallDia) / 2).toFixed(1)); // 706.9mm
  const coneTotalAreaM2 = Number((Math.PI * (coneBigDia / 2000 + coneSmallDia / 2000) * (coneSlopeLen / 1000)).toFixed(3)); // 3.59 m2
  const coneTotalWeightKg = Number((coneTotalAreaM2 * pipeThick * 7.93).toFixed(2)); // ~42.7 kg

  // Layout SVG
  const displayLength = 2600;
  const startX = 140;
  const startY = 100;

  return (
    <div className="relative w-full h-full flex flex-col bg-slate-900 text-white overflow-hidden select-none">
      {/* 1. Thanh Toolbar điều khiển */}
      <div className="flex-none bg-slate-800/90 border-b border-slate-700/80 px-6 py-3.5 flex items-center justify-between z-10 backdrop-blur-md">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-amber-500/20">
            <Scissors className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-sm font-extrabold tracking-tight text-slate-100 uppercase">
                Bóc Tách Phôi Vật Tư & Xếp Phôi (Nesting)
              </h2>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 font-mono">
                KHỔ CUỘN 125.5 CM • NÓN THU Ø2100
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Khai triển phôi tôn nón côn thu cạnh xiên 896.2mm xếp lọt trọn khổ cuộn 125.5cm (khe hở 0.1mm)
            </p>
          </div>
        </div>

        {/* Nút lọc chi tiết & Zoom */}
        <div className="flex items-center space-x-2">
          {/* Lọc chi tiết */}
          <div className="flex bg-slate-950/60 p-1 rounded-xl border border-slate-700/80 text-xs">
            <button
              onClick={() => setActivePart('all')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                activePart === 'all' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Tất Cả (3 Phôi)
            </button>
            <button
              onClick={() => setActivePart('cone')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                activePart === 'cone' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Nón Thu Ø2100
            </button>
            <button
              onClick={() => setActivePart('pipe')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                activePart === 'pipe' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Cổ Ống Ø450
            </button>
            <button
              onClick={() => setActivePart('ram')}
              className={`px-2.5 py-1 rounded-lg font-semibold transition ${
                activePart === 'ram' ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Mặt Ram La 30
            </button>
          </div>

          <div className="h-4 w-[1px] bg-slate-700 mx-1" />

          <button
            onClick={() => setViewStep(viewStep === 'flat' ? 'roll' : 'flat')}
            className={`flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition shadow-sm ${
              viewStep === 'roll'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold'
                : 'bg-slate-700 hover:bg-slate-600 text-slate-200 border-slate-600'
            }`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{viewStep === 'roll' ? 'Xem Trải Phẳng (2D)' : 'Xem Ghép Tròn Khít (0.1mm)'}</span>
          </button>

          <button
            onClick={() => setZoom((z) => Math.min(2.5, z + 0.2))}
            className="p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 border border-slate-600"
            title="Phóng to"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(0.6, z - 0.2))}
            className="p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 border border-slate-600"
            title="Thu nhỏ"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom(1)}
            className="text-xs px-2 py-1 rounded bg-slate-700 hover:bg-slate-600 text-slate-300 border border-slate-600 font-mono"
          >
            {Math.round(zoom * 100)}%
          </button>
        </div>
      </div>

      {/* 2. Bản vẽ tương tác 2D */}
      <div className="flex-1 relative overflow-auto p-8 flex items-center justify-center bg-[#151a21]">
        <div
          className="transition-transform duration-200 ease-out origin-center"
          style={{ transform: `scale(${zoom})` }}
        >
          {viewStep === 'flat' ? (
            /* TRẢI PHẲNG 2D TRÊN KHỔ CUỘN TÔN 125.5cm */
            <svg
              width="1100"
              height="750"
              viewBox="0 0 2800 1750"
              className="drop-shadow-2xl overflow-visible font-sans"
            >
              <defs>
                <linearGradient id="metalCoil" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#334155" />
                  <stop offset="50%" stopColor="#475569" />
                  <stop offset="100%" stopColor="#1e293b" />
                </linearGradient>

                <linearGradient id="conePattern" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#059669" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#10b981" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0.45" />
                </linearGradient>

                <linearGradient id="pipePattern" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#0284c7" stopOpacity="0.45" />
                  <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.45" />
                </linearGradient>

                <linearGradient id="ramPattern" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#d97706" stopOpacity="0.5" />
                  <stop offset="50%" stopColor="#fbbf24" stopOpacity="0.75" />
                  <stop offset="100%" stopColor="#d97706" stopOpacity="0.5" />
                </linearGradient>
              </defs>

              {/* CUỘN TÔN INOX KHỔ 1255mm */}
              <g id="coil-stock">
                <ellipse cx={startX - 15} cy={startY + coilWidth / 2} rx="40" ry={coilWidth / 2} fill="#1e293b" stroke="#64748b" strokeWidth="4" />
                <ellipse cx={startX - 30} cy={startY + coilWidth / 2} rx="20" ry={coilWidth / 2 - 40} fill="#0f172a" stroke="#475569" strokeWidth="3" />
                <rect x={startX} y={startY} width={displayLength} height={coilWidth} fill="url(#metalCoil)" stroke="#94a3b8" strokeWidth="4" rx="4" />
                <path
                  d={`M ${startX + displayLength} ${startY} q 20 150 0 300 t 0 300 t 0 300 t 0 355`}
                  fill="none"
                  stroke="#cbd5e1"
                  strokeWidth="4"
                  strokeDasharray="16,8"
                />
              </g>

              {/* CHI TIẾT 1: PHÔI TÔN ỐNG Ø450 (1409 x 50mm) */}
              {(activePart === 'all' || activePart === 'pipe') && (
                <g id="part-pipe">
                  <rect
                    x={startX + 40}
                    y={startY}
                    width={pipeFlatLength}
                    height={pipeHeight}
                    fill="url(#pipePattern)"
                    stroke="#0284c7"
                    strokeWidth="3.5"
                    strokeDasharray="12,5"
                  />
                  <text
                    x={startX + 40 + pipeFlatLength / 2}
                    y={startY + pipeHeight / 2 + 7}
                    fill="#ffffff"
                    fontSize="20"
                    fontWeight="bold"
                    textAnchor="middle"
                  >
                    PHÔI 1: CỔ ỐNG Ø450mm ({pipeFlatLength}mm × {pipeHeight}mm)
                  </text>
                </g>
              )}

              {/* CHI TIẾT 2: THANH LA 30x3mm UỐN MẶT RAM (Dài 1508.6mm) VỚI 8 LỖ KHOAN Ø9mm */}
              {(activePart === 'all' || activePart === 'ram') && (
                <g id="part-ram">
                  {/* Thân thanh la */}
                  <rect
                    x={startX + 40}
                    y={startY + pipeHeight + 20}
                    width={ramFlatLength}
                    height={ramWidth}
                    fill="url(#ramPattern)"
                    stroke="#f59e0b"
                    strokeWidth="3.5"
                    strokeDasharray="12,5"
                  />
                  {/* Đường tim lỗ chạy dọc tâm thanh la Y = 15mm */}
                  <line
                    x1={startX + 40}
                    y1={startY + pipeHeight + 20 + ramWidth / 2}
                    x2={startX + 40 + ramFlatLength}
                    y2={startY + pipeHeight + 20 + ramWidth / 2}
                    stroke="#f59e0b"
                    strokeWidth="1.5"
                    strokeDasharray="8,4"
                  />
                  {/* 8 Lỗ khoan Ø9mm */}
                  {ramHolesFlat.map((hole) => {
                    const hx = startX + 40 + hole.x;
                    const hy = startY + pipeHeight + 20 + hole.y;
                    return (
                      <g key={hole.idx}>
                        <circle
                          cx={hx}
                          cy={hy}
                          r={ramHoleDia / 2}
                          fill="#0f172a"
                          stroke="#ef4444"
                          strokeWidth="2.5"
                        />
                        {/* Dấu chữ thập tâm lỗ */}
                        <line x1={hx - 7} y1={hy} x2={hx + 7} y2={hy} stroke="#ef4444" strokeWidth="1" />
                        <line x1={hx} y1={hy - 7} x2={hx} y2={hy + 7} stroke="#ef4444" strokeWidth="1" />
                        <text
                          x={hx}
                          y={hy - 9}
                          fill="#fef08a"
                          fontSize="12"
                          fontWeight="bold"
                          textAnchor="middle"
                        >
                          L{hole.idx}
                        </text>
                      </g>
                    );
                  })}
                  <text
                    x={startX + 40 + ramFlatLength / 2}
                    y={startY + pipeHeight + 20 + ramWidth + 24}
                    fill="#fbbf24"
                    fontSize="18"
                    fontWeight="900"
                    textAnchor="middle"
                  >
                    PHÔI 2: MẶT RAM LA 30mm ({ramFlatLength}mm × {ramWidth}mm × dày {ramThick}mm • 8 LỖ Ø{ramHoleDia}mm • BƯỚC CUNG {ramHoleArcPitch}mm • LỀ {ramHoleEdgeOffset}mm)
                  </text>
                </g>
              )}

              {/* CHI TIẾT 3: PHÔI NÓN CÔN THU Ø2100 -> Ø450 (1 TẤM LIỀN - 1 ĐƯỜNG CẮT DUY NHẤT) */}
              {(activePart === 'all' || activePart === 'cone') && (
                <g id="part-cone">
                  {/* Phôi nón côn thu 1 tấm liền xếp trên bề ngang cuộn 1255mm (cạnh xiên 896.2mm) */}
                  <g transform={`translate(${startX + 40}, ${startY + pipeHeight + ramWidth + 40})`}>
                    <path
                      d={`M 0 0 
                          L ${coneSlopeLen} 0 
                          q 400 350 0 850 
                          L 0 850 
                          q 200 -425 0 -850 Z`}
                      fill="url(#conePattern)"
                      stroke="#10b981"
                      strokeWidth="4"
                      strokeDasharray="14,6"
                    />
                    <text x={coneSlopeLen / 2} y="420" fill="#ffffff" fontSize="26" fontWeight="bold" textAnchor="middle">
                      PHÔI 3: NÓN CÔN THU (1 TẤM LIỀN • CẠNH XIÊN {coneSlopeLen}mm • KHỔ LỌT CUỘN 125.5cm)
                    </text>
                    <text x={coneSlopeLen / 2} y="460" fill="#a7f3d0" fontSize="18" textAnchor="middle">
                      Cung đáy Ø2100: ~6597.2 mm • Cung đỉnh Ø450: ~1413.7 mm • Duy nhất 1 đường giáp mí hở 0.1 mm
                    </text>
                  </g>

                  {/* Kích thước đường sinh cạnh xiên nón côn 896.2mm */}
                  <g stroke="#10b981" strokeWidth="3" fill="#10b981">
                    <line
                      x1={startX + 40}
                      y1={startY + pipeHeight + ramWidth + 25}
                      x2={startX + 40 + coneSlopeLen}
                      y2={startY + pipeHeight + ramWidth + 25}
                    />
                    <polygon
                      points={`${startX + 40},${startY + pipeHeight + ramWidth + 25} ${startX + 55},${startY + pipeHeight + ramWidth + 20} ${startX + 55},${startY + pipeHeight + ramWidth + 30}`}
                    />
                    <polygon
                      points={`${startX + 40 + coneSlopeLen},${startY + pipeHeight + ramWidth + 25} ${startX + 25 + coneSlopeLen},${startY + pipeHeight + ramWidth + 20} ${startX + 25 + coneSlopeLen},${startY + pipeHeight + ramWidth + 30}`}
                    />
                    <text
                      x={startX + 40 + coneSlopeLen / 2}
                      y={startY + pipeHeight + ramWidth + 15}
                      fontSize="22"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      CẠNH XIÊN ĐƯỜNG SINH = {coneSlopeLen} mm (&lt; 1255 mm)
                    </text>
                  </g>
                </g>
              )}

              {/* KÍCH THƯỚC BỀ NGANG CUỘN TÔN 1255mm */}
              <g id="dim-coil-w" stroke="#00e5ff" strokeWidth="3" fill="#00e5ff">
                <line x1={startX - 60} y1={startY} x2={startX + 20} y2={startY} stroke="#475569" strokeWidth="2" />
                <line x1={startX - 60} y1={startY + coilWidth} x2={startX + 20} y2={startY + coilWidth} stroke="#475569" strokeWidth="2" />
                <line x1={startX - 45} y1={startY + 20} x2={startX - 45} y2={startY + coilWidth - 20} />
                <polygon points={`${startX - 45},${startY} ${startX - 52},${startY + 22} ${startX - 38},${startY + 22}`} />
                <polygon points={`${startX - 45},${startY + coilWidth} ${startX - 52},${startY + coilWidth - 22} ${startX - 38},${startY + coilWidth - 22}`} />
                <text
                  x={startX - 70}
                  y={startY + coilWidth / 2}
                  fontSize="32"
                  fontWeight="bold"
                  textAnchor="middle"
                  transform={`rotate(-90 ${startX - 70} ${startY + coilWidth / 2})`}
                >
                  BỀ NGANG CUỘN TÔN = {coilWidth} mm (125.5 cm)
                </text>
              </g>
            </svg>
          ) : (
            /* MÔ PHỎNG UỐN CONG & LẮP GHÉP TRÒN (HỞ 0.1mm) */
            <div className="flex flex-col items-center justify-center p-8 bg-slate-800/90 rounded-3xl border border-slate-700 shadow-2xl max-w-2xl">
              <div className="text-sm font-bold text-slate-300 uppercase tracking-wider mb-6 flex items-center space-x-2">
                <Box className="w-4 h-4 text-emerald-400" />
                <span>Mô phỏng cụm nón thu Ø2100 lắp khít cổ ống Ø450 (Hở 0.1mm)</span>
              </div>

              {/* Sơ đồ đồng tâm 3 tầng */}
              <div className="relative w-80 h-80 rounded-full border-4 border-emerald-500/80 flex items-center justify-center bg-slate-950 shadow-2xl">
                {/* Đáy nón lớn Ø2100mm */}
                <div className="absolute inset-0 rounded-full border-[16px] border-emerald-600/30 flex items-center justify-center">
                  <div className="absolute top-2 text-[10px] font-mono font-bold text-emerald-400">
                    ĐÁY NÓN THU Ø 2100 mm
                  </div>
                </div>

                {/* Mặt ram la 30 ngoài Ø510.2mm */}
                <div className="relative w-64 h-64 rounded-full border-4 border-amber-500/80 flex items-center justify-center bg-slate-900/60">
                  <div className="absolute top-2 text-[9px] font-mono text-amber-300">
                    MẶT RAM LA 30 (Ø 510 mm)
                  </div>

                  {/* 8 Lỗ khoan Ø9mm bố trí trên vòng PCD 480.2mm */}
                  {Array.from({ length: 8 }, (_, i) => {
                    const angleRad = ((22.5 + i * 45) * Math.PI) / 180;
                    // Bán kính tâm lỗ trong box 256x256 (tâm tại 128,128, R_PCD tương ứng = 104px)
                    const cx = 128 + 104 * Math.cos(angleRad);
                    const cy = 128 + 104 * Math.sin(angleRad);
                    return (
                      <div
                        key={i}
                        className="absolute w-3.5 h-3.5 -ml-[7px] -mt-[7px] rounded-full bg-slate-950 border-2 border-red-500 shadow-md flex items-center justify-center z-20 group"
                        style={{ left: `${cx}px`, top: `${cy}px` }}
                        title={`Lỗ ${i + 1}: Ø9mm (Góc ${(22.5 + i * 45).toFixed(1)}°)`}
                      >
                        <div className="w-1 h-1 rounded-full bg-red-400" />
                      </div>
                    );
                  })}

                  {/* Vết cắt hở 0.1mm giáp mí la */}
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-1 bg-red-500 z-20" />

                  {/* Cổ ống Ø450mm */}
                  <div className="w-40 h-40 rounded-full border-4 border-cyan-400 flex flex-col items-center justify-center bg-slate-950 shadow-inner">
                    <div className="text-sm font-black text-cyan-400">ỐNG Ø 450 mm</div>
                    <div className="text-[10px] text-slate-400">Cao 50 mm</div>
                    <div className="mt-1 px-2 py-0.5 rounded bg-emerald-950 text-[9px] font-mono font-bold text-emerald-400 border border-emerald-500/40">
                      Hở mí: 0.1 mm
                    </div>
                  </div>
                </div>

                {/* Duy nhất 1 Khe giáp mí nón côn thu tại vị trí 3 giờ (thẳng hàng cùng ống và mặt ram) */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-4 h-1 bg-red-500 z-20" />
              </div>

              <div className="mt-6 space-y-1.5 text-xs text-slate-300 bg-slate-900/70 p-4 rounded-xl border border-slate-700/80 w-full">
                <div className="flex items-center space-x-2 text-emerald-400 font-semibold">
                  <CheckCircle className="w-4 h-4 flex-shrink-0" />
                  <span>Nón côn thu là 1 tấm liền duy nhất chỉ có đúng 1 đường giáp mí khép vòng.</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-300 font-mono text-[11px]">
                  <span>• Cạnh xiên đường sinh: 896.2 mm (xếp vừa trọn khổ cuộn tôn 125.5 cm).</span>
                </div>
                <div className="flex items-center space-x-2 text-amber-300 font-mono text-[11px]">
                  <span>• Mặt ram la 30: 8 lỗ Ø9mm (PCD Ø480.2 mm, dây cung giữa 2 tâm = 183.8 mm, góc so le 22.5°).</span>
                </div>
                <div className="flex items-center space-x-2 text-red-400 font-mono text-[11px]">
                  <span>• Khe hở đường hàn giáp mí kỹ thuật: Chuẩn 0.1 mm tại duy nhất 1 đường nối thẳng hàng.</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3. BẢNG BÓC TÁCH VẬT TƯ (BOM FOOTER) */}
      <div className="flex-none bg-slate-800/95 border-t border-slate-700/90 px-6 py-4 z-10 backdrop-blur-md">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Card 1: Nón côn thu */}
          <div className="bg-slate-900/80 rounded-xl p-3 border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">Phôi 3: Nón Côn Thu Đỉnh</span>
            <div className="text-sm font-bold text-slate-100 mt-0.5">Ø2100 → Ø450 mm (H = 350mm)</div>
            <div className="text-xs font-mono text-emerald-300 mt-1">
              1 Tấm quạt liền: Cạnh xiên <span className="font-bold">{coneSlopeLen} mm</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">KL nón: ~{coneTotalWeightKg} kg (Inox 304)</div>
          </div>

          {/* Card 2: Ống cổ đỉnh */}
          <div className="bg-slate-900/80 rounded-xl p-3 border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-cyan-400 tracking-wider">Phôi 1: Cổ Ống Thoát Đỉnh</span>
            <div className="text-sm font-bold text-slate-100 mt-0.5">Ø450 mm × Cao 50 mm</div>
            <div className="text-xs font-mono text-slate-300 mt-1">
              Phôi tôn: <span className="font-bold text-cyan-400">{pipeFlatLength} × {pipeHeight} mm</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">KL ống: ~{pipeWeightKg} kg</div>
          </div>

          {/* Card 3: Mặt ram la 30 */}
          <div className="bg-slate-900/80 rounded-xl p-3 border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-amber-400 tracking-wider">Phôi 2: Mặt Ram La 30 (8 Lỗ Ø9)</span>
            <div className="text-sm font-bold text-slate-100 mt-0.5">La 30×3 mm (8 Lỗ Ø9mm)</div>
            <div className="text-xs font-mono text-slate-300 mt-1">
              Phôi: <span className="font-bold text-amber-400">{ramFlatLength} mm</span> • PCD: <span className="text-amber-300">480.2mm</span>
            </div>
            <div className="text-[11px] text-amber-300/80 mt-0.5">Dây cung: 183.8 mm • KL: ~{ramWeightKg} kg</div>
          </div>

          {/* Card 4: Tổng cụm & Cuộn tôn */}
          <div className="bg-slate-900/80 rounded-xl p-3 border border-slate-700/60">
            <span className="text-[10px] uppercase font-bold text-indigo-400 tracking-wider">Tổng Kim Loại Cụm Đỉnh</span>
            <div className="text-sm font-bold text-indigo-300 mt-0.5">
              {(coneTotalWeightKg + pipeWeightKg + ramWeightKg).toFixed(1)} kg (Inox 304)
            </div>
            <div className="text-xs text-slate-400 mt-1">
              Khổ cuộn tôn: <span className="font-mono text-slate-200">125.5 cm</span>
            </div>
            <div className="text-[11px] text-emerald-400 font-semibold mt-0.5">Toàn bộ mối ghép: Hở 0.1 mm</div>
          </div>
        </div>
      </div>
    </div>
  );
}
