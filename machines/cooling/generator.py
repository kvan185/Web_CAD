import sys
import os
import json
import argparse

def build_solid_model(params, step_out_path, dxf_out_path):
    """
    Xuất STEP và DXF cho Bồn Nia Làm Mát Cà Phê Phi 1500mm
    """
    try:
        import FreeCAD as App
        import Part

        doc = App.newDocument("Cooling")

        D = float(params.get("diameter", 1500))
        H = float(params.get("height", 600))

        cad_source = "/home/kvan185/KhanhVan/CAD/May/Cooling/Cooling_auto.step"
        if os.path.exists(cad_source):
            try:
                s = Part.read(cad_source)
                Part.export([s], step_out_path)
                print(f">> [FreeCAD Success] Đã xuất STEP từ nguồn chính xác: {step_out_path}")
            except Exception as e_s:
                print(f"Warning reading {cad_source}: {e_s}", file=sys.stderr)
        else:
            cyl = Part.makeCylinder(D / 2, H)
            Part.export([cyl], step_out_path)
            print(f">> [FreeCAD Success] Đã xuất STEP fallback: {step_out_path}")

        # DXF vòng tròn thân bồn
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
