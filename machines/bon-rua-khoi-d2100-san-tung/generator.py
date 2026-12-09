import sys
import json
import argparse

def build_solid_model(params, step_out_path, dxf_out_path):
    try:
        import FreeCAD as App
        import Part

        doc = App.newDocument("CumNonThuVaCoOngD2100")

        # 1. Nón côn thu Ø2100 -> Ø450 (H = 350mm)
        D_day = float(params.get("diameter", 2100))
        R_day = D_day / 2.0
        D_dinh = float(params.get("chimneyDia", 450))
        R_dinh = D_dinh / 2.0
        H_non = float(params.get("coneTopHeight", 350))
        thick = float(params.get("wallThick", 1.5))

        cone_outer = Part.makeCone(R_day, R_dinh, H_non)
        cone_inner = Part.makeCone(R_day - thick, R_dinh - thick, H_non)
        cone = cone_outer.cut(cone_inner)

        # 2. Cổ ống Ø450 cao 50mm
        H_ong = float(params.get("pipeHeight", 50))
        ong_outer = Part.makeCylinder(R_dinh, H_ong, App.Vector(0, 0, H_non), App.Vector(0, 0, 1))
        ong_inner = Part.makeCylinder(R_dinh - thick, H_ong, App.Vector(0, 0, H_non), App.Vector(0, 0, 1))
        ong = ong_outer.cut(ong_inner)

        # 3. Mặt ram la 30x3mm uốn phẳng (hở 0.1mm)
        gap = 0.1
        R_ram_in = R_dinh + gap
        la_width = float(params.get("ramWidth", 30))
        R_ram_out = R_ram_in + la_width
        t_ram = float(params.get("ramThick", 3.0))

        ram_outer = Part.makeCylinder(R_ram_out, t_ram, App.Vector(0, 0, H_non + H_ong - t_ram), App.Vector(0, 0, 1))
        ram_inner = Part.makeCylinder(R_ram_in, t_ram, App.Vector(0, 0, H_non + H_ong - t_ram), App.Vector(0, 0, 1))
        ram = ram_outer.cut(ram_inner)

        assembly = Part.makeCompound([cone, ong, ram])

        Part.export([assembly], step_out_path)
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
