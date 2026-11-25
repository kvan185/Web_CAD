export interface Specification {
  label: string;
  value: string;
  note?: string;
}

export interface AssemblyAnchor {
  type: 'shaft' | 'surface' | 'bolt_pattern' | 'flange' | 'chassis';
  mountingHoles?: string;
  fitDimension?: string;
  note?: string;
}

export interface ModelPart {
  url: string;
  name: string;
  color: string;
  metalness: number;
  roughness: number;
}

export interface AccessoryMetadata {
  slug: string;
  name: string;
  code: string;
  folder: string;
  category: 'Gối Đỡ & Bạc Đạn' | 'Động Cơ & Truyền Động' | 'Bu Lông & Gá Kẹp' | 'Cụm Chế Tạo Xưởng' | 'Ống & Cách Nhiệt';
  material: string;
  description: string;
  modelObj: string;
  specifications: Specification[];
  assemblyAnchor: AssemblyAnchor;
  parts?: ModelPart[];
  customColor?: string;
  metalness?: number;
  roughness?: number;
}

export const ACCESSORY_REGISTRY: Record<string, AccessoryMetadata> = {
  "ban-le-inox-58x35": {
    "slug": "ban-le-inox-58x35",
    "name": "Bản Lề Lá Inox 304 (58 × 35mm)",
    "code": "BL-INOX-58x35",
    "folder": "BanLe_Inox_58x35",
    "category": "Bu Lông & Gá Kẹp",
    "material": "Inox SUS 304 dày 1.0mm dập định hình",
    "description": "Bản lề lá Inox 304 tiêu chuẩn 58 × 35mm (5 đốt cuốn, 6 lỗ bắt vít vát chìm). Dùng cho cửa buồng rang, cửa bảo trì nắp máy.",
    "modelObj": "/phukien/BanLe_Inox_58x35/models/CUM_BAN_LE_INOX_58x35.obj",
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
        "name": "Bu lông M12x120 ren suốt",
        "color": "#e2e8f0",
        "metalness": 0.95,
        "roughness": 0.18
      },
      {
        "url": "/phukien/BoOc_M12x120_Khoa19/models/02_Dai_Oc_M12_Khoa19.obj",
        "name": "Tán đai ốc khóa 19 mạ vàng",
        "color": "#f59e0b",
        "metalness": 0.9,
        "roughness": 0.2
      },
      {
        "url": "/phukien/BoOc_M12x120_Khoa19/models/03_Long_Den_M12_Day1mm.obj",
        "name": "Long đền phẳng thép",
        "color": "#475569",
        "metalness": 0.85,
        "roughness": 0.3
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
  "dai-oc-luc-giac-m20": {
    "slug": "dai-oc-luc-giac-m20",
    "name": "Cụm Bu Lông & Tán Xả Đáy M20",
    "code": "OC-XA-DAY-M20",
    "folder": "DaiOcLuciGacM20",
    "category": "Bu Lông & Gá Kẹp",
    "material": "Inox 304 gia công tiện ren chính xác",
    "description": "Cụm bu lông và con tán cỡ lớn M20 chìa khóa 30mm kết hợp trục ren khóa cửa van xả đáy buồng bồn.",
    "modelObj": "/phukien/DaiOcLuciGacM20/models/Cum_Bulong_Va_Tan_Xa_Day_assembly.obj",
    "specifications": [
      {
        "label": "Kích cỡ ren",
        "value": "M20 (bước ren 2.5 mm)"
      },
      {
        "label": "Bề rộng chìa khóa",
        "value": "30 mm"
      },
      {
        "label": "Chiều dày đai ốc",
        "value": "16 mm"
      }
    ],
    "assemblyAnchor": {
      "type": "shaft",
      "mountingHoles": "Lỗ ren cửa van M20",
      "fitDimension": "Trục ren tay khóa cửa xả",
      "note": "Khóa chặt cánh cửa van xả đáy bồn trộn."
    },
    "customColor": "#e2e8f0",
    "metalness": 0.95,
    "roughness": 0.18
  },
  "de-do-goi-ucp211": {
    "slug": "de-do-goi-ucp211",
    "name": "Đế Đỡ Gối UCP211 (Thép U80 × 40)",
    "code": "DE-UCP211-U80",
    "folder": "DeDoGoiUCP211",
    "category": "Gối Đỡ & Bạc Đạn",
    "material": "Thép hình U80 × 40 × 4mm hàn gân tăng cứng",
    "description": "Đế gá gối đỡ bạc đạn gia công từ thép chữ U tiêu chuẩn 80x40mm khoét rãnh trượt bắt bulong M14, giúp căn chỉnh cao độ tâm trục.",
    "modelObj": "/phukien/DeDoGoiUCP211/DeDoGoi_UCP211.obj",
    "specifications": [
      {
        "label": "Quy cách thép hình",
        "value": "U80 × 40 × 4 mm"
      },
      {
        "label": "Chiều dài đế",
        "value": "260 mm"
      },
      {
        "label": "Khoảng cách 2 rãnh bu lông",
        "value": "190 mm (chuẩn gối UCP211)"
      },
      {
        "label": "Kích thước rãnh tăng chỉnh",
        "value": "16 × 35 mm (cho phép trượt 20mm)"
      }
    ],
    "assemblyAnchor": {
      "type": "chassis",
      "mountingHoles": "2 rãnh bu lông M14 tâm 190mm",
      "fitDimension": "Chân gối UCP211 mặt đáy phẳng",
      "note": "Hàn trực tiếp lên dầm bệ chính đỡ 2 đầu trục máy."
    },
    "customColor": "#15803d",
    "metalness": 0.75,
    "roughness": 0.35
  },
  "duong-cat-ong-phi16": {
    "slug": "duong-cat-ong-phi16",
    "name": "Dưỡng Cắt Miter Ống Ø160mm",
    "code": "DC-MITER-D160",
    "folder": "DuongCatOng_Phi16",
    "category": "Ống & Cách Nhiệt",
    "material": "Tấm tole kẽm 1.0mm khắc laser vạch dưỡng",
    "description": "Bộ dưỡng cắt miter gập cuốn tôn làm cữ vát góc chuẩn cho ống gió Ø160mm, tạo đường cắt giáp mí hàn TIG không để lại khe hở.",
    "modelObj": "/phukien/DuongCatOng_Phi16/models/Cum_Co_Ong_Va_Duong_Cat_Phi160.obj",
    "specifications": [
      {
        "label": "Áp dụng cho ống",
        "value": "Ø160 mm (chu vi 502.6 mm)"
      },
      {
        "label": "Góc cắt dưỡng vát",
        "value": "11.25° và 22.5°"
      },
      {
        "label": "Độ chính xác vạch khắc",
        "value": "±0.2 mm laser"
      }
    ],
    "assemblyAnchor": {
      "type": "surface",
      "mountingHoles": "Cuộn tròn ôm thân ống Ø160",
      "fitDimension": "Bề mặt ngoài ống gió tròn",
      "note": "Dụng cụ dưỡng gá xưởng phục vụ gia công co ống khói."
    },
    "customColor": "#f1f5f9",
    "metalness": 0.95,
    "roughness": 0.15
  },
  "duong-cat-ong-phi40": {
    "slug": "duong-cat-ong-phi40",
    "name": "Dưỡng Cắt Co Ống Ø400mm",
    "code": "DC-CO-D400",
    "folder": "DuongCatOng_Phi40",
    "category": "Ống & Cách Nhiệt",
    "material": "Inox 304 tole 1.5mm",
    "description": "Bộ mẫu dưỡng cắt và phôi tôn đột 4 của co ống công nghiệp cỡ lớn Ø400mm, dùng cho xilơn lọc bụi và ống khói công suất lớn.",
    "modelObj": "/phukien/DuongCatOng_Phi40/models/P40_Tam_Co_Dot_4.obj",
    "specifications": [
      {
        "label": "Đường kính ống áp dụng",
        "value": "Ø400 mm (chu vi 1256.6 mm)"
      },
      {
        "label": "Số đốt phân đoạn",
        "value": "Đốt 4 trong cụm co 90°"
      },
      {
        "label": "Độ dày vật liệu",
        "value": "1.5 mm Inox SUS 304"
      }
    ],
    "assemblyAnchor": {
      "type": "flange",
      "mountingHoles": "Mép hàn giáp mí seam 0.1mm",
      "fitDimension": "Ống dẫn khí cyclone Ø400mm",
      "note": "Hàn ghép đốt ống gió áp lực cao."
    },
    "customColor": "#f1f5f9",
    "metalness": 0.95,
    "roughness": 0.15
  },
  "goi-do-bac-dan-f210": {
    "slug": "goi-do-bac-dan-f210",
    "name": "Gối Đỡ Bạc Đạn Mặt Bích Vuông UCF 210",
    "code": "GD-UCF-210",
    "folder": "GoiDoBacDanF210",
    "category": "Gối Đỡ & Bạc Đạn",
    "material": "Vỏ gang xám đúc FC200 + Vòng bi UC210 thép GCr15",
    "description": "Cụm gối đỡ mặt bích vuông 4 lỗ bắt bu-lông UCF 210 (vỏ F210 + bạc đạn UC210) cho trục đặc Ø50mm. Bắt thẳng vào vách bồn trộn.",
    "modelObj": "/phukien/GoiDoBacDanF210/models/Cum_Goi_Do_UCF210_Hoan_Chinh.obj",
    "specifications": [
      {
        "label": "Đường kính trục cốt (d)",
        "value": "Ø50 mm"
      },
      {
        "label": "Kích thước bích vuông",
        "value": "143 × 143 mm (dày 40 mm)"
      },
      {
        "label": "Khoảng cách 4 lỗ bu lông",
        "value": "111 × 111 mm (tâm lỗ đối xứng)"
      },
      {
        "label": "Quy cách bu lông bắt",
        "value": "4 lỗ Ø16 mm (bắt bulong M14)"
      },
      {
        "label": "Vú bơm mỡ bôi trơn",
        "value": "Ren 1/4-28 UNF góc nghiêng 45°"
      },
      {
        "label": "Khối lượng cụm gối",
        "value": "2.4 kg"
      }
    ],
    "assemblyAnchor": {
      "type": "flange",
      "mountingHoles": "4 lỗ Ø16mm tâm 111x111mm",
      "fitDimension": "Trục láp Ø50mm & vách bồn phẳng",
      "note": "Bắt vào 2 mặt bích đầu hồi của máy trộn nằm ngang."
    },
    "customColor": "#15803d",
    "metalness": 0.75,
    "roughness": 0.35
  },
  "goi-do-bac-dan-f211": {
    "slug": "goi-do-bac-dan-f211",
    "name": "Gối Đỡ Bạc Đạn Mặt Bích Vuông UCF 211",
    "code": "GD-UCF-211",
    "folder": "GoiDoBacDanF211",
    "category": "Gối Đỡ & Bạc Đạn",
    "material": "Vỏ gang dẻo F211 + Vòng bi hợp kim UC211",
    "description": "Gối đỡ mặt bích vuông 4 lỗ cỡ lớn UCF 211 dành riêng cho trục đường kính Ø55mm, chịu tải trọng hướng tâm và tải dọc trục cực cao.",
    "modelObj": "/phukien/GoiDoBacDanF211/models/Cum_Goi_Do_UCF211_Hoan_Chinh_assembly.obj",
    "specifications": [
      {
        "label": "Đường kính trục cốt (d)",
        "value": "Ø55 mm"
      },
      {
        "label": "Kích thước bích vuông",
        "value": "162 × 162 mm (dày 43 mm)"
      },
      {
        "label": "Khoảng cách tâm 4 lỗ",
        "value": "130 × 130 mm"
      },
      {
        "label": "Đường kính lỗ bắt bu lông",
        "value": "4 lỗ Ø19 mm (bắt bulong M16)"
      },
      {
        "label": "Tải trọng động C",
        "value": "43.6 kN"
      },
      {
        "label": "Tải trọng tĩnh C0",
        "value": "29.0 kN"
      }
    ],
    "assemblyAnchor": {
      "type": "flange",
      "mountingHoles": "4 lỗ Ø19mm tâm 130x130mm",
      "fitDimension": "Trục láp chính Ø55mm",
      "note": "Lắp tại đầu truyền động mô-tơ máy rang / máy trộn nặng."
    },
    "customColor": "#15803d",
    "metalness": 0.75,
    "roughness": 0.35
  },
  "goi-do-ucp211": {
    "slug": "goi-do-ucp211",
    "name": "Gối Đỡ Bạc Đạn Bệ Chân UCP 211 (Trục Ø55)",
    "code": "GD-UCP-211",
    "folder": "GoiDoUCP211",
    "category": "Gối Đỡ & Bạc Đạn",
    "material": "Vỏ bệ gang đúc P211 + Vòng bi tự lựa UC211",
    "description": "Gối đỡ dạng bệ chân Omega UCP 211 tiêu chuẩn Nhật Bản cho trục láp Ø55mm. Hai tai đế có rãnh xẻ bắt bulong M16 tăng chỉnh vị trí.",
    "modelObj": "/phukien/GoiDoUCP211/GoiDo_UCP_211.obj",
    "specifications": [
      {
        "label": "Đường kính trục cốt (d)",
        "value": "Ø55 mm"
      },
      {
        "label": "Chiều cao tâm trục (h)",
        "value": "63.5 mm (tính từ mặt đáy)"
      },
      {
        "label": "Chiều dài tổng thể bệ (L)",
        "value": "219 mm"
      },
      {
        "label": "Khoảng cách 2 tâm lỗ (J)",
        "value": "171 mm (rãnh trượt 160 - 180mm)"
      },
      {
        "label": "Chiều rộng mặt đế (b)",
        "value": "60 mm"
      },
      {
        "label": "Quy cách bu lông bắt",
        "value": "Bu lông M16 hoặc M14 kèm long đền lớn"
      },
      {
        "label": "Khối lượng cụm gối",
        "value": "3.45 kg"
      }
    ],
    "assemblyAnchor": {
      "type": "chassis",
      "mountingHoles": "2 rãnh xẻ Ø20x25mm tâm 171mm",
      "fitDimension": "Đặt trên đế thép U80 / I100",
      "note": "Gối đỡ chính 2 đầu cụm trống quay máy rang cà phê."
    },
    "customColor": "#15803d",
    "metalness": 0.75,
    "roughness": 0.35
  },
  "hop-vo-hang": {
    "slug": "hop-vo-hang",
    "name": "Hộp Vô Hàng (Infeed Hopper) Inox 3mm",
    "code": "HVH-INOX-3MM",
    "folder": "HopVoHang",
    "category": "Cụm Chế Tạo Xưởng",
    "material": "Tole Inox SUS 304 dày 3.0mm cắt CNC",
    "description": "Hộp phễu nạp hạt cà phê/nông sản biên dạng hình thang vuông (cao 60cm, rộng 30cm) có lỗ tròn Ø20cm nạp liệu và cửa xả đáy nghiêng 45° trôi hạt cực mượt.",
    "modelObj": "/phukien/HopVoHang/CUM_HOP_VO_HANG_INOX_3MM.obj",
    "specifications": [
      {
        "label": "Chiều cao tổng thể đứng",
        "value": "600 mm (60 cm)"
      },
      {
        "label": "Bề rộng lọt lòng khoang",
        "value": "300 mm (30 cm)"
      },
      {
        "label": "Lỗ tròn nạp hạt mặt trước",
        "value": "Khoét tròn Ø200 mm (Ø20 cm)"
      },
      {
        "label": "Cửa xả hạt đáy dốc",
        "value": "150 × 300 mm (góc dốc 45.0°)"
      },
      {
        "label": "Lỗ trục van gạt điều tiết",
        "value": "Ø20 mm (lắp tay vặn van xoay)"
      },
      {
        "label": "Thể tích hữu dụng",
        "value": "~35 Lít hạt nông sản"
      }
    ],
    "assemblyAnchor": {
      "type": "surface",
      "mountingHoles": "Mép hàn viền hoặc bích tai Inox 3mm",
      "fitDimension": "Cổ nạp đầu buồng trống máy rang",
      "note": "Hàn nối vào mặt bích trước buồng máy đón liệu từ gàu tải."
    },
    "customColor": "#f1f5f9",
    "metalness": 0.95,
    "roughness": 0.15
  },
  "khoa-gai-inox-75mm": {
    "slug": "khoa-gai-inox-75mm",
    "name": "Khóa Gài Inox 304 Tiêu Chuẩn 75mm",
    "code": "KG-INOX-75MM",
    "folder": "KhoaGai_Inox_75mm",
    "category": "Bu Lông & Gá Kẹp",
    "material": "Inox SUS 304 dập dập nguội, chốt lò xo thép đàn hồi",
    "description": "Khóa gài kẹp thùng Inox 75mm kiểu Toggle Latch có móc lò xo siết lực. Chuyên khóa kín nắp bồn trộn và cửa kiểm tra buồng rang.",
    "modelObj": "/phukien/KhoaGai_Inox_75mm/models/CUM_KHOA_GAI_INOX_75MM.obj",
    "specifications": [
      {
        "label": "Chiều dài toàn bộ khóa",
        "value": "75 mm (tính cả quai móc)"
      },
      {
        "label": "Chiều rộng thân khóa",
        "value": "26 mm"
      },
      {
        "label": "Đường kính quai móc",
        "value": "Thép Inox Ø2.5 mm uốn định hình"
      },
      {
        "label": "Lực kẹp giữ an toàn",
        "value": "45 kgf (chống rung bung nắp)"
      },
      {
        "label": "Lỗ bắt đinh tán / vít",
        "value": "4 lỗ Ø3.5 mm"
      }
    ],
    "assemblyAnchor": {
      "type": "surface",
      "mountingHoles": "4 lỗ Ø3.5mm bắt vít chìm / rive",
      "fitDimension": "Khe giáp mí nắp và thân bồn (khe hở 10-15mm)",
      "note": "Bố trí 2 bên nắp đậy bồn máng U để khóa kín bụi."
    },
    "customColor": "#f1f5f9",
    "metalness": 0.95,
    "roughness": 0.15
  },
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
    "material": "Vỏ gang đúc tản nhiệt khía rãnh + Trục thép tôi",
    "description": "Động cơ giảm tốc công nghiệp Mitsubishi Nhật Bản 2.2kW (3HP), tỷ số truyền 1/30 (tốc độ ra ~48 vòng/phút), momen xoắn lớn chuyên dùng cho máy bới đảo và máy trộn.",
    "modelObj": "/phukien/MoToGiamTocMitsubishi2k2_DungChoMayBoi/MoToGiamToc_Mitsubishi_2k2_DungChoMayBoi.obj",
    "specifications": [
      {
        "label": "Công suất danh định",
        "value": "2.2 kW (3 HP) điện 3 pha 380V"
      },
      {
        "label": "Tỷ số truyền hộp số (Ratio)",
        "value": "i = 1/30"
      },
      {
        "label": "Tốc độ trục ra",
        "value": "~48 vòng / phút (rpm)"
      },
      {
        "label": "Đường kính trục cốt ra",
        "value": "Ø40 mm (kèm rãnh then 12mm)"
      },
      {
        "label": "Kiểu lắp đặt",
        "value": "Chân đế 4 lỗ bu lông M12"
      },
      {
        "label": "Khối lượng động cơ",
        "value": "42 kg"
      }
    ],
    "assemblyAnchor": {
      "type": "chassis",
      "mountingHoles": "4 lỗ chân đế bắt bu lông M12",
      "fitDimension": "Trục cốt Ø40mm nối khớp xích / puly",
      "note": "Lắp trên bàn trượt căng dây đai của máy trộn hoặc cánh bới."
    },
    "customColor": "#005596",
    "metalness": 0.75,
    "roughness": 0.3
  },
  "moto-giam-toc-3k7": {
    "slug": "moto-giam-toc-3k7",
    "name": "Mô-Tơ Giảm Tốc Chân Đế Mitsubishi 3.7kW (5HP)",
    "code": "MT-MITSUBISHI-3K7",
    "folder": "MoToGiamTocMitsubishi3k7",
    "category": "Động Cơ & Truyền Động",
    "material": "Vỏ gang xám đúc chịu rung + Bánh răng nghiêng hợp kim",
    "description": "Mô-tơ giảm tốc tải nặng Mitsubishi 3.7kW (5HP) tỷ số truyền 1/40 ~ 1/50, tạo lực xoắn cực đại kéo buồng trống rang 120kg hoặc trục trộn hai tầng cánh.",
    "modelObj": "/phukien/MoToGiamTocMitsubishi3k7/MoToGiamToc_Mitsubishi_GM_LJB_3k7.obj",
    "specifications": [
      {
        "label": "Công suất động cơ",
        "value": "3.7 kW (5.0 HP) 3 pha 380V/50Hz"
      },
      {
        "label": "Đường kính trục ra",
        "value": "Ø50 mm (rãnh then DIN 6885)"
      },
      {
        "label": "Momen xoắn trục ra",
        "value": "> 850 N.m"
      },
      {
        "label": "Chân đế gá bu lông",
        "value": "4 lỗ Ø18 mm (bu lông M16)"
      },
      {
        "label": "Khối lượng cụm động cơ",
        "value": "68 kg"
      }
    ],
    "assemblyAnchor": {
      "type": "chassis",
      "mountingHoles": "4 lỗ chân bệ Ø18mm bu lông M16",
      "fitDimension": "Trục cốt Ø50mm bắt nhông xích đôi 80",
      "note": "Động cơ chính truyền động quay buồng trống máy rang."
    },
    "customColor": "#005596",
    "metalness": 0.75,
    "roughness": 0.3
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
        "url": "/phukien/XiLon_LocBui_Inox/models/05_Than_Tru_Chinh_Phi60_H50.obj",
        "name": "Thân trụ Inox Ø60cm",
        "color": "#f1f5f9",
        "metalness": 0.95,
        "roughness": 0.15
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/04_Con_Giam_60_Ve_15_H40.obj",
        "name": "Nón côn giảm Inox",
        "color": "#e2e8f0",
        "metalness": 0.95,
        "roughness": 0.15
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/02_Thung_Tru_Day_Phi80_H40.obj",
        "name": "Thùng lắng bụi đáy Ø80cm",
        "color": "#f8fafc",
        "metalness": 0.92,
        "roughness": 0.18
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/09_Bo_3_Tru_Tron_Day_Phi90_H200.obj",
        "name": "Bộ 3 trụ chân đỡ Ø90 H200",
        "color": "#1d4ed8",
        "metalness": 0.65,
        "roughness": 0.35
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/08_Bo_3_Thanh_Vuong_50x50_Dat_Xeo.obj",
        "name": "Bộ giằng chéo chân 50x50",
        "color": "#1e3a8a",
        "metalness": 0.65,
        "roughness": 0.35
      },
      {
        "url": "/phukien/XiLon_LocBui_Inox/models/02d_Bo_2_Khoa_Gai_Inox_75mm.obj",
        "name": "Bộ khóa gài cửa kiểm tra",
        "color": "#eab308",
        "metalness": 0.9,
        "roughness": 0.2
      }
    ]
  },
  "mo-tua-mitsubishi-2k2-may-boi": {
    "slug": "mo-tua-mitsubishi-2k2-may-boi",
    "name": "Mô-Tơ Giảm Tốc Mitsubishi 2.2kW Kèm Nhông Kép (Máy Bới)",
    "code": "MT-MB-2K2-NHONG",
    "folder": "MoTua",
    "category": "Động Cơ & Truyền Động",
    "material": "Vỏ gang xám đúc + Cốt thép C45 + Nhông xích đôi thép tôi",
    "description": "Động cơ giảm tốc chân đế Mitsubishi GM-LJB 2.2kW (3HP, 1/30) tích hợp cụm nhông xích kép gia công riêng (Đĩa lớn Ø240mm 36 răng + Đĩa nhỏ Ø90mm 16 răng) chuyên kéo 3 trục máy bới.",
    "modelObj": "/phukien/MoTua/models/MoTua_Mitsubishi_GM_LJB_2k2_MayBoi.obj",
    "specifications": [
      {
        "label": "Công suất động cơ",
        "value": "2.2 kW (3 HP) 3 pha 380V"
      },
      {
        "label": "Tỉ số truyền (Ratio)",
        "value": "1/30 (Tốc độ ra ~48-50 RPM)"
      },
      {
        "label": "Đường kính cốt trục",
        "value": "Ø35.0 mm (rãnh then 10mm)"
      },
      {
        "label": "Đĩa nhông lớn tầng trong",
        "value": "Ø240 mm (36 răng xích bước 50)"
      },
      {
        "label": "Đĩa nhông nhỏ tầng ngoài",
        "value": "Ø90 mm (16 răng xích bước 50)"
      },
      {
        "label": "Khoảng cách tim lỗ chân đế",
        "value": "190 × 165 mm (bu-lông M12)"
      }
    ],
    "assemblyAnchor": {
      "type": "chassis",
      "mountingHoles": "4 lỗ Ø14mm bắt bu-lông M12",
      "fitDimension": "Bắt trên bệ treo 45x45cm đỉnh máy bới",
      "note": "Động cơ dẫn động chính kéo 3 trục láp máy bới qua xích đôi."
    },
    "customColor": "#005596",
    "metalness": 0.75,
    "roughness": 0.3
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

export const ALL_ACCESSORIES = Object.values(ACCESSORY_REGISTRY);

export const ACCESSORY_CATEGORIES = Array.from(
  new Set(ALL_ACCESSORIES.map((item) => item.category))
);
