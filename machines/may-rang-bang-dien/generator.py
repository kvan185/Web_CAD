import sys
import os
import json
import argparse

def build_solid_model(params, step_out_path, dxf_out_path):
    """
    Xuất STEP và DXF cho Máy Rang Cà Phê Bằng Điện
    """
    try:
        import FreeCAD as App
        import Part

        doc = App.newDocument("MayRangBangDien")

        D = float(params.get("drumDia", 900))
        L = float(params.get("drumLength", 1100))
        t = float(params.get("drumThick", 5))

        cad_source = "/home/kvan185/KhanhVan/CAD/May/MayRangBangDien/TrongMayRangBangDien/Trong_May_Rang_Bang_Dien.step"
        if os.path.exists(cad_source):
            try:
                s = Part.read(cad_source)
                Part.export([s], step_out_path)
                print(f">> [FreeCAD Success] Đã xuất STEP từ nguồn trống điện chuẩn: {step_out_path}")
            except Exception as e_s:
                print(f"Warning reading {cad_source}: {e_s}", file=sys.stderr)
        else:
            outer = Part.makeCylinder(D / 2 + t, L)
            inner = Part.makeCylinder(D / 2, L)
            shell = outer.cut(inner)
            Part.export([shell], step_out_path)
            print(f">> [FreeCAD Success] Đã xuất STEP fallback: {step_out_path}")

        circ = Part.makeCircle(D / 2)
        Part.export([circ], dxf_out_path)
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
