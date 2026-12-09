def generate_bom_rows(params: dict) -> list[str]:
    D = params.get("diameter", 2100)
    t = params.get("wallThick", 1.2)
    h_cone = params.get("coneHeight", 1170)
    h_stage1 = params.get("stageHeight1", 1000)
    h_stage2 = params.get("stageHeight2", 1000)
    h_carbon = params.get("carbonHeight", 730)
    h_demister = params.get("demisterHeight", 270)
    h_total_cyl = h_stage1 + h_stage2 + h_carbon + h_demister
    return [
        f"1,Vỏ thân bồn trụ chính đa tầng,Ø{D}mm x H={h_total_cyl}mm x dày {t}mm,Inox SUS 304,1,Tấm lốc tròn hàn mí TIG,188.5",
        f"2,Đáy côn thoát bùn cặn lắng,Đáy côn dốc H={h_cone}mm x Ø{D}/Ø150mm dày {t}mm,Inox SUS 304,1,Gia công lốc côn,48.5",
        f"3,Nón thu khói đỉnh bồn chuyển tiếp,Côn thu Ø{D} về cổ Ø450mm cao 350mm kèm bích,Inox SUS 304,1,Lốc nón hàn bích,22.0",
        f"4,Đĩa sàng đục lỗ tia nước tầng 1 & 2,2 đĩa Ø{D-20}mm đột lỗ dập muội dày {t}mm,Inox SUS 304,2,Cắt Laser đột lỗ,65.0",
        "5,Giàn ống béc phun 5 vòng đồng tâm,Vòng r521-r945mm kèm 48 đầu béc phun xòe nón,Inox SUS 304,2,Cụm giàn béc phun,35.0",
        f"6,Lớp đệm than hoạt tính hấp phụ,Tầng đệm than xốp H={h_carbon}mm kèm 2 lớp lưới chặn,Than hoạt tính gáo dừa,1,Tầng hấp phụ,250.0",
        f"7,Tầng lưới đan dệt tách ẩm hơi nước,Đệm lưới Inox chống đọng giọt khí H={h_demister}mm,Inox SUS 304,1,Đệm tách ẩm,18.5",
        "8,Hệ thống 4 chân bệ chịu tải,Thép hộp 150x150x5mm bản mã 250x250x16 giằng chéo,Thép hình SS400,1,Hàn kết cấu dầm,120.0",
        "9,Tuyến ống đứng D76 & máy bơm tuần hoàn,Ống Inox D76 kèm bơm ly tâm công suất 2HP (1.5kW),Inox 304 & Gang đúc,1,Cụm bơm tuần hoàn,28.0",
    ]
