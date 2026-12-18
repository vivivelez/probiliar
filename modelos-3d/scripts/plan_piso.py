# Plantas aéreas por piso (corte a +1,25 m, muros en negro). Uso:
# python plan_piso.py edificio_gales_v3.blend carpeta_salida "Subsuelo,Planta Baja,P2,...,P10" CYCLES 50
import bpy, bmesh, sys, os, math
from mathutils import Vector
a=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else sys.argv[1:]
blend,od,sts=a[0],a[1],a[2].split(',')
eng=a[3] if len(a)>3 else 'BLENDER_EEVEE'; ppm=float(a[4]) if len(a)>4 else 50
order=["Terreno","Subsuelo","Vigas Sub","Planta Baja","Vigas PB","P2","Vigas P2","P3","Vigas P3","P4","Vigas P4","P5","Vigas P5","P6","Vigas P6","P7","Vigas P7","P8","Vigas P8","P9","Vigas P9","P10"]
elev={"Subsuelo":-3.2,"Planta Baja":0,"P2":4.4,"P3":7.9,"P4":11.4,"P5":14.9,"P6":18.4,"P7":21.9,"P8":25.4,"P9":28.9,"P10":32.4}
below={"Subsuelo":"Terreno","Planta Baja":"Vigas Sub","P2":"Vigas PB"}
X0,X1,Y0,Y1=-19,21,-24,20
for st in sts:
    bpy.ops.wm.open_mainfile(filepath=blend)
    sc=bpy.context.scene
    z0=elev[st]; zc=z0+1.25
    keep={st, below.get(st, "Vigas "+order[order.index(st)-2] if st.startswith('P') else None)}
    for ob in list(bpy.data.objects):
        s=ob.get("ifc_storey")
        cols={c.name for c in ob.users_collection}
        hide=False
        if ob.type=='LIGHT': hide=True
        elif s is not None: hide = s not in keep
        else:
            if cols & {"Entorno_Decorativo","Vegetacion","Solo_Render","Luces_Interiores"}: hide=True
            else:
                bb=[ob.matrix_world@Vector(v) for v in ob.bound_box]
                zmin=min(v.z for v in bb); zmax=max(v.z for v in bb)
                hide = not (z0-0.6 < zmin < zc) and not (zmin<zc<zmax and zmin>z0-0.6)
        if hide: bpy.data.objects.remove(ob, do_unlink=True)
    cut=bpy.data.materials.new("Corte"); cut.diffuse_color=(0.03,0.03,0.03,1); cut.use_nodes=True
    b=cut.node_tree.nodes["Principled BSDF"]; b.inputs["Base Color"].default_value=(0.012,0.012,0.012,1); b.inputs["Roughness"].default_value=0.9
    for ob in list(bpy.data.objects):
        if ob.type!='MESH' or ob.get("ifc_storey")!=st: continue
        if not (ob.name.endswith("Estructura") or ob.name.endswith("Carpinteria")): continue
        me=ob.data; mw=ob.matrix_world; inv=mw.inverted()
        bm=bmesh.new(); bm.from_mesh(me); bm.transform(mw)
        r=bmesh.ops.bisect_plane(bm, geom=bm.verts[:]+bm.edges[:]+bm.faces[:], dist=1e-4, plane_co=(0,0,zc), plane_no=(0,0,1), clear_outer=True)
        ce=[e for e in r['geom_cut'] if isinstance(e,bmesh.types.BMEdge) and e.is_valid]
        me.materials.append(cut); mi=len(me.materials)-1
        if ce:
            try:
                f=bmesh.ops.triangle_fill(bm, use_beauty=False, use_dissolve=False, edges=ce, normal=(0,0,1))
                for g in f['geom']:
                    if isinstance(g,bmesh.types.BMFace): g.material_index=mi; g.normal_update()
            except Exception as ex: print("fill fail",ob.name,ex)
        bm.transform(inv); bm.to_mesh(me); bm.free()
        print("cut",ob.name,len(ce))
    # camera
    cd=bpy.data.cameras.new("cam"); cd.type='ORTHO'; w,h=X1-X0,Y1-Y0; cd.ortho_scale=max(w,h)
    co=bpy.data.objects.new("cam",cd); sc.collection.objects.link(co); sc.camera=co
    co.location=((X0+X1)/2,(Y0+Y1)/2,zc+0.02); co.rotation_euler=(0,0,0)
    cd.clip_start=0.005; cd.clip_end=(zc-(z0-0.9))
    sc.render.resolution_x=int(w*ppm); sc.render.resolution_y=int(h*ppm); sc.render.resolution_percentage=100
    # light: sun + white world
    sd=bpy.data.lights.new("sun",'SUN'); sd.energy=3.6; sd.angle=math.radians(8)
    so=bpy.data.objects.new("sun",sd); sc.collection.objects.link(so); so.rotation_euler=(math.radians(28),math.radians(-14),math.radians(30))
    wo=bpy.data.worlds.new("w"); wo.use_nodes=True; bg=wo.node_tree.nodes["Background"]; bg.inputs[0].default_value=(1,1,1,1); bg.inputs[1].default_value=1.5; sc.world=wo
    sc.render.film_transparent=True
    sc.render.engine=eng
    if eng=='CYCLES':
        sc.cycles.samples=48; sc.cycles.use_denoising=True; sc.cycles.max_bounces=4
    else:
        try:
            sc.eevee.taa_render_samples=32; sc.eevee.use_raytracing=False
        except Exception as ex: print(ex)
    sc.view_settings.view_transform='Standard'; sc.view_settings.look='None'; sc.view_settings.exposure=-0.35
    sc.render.image_settings.file_format='PNG'; sc.render.image_settings.color_mode='RGBA'
    sc.render.filepath=os.path.join(od,f"planta_{st.replace(' ','_')}.png")
    bpy.ops.render.render(write_still=True)
