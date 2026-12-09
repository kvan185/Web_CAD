import { AccessoryMetadata } from '../types';

export const MECHANICAL_ACCESSORIES: Record<string, AccessoryMetadata> = {
  "ban-le-inox-58x35": {
    "slug": "ban-le-inox-58x35",
    "name": "Bản Lề Lá Inox 304 (58 × 35mm)",
    "code": "BL-INOX-58x35",
    "folder": "BanLe_Inox_58x35",
    "category": "Bu Lông & Gá Kẹp",
    "material": "Inox SUS 304 dày 1.0mm dập định hình",
    "description": "Bản lề lá Inox 304 tiêu chuẩn 58 × 35mm (5 đốt cuốn, 6 lỗ bắt vít vát chìm). Dùng cho cửa buồng rang, cửa bảo trì nắp máy.",
    "modelObj": "/phukien/BanLe_Inox_58x35/models/CUM_BAN_LE_INOX_58x35.obj",
    "modelRotation": [0, Math.PI / 2, 0],
    "specifications": [
      {
        "label": "Kích thước mở phẳng",
        "value": "58 × 35 × 1.0 mm"
      },
      {
        "label": "Đường kính chốt cốt",
        "value": "Ø3.0 mm (chốt Inox tán 2 đầu)"
      },
      {
        "label": "Số đốt bản lề",
        "value": "5 đốt (cao 11.6 mm/đốt, khe hở 0.2mm)"
      },
      {
        "label": "Quy cách lỗ vít",
        "value": "6 lỗ Ø4.0mm vát chìm Ø6.5mm góc 90°"
      },
      {
        "label": "Khoảng cách tim lỗ dọc",
        "value": "21 mm & 42 mm"
      },
      {
        "label": "Khoảng cách tim lỗ ngang",
        "value": "20 mm (lỗ biên) / 23 mm (lỗ giữa)"
      }
    ],
    "assemblyAnchor": {
      "type": "surface",
      "mountingHoles": "6 lỗ vít chìm M4",
      "fitDimension": "Bề mặt phẳng cánh cửa tole 1.0 - 2.5mm",
      "note": "Lắp đối xứng trên cánh cửa buồng máy / vỏ bảo vệ."
    },
    "parts": [
      {
        "url": "/phukien/BanLe_Inox_58x35/models/01_La_Ban_Le_Trai.obj",
        "name": "Lá bản lề trái Inox",
        "color": "#f1f5f9",
        "metalness": 0.94,
        "roughness": 0.18
      },
      {
        "url": "/phukien/BanLe_Inox_58x35/models/02_La_Ban_Le_Phai.obj",
        "name": "Lá bản lề phải Inox",
        "color": "#e2e8f0",
        "metalness": 0.94,
        "roughness": 0.18
      },
      {
        "url": "/phukien/BanLe_Inox_58x35/models/03_Chot_Pin_Ban_Le.obj",
        "name": "Chốt pin bản lề",
        "color": "#64748b",
        "metalness": 0.98,
        "roughness": 0.1
      }
    ]
  },
  "banh-xe-trang": {
    "slug": "banh-xe-trang",
    "name": "Bánh Xe Trắng Nylon Xoay 360° (D80mm)",
    "code": "BX-NYLON-D80",
    "folder": "BanhXeTrang",
    "category": "Bu Lông & Gá Kẹp",
    "material": "Bánh Nylon trắng, càng thép mạ kẽm dày 3mm",
    "description": "Cụm bánh xe chịu tải xoay 360 độ đường kính D80mm kèm đế vuông 80x80mm bắt bu lông M10/M12, lắp chân bệ máy di động.",
    "modelObj": "/phukien/BanhXeTrang/models/Cum_Banh_Xe_assembly.obj",
    "specifications": [
      {
        "label": "Đường kính bánh xe",
        "value": "Ø80 mm"
      },
      {
        "label": "Bề rộng bánh lăn",
        "value": "32 mm"
      },
      {
        "label": "Đế vuông bắt bu-lông",
        "value": "80 × 80 mm (dày 3.0 mm)"
      },
      {
        "label": "Khoảng cách tâm 4 lỗ",
        "value": "60 × 60 mm (lỗ Ø10mm)"
      },
      {
        "label": "Trục cốt bánh",
        "value": "Bulong M12 × 80 mm"
      },
      {
        "label": "Tải trọng an toàn",
        "value": "120 kg / bánh"
      }
    ],
    "assemblyAnchor": {
      "type": "chassis",
      "mountingHoles": "4 lỗ Ø10mm tâm 60x60mm",
      "fitDimension": "Mặt đáy chân bệ hộp 40x40 / U80",
      "note": "Bắt vào 4 góc chân bệ máy trộn, máng phơi cà phê."
    },
    "parts": [
      {
        "url": "/phukien/BanhXeTrang/models/Banh_Xe_Trang_Nylon.obj",
        "name": "Bánh xe Nylon trắng",
        "color": "#ffffff",
        "metalness": 0.08,
        "roughness": 0.6
      },
      {
        "url": "/phukien/BanhXeTrang/models/Vong_Dem_Bao_Ve_Xanh.obj",
        "name": "Vòng đệm bảo vệ xanh",
        "color": "#0284c7",
        "metalness": 0.3,
        "roughness": 0.3
      },
      {
        "url": "/phukien/BanhXeTrang/models/Cang_Chu_U_Hai_Thanh_La.obj",
        "name": "Càng chữ U mạ kẽm",
        "color": "#cbd5e1",
        "metalness": 0.92,
        "roughness": 0.22
      },
      {
        "url": "/phukien/BanhXeTrang/models/De_Vuong_80x80mm.obj",
        "name": "Đế vuông 80x80",
        "color": "#94a3b8",
        "metalness": 0.92,
        "roughness": 0.25
      },
      {
        "url": "/phukien/BanhXeTrang/models/Cot_Bulong_M12x80mm.obj",
        "name": "Cốt bu lông M12x80",
        "color": "#f1f5f9",
        "metalness": 0.95,
        "roughness": 0.15
      }
    ]
  },
  "bo-chinh-trong": {
    "slug": "bo-chinh-trong",
    "name": "Cơ Cấu Chỉnh Vị Trí Trục Trống Rang",
    "code": "BC-TRONG-M110",
    "folder": "BoChinhTrong",
    "category": "Cụm Chế Tạo Xưởng",
    "material": "Thép chế tạo C45 ren M110, bạc đạn 6012-2RS",
    "description": "Bộ cơ cấu ren vi chỉnh dọc trục trống rang M110x150mm kèm gối bạc đạn Ø60mm, chống kẹt hạt và căn chỉnh khe hở nhiệt buồng rang.",
    "modelObj": "/phukien/BoChinhTrong/Bo_Chinh_Trong_Assembly.obj",
    "specifications": [
      {
        "label": "Đường kính ren vi chỉnh",
        "value": "M110 bước ren kỹ thuật"
      },
      {
        "label": "Chiều cao chân bệ ren",
        "value": "150 mm"
      },
      {
        "label": "Đường kính bạc đạn đỡ",
        "value": "Bạc đạn 6012-2RS (Trục Ø60 mm)"
      },
      {
        "label": "Đai ốc lục giác tăng chỉnh",
        "value": "S125 (chìa khóa 125mm)"
      },
      {
        "label": "Mặt bích khóa chặn",
        "value": "Thép nguyên khối dày 20mm"
      }
    ],
    "assemblyAnchor": {
      "type": "shaft",
      "mountingHoles": "Bích ren M110 nối vỏ đầu trống",
      "fitDimension": "Trục láp chính Ø60mm",
      "note": "Gắn tại đầu trục trống rang để chỉnh khe hở nhiệt giữa trống trong và vỏ ngoài."
    },
    "parts": [
      {
        "url": "/phukien/BoChinhTrong/models/CT01_Chan_Be.obj",
        "name": "CT01: Chân bệ bích ren M110 H150",
        "color": "#64748b",
        "metalness": 0.85,
        "roughness": 0.35
      },
      {
        "url": "/phukien/BoChinhTrong/models/CT02_Ong_Ren.obj",
        "name": "CT02: Ống ren ngoài lục giác S125",
        "color": "#eab308",
        "metalness": 0.92,
        "roughness": 0.18
      },
      {
        "url": "/phukien/BoChinhTrong/models/CT03_Long_Den.obj",
        "name": "CT03: Long đền mỏng 5mm khóa S115",
        "color": "#ea580c",
        "metalness": 0.88,
        "roughness": 0.22
      },
      {
        "url": "/phukien/BoChinhTrong/models/CT04_Ong_Truot.obj",
        "name": "CT04: Ống trượt lót định vị Ø86 dày 3mm",
        "color": "#0284c7",
        "metalness": 0.95,
        "roughness": 0.15
      },
      {
        "url": "/phukien/BoChinhTrong/models/CT05_Bac_Dan.obj",
        "name": "CT05: Bạc đạn đỡ trục Ø60 (6012-2RS)",
        "color": "#1e293b",
        "metalness": 0.92,
        "roughness": 0.2
      },
      {
        "url": "/phukien/BoChinhTrong/models/CT06_Mat_Bit.obj",
        "name": "CT06: Mặt bít phẳng đặc kín chống bụi",
        "color": "#10b981",
        "metalness": 0.85,
        "roughness": 0.25
      }
    ],
    "customColor": "#f1f5f9",
    "metalness": 0.95,
    "roughness": 0.15
  },
  "bo-oc-m12x120-khoa19": {
    "slug": "bo-oc-m12x120-khoa19",
    "name": "Bộ Bu Lông Ren Suốt M12 × 120 (Khóa 19)",
    "code": "BL-M12x120-K19",
    "folder": "BoOc_M12x120_Khoa19",
    "category": "Bu Lông & Gá Kẹp",
    "material": "Thép mạ kẽm Grade 4.8 / 8.8 tiêu chuẩn DIN 933",
    "description": "Cụm bu lông ren suốt M12 dài 120mm chìa khóa 19 kèm đai ốc M12 và long đền phẳng chống rung. Chuyên bắt bệ chân máy và gối đỡ.",
    "modelObj": "/phukien/BoOc_M12x120_Khoa19/models/CUM_BU_LONG_DAI_OC_M12x120.obj",
    "specifications": [
      {
        "label": "Đường kính ren",
        "value": "M12 (bước ren 1.75 mm)"
      },
      {
        "label": "Chiều dài thân bu lông",
        "value": "120 mm (ren suốt)"
      },
      {
        "label": "Kích thước chìa khóa",
        "value": "Khóa 19 mm (tán & đầu bulong)"
      },
      {
        "label": "Độ dày tán đai ốc",
        "value": "10.8 mm"
      },
      {
        "label": "Long đền phẳng",
        "value": "Ø24 × Ø13 × 1.0 mm"
      }
    ],
    "assemblyAnchor": {
      "type": "bolt_pattern",
      "mountingHoles": "Lỗ khoan Ø13.0 mm",
      "fitDimension": "Xuyên qua chiều dày kẹp 60 - 100mm",
      "note": "Dùng siết chân đế motor và liên kết dầm khung bệ."
    },
    "parts": [
      {
        "url": "/phukien/BoOc_M12x120_Khoa19/models/01_Bu_Long_Ren_Suot_M12x120_Khoa19.obj",
        "name": "Bu lông M12x120 ren suốt nguyên cây",
        "color": "#e2e8f0",
        "metalness": 0.95,
        "roughness": 0.18
      },
      {
        "url": "/phukien/BoOc_M12x120_Khoa19/models/03_Long_Den_1_Dau_Mu.obj",
        "name": "Long đền 1 lót đầu mũ (Ø24 × 1.0mm)",
        "color": "#94a3b8",
        "metalness": 0.9,
        "roughness": 0.25
      },
      {
        "url": "/phukien/BoOc_M12x120_Khoa19/models/04_Long_Den_2_Dai_Oc.obj",
        "name": "Long đền 2 lót đai ốc (Ø24 × 1.0mm)",
        "color": "#94a3b8",
        "metalness": 0.9,
        "roughness": 0.25
      },
      {
        "url": "/phukien/BoOc_M12x120_Khoa19/models/02_Dai_Oc_M12_Khoa19.obj",
        "name": "Tán đai ốc M12 khóa 19 (Mạ vàng óng)",
        "color": "#f59e0b",
        "metalness": 0.92,
        "roughness": 0.18
      }
    ]
  },
  "bulong-m14-chiakhoa22": {
    "slug": "bulong-m14-chiakhoa22",
    "name": "Bộ Bu Lông M14 × 50 (Khóa 22)",
    "code": "BL-M14x50-K22",
    "folder": "BulongM14_ChiaKhoa22",
    "category": "Bu Lông & Gá Kẹp",
    "material": "Thép cường độ cao 8.8 DIN 933",
    "description": "Bu lông M14 bước 2.0mm dài 50mm chìa khóa 22mm, dùng bắt gối đỡ UCP211 và mặt bích chịu lực xoắn lớn.",
    "modelObj": "/phukien/BulongM14_ChiaKhoa22/models/Cum_Lien_Ket_Bulong_M14_assembly.obj",
    "specifications": [
      {
        "label": "Quy cách ren",
        "value": "M14 × 2.0 mm"
      },
      {
        "label": "Chiều dài bu lông",
        "value": "50 mm"
      },
      {
        "label": "Chìa khóa giác",
        "value": "Khóa 22 mm"
      },
      {
        "label": "Tiêu chuẩn",
        "value": "DIN 933 / ISO 4017"
      }
    ],
    "assemblyAnchor": {
      "type": "bolt_pattern",
      "mountingHoles": "Lỗ xẻ gối UCP211 (Ø18 x 22mm)",
      "fitDimension": "Bệ đỡ thép U80 / I100",
      "note": "Bu lông chính khóa tai gối đỡ bạc đạn UCP211."
    },
    "customColor": "#e2e8f0",
    "metalness": 0.95,
    "roughness": 0.18
  },
  "bulong-m8-lucgiacchim": {
    "slug": "bulong-m8-lucgiacchim",
    "name": "Bộ Bu Lông M8 Lục Giác Chìm (Khóa 13)",
    "code": "BL-M8-LGC",
    "folder": "BulongM8_LucGiacChim_ChiaKhoa13",
    "category": "Bu Lông & Gá Kẹp",
    "material": "Inox 304 / Thép đen 10.9",
    "description": "Bu lông M8 đầu trụ khoét lục giác chìm 6mm, chìa khóa tán 13mm kèm long đền vênh chống lỏng do rung động máy.",
    "modelObj": "/phukien/BulongM8_LucGiacChim_ChiaKhoa13/models/Cum_Lien_Ket_Bulong_M8_assembly.obj",
    "specifications": [
      {
        "label": "Đường kính ren",
        "value": "M8 (bước 1.25 mm)"
      },
      {
        "label": "Đầu lục giác chìm",
        "value": "Khóa lục giác 6 mm"
      },
      {
        "label": "Tán khóa",
        "value": "Chìa khóa 13 mm"
      },
      {
        "label": "Long đền vênh",
        "value": "DIN 127B chống tự tháo"
      }
    ],
    "assemblyAnchor": {
      "type": "bolt_pattern",
      "mountingHoles": "Lỗ ren M8 / Lỗ suốt Ø9.0mm",
      "fitDimension": "Mặt bích máy & nắp bảo dưỡng",
      "note": "Bắt nắp che bạc đạn và nẹp cánh đảo buồng trộn."
    },
    "customColor": "#e2e8f0",
    "metalness": 0.95,
    "roughness": 0.18
  },
  "cac-loai-co": {
    "slug": "cac-loai-co",
    "name": "Cụm Co 90° Ống Ø160mm (5 Đoạn)",
    "code": "CO-90-D160",
    "folder": "CacLoaiCo",
    "category": "Ống & Cách Nhiệt",
    "material": "Inox 304 tole 1.2 - 1.5mm uốn lượn",
    "description": "Co 90 độ ống Ø160mm cắt 4 đường vát (5 đoạn hàn giáp mí, bán kính uốn R16.8cm), dùng cho đường ống quạt hút khói và xilơn.",
    "modelObj": "/phukien/CacLoaiCo/models/Cum_Co_Ong_Va_Duong_Cat_Phi160.obj",
    "specifications": [
      {
        "label": "Đường kính ống",
        "value": "Ø160 mm"
      },
      {
        "label": "Góc chuyển hướng",
        "value": "90° (vuông góc)"
      },
      {
        "label": "Số đoạn cắt miter",
        "value": "5 đoạn (4 đường cắt góc)"
      },
      {
        "label": "Bán kính tâm uốn R",
        "value": "168 mm"
      }
    ],
    "assemblyAnchor": {
      "type": "flange",
      "mountingHoles": "Mép hàn giáp mí TIG 0.1mm",
      "fitDimension": "Cổ xả quạt hút & ống hút xilơn Ø160",
      "note": "Hàn nối với đường ống thoát khói lò rang cà phê."
    },
    "customColor": "#f1f5f9",
    "metalness": 0.95,
    "roughness": 0.15
  },
  "cay-lap-ren-phi20": {
    "slug": "cay-lap-ren-phi20",
    "name": "Cây Láp Ren M20 × 1000mm",
    "code": "TY-REN-M20x1000",
    "folder": "CayLapRenPhi20",
    "category": "Bu Lông & Gá Kẹp",
    "material": "Thép SS400 ren suốt chuẩn DIN 975",
    "description": "Cây ty ren suốt M20 dài 1000mm kèm 2 tán vặn tăng đơ, ứng dụng giằng chéo khung bệ máy hoặc làm cữ kéo căng dây curoa.",
    "modelObj": "/phukien/CayLapRenPhi20/models/Cum_Lap_Ghep_Lap_Ren_Va_Con_Tan_M20.obj",
    "specifications": [
      {
        "label": "Đường kính ren",
        "value": "M20 (bước ren 2.5 mm)"
      },
      {
        "label": "Chiều dài",
        "value": "1000 mm (1.0 mét)"
      },
      {
        "label": "Chìa khóa tán",
        "value": "Khóa 30 mm (đai ốc M20)"
      }
    ],
    "assemblyAnchor": {
      "type": "shaft",
      "mountingHoles": "Lỗ xuyên khung Ø22mm",
      "fitDimension": "Khoảng giằng 200 - 950mm",
      "note": "Tăng đơ kéo bệ motor chỉnh độ căng dây đai."
    },
    "customColor": "#f1f5f9",
    "metalness": 0.95,
    "roughness": 0.15
  },
  "chao-troi-cao-hang": {
    "slug": "chao-troi-cao-hang",
    "name": "Cụm Chảo Trồi Cào Hàng (Ø80cm - H65cm)",
    "code": "CT-CAO-D80",
    "folder": "ChaoTroi_DungDeCaoHangLenCao",
    "category": "Cụm Chế Tạo Xưởng",
    "material": "Inox 304 dày 2.0mm dập lượn đáy tròn",
    "description": "Chảo trồi thu gom hàng đường kính Ø80cm cao 65cm, mặt lòng máng sâu chống tràn hạt nông sản khi cào đẩy lên cao.",
    "modelObj": "/phukien/ChaoTroi_DungDeCaoHangLenCao/models/CUM_CHAO_TROI_PHI80CM_H65CM.obj",
    "specifications": [
      {
        "label": "Đường kính miệng trên",
        "value": "Ø800 mm"
      },
      {
        "label": "Chiều cao tổng thể",
        "value": "650 mm"
      },
      {
        "label": "Bán kính lượn đáy",
        "value": "R400 mm bo tròn"
      },
      {
        "label": "Độ dày tole Inox",
        "value": "2.0 mm (chống mài mòn)"
      }
    ],
    "assemblyAnchor": {
      "type": "chassis",
      "mountingHoles": "Vành bích bọc viền Ø850mm bắt bulong M10",
      "fitDimension": "Chân bệ đón liệu đáy máy rang",
      "note": "Đặt dưới cửa xả buồng rang để cào tải cà phê chín."
    },
    "customColor": "#f1f5f9",
    "metalness": 0.95,
    "roughness": 0.15
  },
};
