def generate_bom_rows(params: dict) -> list[str]:
    D = params.get("diameter", 800)
    H1 = params.get("cylinderHeight", 650)
    H2 = params.get("coneHeight", 300)
    H3 = params.get("legHeight", 350)
    return [
        f"1,Thân ống trụ trên,Ø{D}mm cao {H1}mm dày 2mm kèm vành ống Ø22,Inox SUS 304,1,Tấm cuộn hàn TIG,25.97",
        f"2,Phễu nón cụt thu đáy,Miệng Ø{D}mm thu về Ø160mm cao {H2}mm dày 2mm,Inox SUS 304,1,Gò lốc côn Inox,10.53",
        "3,Cổ ống nối đáy xả,Ø160mm cao 30mm dày 3mm,Inox SUS 304,1,Ống tiện,1.18",
        "4,Tấm cửa rút xả hạt,Bản phẳng 200x350mm dày 2mm,Inox SUS 304,1,Cắt Laser phẳng,1.11",
        "5,Khung 3 ray V lật ngửa,Thép góc V20x20x2mm lọt lòng 202x351mm,Inox SUS 304,3,Gia công chấn bẻ,1.54",
        "6,Cụm 4 thanh la treo góc,La 30x3mm ôm khít bụng nón cụt,Inox SUS 304,4,Cắt hàn TIG,0.86",
        "7,Khung tam giác chân đáy,Thép góc V50x50x2mm ngoại tiếp Ø800mm,Inox SUS 304,3,Vát mòi 60° hàn,3.12",
        f"8,Trụ đứng chịu lực 3 góc,Thép góc V50x50x2mm cao {H3}mm,Inox SUS 304,3,Cắt định hình,1.57",
    ]
