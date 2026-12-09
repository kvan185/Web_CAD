def generate_bom_rows(params: dict) -> list[str]:
    R = params.get("drumRadius", 450)
    L = params.get("drumLength", 1172)
    d = params.get("shaftDia", 60)
    t_front = params.get("frontPlateThick", 16)
    return [
        f"1,Trống trong thép chịu nhiệt,Ø{R*2}mm x dài {L}mm dày 8-10mm,Thép SS400 chịu nhiệt,1,Cuộn hàn giáp mí,185.0",
        f"2,Lớp vỏ áo ngoài cách khí,Ø{R*2+30}mm x dài {L}mm dày 1.5mm,Inox SUS 304,1,Tấm cuộn,32.5",
        f"3,Trục láp chính trung tâm,Ø{d}mm dài 1500mm tiện bậc rãnh then 14mm,Thép C45 tôi cao tần,1,Tiện CNC,31.8",
        "4,Hệ thống 10 nan giằng trợ lực,Nan thép so le tỏa đều 360°,Thép C45,10,Gia công hàn,18.5",
        "5,Cánh xoắn kép gom đảo nguyên liệu,Bản 70-100mm uốn lượn 2 lớp,Thép chịu nhiệt,1,Bộ cánh xoắn,24.0",
        f"6,Mặt máy trước gá cửa xả,Dày {t_front}mm khoét lỗ gối đỡ và ổ kính quan sát,Thép tấm SS400,1,Cắt phay CNC,48.0",
        "7,Cửa xả hạt cà phê & ổ kính,Cửa xoay bản lề tay gạt UCP206 viền đồng,Gang & Kính chịu nhiệt,1,Cụm cửa xả,16.5",
        "8,Mặt máy sau và đĩa chắn bụi,Dày 14mm kèm 4 ty giằng M20,Thép SS400 & Inox,1,Bộ mặt sau,42.0",
        "9,Hộp vô hàng và van gạt hạt,Tôn Inox 304 dày 3mm van gạt láp Ø20mm,Inox SUS 304,1,Gia công chấn hàn,18.2",
        "10,Bệ chân đỡ toàn bộ máy,Tấm thép 1250x1120mm dày 6 ly giằng U,Thép tấm SS400,1,Hàn kết cấu,65.0",
    ]
