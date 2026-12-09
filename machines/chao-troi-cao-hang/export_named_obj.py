import os
import sys
import FreeCAD as App
import Mesh
import MeshPart

fcstd_path = "/home/kvan185/KhanhVan/CAD/ChaoTroi_DungDeCaoHangLenCao/models/ChaoTroi_CaoHang_Phi80cm.FCStd"
out_obj_path = "/home/kvan185/KhanhVan/CAD-HST/public/machines/chao-troi-cao-hang/models/Chao_Troi_Named_Assembly.obj"

print(f">> Opening: {fcstd_path}")
doc = None
if os.path.exists(fcstd_path):
    try:
        doc = App.openDocument(fcstd_path)
    except Exception as e:
        print(f"Error opening FCStd: {e}")

if doc is None or len(doc.Objects) == 0:
    print(">> Generating ChaoTroi assembly via macro logic...")
    doc = App.newDocument("ChaoTroi_Named")
    macro_path = "/home/kvan185/KhanhVan/CAD/ChaoTroi_DungDeCaoHangLenCao/mo_chao_troi_trong_freecad.FCMacro"
    sys.path.insert(0, "/home/kvan185/KhanhVan/CAD/ChaoTroi_DungDeCaoHangLenCao")
    import importlib.util
    spec = importlib.util.spec_from_file_location("mo_chao_troi", macro_path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    mod.tao_toan_bo_cum_chao_troi(doc)

os.makedirs(os.path.dirname(out_obj_path), exist_ok=True)
with open(out_obj_path, "w", encoding="utf-8") as out_f:
    out_f.write("# Named Multi-Part Export for CAD-HST Chao Troi Cao Hang\n")
    v_offset = 0

    for obj in doc.Objects:
        if obj.Name == "Cum_Chao_Troi_Hoan_Chinh" or obj.TypeId == "App::DocumentObjectGroup":
            continue

        mesh = None
        if hasattr(obj, "Shape") and not obj.Shape.isNull():
            mesh = MeshPart.meshFromShape(Shape=obj.Shape, LinearDeflection=0.2, AngularDeflection=0.2)
        elif hasattr(obj, "Mesh") and obj.Mesh is not None:
            mesh = obj.Mesh

        if mesh is not None and mesh.CountPoints > 0:
            print(f"  + Exporting part: {obj.Name} ({mesh.CountPoints} vertices)")
            out_f.write(f"o {obj.Name}\n")
            out_f.write(f"g {obj.Name}\n")
            for p in mesh.Points:
                out_f.write(f"v {p.x:.6f} {p.y:.6f} {p.z:.6f}\n")
            for f in mesh.Facets:
                i1, i2, i3 = f.PointIndices
                out_f.write(f"f {i1 + 1 + v_offset} {i2 + 1 + v_offset} {i3 + 1 + v_offset}\n")
            v_offset += mesh.CountPoints

print(f">> Successfully exported: {out_obj_path} (total vertices: {v_offset})")
