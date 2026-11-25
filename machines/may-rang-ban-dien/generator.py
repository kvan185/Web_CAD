import sys
import os
import json
import argparse

def build_solid_model(params, step_out_path, dxf_out_path):
    """
    Xuất STEP và DXF cho Máy Rang Bán Điện 120kg/mẻ
    """
    try:
        import FreeCAD as App
        import Part

        doc = App.newDocument("MayRangBanDien")

        R = float(params.get("drumRadius", 450))
        L = float(params.get("drumLength", 1172))

        cad_source = "/home/kvan185/KhanhVan/CAD/May/MayRangBanDien/May_Rang_Ban_Dien_auto.step"
        if os.path.exists(cad_source):
            try:
                s = Part.read(cad_source)
                Part.export([s], step_out_path)
                print(f">> [FreeCAD Success] Đã xuất STEP từ nguồn lắp ráp chuẩn: {step_out_path}")
            except Exception as e_s:
                print(f"Warning reading {cad_source}: {e_s}", file=sys.stderr)
        else:
            outer = Part.makeCylinder(R, L)
            inner = Part.makeCylinder(R - 10, L)
            shell = outer.cut(inner)
            Part.export([shell], step_out_path)
            print(f">> [FreeCAD Success] Đã xuất STEP fallback: {step_out_path}")

        # DXF mặt máy trước
        mat_truoc_dxf = "/home/kvan185/KhanhVan/CAD/May/MayRangBanDien/dxf/mat_truoc_16mm.dxf"
        if os.path.exists(mat_truoc_dxf):
            import shutil
            shutil.copy(mat_truoc_dxf, dxf_out_path)
            print(f">> [FreeCAD Success] Đã copy DXF mặt trước chuẩn: {dxf_out_path}")
        else:
            circ = Part.makeCircle(R)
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
