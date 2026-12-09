def generate_bom_rows(params: dict) -> list[str]:
    D = params.get("drumDia", 900)
    L = params.get("drumLength", 1100)
    t = params.get("drumThick", 5)
    d = params.get("shaftDia", 60)
    d_vent = params.get("ventDia", 110)
    return [
        f"1,Vỏ trống thép chịu nhiệt,Ø{D}mm x dài {L}mm dày {t}mm,Thép tấm SS400,1,Cuộn hàn giáp mí,122.5",
        f"2,Cột trục láp chính máy điện,Ø{d}mm x dài 1550mm (đầu Ø50 rãnh then 14x5.5),Thép C45 tôi cứng,1,Tiện CNC,34.2",
        f"3,Tấm sắt tròn đáy sau trống,Ø{D}mm dày 8mm trổ 6 lỗ thoát khói Ø{d_vent}mm,Thép tấm SS400,1,Cắt phay CNC,38.5",
        "4,Hệ thống nan chống định tâm,8 nan ống tròn Ø25x2.5mm chia 2 cụm,Thép ống đúc,8,Gia công hàn,12.0",
        "5,Bộ 3 cánh xoắn helical đảo hạt,Bản 65x4mm xoắn dọc lòng trống,Thép chịu nhiệt,3,Uốn xoắn hàn,15.6",
        "6,Cụm thanh kẹp phíp hạ bậc 3cm,Thanh phíp cách điện chịu nhiệt cao,Phíp bakelite/thủy tinh,1,Phay CNC,8.4",
        "7,Cụm rulo phíp cam chân chạc 3,Cơ cấu dẫn động đỡ vòng xoay,Phíp & Thép hợp kim,1,Lắp cụm,14.0",
        "8,Hệ thống thanh điện trở nhiệt,Điện trở uốn công suất cao ôm quanh trống,Hợp kim gia nhiệt,1,Bộ điện trở,22.0",
    ]
