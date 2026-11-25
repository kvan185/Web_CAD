import sys
import os
import json
import argparse

def build_solid_model(params, step_out_path, dxf_out_path):
    """
    Sinh mô hình Solid STEP và DXF cho Hệ Thống Cân Định Lượng & Máy Trộn Cà Phê
    Ghép các cụm FreeCAD sẵn có: Than_May_Tron, HopHutHangChuaXay, MayXayCafeTrucNgang, MoTo...
    """
    try:
        import FreeCAD as App
        import Part

        doc = App.newDocument("HeThongCanDinhLuong")

        L = float(params.get("mixerLength", 1250))
        W = float(params.get("mixerWidth", 1000))
        H = float(params.get("mixerHeight", 1800))
        shaft_dia = float(params.get("shaftDia", 65))
        hopper_dia = float(params.get("hopperDia", 1000))

        # Đường dẫn các mô hình nguồn trong CAD
        cad_root = "/home/kvan185/KhanhVan/CAD/HeThongCanDinhLuong"
        step_sources = [
            os.path.join(cad_root, "HopHutHangChuaXay/models/HopHutHangChuaXay_3Chan.step"),
            os.path.join(cad_root, "MayTronBo/models/Than_May_Tron.step"),
            os.path.join(cad_root, "MayXayCafeTrucNgang/models/May_Xay_Cafe_Truc_Ngang.step"),
            os.path.join(cad_root, "MoToGiamToc_MangXa/models/MoTo_Giam_Toc_Mang_Xa_NMRV050.step"),
            os.path.join(cad_root, "MoToGiamToc_VitTaiXien/models/MoTo_Giam_Toc_Vit_Tai_Xien_PF28.step")
        ]

        shapes = []
        for src in step_sources:
            if os.path.exists(src):
                try:
                    s = Part.read(src)
                    shapes.append(s)
                except Exception as e_step:
                    print(f"Warning reading {src}: {e_step}", file=sys.stderr)

        if not shapes:
            # Fallback nếu không có file STEP con: Dựng khối cơ bản
            box = Part.makeBox(L, W, H)
            shapes.append(box)

        compound = Part.makeCompound(shapes)
        Part.export([compound], step_out_path)
        print(f">> [FreeCAD Success] Đã xuất STEP: {step_out_path}")

        # Xuất DXF mặt chiếu phẳng máng trộn
        rect_face = Part.makePlane(L, W)
        Part.export([rect_face], dxf_out_path)
        print(f">> [FreeCAD Success] Đã xuất DXF: {dxf_out_path}")

    except Exception as e:
        print(f">> [FreeCAD Error]: {e}", file=sys.stderr)

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--params", default="{}")
    parser.add_argument("--step", required=True)
    parser.add_argument("--dxf", required=True)
    args, _ = parser.parse_known_args()

    param_dict = json.loads(args.params)
    build_solid_model(param_dict, args.step, args.dxf)
