def generate_bom_rows(params: dict) -> list[str]:
    R = params.get("drumRadius", 450)
    L = params.get("drumLength", 1200)
    gap = params.get("airGap", 20)
    d = params.get("shaftDia", 60)
    t = params.get("drumThick", 8)
    area_inner = 3.1416 * (R * 2) * L / 1_000_000
    m_inner = round(area_inner * t * 7.85, 1)
    area_outer = 3.1416 * ((R + gap) * 2) * (L * 0.94) / 1_000_000
    m_outer = round(area_outer * 5.0 * 7.85, 1)
    m_shaft = round((3.1416 * (d / 2) ** 2 * (L * 1.38) / 1_000_000) * 7.85, 1)
    return [
        f"1,Trống trong buồng rang,Ø{int(R*2)}mm x L={int(L)}mm dày {t}mm,Thép tấm SS400/Inox 304,1,Ống lốc hàn mí,{m_inner}",
        f"2,Vỏ áo ngoài đệm khí,Ø{int((R+gap)*2)}mm x L={int(L*0.94)}mm dày 5mm,Thép tấm SS400,1,Áo bảo ôn,{m_outer}",
        f"3,Trục láp chính tải nặng,Ø{int(d)}mm x dài {int(L*1.38)}mm Then 14,Thép hợp kim C45 tôi cứng,1,Cây tiện CNC,{m_shaft}",
        "4,Hệ thống 10 nan giằng trợ lực,Cây vuông 25x25mm liên kết trục và thành,Thép hình,10,Cây hàn,32.0",
        "5,Gối đỡ vòng bi tang trống,Mã hiệu 22211E chịu tải hướng tâm và tự lựa,SKF / NSK Nhật Bản,2,Cụm gối,14.6",
        "6,Ống khói Inox thoát nhiệt,Ø200mm kèm van điều tiết gió,Inox SUS 304,1,Cụm ống khói,18.0",
        "7,Khung bệ máy sàn xưởng,Dầm U100 chịu tải buồng đốt gạch sa-mốt,Thép kết cấu SS400,1,Cụm bệ,145.0",
    ]
