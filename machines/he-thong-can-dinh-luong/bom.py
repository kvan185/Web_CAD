def generate_bom_rows(params: dict) -> list[str]:
    L = params.get("mixerLength", 1250)
    W = params.get("mixerWidth", 1000)
    H = params.get("mixerHeight", 1800)
    return [
        f"1,Thân bồn máy trộn bơ Inox 304,Lòng {W}x{L}mm uốn cong R500 đáy dày 2mm,Inox SUS 304,1,Tấm chấn CNC,58.5",
        "2,Cặp đầu hồi bồn máy trộn,1000x500mm dày 3mm khoét lỗ cốt Ø66mm,Inox SUS 304,2,Tấm cắt Laser,24.2",
        f"3,Trục chính máy trộn bơ,Ø65mm dài {L+300}mm tiện 2 đầu lắp gối,Thép hợp kim C45,1,Tiện CNC,38.6",
        "4,Cặp cánh xoắn kép gom tâm,Xoắn 270° bản 74x10mm R498mm dày 10ly,Inox SUS 304,2,Uốn xoắn CNC,32.4",
        "5,Cây chống cánh xoắn,Láp tròn Ø36mm dài 391.5mm,Inox SUS 304,6,Tiện cắt,18.8",
        f"6,Khung chân bệ máy trộn,Hộp 50x100mm giằng hộp cao {H}mm,Thép hộp SS400,1,Hàn kết cấu,85.0",
        "7,Hộp hút cấp liệu 3 chân,Phễu côn Ø1000mm xuống Ø80mm chân hộp 50x50,Inox SUS 304,1,Gò hàn Inox,46.0",
        "8,Máy xay cà phê trục ngang 1HP,Động cơ chuẩn IEC vỏ khía chân đế đúc,Việt Hung / Tatung,2,Cụm máy xay,56.0",
        "9,Máng xả bột cà phê,Máng Inox 304 gom liệu dưới 2 máy xay,Inox SUS 304,1,Chấn hàn,14.5",
        "10,Mô tơ giảm tốc máng xả NMRV050,Cốt âm vuông góc tỉ số 1/30,NMRV Italy/Đài Loan,1,Cụm động cơ,12.5",
        "11,Vít tải xiên cấp liệu lên bồn,Ống Inox Ø140mm ruột xoắn bước 120mm,Inox SUS 304,1,Cụm vít tải,48.0",
        "12,Mô tơ giảm tốc vít tải xiên PF28,Mô tơ trục thẳng mặt bích 1HP cốt Ø28mm,Tunglee Đài Loan,1,Cụm động cơ,19.5",
    ]
