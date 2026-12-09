def generate_bom_rows(params: dict) -> list[str]:
    L = params.get("length", 1250)
    R = params.get("radius", 320)
    d = params.get("shaftDia", 60)
    w_out = params.get("outletLength", 320)
    t = params.get("wallThick", 2.0)
    return [
        f"1,Thân bồn Inox chấn R{R}mm,Dài {L}mm uốn cong R{R}mm dày {t}mm,Inox SUS 304,1,Tấm chấn CNC,46.5",
        "2,Cặp đầu hồi Inox 304 bồn men,Cắt Laser khoét lỗ cốt Ø66mm dày 3mm,Inox SUS 304,2,Tấm cắt Laser,19.8",
        f"3,Trục láp chính không gỉ,Ø{d}mm dài 1538mm tiện bậc gối đỡ UCP212,Inox SUS 304 / C45,1,Tiện CNC,34.0",
        "4,Cánh xoắn kép gom tâm xoắn 270°,Bản rộng 74mm dài 840mm khe quét đáy 2mm,Inox SUS 304,2,Uốn xoắn CNC,26.5",
        "5,Bộ 6 cây chống cánh xoắn,Láp tròn Ø26mm hàn phân đoạn,Inox SUS 304,6,Tiện cắt,12.0",
        f"6,Cửa xả đáy trổ {w_out}x200mm kèm gioăng,Gioăng silicone chống xì bột máng nghiêng 45°,Inox & Silicone,1,Gia công hàn,14.5",
        "7,Động cơ giảm tốc 3.7kW (5HP),Tỉ số 1/30 kèm khớp nối xích tải,Đài Loan / Nhật,1,Cụm động cơ,52.0",
        "8,Gối đỡ vòng bi UCP 212,Gá 2 đầu hồi bồn máy,Asahi Nhật Bản,2,Cụm gối,11.2",
        "9,Khung chân bệ máy hộp 50x100mm,Phủ bì 1806x740mm kèm 4 bánh xe Ø140mm,Thép SS400,1,Hàn kết cấu,68.0",
    ]
