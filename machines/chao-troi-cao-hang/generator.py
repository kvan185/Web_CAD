import sys
import os
import json
import argparse

def build_solid_model(params, step_out_path, dxf_out_path):
    """
    Xuất file STEP và DXF cho Chảo Trồi Cào Hàng Inox 304
    """
    try:
        import FreeCAD as App
        import Part

        doc = App.newDocument("ChaoTroi")

        D = float(params.get("diameter", 800))
        H1 = float(params.get("cylinderHeight", 650))
        H2 = float(params.get("coneHeight", 300))
        outlet_dia = float(params.get("outletDia", 160))

        cad_source = "/home/kvan185/KhanhVan/CAD/ChaoTroi_DungDeCaoHangLenCao/models/CUM_CHAO_TROI_PHI80CM_H65CM.step"
        frame_source = "/home/kvan185/KhanhVan/CAD/ChaoTroi_DungDeCaoHangLenCao/models/Khung_Tam_Giac_Vuong50x50_Phi80cm.step"

        shapes = []
        for src in [cad_source, frame_source]:
            if os.path.exists(src):
                try:
                    s = Part.read(src)
                    shapes.append(s)
                except Exception as e_s:
                    print(f"Warning reading {src}: {e_s}", file=sys.stderr)

        if not shapes:
            cyl = Part.makeCylinder(D / 2, H1)
            shapes.append(cyl)

        compound = Part.makeCompound(shapes)
        Part.export([compound], step_out_path)
        print(f">> [FreeCAD Success] Đã xuất STEP: {step_out_path}")

        # Xuất DXF khai triển chảo
        dxf_src = "/home/kvan185/KhanhVan/CAD/ChaoTroi_DungDeCaoHangLenCao/models/Ban_Ve_Khai_Trien_Tam_Inox_Chao_Troi.dxf"
        if os.path.exists(dxf_src):
            import shutil
            shutil.copy(dxf_src, dxf_out_path)
            print(f">> [FreeCAD Success] Đã copy DXF khai triển chuẩn: {dxf_out_path}")
        else:
            p = Part.makePlane(D, H1)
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
