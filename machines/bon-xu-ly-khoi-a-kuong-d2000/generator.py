import sys
import json
import argparse

def build_solid_model(params, step_out_path, dxf_out_path):
    try:
        import FreeCAD as App
        import Part

        doc = App.newDocument("BonXuLyKhoiAKuongD2000")

        D = float(params.get("diameter", 2000))
        R = D / 2.0
        wallThick = float(params.get("wallThick", 1.2))
        bodyH = float(params.get("bodyHeight", 3050))
        chimneyD = float(params.get("chimneyDia", 450))
        chimneyR = chimneyD / 2.0

        outer_cyl = Part.makeCylinder(R, bodyH)
        inner_cyl = Part.makeCylinder(R - wallThick, bodyH)
        shell = outer_cyl.cut(inner_cyl)

        chimney_outer = Part.makeCylinder(chimneyR, 450, App.Vector(0, 0, bodyH + 250), App.Vector(0, 0, 1))
        chimney_inner = Part.makeCylinder(chimneyR - wallThick, 450, App.Vector(0, 0, bodyH + 250), App.Vector(0, 0, 1))
        chimney = chimney_outer.cut(chimney_inner)

        full_tower = shell.fuse(chimney)

        Part.export([full_tower], step_out_path)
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
