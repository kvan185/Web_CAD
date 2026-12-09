def generate_bom_rows(params: dict) -> list[str]:
    L = params.get("length", 1250)
    W = params.get("width", 1000)
    R = params.get("radius", 500)
    d = params.get("shaftDia", 65)
    t_blade = params.get("bladeThick", 10)
    return [
        f"1,Thân bồn máng cong U Inox,Lòng {W}x{L}mm uốn cong R{R}mm dày 2mm,Inox SUS 304,1,Tấm chấn CNC,58.5",
        "2,Cặp đầu hồi bồn máy trộn,1000x500mm dày 3mm khoét lỗ cốt Ø66mm,Inox SUS 304,2,Tấm cắt Laser,24.2",
        f"3,Trục láp chính trung tâm,Ø{d}mm dài {L+300}mm tiện 2 đầu lắp gối,Thép hợp kim C45,1,Tiện CNC,38.6",
        f"4,Cặp cánh xoắn đôi gom tâm,Bản 74x{t_blade}mm xoắn 270° R498mm dày {t_blade}ly,Inox SUS 304,2,Uốn xoắn CNC,32.4",
        "5,Cây chống cánh xoắn,Láp tròn Ø36mm dài 391.5mm,Inox SUS 304,6,Tiện cắt,18.8",
        "6,Cụm máng xả đáy và ray trượt,Máng Inox dốc tay gạt láp Ø20 dài 100cm,Inox SUS 304,1,Gia công hàn,16.5",
        "7,Động cơ giảm tốc 3.7kW (5HP),Tỉ số truyền 1/30 kèm khớp nối xích tải,Nhật Bản / Đài Loan,1,Cụm động cơ,52.0",
        "8,Bộ gối đỡ vòng bi UCP 212,Cốt Ø60/Ø65mm gá hai đầu hồi máy,Asahi Nhật Bản,2,Cụm gối đỡ,11.2",
        "9,Khung bệ chân máy và 4 bánh xe,Thép hộp 50x100mm giằng U kèm bánh xe nylon,Thép hộp SS400,1,Hàn kết cấu,72.0",
    ]
