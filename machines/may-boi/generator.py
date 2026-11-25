import sys
import json
import argparse
from pathlib import Path

def build_solid_model(params, step_out_path, dxf_out_path):
    try:
        import FreeCAD as App
        import Part

        doc = App.newDocument("MayBoi")

        L = float(params.get("length", 1650))
        W = float(params.get("width", 450))
        H = float(params.get("height", 250))
        d = float(params.get("shaftDiameter", 40)) / 2
        t = float(params.get("thickness", 3.0))
        elev = float(params.get("motorElevation", 83))
        shaft_L = L + 200.0

        shapes = []

        # 1. Lưng máng U
        top_plate = Part.makeBox(W, L, t)
        top_plate.translate(App.Vector(-W/2, -L/2, H))
        shapes.append(top_plate)

        # 2. Vách trái và vách phải
        wall_left = Part.makeBox(t, L, H)
        wall_left.translate(App.Vector(-W/2, -L/2, 0))
        shapes.append(wall_left)

        wall_right = Part.makeBox(t, L, H)
        wall_right.translate(App.Vector(W/2 - t, -L/2, 0))
        shapes.append(wall_right)

        # 3. 2 Tấm bít đầu hồi
        front_plate = Part.makeBox(W, 4.0, H + 50)
        front_plate.translate(App.Vector(-W/2, -L/2 - 4.0, -25))
        shapes.append(front_plate)

        back_plate = Part.makeBox(W, 4.0, H + 50)
        back_plate.translate(App.Vector(-W/2, L/2, -25))
        shapes.append(back_plate)

        # 4. Cụm 3 cây trục láp tròn
        s1 = Part.makeCylinder(d, shaft_L, App.Vector(-W*0.32, -shaft_L/2, H*0.75), App.Vector(0, 1, 0))
        s2 = Part.makeCylinder(d, shaft_L, App.Vector(W*0.32, -shaft_L/2, H*0.75), App.Vector(0, 1, 0))
        s3 = Part.makeCylinder(d, shaft_L, App.Vector(0, -shaft_L/2, H*0.3), App.Vector(0, 1, 0))
        shapes.extend([s1, s2, s3])

        # 5. Tấm bệ mô-tơ treo 45x45cm
        motor_bed = Part.makeBox(W * 0.9, W * 0.9, 4.0)
        motor_bed.translate(App.Vector(-W*0.45, -L/2 + 50, H + elev))
        shapes.append(motor_bed)

        compound = Part.makeCompound(shapes)
        Part.export([compound], step_out_path)
        print(f">> [FreeCAD Success] Đã xuất STEP Máy Bới: {step_out_path}")

    except Exception as e:
        print(f">> [FreeCAD Error Máy Bới]: {e}", file=sys.stderr)

if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--params", default="{}")
    parser.add_argument("--step", required=True)
    parser.add_argument("--dxf", required=True)
    args, _ = parser.parse_known_args()

    param_dict = json.loads(args.params)
    build_solid_model(param_dict, args.step, args.dxf)
