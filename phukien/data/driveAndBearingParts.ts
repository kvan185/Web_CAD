import { AccessoryMetadata } from '../types';

export const DRIVE_AND_BEARING_ACCESSORIES: Record<string, AccessoryMetadata> = {
  "dai-oc-luc-giac-m20": {
    "slug": "dai-oc-luc-giac-m20",
    "name": "Đai Ốc Lục Giác M20 (Khóa 30)",
    "code": "DAI-OC-M20-K30",
    "folder": "DaiOcLuciGacM20",
    "category": "Bu Lông & Gá Kẹp",
    "material": "Thép hợp kim tôi cứng DIN 934 / Cấp bền 8.8 (Nhuộm đen oxit)",
    "description": "Đai ốc (con tán) lục giác M20 tiêu chuẩn DIN 934 / ISO 4032, chiều cao 16mm, chìa khóa s=30mm, ren trong M20×2.5mm vát mép kép 30° chuyên dùng siết bu lông chịu lực công nghiệp.",
    "modelObj": "/phukien/DaiOcLuciGacM20/models/Dai_Oc_Luc_Giac_M20_DIN934.obj",
    "specifications": [
      {
        "label": "Kích cỡ ren tiêu chuẩn",
        "value": "M20 (bước ren P = 2.5 mm)"
      },
      {
        "label": "Kích thước chìa khóa (s)",
        "value": "Khóa 30 mm (Across Flats)"
      },
      {
        "label": "Đường kính đỉnh góc (e)",
        "value": "34.64 mm (Across Corners)"
      },
      {
        "label": "Chiều cao đai ốc (m)",
        "value": "16.0 mm"
      },
      {
        "label": "Tiêu chuẩn chế tạo",
        "value": "DIN 934 / ISO 4032 (Cấp bền 8.8)"
      }
    ],
    "assemblyAnchor": {
      "type": "fastener",
      "mountingHoles": "Ren trong M20 × 2.5mm",
      "fitDimension": "Bu lông M20, ty ren M20",
      "note": "Khóa chặt bu lông xả đáy, liên kết mặt bích và ty giằng chịu lực."
    },
    "customColor": "#334155",
    "metalness": 0.9,
    "roughness": 0.25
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
    "parts": [
      {
        "url": "/phukien/GoiDoBacDanF211/models/Vo_Goi_Gang_F211.obj",
        "name": "1. Vỏ bích vuông gang đúc F211 (Xanh rêu công nghiệp ASAHI)",
        "color": "#047857",
        "metalness": 0.45,
        "roughness": 0.35
      },
      {
        "url": "/phukien/GoiDoBacDanF211/models/Chu_Duc_Noi_F211.obj",
        "name": "2. Chữ đúc nổi mã hiệu F211 (Vàng gold kim loại)",
        "color": "#fbbf24",
        "metalness": 0.65,
        "roughness": 0.25
      },
      {
        "url": "/phukien/GoiDoBacDanF211/models/Vong_Bi_UC211_Ca_Ngoai.obj",
        "name": "3. Ca ngoài vòng bi mặt cầu tự lựa (Thép tôi mài bóng)",
        "color": "#f8fafc",
        "metalness": 0.8,
        "roughness": 0.15
      },
      {
        "url": "/phukien/GoiDoBacDanF211/models/Vong_Bi_UC211_Ca_Trong.obj",
        "name": "4. Ca trong vòng bi UC211 cốt Ø55mm (Thép tôi mài bóng)",
        "color": "#ffffff",
        "metalness": 0.82,
        "roughness": 0.12
      },
      {
        "url": "/phukien/GoiDoBacDanF211/models/Phot_Chan_Bui_Va_Mo_UC211.obj",
        "name": "5. Phớt chắn bụi cao su đen (Rubber Seals)",
        "color": "#27272a",
        "metalness": 0.1,
        "roughness": 0.8
      },
      {
        "url": "/phukien/GoiDoBacDanF211/models/Vit_Tri_Luc_Giac_Chim_M10.obj",
        "name": "6. 2 Vít trí lục giác chìm M10 khóa cốt trục",
        "color": "#18181b",
        "metalness": 0.7,
        "roughness": 0.3
      },
      {
        "url": "/phukien/GoiDoBacDanF211/models/Vu_Bom_Mo_Va_Nap_Xanh_La.obj",
        "name": "7. Vú bơm mỡ đồng thau & nắp cao su bảo vệ",
        "color": "#eab308",
        "metalness": 0.8,
        "roughness": 0.2
      }
    ],
    "customColor": "#047857",
    "metalness": 0.5,
    "roughness": 0.3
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
    "parts": [
      {
        "url": "/phukien/GoiDoUCP211/models/01_Vo_Goi_Gang_Duc_P211.obj",
        "name": "1. Vỏ gối gang đúc P211 (Xanh rêu công nghiệp ASAHI)",
        "color": "#047857",
        "metalness": 0.45,
        "roughness": 0.35
      },
      {
        "url": "/phukien/GoiDoUCP211/models/02_Vong_Bi_Thep_Mai_Bong_UC211.obj",
        "name": "2. Vòng bi bạc đạn UC211 cốt Ø55mm (Thép tôi mài bóng)",
        "color": "#ffffff",
        "metalness": 0.8,
        "roughness": 0.15
      },
      {
        "url": "/phukien/GoiDoUCP211/models/03_Phot_Cao_Su_Chan_Bui.obj",
        "name": "3. Phớt chắn bụi cao su đen (Rubber Seals)",
        "color": "#27272a",
        "metalness": 0.1,
        "roughness": 0.8
      },
      {
        "url": "/phukien/GoiDoUCP211/models/04_2_Vit_Tri_M10.obj",
        "name": "4. 2 Vít trí lục giác chìm M10 khóa cốt trục",
        "color": "#18181b",
        "metalness": 0.7,
        "roughness": 0.3
      },
      {
        "url": "/phukien/GoiDoUCP211/models/05_Vu_Mo_Boi_Tron.obj",
        "name": "5. Vú mỡ bôi trơn đồng thau góc 45° kèm nắp bảo vệ",
        "color": "#eab308",
        "metalness": 0.8,
        "roughness": 0.2
      }
    ],
    "customColor": "#047857",
    "metalness": 0.5,
    "roughness": 0.3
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
    "parts": [
      {
        "url": "/phukien/HopVoHang/models/01_Tam_Hong_Trai_HinhThang.obj",
        "name": "1. Tấm hông trái hình thang Inox 3mm",
        "color": "#0284c7",
        "metalness": 0.55,
        "roughness": 0.25
      },
      {
        "url": "/phukien/HopVoHang/models/02_Tam_Hong_Phai_HinhThang.obj",
        "name": "2. Tấm hông phải hình thang Inox 3mm",
        "color": "#0284c7",
        "metalness": 0.55,
        "roughness": 0.25
      },
      {
        "url": "/phukien/HopVoHang/models/03_Tam_Vach_Dung_Sau.obj",
        "name": "3. Tấm vách đứng sau Inox 3mm (30×30cm)",
        "color": "#8b5cf6",
        "metalness": 0.55,
        "roughness": 0.25
      },
      {
        "url": "/phukien/HopVoHang/models/04_Tam_Nap_Dinh_Tren_LoPhi20.obj",
        "name": "4. Tấm nắp đỉnh trên khoét lỗ Ø20cm",
        "color": "#f59e0b",
        "metalness": 0.55,
        "roughness": 0.25
      },
      {
        "url": "/phukien/HopVoHang/models/05_Tam_Vach_Doc_Nghieng_Day.obj",
        "name": "5. Tấm vách dốc nghiêng đáy 49.4°",
        "color": "#10b981",
        "metalness": 0.55,
        "roughness": 0.25
      },
      {
        "url": "/phukien/HopVoHang/models/06_Tam_Vach_Dung_Truoc_LoPhi20.obj",
        "name": "6. Tấm vách đứng trước khoét lỗ Ø20cm",
        "color": "#06b6d4",
        "metalness": 0.55,
        "roughness": 0.25
      },
      {
        "url": "/phukien/HopVoHang/models/07_Ong_Nap_Lieu_Phi199.obj",
        "name": "7. Ống nạp liệu tròn Ø19.9cm dài 30cm",
        "color": "#f8fafc",
        "metalness": 0.65,
        "roughness": 0.2
      },
      {
        "url": "/phukien/HopVoHang/models/08_CoCau_Van_Gat_Lap20.obj",
        "name": "8. Cơ cấu van gạt điều tiết láp Ø20mm",
        "color": "#ea580c",
        "metalness": 0.65,
        "roughness": 0.22
      }
    ],
    "customColor": "#0284c7",
    "metalness": 0.55,
    "roughness": 0.25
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
};
