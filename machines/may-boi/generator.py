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
        bed_W = W * 0.9
        motor_bed = Part.makeBox(bed_W, bed_W, 4.0)
        bed_X = -bed_W / 2
        bed_Y = -L / 2 + 50
        bed_Z = H + elev
        motor_bed.translate(App.Vector(bed_X, bed_Y, bed_Z))
        shapes.append(motor_bed)

        # 6. Khối Solid Động cơ giảm tốc Mitsubishi 2.2kW (Xoay 90 độ dọc thân máy)
        # Chân đế mô-tơ (320mm dọc x 260mm ngang)
        base_motor = Part.makeBox(320.0, 260.0, 30.0)
        base_motor.translate(App.Vector(bed_X + (bed_W - 320.0)/2, -130.0, bed_Z + 4.0))
        shapes.append(base_motor)

        # Hộp số giảm tốc
        gearbox = Part.makeBox(220.0, 220.0, 200.0)
        gearbox.translate(App.Vector(bed_X + (bed_W - 220.0)/2 + 40.0, -110.0, bed_Z + 34.0))
        shapes.append(gearbox)

        # Thân mô-tơ điện trụ tròn hướng dọc
        motor_cyl = Part.makeCylinder(105.0, 240.0, App.Vector(bed_X + (bed_W - 220.0)/2 + 40.0, 0, bed_Z + 134.0), App.Vector(-1, 0, 0))
        shapes.append(motor_cyl)

        # Nắp chụp quạt làm mát phía sau
        fan_cover = Part.makeCylinder(98.0, 80.0, App.Vector(bed_X + (bed_W - 220.0)/2 - 200.0, 0, bed_Z + 134.0), App.Vector(-1, 0, 0))
        shapes.append(fan_cover)

        # Cốt trục ra giảm tốc Ø35mm hướng thẳng ra đầu máy
        output_shaft = Part.makeCylinder(17.5, 95.0, App.Vector(bed_X + (bed_W - 220.0)/2 + 150.0, -110.0, bed_Z + 134.0), App.Vector(0, 1, 0))
        shapes.append(output_shaft)

        # Đĩa nhông to Ø240mm (36 răng) chuẩn bản vẽ mục 9 & 10
        big_sprocket = Part.makeCylinder(120.0, 9.5, App.Vector(bed_X + (bed_W - 220.0)/2 + 150.0, -35.0, bed_Z + 134.0), App.Vector(0, 1, 0))
        shapes.append(big_sprocket)

        # May-ơ đúc Ø76mm gá cốt trục
        sprocket_hub = Part.makeCylinder(38.0, 28.0, App.Vector(bed_X + (bed_W - 220.0)/2 + 150.0, -63.0, bed_Z + 134.0), App.Vector(0, 1, 0))
        shapes.append(sprocket_hub)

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
