import sys
import json
import argparse

def build_solid_model(params, step_out_path, dxf_out_path):
    try:
        import FreeCAD as App
        import Part

        doc = App.newDocument("MayRangCui")

        R = float(params.get("drumRadius", 450))
        L = float(params.get("drumLength", 1200))
        thickness = float(params.get("drumThick", 8))
        air_gap = float(params.get("airGap", 20))

        outer_body = Part.makeCylinder(R, L)
        inner_void = Part.makeCylinder(R - thickness, L)
        drum_shell = outer_body.cut(inner_void)

        jacket_body = Part.makeCylinder(R + air_gap + 2.0, L * 1.05)
        jacket_void = Part.makeCylinder(R + air_gap, L * 1.05)
        jacket_shell = jacket_body.cut(jacket_void)

        assembly = Part.makeCompound([drum_shell, jacket_shell])
        Part.export([assembly], step_out_path)
        print(f">> [FreeCAD Success] Đã xuất: {step_out_path}")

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
