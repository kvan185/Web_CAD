export interface ActiveTowerPair {
  title: string;
  drawingSlug: string;
  drawingTitle: string;
  drawingLabel: string;
  drawingSubtitle: string;
  machineSlug: string;
  machineTitle: string;
  machineLabel: string;
  machineSubtitle: string;
  accentColor: 'blue' | 'emerald' | 'purple' | 'orange';
}

export const ACTIVE_WATER_TOWER_PAIRS: ActiveTowerPair[] = [
  {
    title: '1. Cụm Bồn Ø2100 Sàn Tung Nước',
    drawingSlug: 'chi-tiet-than-bon-va-san-tung-nuoc',
    drawingTitle: 'Bản Vẽ: Chi Tiết Thân Bồn & Mặt Cắt Sàn Tung Nước Ø2100',
    drawingLabel: 'Bản Vẽ Thân Bồn & Sàn Tung',
    drawingSubtitle: 'DWG Ø2100mm đa tầng',
    machineSlug: 'bon-rua-khoi-d2100-san-tung',
    machineTitle: 'Cụm Máy: Bồn Rửa Khói Sàn Tung Nước Ø2100',
    machineLabel: '3D Bồn Rửa Khói D2100',
    machineSubtitle: '3D Sàn tung nước Ø2100',
    accentColor: 'blue',
  },
  {
    title: '2. Cụm Bồn A Kuong Ø2000',
    drawingSlug: 'than-bon-xu-ly-khoi-a-kuong',
    drawingTitle: 'Bản Vẽ: Thân Bồn Xử Lý Khói (Khung Tên A Kuong)',
    drawingLabel: 'Bản Vẽ Thân Bồn (A Kuong)',
    drawingSubtitle: 'DWG Khung tên A Kuong',
    machineSlug: 'bon-xu-ly-khoi-a-kuong-d2000',
    machineTitle: 'Cụm Máy: Bồn Xử Lý Khói A Kuong Ø2000 (P.Án 01)',
    machineLabel: '3D Bồn Khói A Kuong D2000',
    machineSubtitle: '3D 4 tầng sàn + Bơm xút',
    accentColor: 'emerald',
  },
  {
    title: '3. Cụm Tháp Ø1500 & Sàn Nan',
    drawingSlug: 'thap-xu-ly-khoi-d1500-va-san-nan-200',
    drawingTitle: 'Bản Vẽ: Tháp Xử Lý Khói Ø1500 (Cao 3728mm) & Sàn Nan Đỡ Bước 200mm',
    drawingLabel: 'Bản Vẽ Tháp Khói Ø1500',
    drawingSubtitle: 'DWG Ø1500mm H3728mm',
    machineSlug: 'thap-xu-ly-khoi-d1500-san-nan',
    machineTitle: 'Cụm Máy: Tháp Xử Lý Khói Sàn Nan Ø1500 & Cyclone',
    machineLabel: '3D Tháp Khói D1500 Sàn Nan',
    machineSubtitle: '3D Nan 200 + Cyclone 700',
    accentColor: 'purple',
  },
  {
    title: '4. Cụm Tháp Khói 4M & Xilơn',
    drawingSlug: 'thap-xu-ly-khoi-4m-va-xilon-bui',
    drawingTitle: 'Bản Vẽ: Tháp Xử Lý Khói Đứng Cao 4m & Xilơn Cyclone Bụi',
    drawingLabel: 'Bản Vẽ Tháp Khói 4M',
    drawingSubtitle: 'DWG Tháp đứng 4000mm',
    machineSlug: 'thap-khoi-4m-xilon-bui',
    machineTitle: 'Cụm Máy: Tháp Xử Lý Khói Đứng 4m & Xilơn Lắng Bụi',
    machineLabel: '3D Tháp Khói 4m & Xilơn Bụi',
    machineSubtitle: '3D Tháp đứng H=4000mm',
    accentColor: 'orange',
  },
];

export const ACTIVE_DRAWING_SLUGS = new Set(
  ACTIVE_WATER_TOWER_PAIRS.map((pair) => pair.drawingSlug)
);

export const ACTIVE_MACHINE_SLUGS = new Set(
  ACTIVE_WATER_TOWER_PAIRS.map((pair) => pair.machineSlug)
);

export const CARAMEN_DRAWING_SLUGS = new Set([
  'mang-gom-caramen-dai-hong-thuy',
  'so-do-mat-bang-he-thong-rang',
  'he-thong-hut-khoi-lo-bap-nau-duong',
  'so-do-mat-bang-cafe-thu-thao',
]);
