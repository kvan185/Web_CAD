def generate_bom_rows(params: dict) -> list[str]:
    L = params.get("length", 1650)
    W = params.get("width", 450)
    H = params.get("height", 250)
    d = params.get("shaftDiameter", 40)
    t = params.get("thickness", 3.0)

    area_u = (W + 2 * H) * L / 1_000_000
    m_u = round(area_u * t * 7.93, 2)
    area_bit = 2 * (W * (H + 100)) / 1_000_000
    m_bit = round(area_bit * 4.0 * 7.93, 2)
    shaft_L = L + 200
    m_shaft = round(3 * (3.1416 * (d / 2) ** 2 * shaft_L / 1_000_000) * 7.85, 2)
    m_bed = round((0.45 * 0.45 * 4.0 * 7.85), 2)

    return [
        f"1,Máng U úp ngược,{W}x{L}x{H}mm dày {t}mm,Inox SUS 304,1,Tấm chấn CNC,{m_u}",
        f"2,Tấm bít 2 đầu hồi rãnh Obround,450x350mm dày 4mm,Inox SUS 304,2,Tấm cắt Laser,{m_bit}",
        f"3,Cụm 3 cây trục láp tròn,Ø{int(d)}mm x dài {int(shaft_L)}mm,Thép tròn C45,3,Cây láp đặc,{m_shaft}",
        "4,Gối đỡ bạc đạn UCFL 208 lắp âm,Trục Ø40mm 2 lỗ bu-lông M10,Asahi / NSK Nhật Bản,6,Cụm gối,8.7",
        f"5,Bệ mô-tơ treo không trung,450x450mm dày 4mm 4 lỗ Ø12,Thép tấm SS400,1,Tấm cắt CNC,{m_bed}",
        "6,Cụm 2 thanh la giằng bệ,400x40x3mm 2 lỗ Ø12 tâm 290,Thép la SS400,2,Thanh la,0.74",
        "7,Bánh xe PU lõi nhôm xoay 360°,Kích thước 6x2 inch tải 250kg/bánh,PU lõi nhôm đúc,4,Bánh xe,12.0",
        "8,Mô-tơ giảm tốc Mitsubishi,Công suất 2.2kW (3HP) tỉ số truyền 1/30,Mitsubishi Nhật Bản,1,Cụm động cơ,42.0",
        "9,Bộ bu-lông gá bệ và gối,Bu-lông M12x100mm & M10x40mm kèm tán,Thép mạ kẽm DIN 933,16,Bộ bulong,2.5",
    ]
