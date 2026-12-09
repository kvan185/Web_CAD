import { AccessoryMetadata } from '../types';

export const ENCLOSURE_AND_DUCT_ACCESSORIES: Record<string, AccessoryMetadata> = {
  "mang-phoi-ca-phe": {
    "slug": "mang-phoi-ca-phe",
    "name": "Máng Phơi Cà Phê Di Động Inox 304",
    "code": "MP-CAPHE-INOX",
    "folder": "MangPhoiCaPhe",
    "category": "Cụm Chế Tạo Xưởng",
    "material": "Khung hộp Inox 304 + Lưới đột lỗ Inox 1.5mm",
    "description": "Cụm máng sàn phơi làm nguội cà phê kích thước lớn có 4 bánh xe đẩy xoay 360 độ, đáy lưới Inox thoáng khí kết hợp gom hạt tự động.",
    "modelObj": "/phukien/MangPhoiCaPhe/models/CUM_MANG_PHOI_CA_PHE_HOAN_CHINH.obj",
    "specifications": [
      {
        "label": "Kích thước sàn máng",
        "value": "1200 × 800 × 250 mm"
      },
      {
        "label": "Hệ bánh xe di chuyển",
        "value": "4 bánh xe Nylon trắng Ø80mm xoay 360°"
      },
      {
        "label": "Đáy thoát gió làm nguội",
        "value": "Tole Inox đột lỗ Ø3mm bước so le 5mm"
      },
      {
        "label": "Cửa xả hạt đáy",
        "value": "Máng dốc nghiêng có cần gạt mở nhanh"
      }
    ],
    "assemblyAnchor": {
      "type": "chassis",
      "mountingHoles": "Chân bệ độc lập di động 4 bánh",
      "fitDimension": "Đón liệu dưới cửa xả buồng rang",
      "note": "Cụm thiết bị phụ trợ tiếp nhận cà phê sau khi ra lò."
    },
    "parts": [
      {
        "url": "/phukien/MangPhoiCaPhe/models/LONG_MANG_INOX_304.obj",
        "name": "Lòng máng Inox 304",
        "color": "#f1f5f9",
        "metalness": 0.95,
        "roughness": 0.15
      },
      {
        "url": "/phukien/MangPhoiCaPhe/models/KHUNG_11_THANH_U_SAT_5x10.obj",
        "name": "Khung 11 thanh U sắt",
        "color": "#1d4ed8",
        "metalness": 0.65,
        "roughness": 0.35
      },
      {
        "url": "/phukien/MangPhoiCaPhe/models/BO_6_BANH_XE_TRANG.obj",
        "name": "Bộ 6 bánh xe Nylon trắng",
        "color": "#ffffff",
        "metalness": 0.08,
        "roughness": 0.6
      }
    ]
  },
  "mau-amiang": {
    "slug": "mau-amiang",
    "name": "Tấm Bông Amiăng Cách Nhiệt 600 × 1200 × 50",
    "code": "CN-AMIANG-50MM",
    "folder": "MauAmiang",
    "category": "Ống & Cách Nhiệt",
    "material": "Sợi gốm Ceramic Ceramic Fiber chịu nhiệt 1260°C",
    "description": "Mẫu tấm bông gốm/amiăng cách nhiệt kích thước tiêu chuẩn 600x1200mm dày 50mm (xếp chồng 2 lớp cách 5mm), lót giữa vỏ trống rang và vỏ bảo vệ ngoài.",
    "modelObj": "/phukien/MauAmiang/models/Tam_Amiang_Lop_Tren_600x1200x50mm.obj",
    "specifications": [
      {
        "label": "Kích thước tấm tiêu chuẩn",
        "value": "600 × 1200 × 50 mm"
      },
      {
        "label": "Nhiệt độ làm việc liên tục",
        "value": "1050°C (tối đa 1260°C)"
      },
      {
        "label": "Hệ số dẫn nhiệt",
        "value": "0.08 W/m.K tại 400°C"
      },
      {
        "label": "Cấu hình lắp đặt",
        "value": "2 lớp xếp so le triệt tiêu cầu nhiệt"
      }
    ],
    "assemblyAnchor": {
      "type": "surface",
      "mountingHoles": "Đinh ghim cách nhiệt Inox Ø3mm",
      "fitDimension": "Khe hở đệm khí giữa 2 vỏ trống rang",
      "note": "Chống thất thoát nhiệt và bảo đảm an toàn chống bỏng cho vỏ ngoài."
    },
    "customColor": "#e2e8f0",
    "metalness": 0.05,
    "roughness": 0.8
  },
  "moto-giam-toc-2k2": {
    "slug": "moto-giam-toc-2k2",
    "name": "Mô-Tơ Giảm Tốc Mitsubishi GM-LJB 2.2kW (1/30)",
    "code": "MT-MITSUBISHI-2K2",
    "folder": "MoToGiamTocMitsubishi2k2_DungChoMayBoi",
    "category": "Động Cơ & Truyền Động",
    "material": "Vỏ gang xám đúc + Cốt thép C45 mài bóng",
    "description": "Động cơ giảm tốc công nghiệp Mitsubishi Nhật Bản 2.2kW (3HP, 1/30) chuẩn thực tế xưởng: vỏ hộp số gang xám đúc tích hợp tai móc cẩu nâng và nút thăm dầu, bệ chân đế phẳng đặc dày 20mm (2cm) sườn đúc 12cm, cốt trục ra Ø35mm dài 90mm rãnh then 10mm, thân mô-tơ tản nhiệt kèm hộp đấu điện 380V nắp vát nghiêng.",
    "modelObj": "/phukien/MoToGiamTocMitsubishi2k2_DungChoMayBoi/models/MoToGiamToc_Mitsubishi_2k2_DungChoMayBoi.obj",
    "specifications": [
      {
        "label": "Công suất danh định",
        "value": "2.2 kW (3 HP) điện 3 pha 380V"
      },
      {
        "label": "Tỷ số truyền hộp số (Ratio)",
        "value": "i = 1/30 (~48-50 vòng/phút)"
      },
      {
        "label": "Đường kính cốt trục ra",
        "value": "Ø35.0 mm (dài 90mm, rãnh then 10mm)"
      },
      {
        "label": "Chiều cao tâm cốt ra",
        "value": "160.0 mm (tính từ mặt đế)"
      },
      {
        "label": "Bậc đế chân đúc",
        "value": "Dày 20mm (2cm), sườn đúc 12cm"
      },
      {
        "label": "Khoảng cách tim lỗ chân đế",
        "value": "190 × 165 mm (bu-lông M12)"
      },
      {
        "label": "Khối lượng động cơ",
        "value": "42 kg"
      }
    ],
    "assemblyAnchor": {
      "type": "chassis",
      "mountingHoles": "4 lỗ chân đế bắt bu lông M12 (tim 190×165mm)",
      "fitDimension": "Trục cốt Ø35mm nối khớp xích / puly",
      "note": "Lắp trên bàn trượt căng dây đai của máy trộn hoặc cánh bới."
    },
    "parts": [
      {
        "url": "/phukien/MoToGiamTocMitsubishi2k2_DungChoMayBoi/models/01_Vo_Hop_So_Chan_De.obj",
        "name": "1. Vỏ hộp số 1/30 & Bệ chân đế đúc (Gang xám Mitsubishi)",
        "color": "#64748b",
        "metalness": 0.75,
        "roughness": 0.35
      },
      {
        "url": "/phukien/MoToGiamTocMitsubishi2k2_DungChoMayBoi/models/02_Cot_Truc_Ra_Phi35.obj",
        "name": "2. Cốt trục ra Ø35mm dài 90mm rãnh then 10mm (Thép C45 mài bóng)",
        "color": "#e2e8f0",
        "metalness": 0.95,
        "roughness": 0.15
      },
      {
        "url": "/phukien/MoToGiamTocMitsubishi2k2_DungChoMayBoi/models/03_Dong_Co_Dien_2k2.obj",
        "name": "3. Thân động cơ 2.2kW (Cánh tản nhiệt + Hộp điện vát góc)",
        "color": "#475569",
        "metalness": 0.72,
        "roughness": 0.38
      }
    ],
    "customColor": "#64748b",
    "metalness": 0.75,
    "roughness": 0.35
  },
  "moto-giam-toc-3k7": {
    "slug": "moto-giam-toc-3k7",
    "name": "Mô-Tơ Giảm Tốc Chân Đế Mitsubishi 3.7kW (5HP)",
    "code": "MT-MITSUBISHI-3K7",
    "folder": "MoToGiamTocMitsubishi3k7",
    "category": "Động Cơ & Truyền Động",
    "material": "Vỏ gang xám đúc chịu rung + Cốt láp thép C45 mài bóng",
    "description": "Mô-tơ giảm tốc tải nặng Mitsubishi GM-LJB 3.7kW (5HP, 1/40 ~ 1/50) Made in Japan chuẩn thực tế: vỏ hộp số gang xám đúc tích hợp tai móc cẩu nâng, nút thăm dầu, bệ chân đế hộp phẳng đặc dày 25mm tim lỗ 220×250mm bu-lông M16, cốt trục ra Ø45mm dài 100mm rãnh then 14mm, thân mô-tơ cánh khía tản nhiệt kèm hộp đấu điện 380V nắp vát nghiêng.",
    "modelObj": "/phukien/MoToGiamTocMitsubishi3k7/MoToGiamToc_Mitsubishi_GM_LJB_3k7.obj",
    "specifications": [
      {
        "label": "Công suất động cơ",
        "value": "3.7 kW (5.0 HP) 3 pha 380V/50Hz"
      },
      {
        "label": "Đường kính trục ra",
        "value": "Ø45 mm (dài 100mm, rãnh then 14mm)"
      },
      {
        "label": "Chiều cao tâm cốt ra",
        "value": "200.0 mm (tính từ mặt đáy)"
      },
      {
        "label": "Bậc đế chân đúc",
        "value": "Dày 25mm (phẳng đặc), sườn đúc 14cm"
      },
      {
        "label": "Khoảng cách tim lỗ chân đế",
        "value": "250 × 220 mm (bu lông M16 lỗ Ø18mm)"
      },
      {
        "label": "Khối lượng cụm động cơ",
        "value": "68 kg"
      }
    ],
    "assemblyAnchor": {
      "type": "chassis",
      "mountingHoles": "4 lỗ chân bệ Ø18mm bu lông M16 (tim 250×220mm)",
      "fitDimension": "Trục cốt Ø45mm bắt nhông xích đôi 80 hoặc khớp nối",
      "note": "Động cơ chính truyền động quay buồng trống máy rang."
    },
    "parts": [
      {
        "url": "/phukien/MoToGiamTocMitsubishi3k7/models/01_Vo_Hop_So_Chan_De.obj",
        "name": "1. Vỏ hộp số & Bệ chân đế phẳng đặc dày 25mm (Gang xám Mitsubishi)",
        "color": "#64748b",
        "metalness": 0.75,
        "roughness": 0.35
      },
      {
        "url": "/phukien/MoToGiamTocMitsubishi3k7/models/02_Cot_Truc_Ra_Phi45.obj",
        "name": "2. Cốt trục ra Ø45mm dài 100mm rãnh then 14mm (Thép C45 mài bóng)",
        "color": "#e2e8f0",
        "metalness": 0.95,
        "roughness": 0.15
      },
      {
        "url": "/phukien/MoToGiamTocMitsubishi3k7/models/03_Dong_Co_Dien_3k7.obj",
        "name": "3. Thân động cơ 3.7kW (5HP) tản nhiệt & hộp điện vát góc",
        "color": "#475569",
        "metalness": 0.72,
        "roughness": 0.38
      }
    ],
    "customColor": "#64748b",
    "metalness": 0.75,
    "roughness": 0.35
  },
  "pheu-vo-hang-phi100cm": {
    "slug": "pheu-vo-hang-phi100cm",
    "name": "Cụm Phễu Côn Nạp Hạt Lớn Ø1000mm",
    "code": "PH-CON-D100",
    "folder": "PheuVoHang_Phi100cm",
    "category": "Cụm Chế Tạo Xưởng",
    "material": "Inox SUS 304 tole 2.0mm cán lượn tròn",
    "description": "Phễu côn tiếp nhận nguyên liệu đường kính miệng rộng Ø1000mm thu về cổ tròn Ø150mm kèm vành bích chịu lực, phục vụ nạp liệu liên tục từ gàu tải.",
    "modelObj": "/phukien/PheuVoHang_Phi100cm/models/Cum_Chao_Lam_Nguoi_Phi100cm_assembly.obj",
    "specifications": [
      {
        "label": "Đường kính miệng côn trên",
        "value": "Ø1000 mm (1.0 mét)"
      },
      {
        "label": "Đường kính cổ thu đáy",
        "value": "Ø150 mm"
      },
      {
        "label": "Chiều cao thân côn",
        "value": "550 mm (góc côn thoát hạt 65°)"
      },
      {
        "label": "Vành bích gia cường miệng",
        "value": "Gập mép bo tròn V15mm chống móp méo"
      }
    ],
    "assemblyAnchor": {
      "type": "surface",
      "mountingHoles": "Vành bích 8 lỗ Ø10mm tròn đều",
      "fitDimension": "Gác trên khung đỉnh buồng máy",
      "note": "Cụm nạp tiếp liệu nông sản vào máy."
    },
    "customColor": "#f1f5f9",
    "metalness": 0.95,
    "roughness": 0.15
  },
  "tay-van-xa-day-m20": {
    "slug": "tay-van-xa-day-m20",
    "name": "Cụm Tay Vặn Xả Đáy Chữ T Ren M20",
    "code": "TV-XA-DAY-M20",
    "folder": "TayVanXaDayM20",
    "category": "Bu Lông & Gá Kẹp",
    "material": "Inox 304 đặc hàn tay nắm chữ T",
    "description": "Cụm tay quay vặn xả đáy ren vuông M20 có then ngang chống trượt, thao tác nhẹ nhàng khi đóng mở nắp xả hạt ở đáy bồn trộn.",
    "modelObj": "/phukien/TayVanXaDayM20/models/Tay_Van_Xa_Day_M20_assembly.obj",
    "specifications": [
      {
        "label": "Trục ren vặn",
        "value": "Ren vuông lực M20 bước 4mm"
      },
      {
        "label": "Chiều dài tay nắm chữ T",
        "value": "220 mm (lực siết êm tay)"
      },
      {
        "label": "Đường kính tay cầm",
        "value": "Láp đặc Inox Ø16 mm bo bóng"
      },
      {
        "label": "Cữ hành trình trượt",
        "value": "80 mm"
      }
    ],
    "assemblyAnchor": {
      "type": "shaft",
      "mountingHoles": "Ngàm gông ren M20 hàn đáy máng U",
      "fitDimension": "Cánh van trượt đáy bồn trộn",
      "note": "Cụm đóng mở cơ học cửa xả bồn trộn Inox."
    },
    "customColor": "#f1f5f9",
    "metalness": 0.95,
    "roughness": 0.15
  },
  "xi-lon-loc-bui-inox": {
    "slug": "xi-lon-loc-bui-inox",
    "name": "Cụm Cyclone Lọc Lắng Bụi Inox Toàn Bộ",
    "code": "XL-CYCLONE-INOX",
    "folder": "XiLon_LocBui_Inox",
    "category": "Cụm Chế Tạo Xưởng",
    "material": "Toàn bộ Inox SUS 304 dày 1.5 - 2.5mm",
    "description": "Cụm cyclone lắng bụi ly tâm hiệu suất cao (thân trụ Ø60cm + côn giảm về Ø15cm + thùng gom bụi Ø80cm kèm cửa bảo trì 32x22cm có 2 khóa gài và bản lề Inox).",
    "modelObj": "/phukien/XiLon_LocBui_Inox/models/CUM_XI_LON_LOC_BUI_INOX_HOAN_CHINH.obj",
    "modelRotation": [-Math.PI / 2, 0, 0],
    "defaultParams": {
      "diaThung": 800,
      "diaThan": 600,
      "hChan": 200,
      "hThung": 400,
      "hConTang": 100,
      "hConGiam": 400,
      "hThan": 500,
      "hChop": 50,
      "hCo": 100
    },
    "paramDefinitions": [
      {
        "id": "diaThung",
        "label": "Đường kính Thùng gom bụi đáy (Ø1)",
        "unit": "mm",
        "min": 500,
        "max": 1400,
        "step": 10,
        "defaultValue": 800,
        "description": "Đường kính ngoài thùng gom bụi đáy và đĩa mặt bít đáy",
        "category": "Kích Thước"
      },
      {
        "id": "diaThan",
        "label": "Đường kính Thân buồng xoáy (Ø2)",
        "unit": "mm",
        "min": 350,
        "max": 1000,
        "step": 10,
        "defaultValue": 600,
        "description": "Đường kính thân trụ lốc chính buồng xoáy ly tâm",
        "category": "Kích Thước"
      },
      {
        "id": "hChan",
        "label": "Chiều cao Chân trụ đỡ",
        "unit": "mm",
        "min": 100,
        "max": 800,
        "step": 10,
        "defaultValue": 200,
        "description": "Chiều cao 3 trụ tròn Ø90 kèm thanh giằng và chân tăng đơ M12",
        "category": "Kích Thước"
      },
      {
        "id": "hThung",
        "label": "Chiều cao Thùng gom bụi đáy",
        "unit": "mm",
        "min": 200,
        "max": 800,
        "step": 10,
        "defaultValue": 400,
        "description": "Chiều cao ống thùng gom bụi đáy (chứa cửa bảo trì 32x22cm)",
        "category": "Kích Thước"
      },
      {
        "id": "hConTang",
        "label": "Chiều cao Côn tăng loe đáy",
        "unit": "mm",
        "min": 50,
        "max": 250,
        "step": 10,
        "defaultValue": 100,
        "description": "Đoạn nón loe chuyển tiếp từ Ø150mm lên thùng gom bụi",
        "category": "Kích Thước"
      },
      {
        "id": "hConGiam",
        "label": "Chiều cao Côn giảm ly tâm",
        "unit": "mm",
        "min": 200,
        "max": 800,
        "step": 10,
        "defaultValue": 400,
        "description": "Đoạn nón côn thu từ Ø thân chính về eo thắt Ø150mm",
        "category": "Kích Thước"
      },
      {
        "id": "hThan",
        "label": "Chiều cao Thân trụ chính",
        "unit": "mm",
        "min": 300,
        "max": 900,
        "step": 10,
        "defaultValue": 500,
        "description": "Chiều cao buồng trụ xoáy ly tâm tách vỏ lụa và bụi",
        "category": "Kích Thước"
      },
      {
        "id": "hChop",
        "label": "Chiều cao Chóp nón đỉnh",
        "unit": "mm",
        "min": 20,
        "max": 150,
        "step": 5,
        "defaultValue": 50,
        "description": "Chóp nón thu từ thân lốc vào cổ thoát khí",
        "category": "Kích Thước"
      },
      {
        "id": "hCo",
        "label": "Chiều cao Cổ thoát khí đỉnh",
        "unit": "mm",
        "min": 50,
        "max": 250,
        "step": 10,
        "defaultValue": 100,
        "description": "Ống thẳng thoát khí sạch lên ống gió hoặc quạt hút",
        "category": "Kích Thước"
      }
    ],
    "specifications": [
      {
        "label": "Đường kính thân trụ lốc",
        "value": "Ø600 mm (cao 500 mm)"
      },
      {
        "label": "Đoạn nón côn giảm ly tâm",
        "value": "Thu từ Ø600 về Ø150 mm (cao 400 mm)"
      },
      {
        "label": "Thùng chứa lắng bụi đáy",
        "value": "Ø800 mm (cao 400 mm, tole 2mm)"
      },
      {
        "label": "Cửa kiểm tra xả bụi",
        "value": "320 × 220 mm (kèm 2 khóa gài & 2 bản lề Inox)"
      },
      {
        "label": "Chân trụ giá đỡ 3 chân",
        "value": "3 trụ tròn Ø90mm cao 2000mm có thanh giằng"
      },
      {
        "label": "Ống thoát khí sạch đỉnh",
        "value": "Cổ ống thẳng Ø200 mm"
      }
    ],
    "assemblyAnchor": {
      "type": "flange",
      "mountingHoles": "3 bản mã chân đế 40x5mm bắt bu lông nền M12",
      "fitDimension": "Ống dẫn hút khói Ø160/Ø200 nối với quạt hút",
      "note": "Hệ thống xử lý khói bụi và vỏ lụa cà phê độc lập."
    },
    "parts": [
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/07_Co_Ong_Thang_Phi20_H10.obj",
        "name": "1. Cổ ống thoát khí đỉnh Ø20cm (Cyan)",
        "color": "#06b6d4",
        "metalness": 0.5,
        "roughness": 0.25
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/06_Chop_Giam_20_Len_60_H5.obj",
        "name": "2. Chóp nón thu đỉnh Ø60 về Ø20cm (Xanh dương)",
        "color": "#3b82f6",
        "metalness": 0.5,
        "roughness": 0.25
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/05_Than_Tru_Chinh_Phi60_H50.obj",
        "name": "3. Thân trụ buồng xoáy Ø60cm H50cm (Inox bạc sáng)",
        "color": "#f8fafc",
        "metalness": 0.6,
        "roughness": 0.22
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/04_Con_Giam_60_Ve_15_H40.obj",
        "name": "4. Nón côn giảm ly tâm Ø60 về Ø15cm (Tím violet)",
        "color": "#8b5cf6",
        "metalness": 0.5,
        "roughness": 0.25
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/08_Bo_3_Thanh_Vuong_50x50_Dat_Xeo.obj",
        "name": "5. Bộ 3 thanh hộp vuông 50×50 giằng xéo (Vàng hổ phách)",
        "color": "#f59e0b",
        "metalness": 0.55,
        "roughness": 0.25
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/03_Con_Tang_15_Len_80_H10.obj",
        "name": "6. Côn tăng đáy Ø15 lên Ø80cm (Hồng cánh sen)",
        "color": "#ec4899",
        "metalness": 0.5,
        "roughness": 0.25
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/02_Thung_Tru_Day_Phi80_H40.obj",
        "name": "7. Thùng gom bụi đáy Inox Ø80cm H40cm (Xanh biển)",
        "color": "#0284c7",
        "metalness": 0.5,
        "roughness": 0.25
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/02b_Tam_Inox_Op_Ngoai_Cua_32x22.obj",
        "name": "8. Cánh cửa Inox mổ bụng 32×22cm (Xanh ngọc Emerald)",
        "color": "#10b981",
        "metalness": 0.5,
        "roughness": 0.25
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/02c_Bo_2_Ban_Le_Inox_Cua_32x22.obj",
        "name": "9. Bộ 2 bản lề lá Inox cánh cửa (Cam đỏ)",
        "color": "#ea580c",
        "metalness": 0.6,
        "roughness": 0.22
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/02d_Bo_2_Khoa_Gai_Inox_75mm.obj",
        "name": "10. Bộ 2 khóa gài Inox 75mm ép kín cửa (Vàng gold)",
        "color": "#eab308",
        "metalness": 0.65,
        "roughness": 0.22
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/01_Mat_Bit_Day_Phi80.obj",
        "name": "11. Mặt bít tròn đáy lốc Ø80cm (Xám chì)",
        "color": "#475569",
        "metalness": 0.55,
        "roughness": 0.28
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/09_Bo_3_Tru_Tron_Day_Phi90_H200.obj",
        "name": "12. Bộ 3 chân trụ tròn Inox Ø90mm (Xanh cobalt)",
        "color": "#2563eb",
        "metalness": 0.55,
        "roughness": 0.25
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/09e_Bo_3_Thanh_La_Giang_Chan_40x5.obj",
        "name": "13. Bộ 3 thanh la Inox 40×5mm giằng tam giác (Đỏ tươi)",
        "color": "#dc2626",
        "metalness": 0.55,
        "roughness": 0.25
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/09b_Bo_3_Thanh_La_Day_Chan_40x5_Lo12_5.obj",
        "name": "14. Bộ 3 thanh la phủ bì đáy chân (Cam tươi)",
        "color": "#f97316",
        "metalness": 0.55,
        "roughness": 0.25
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/09c_Bo_3_Dai_Oc_M12_Khoa19.obj",
        "name": "15. Bộ 3 đai ốc M12 khóa 19 (Vàng óng)",
        "color": "#fbbf24",
        "metalness": 0.65,
        "roughness": 0.2
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/09d_Bo_3_Bu_Long_M12x120_Khoa19.obj",
        "name": "16. Bộ 3 bu-lông chân tăng đơ M12×120 (Bạc mạ kẽm)",
        "color": "#ffffff",
        "metalness": 0.7,
        "roughness": 0.18
      }
    ],
    "customColor": "#3b82f6",
    "metalness": 0.55,
    "roughness": 0.25
  },
  "mo-tua-mitsubishi-2k2-may-boi": {
    "slug": "mo-tua-mitsubishi-2k2-may-boi",
    "name": "Mô-Tơ Giảm Tốc Mitsubishi GM-LJB 2.2kW (Máy Bới)",
    "code": "MT-MB-2K2-GM-LJB",
    "folder": "MoToGiamTocMitsubishi2k2_DungChoMayBoi",
    "category": "Động Cơ & Truyền Động",
    "material": "Vỏ gang xám đúc + Cốt thép C45 mài bóng",
    "description": "Động cơ giảm tốc chân đế Mitsubishi GM-LJB 2.2kW (3HP, 1/30) Made in Japan chuẩn thực tế xưởng: vỏ hộp số gang xám đúc tích hợp tai móc cẩu nâng và nút thăm dầu, thân có cánh khía tản nhiệt kèm hộp đấu điện 380V nắp vát nghiêng, cốt trục ra Ø35mm có rãnh then cavet tiêu chuẩn.",
    "modelObj": "/phukien/MoToGiamTocMitsubishi2k2_DungChoMayBoi/models/MoToGiamToc_Mitsubishi_2k2_DungChoMayBoi.obj",
    "specifications": [
      {
        "label": "Model động cơ",
        "value": "Mitsubishi GM-LJB (Made in Japan)"
      },
      {
        "label": "Công suất danh định",
        "value": "2.2 kW (3 HP) 3 pha 380V - 4 cực"
      },
      {
        "label": "Tỉ số truyền (Ratio)",
        "value": "1/30 (Tốc độ ra ~48-50 RPM)"
      },
      {
        "label": "Đường kính cốt trục ra",
        "value": "Ø35.0 mm (dài 90mm, rãnh then 10mm)"
      },
      {
        "label": "Bậc đế chân đúc",
        "value": "Dày 20mm (2cm), sườn đúc 12cm"
      },
      {
        "label": "Khoảng cách tim lỗ chân đế",
        "value": "190 × 165 mm (bu-lông M12)"
      },
      {
        "label": "Chiều cao tâm cốt ra",
        "value": "160.0 mm (tính từ mặt đế)"
      }
    ],
    "assemblyAnchor": {
      "type": "chassis",
      "mountingHoles": "4 lỗ Ø14mm bắt bu-lông M12 (tim 190×165mm)",
      "fitDimension": "Bắt trên bệ sắt 45×45cm đỉnh máy bới",
      "note": "Bắt bu-lông xuống bệ sắt đỉnh máy bới, truyền động xích kéo 3 trục láp."
    },
    "parts": [
      {
        "url": "/phukien/MoToGiamTocMitsubishi2k2_DungChoMayBoi/models/01_Vo_Hop_So_Chan_De.obj",
        "name": "1. Vỏ hộp số 1/30 & Bệ chân đế đúc (Gang xám Mitsubishi)",
        "color": "#64748b",
        "metalness": 0.75,
        "roughness": 0.35
      },
      {
        "url": "/phukien/MoToGiamTocMitsubishi2k2_DungChoMayBoi/models/02_Cot_Truc_Ra_Phi35.obj",
        "name": "2. Cốt trục ra Ø35mm dài 90mm rãnh then 10mm (Thép C45 mài bóng)",
        "color": "#e2e8f0",
        "metalness": 0.95,
        "roughness": 0.15
      },
      {
        "url": "/phukien/MoToGiamTocMitsubishi2k2_DungChoMayBoi/models/03_Dong_Co_Dien_2k2.obj",
        "name": "3. Thân động cơ 2.2kW (Cánh tản nhiệt + Hộp điện vát góc)",
        "color": "#475569",
        "metalness": 0.72,
        "roughness": 0.38
      }
    ],
    "customColor": "#64748b",
    "metalness": 0.75,
    "roughness": 0.35
  },
  'truc-may-rang-gas-1500mm': {
    slug: 'truc-may-rang-gas-1500mm',
    name: 'Cột Trục Chính Máy Rang Gas 1500mm (Ø60mm)',
    code: 'TRUC-GAS-1500',
    folder: 'Cot_Truc_May_Rang_Gas_1500mm',
    category: 'Cụm Chế Tạo Xưởng',
    description:
      'Cột trục láp chính máy rang cà phê gas 120kg/mẻ dài 1500mm (1.50m) gia công chuẩn xác theo bản vẽ tay xưởng: Đầu trước Ø50mm dài 28mm taro 4 lỗ M8 sâu 20mm; thân chính Ø60mm dài 1172mm; cổ trục sau Ø60mm dài 200mm; đầu lắp khớp nối Ø55mm dài 100mm phay rãnh then 14mm sâu 5.5mm dài 70mm thông suốt mặt đầu.',
    material: 'Thép hợp kim C45 tôi cao tần',
    modelObj: '/phukien/truc-may-rang-gas-1500mm/models/Truc_May_Rang_Gas_1500mm.obj',
    specifications: [
      { label: 'Tổng chiều dài', value: '1500 mm (1.50m)' },
      { label: 'Đầu trước', value: 'Ø50mm x 28mm (4 lỗ taro M8 sâu 20mm)' },
      { label: 'Thân trục chính', value: 'Ø60mm x dài 1172mm' },
      { label: 'Cổ trục sau', value: 'Ø60mm x dài 200mm' },
      { label: 'Đầu khớp nối', value: 'Ø55mm x dài 100mm' },
      { label: 'Rãnh then cavet', value: 'Bản 14mm x sâu 5.5mm x dài 70mm thông suốt' },
      { label: 'Khối lượng gia công', value: '≈ 31.8 kg' },
    ],
    assemblyAnchor: {
      type: 'shaft',
      fitDimension: 'Đồng trục tâm trống rang Ø60mm',
      mountingHoles: '4 lỗ taro M8 mặt đầu trước',
      note: 'Gối đỡ UCP 212 / UCF 212 và khớp nối xích hộp số giảm tốc',
    },
    parts: [
      {
        url: '/phukien/truc-may-rang-gas-1500mm/models/Truc_May_Rang_Gas_1500mm.obj',
        name: 'Trục Láp C45 Tiện Bậc & Phay Rãnh Then',
        color: '#e2e8f0',
        metalness: 0.95,
        roughness: 0.15,
      },
    ],
    customColor: '#e2e8f0',
    metalness: 0.95,
    roughness: 0.15,
  },
  'cot-truc-may-rang-dien-1550mm': {
    slug: 'cot-truc-may-rang-dien-1550mm',
    name: 'Cột Trục Chính Máy Rang Điện 1550mm (Ø60mm)',
    code: 'TRUC-DIEN-1550',
    folder: 'Cot_Truc_May_Rang_Dien_1550mm',
    category: 'Cụm Chế Tạo Xưởng',
    description:
      'Cột trục láp chính máy rang cà phê điện dài 1550mm: Đầu trước Ø50mm dài 28mm taro 4 lỗ M8x20mm trên PCD Ø25mm; thân trục Ø60mm dài 1222mm; cổ trục sau Ø60mm dài 200mm; đầu lắp khớp nối Ø55mm dài 100mm phay rãnh then 14x5.5x70mm thông suốt mặt đầu.',
    material: 'Thép hợp kim C45 tôi cứng cao tần',
    modelObj: '/phukien/cot-truc-may-rang-dien-1550mm/models/Truc_May_Rang_Dien_1550mm.obj',
    specifications: [
      { label: 'Tổng chiều dài', value: '1550 mm (1.55m)' },
      { label: 'Đoạn đầu trước', value: 'Ø50mm x dài 28mm (4 lỗ M8x20mm)' },
      { label: 'Thân trục chính', value: 'Ø60mm x dài 1222mm' },
      { label: 'Cổ trục buồng sau', value: 'Ø60mm x dài 200mm' },
      { label: 'Đuôi khớp nối', value: 'Ø55mm x dài 100mm' },
      { label: 'Rãnh then cavet', value: 'Bản 14mm x sâu 5.5mm x dài 70mm' },
      { label: 'Khối lượng gia công', value: '≈ 34.2 kg' },
    ],
    assemblyAnchor: {
      type: 'shaft',
      fitDimension: 'Đồng trục tâm trống điện Ø60mm',
      mountingHoles: '4 lỗ taro M8 mặt đầu trước',
      note: 'Gối đỡ UCP 212 và khớp nối xích hộp số giảm tốc',
    },
    parts: [
      {
        url: '/phukien/cot-truc-may-rang-dien-1550mm/models/Truc_May_Rang_Dien_1550mm.obj',
        name: 'Trục Láp C45 Tiện Bậc & Phay Rãnh Then',
        color: '#e2e8f0',
        metalness: 0.95,
        roughness: 0.15,
      },
    ],
    customColor: '#e2e8f0',
    metalness: 0.95,
    roughness: 0.15,
  },
  'dien-tro-nhiet-chu-u-960mm': {
    slug: 'dien-tro-nhiet-chu-u-960mm',
    name: 'Điện Trở Nhiệt Chữ U 960mm (Gia Nhiệt Trống Điện)',
    code: 'DTN-U-960',
    folder: 'DienTroNhiet',
    category: 'Cụm Chế Tạo Xưởng',
    description:
      'Cụm điện trở nhiệt công nghiệp uốn chữ U dài 960mm: Ống vỏ Inox 304 chịu nhiệt cao, lõi bột cát cách điện MgO và mayxo nhiệt công suất lớn, 2 chân ren siết ecu M14 và đầu cực sứ cách điện ti ren M5 đấu nối thanh đồng.',
    material: 'Inox SUS 304, Bột MgO & Sứ cách điện',
    modelObj: '/phukien/dien-tro-nhiet-chu-u-960mm/models/CUM_DIEN_TRO_NHIET_CHU_U_960MM.obj',
    specifications: [
      { label: 'Chiều dài điện trở', value: '960 mm (0.96m)' },
      { label: 'Kiểu dáng', value: 'Uốn cong chữ U ôm sát thân trống' },
      { label: 'Vật liệu vỏ', value: 'Ống Inox SUS 304 chịu nhiệt' },
      { label: 'Chân ren siết', value: 'Ren M14 kèm ê-cu và long đền' },
      { label: 'Đầu cực điện', value: 'Cách điện sứ trắng hạt gạo + ti M5' },
    ],
    assemblyAnchor: {
      type: 'bolt_pattern',
      mountingHoles: '2 chân ren M14 khoảng cách tâm chuẩn xưởng',
      fitDimension: 'Gá trên thanh kẹp phíp cách điện hạ bậc',
      note: 'Đấu nối song song / tam giác nguồn 3 pha 380V',
    },
    parts: [
      {
        url: '/phukien/dien-tro-nhiet-chu-u-960mm/models/CUM_DIEN_TRO_NHIET_CHU_U_960MM.obj',
        name: 'Cụm Điện Trở Chữ U 960mm Hoàn Chỉnh',
        color: '#ea580c',
        metalness: 0.8,
        roughness: 0.25,
      },
    ],
    customColor: '#ea580c',
    metalness: 0.8,
    roughness: 0.25,
  },
};
