def generate_bom_rows(params: dict) -> list[str]:
    D = params.get("diameter", 2000)
    t = params.get("wallThick", 1.2)
    h_body = params.get("bodyHeight", 3050)
    h_cone = params.get("coneHeight", 1150)
    return [
        f"1,Vỏ thân trụ bồn A Kuong,Ø{D}mm x H={h_body}mm x dày {t}mm,Inox SUS 304,1,Tấm lốc tròn hàn mí TIG,165.0",
        f"2,Đáy côn dốc xả bùn lắng,Đáy côn H={h_cone}mm x dày {t}mm,Inox SUS 304,1,Gia công lốc côn,42.0",
        "3,Bộ 4 tầng sàn nan cách 420mm,Nan giằng Inox đột lỗ dập khói,Inox SUS 304,4,Cắt laser chấn dập,78.0",
        "4,Cổ đỉnh Ø450mm kèm bích V30,24 lỗ bu lông M10,Inox SUS 304,1,Gia công hàn bích,16.5",
        "5,Bồn dung dịch xút (NaOH) & Bơm 2HP,Thùng Inox 600x600x800mm kèm bơm ly tâm hóa chất,Inox 304,1,Cụm bồn hóa chất,45.0",
    ]
