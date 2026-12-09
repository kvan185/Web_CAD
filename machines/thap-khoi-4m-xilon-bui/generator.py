import sys
import json
import argparse

def build_solid_model(params, step_out_path, dxf_out_path):
    try:
        import FreeCAD as App
        import Part

        doc = App.newDocument("ThapKhoi4mXilonBui")

        D = float(params.get("diameter", 1200))
        R = D / 2.0
        totalH = float(params.get("totalHeight", 4000))
        wallThick = float(params.get("wallThick", 1.2))

        outer_cyl = Part.makeCylinder(R, totalH * 0.75)
        inner_cyl = Part.makeCylinder(R - wallThick, totalH * 0.75)
        shell = outer_cyl.cut(inner_cyl)

        Part.export([shell], step_out_path)
        print(f">> [FreeCAD Success] Đã xuất STEP: {step_out_path}")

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
