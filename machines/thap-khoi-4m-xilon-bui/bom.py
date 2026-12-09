def generate_bom_rows(params: dict) -> list[str]:
    D = params.get("diameter", 1200)
    H = params.get("totalHeight", 4000)
    t = params.get("wallThick", 1.2)
    return [
        f"1,Thân tháp xử lý khói đứng 4m,Ø{D}mm x cao đứng {H}mm x dày {t}mm,Inox SUS 304,1,Lốc tròn phân đoạn,145.0",
        "2,Buồng lắng Xilơn tách bụi 700mm,Đường kính Ø550mm cao 700mm,Inox SUS 304,1,Cụm buồng lắng,32.0",
        "3,Ống tiếp tuyến Ø250mm đoạn đứng 1100mm,Ống cong dẫn khói áp lực tiếp tuyến,Inox SUS 304,1,Uốn ống hàn bích,19.5",
        "4,Hệ thống 4 chân trụ giằng kết cấu,Thép chữ I / Hộp dầm chịu gió cao 4m,Thép SS400,1,Hàn kết cấu,95.0",
    ]
