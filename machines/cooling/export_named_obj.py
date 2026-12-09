import os
import sys
import FreeCAD as App
import Mesh
import MeshPart

fcstd_path = "/home/kvan185/KhanhVan/CAD/May/Cooling/Cooling.FCStd"
out_obj_path = "/home/kvan185/KhanhVan/CAD-HST/public/machines/cooling/models/Cooling_Named_Assembly.obj"

print(f">> Opening: {fcstd_path}")
doc = App.openDocument(fcstd_path)

os.makedirs(os.path.dirname(out_obj_path), exist_ok=True)
with open(out_obj_path, "w", encoding="utf-8") as out_f:
    out_f.write("# Named Multi-Part Export for CAD-HST Cooling\n")
    v_offset = 0

    for obj in doc.Objects:
        if obj.Name == "Cum_Bon_Lam_Mat_Hoan_Chinh":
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
