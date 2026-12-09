def generate_bom_rows(params: dict) -> list[str]:
    D = params.get("diameter", 1500)
    H = params.get("height", 600)
    d = params.get("shaftDia", 50)
    return [
        f"1,Thân bồn nia Inox 304,Ø{D}mm cao {H}mm dày 1mm viền vành ống Ø30,Inox SUS 304,1,Cuộn hàn TIG,22.5",
        f"2,Tấm lưới đột lỗ tổ ong,Đường kính Ø{D}mm dày 1.5mm lỗ tâm Ø{d}mm,Inox SUS 304,1,Đột CNC tổ ong,18.4",
        "3,Khung nan giằng đỡ sàn lưới,Hộp vuông 20x20mm hàn so le phẳng mép,Inox SUS 304,1,Hàn kết cấu,12.0",
        "4,Phễu chóp cụt gom gió đáy,250x250mm thu về 450x450mm cao 150mm dày 1.5ly,Inox SUS 304,1,Chấn gập hàn,6.8",
        "5,Cửa xả hạt cà phê làm mát,Cánh cửa trượt 200x250mm kèm máng nghiêng 35°,Inox SUS 304,1,Cắt chấn,4.2",
        f"6,Trục láp đứng và cụm 4 cánh cào,Cốt láp Ø{d}mm kèm 4 cánh cào cong có ron silicon quét,Inox & Silicon,1,Gia công cơ khí,14.5",
        "7,Đầu cối bồn làm mát (Hub 285mm),Ø76mm x L285mm khoét lỗ Ø40x100mm rãnh then và taro M8,Inox SUS 304,1,Tiện CNC,7.2",
        "8,Bộ 3 chân trụ hộp bệ đỡ,Hộp 50x100mm dài 400mm kèm 3 bánh xe D80mm xoay,Thép hộp & Bánh xe,3,Hàn chân đế,15.8",
    ]
