def generate_bom_rows(params: dict) -> list[str]:
    D = params.get("diameter", 1500)
    H = params.get("totalHeight", 3728)
    t = params.get("wallThick", 1.2)
    return [
        f"1,Thân vỏ tháp xử lý khói Ø{D},Ø{D}mm x tổng cao {H}mm x dày {t}mm,Inox SUS 304,1,Lốc tròn hàn TIG,135.0",
        "2,Hệ thống 3 tầng sàn nan bước 200mm,Nan hộp Inox 20x40 hàn giằng song song,Inox SUS 304,3,Gia công cơ khí,48.0",
        "3,Cụm Cyclone xilơn tách bụi cao 700mm,Côn xilơn ly tâm kèm bình gom tro,Inox SUS 304,1,Cụm xilơn,28.5",
        "4,Van xả cặn đáy Ø60mm & cổ đỉnh Ø400mm,Phụ kiện van khóa Inox,Inox SUS 304,1,Cụm van bích,12.0",
    ]
