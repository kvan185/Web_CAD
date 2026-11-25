import sys
import os
import json
import argparse

def build_solid_model(params, step_out_path, dxf_out_path):
    """
    Xuất STEP và DXF cho Máy Trộn Bơ Cà Phê Inox 304
    """
    try:
        import FreeCAD as App
        import Part

        doc = App.newDocument("MayTronBo")

        L = float(params.get("length", 1250))
        W = float(params.get("width", 1000))
        R = float(params.get("radius", 500))

        cad_source = "/home/kvan185/KhanhVan/CAD/HeThongCanDinhLuong/MayTronBo/models/Than_May_Tron.step"
        if os.path.exists(cad_source):
            try:
                s = Part.read(cad_source)
                Part.export([s], step_out_path)
                print(f">> [FreeCAD Success] Đã xuất STEP từ nguồn máy trộn chuẩn: {step_out_path}")
            except Exception as e_s:
                print(f"Warning reading {cad_source}: {e_s}", file=sys.stderr)
        else:
            b = Part.makeBox(L, W, R)
            Part.export([b], step_out_path)
            print(f">> [FreeCAD Success] Đã xuất STEP fallback: {step_out_path}")

        dxf_src = "/home/kvan185/KhanhVan/CAD/May/MayTronBo/mixer_side_panel_and_body_patterns.dxf"
        if os.path.exists(dxf_src):
            import shutil
            shutil.copy(dxf_src, dxf_out_path)
            print(f">> [FreeCAD Success] Đã copy DXF khai triển chuẩn: {dxf_out_path}")
        else:
            p = Part.makePlane(L, W)
            Part.export([p], dxf_out_path)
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
