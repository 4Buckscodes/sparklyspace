import bpy, math, random, sys
from mathutils import Vector, Euler

OUT = sys.argv[sys.argv.index('--') + 1]
RES_X = int(sys.argv[sys.argv.index('--') + 2]); RES_Y = int(RES_X * 2 / 3)
SAMPLES = int(sys.argv[sys.argv.index('--') + 3])
random.seed(4)

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = SAMPLES
sc.cycles.use_denoising = True; sc.cycles.denoiser = 'OPENIMAGEDENOISE'
sc.cycles.max_bounces = 8; sc.cycles.diffuse_bounces = 4; sc.cycles.glossy_bounces = 4; sc.cycles.transmission_bounces = 6
sc.render.resolution_x = RES_X; sc.render.resolution_y = RES_Y; sc.render.resolution_percentage = 100
sc.render.image_settings.file_format = 'PNG'; sc.render.filepath = OUT
sc.view_settings.view_transform = 'AgX'
try: sc.view_settings.look = 'AgX - Medium High Contrast'
except Exception: pass
sc.view_settings.exposure = 0.7

# ---------- helpers ----------
def mat(name, color, rough=0.5, metal=0.0, coat=0.0, emit=None, emit_s=0.0, trans=0.0, ior=1.45, spec=0.5):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1); b.inputs['Roughness'].default_value = rough; b.inputs['Metallic'].default_value = metal
    for k, v in (('Coat Weight', coat), ('Transmission Weight', trans), ('IOR', ior), ('Specular IOR Level', spec)):
        if k in b.inputs: b.inputs[k].default_value = v
    if emit is not None:
        b.inputs['Emission Color'].default_value = (*emit, 1); b.inputs['Emission Strength'].default_value = emit_s
    return m

def bevel(o, w=0.01, seg=3):
    md = o.modifiers.new('bev', 'BEVEL'); md.width = w; md.segments = seg; md.limit_method = 'ANGLE'
    return o

def box(name, size, loc, m, bev=0.008, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot); o = bpy.context.object; o.name = name
    o.scale = size; bpy.ops.object.transform_apply(scale=True)
    o.data.materials.append(m); bevel(o, bev) if bev else None
    return o

def cylinder(name, r, h, loc, m, rot=(0, 0, 0), verts=32, bev=0):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, location=loc, rotation=rot, vertices=verts); o = bpy.context.object; o.name = name
    o.data.materials.append(m); bpy.ops.object.shade_smooth()
    if bev: bevel(o, bev)
    return o

def sphere(name, r, loc, m, scale=(1, 1, 1), rot=(0, 0, 0), seg=24):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=seg, ring_count=seg // 2, rotation=rot); o = bpy.context.object; o.name = name
    o.scale = scale; o.data.materials.append(m); bpy.ops.object.shade_smooth()
    return o


# ---------- materials ----------
def tile_mat(name, c1, c2, scale, rough, bump=0.0, tile=0.5, noise_scale=300):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; n = nt.nodes; l = nt.links
    b = n['Principled BSDF']; b.inputs['Roughness'].default_value = rough
    tc = n.new('ShaderNodeTexCoord'); mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (scale, scale, scale)
    br = n.new('ShaderNodeTexBrick'); br.offset = 0.0; br.squash = 1.0
    br.inputs['Color1'].default_value = (*c1, 1); br.inputs['Color2'].default_value = (*c2, 1); br.inputs['Mortar'].default_value = (c1[0] * .55, c1[1] * .55, c1[2] * .55, 1)
    br.inputs['Mortar Size'].default_value = 0.012; br.inputs['Brick Width'].default_value = 1.0; br.inputs['Row Height'].default_value = 1.0; br.inputs['Bias'].default_value = 0.0
    nz = n.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = noise_scale; nz.inputs['Detail'].default_value = 8
    bm = n.new('ShaderNodeBump'); bm.inputs['Strength'].default_value = bump
    l.new(tc.outputs['Object'], mp.inputs['Vector']); l.new(mp.outputs['Vector'], br.inputs['Vector']); l.new(mp.outputs['Vector'], nz.inputs['Vector'])
    l.new(br.outputs['Color'], b.inputs['Base Color']); l.new(nz.outputs['Fac'], bm.inputs['Height']); l.new(bm.outputs['Normal'], b.inputs['Normal'])
    return m


wtile = tile_mat('walltile', (0.9, 0.93, 0.95), (0.88, 0.91, 0.94), 3.3, 0.12, bump=0.02, noise_scale=40)
ftile = tile_mat('floortile', (0.52, 0.56, 0.6), (0.5, 0.54, 0.58), 1.7, 0.1, bump=0.02, noise_scale=40)
for m_ in (wtile, ftile):
    b_ = m_.node_tree.nodes['Principled BSDF']; b_.inputs['Coat Weight'].default_value = 0.6; b_.inputs['Coat Roughness'].default_value = 0.05
    for n_ in m_.node_tree.nodes:
        if n_.type == 'TEX_BRICK': n_.inputs['Mortar Size'].default_value = 0.02; n_.inputs['Mortar'].default_value = (0.62, 0.66, 0.7, 1)
ceil_m = mat('ceil', (0.92, 0.92, 0.9), 0.9)
porc = mat('porc', (0.95, 0.96, 0.97), 0.05, coat=1.0)
chrome = mat('chrome', (0.9, 0.92, 0.95), 0.06, metal=1.0)
mirror = mat('mirror', (0.92, 0.94, 0.97), 0.015, metal=1.0)
panel = mat('panel', (0.1, 0.42, 0.66), 0.32, coat=0.5)
panel_b = mat('panelb', (0.08, 0.36, 0.58), 0.32, coat=0.5)
counter = mat('counter', (0.93, 0.94, 0.95), 0.15, coat=0.7)
cab = mat('cab', (0.86, 0.88, 0.9), 0.3, coat=0.3)
led = mat('led', (1, 1, 1), 1.0, emit=(1.0, 0.97, 0.92), emit_s=14.0)
black = mat('black', (0.02, 0.02, 0.02), 0.4)
white_pl = mat('white_plastic', (0.93, 0.93, 0.93), 0.3, coat=0.4)
steel = mat('steel', (0.7, 0.72, 0.75), 0.3, metal=1.0)
frame_m = mat('frame', (0.12, 0.13, 0.15), 0.35, metal=0.8)
daylight = mat('daylight', (1, 1, 1), 1.0, emit=(0.85, 0.93, 1.0), emit_s=9.0)
roll = mat('roll', (0.95, 0.95, 0.93), 0.9)
green = mat('green', (0.15, 0.7, 0.3), 0.4, emit=(0.1, 0.8, 0.25), emit_s=0.6)

RX, RY, RZ = 7.0, 6.4, 2.8
box('floor', (RX, RY, 0.2), (0, 0, -0.1), ftile, bev=0)
box('ceiling', (RX, RY, 0.2), (0, 0, RZ + 0.1), ceil_m, bev=0)
box('wall_back', (RX, 0.2, RZ), (0, RY / 2 + 0.1, RZ / 2), wtile, bev=0)
box('wall_front', (RX, 0.2, RZ), (0, -RY / 2 - 0.1, RZ / 2), wtile, bev=0)
box('wall_left', (0.2, RY, RZ), (-RX / 2 - 0.1, 0, RZ / 2), wtile, bev=0)
box('wall_right', (0.2, RY, RZ), (RX / 2 + 0.1, 0, RZ / 2), wtile, bev=0)
# skirting + gold-free simple
# ceiling lights
for ix in (-1, 0, 1):
    for iy in (-1, 0, 1):
        box('ledframe', (0.62, 0.62, 0.02), (ix * 2.2, iy * 2.0, RZ - 0.01), frame_m, 0.003); box('led', (0.58, 0.58, 0.01), (ix * 2.2, iy * 2.0, RZ - 0.025), led, 0)
# frosted window on left wall
box('win_frame', (0.06, 1.3, 0.9), (-RX / 2 + 0.03, -0.6, 1.9), frame_m, 0.004); box('win', (0.02, 1.2, 0.8), (-RX / 2 + 0.07, -0.6, 1.9), daylight, 0)

# ---- cubicles along back wall ----
SD = 1.7; y0 = RY / 2 - SD; part_x = [-3.0, -1.8, -0.6, 0.6, 1.8]
for px in part_x:
    box('partition', (0.025, SD, 1.95), (px, y0 + SD / 2, 0.15 + 1.95 / 2), panel_b, 0.006)
    cylinder('foot', 0.02, 0.15, (px, y0 + 0.05, 0.075), steel, verts=12)
box('headrail', (4.85, 0.03, 0.04), (-0.6, y0 - 0.0, 2.12), steel, 0.004)
centers = [-2.4, -1.2, 0.0, 1.2]
def toilet(xc):
    sphere('bowl', 0.21, (xc, RY / 2 - 0.62, 0.36), porc, (1.0, 1.55, 0.78), seg=32)
    box('cistern', (0.42, 0.2, 0.42), (xc, RY / 2 - 0.12, 0.7), porc, 0.04)
    cylinder('seat', 0.2, 0.025, (xc, RY / 2 - 0.62, 0.5), mat('seatw', (0.97, 0.97, 0.97), 0.18, coat=0.5), verts=40).scale = (1.0, 1.5, 1.0)
    box('flush', (0.09, 0.02, 0.05), (xc, RY / 2 - 0.2, 0.92), chrome, 0.006)
    box('rollbox', (0.17, 0.12, 0.17), (xc + 0.5, RY / 2 - 0.1, 0.78), white_pl, 0.02); cylinder('roll', 0.05, 0.1, (xc + 0.5, RY / 2 - 0.15, 0.78), roll, rot=(0, math.pi / 2, 0), verts=24)
for i, xc in enumerate(centers):
    toilet(xc)
    # door: hinge at left edge, placed directly in world space
    sg = -1 if i == 2 else 1; hinge = xc - sg * 0.575; th = math.radians(85) if i == 2 else 0.0; cs, sn = math.cos(th), math.sin(th)
    def DW(lx, ly, lz): return (hinge + lx * cs - ly * sn, y0 + lx * sn + ly * cs, lz)
    d = box('door', (1.15, 0.025, 1.85), DW(sg * 0.575, 0, 1.075), panel, 0.006, (0, 0, th))
    box('lock', (0.07, 0.03, 0.11), DW(sg * 1.0, 0.025, 1.0), chrome, 0.01, (0, 0, th))
    box('ind', (0.04, 0.005, 0.04), DW(sg * 1.0, 0.04, 1.13), green if i == 2 else mat('red%d' % i, (0.75, 0.1, 0.1), 0.4, emit=(0.9, 0.1, 0.1), emit_s=0.5), 0, (0, 0, th))
# ---- vanity on right wall ----
VY0, VY1 = -2.6, 1.0
box('vanity_cab', (0.5, VY1 - VY0, 0.78), (RX / 2 - 0.27, (VY0 + VY1) / 2, 0.42), cab, 0.012)
top = box('vanity_top', (0.58, VY1 - VY0 + 0.04, 0.04), (RX / 2 - 0.31, (VY0 + VY1) / 2, 0.82), counter, 0.01)
for k, yy in enumerate((-2.0, -0.8, 0.4)):
    # hole + basin
    bpy.ops.mesh.primitive_cylinder_add(radius=0.2, depth=0.2, location=(RX / 2 - 0.31, yy, 0.82), vertices=48); cut = bpy.context.object
    bm = top.modifiers.new(f'cut{k}', 'BOOLEAN'); bm.operation = 'DIFFERENCE'; bm.object = cut; cut.hide_render = True; cut.display_type = 'WIRE'
    bpy.ops.mesh.primitive_cylinder_add(radius=0.2, depth=0.16, location=(RX / 2 - 0.31, yy, 0.76), vertices=48, end_fill_type='NOTHING'); wall_ = bpy.context.object; wall_.data.materials.append(porc); bpy.ops.object.shade_smooth()
    bpy.ops.mesh.primitive_circle_add(radius=0.2, location=(RX / 2 - 0.31, yy, 0.69), vertices=48, fill_type='NGON'); bt = bpy.context.object; bt.data.materials.append(porc)
    cylinder('drain', 0.025, 0.004, (RX / 2 - 0.31, yy, 0.692), chrome, verts=16)
    cylinder('tapbase', 0.018, 0.2, (RX / 2 - 0.52, yy, 0.94), chrome, verts=20)
    cylinder('spout', 0.013, 0.16, (RX / 2 - 0.44, yy, 1.04), chrome, rot=(0, math.pi / 2, 0), verts=16)
    box('lever', (0.03, 0.015, 0.06), (RX / 2 - 0.52, yy + 0.04, 1.02), chrome, 0.004)
for yy in (-1.4, -0.2):
    box('soap', (0.07, 0.07, 0.17), (RX / 2 - 0.5, yy, 0.93), white_pl, 0.012); cylinder('pump', 0.01, 0.04, (RX / 2 - 0.5, yy, 1.04), chrome, verts=12)
box('mirror', (0.02, 3.9, 1.1), (RX / 2 - 0.015, -0.8, 1.75), mirror, 0)
box('mframe', (0.04, 3.96, 0.03), (RX / 2 - 0.03, -0.8, 2.31), steel, 0.004); box('mframe2', (0.04, 3.96, 0.03), (RX / 2 - 0.03, -0.8, 1.19), steel, 0.004)
box('dryer', (0.2, 0.3, 0.55), (RX / 2 - 0.12, 1.5, 1.2), white_pl, 0.05)
cylinder('bin', 0.16, 0.6, (RX / 2 - 0.25, -2.85, 0.3), steel, verts=32)
box('towel', (0.14, 0.3, 0.42), (RX / 2 - 0.1, -3.0, 1.35), steel, 0.02)
# faint floor drain
cylinder('fd', 0.07, 0.005, (-1.0, -0.5, 0.003), steel, verts=24)

# ---------- lighting ----------
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs['Strength'].default_value = 0.0
# camera
cam = bpy.data.cameras.new('cam'); cam.lens = 22; cam.sensor_width = 36; cam.dof.use_dof = True; cam.dof.aperture_fstop = 11
co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
co.location = (-1.3, -2.8, 1.45); target = Vector((0.5, 1.9, 0.95)); co.rotation_euler = (target - co.location).to_track_quat('-Z', 'Y').to_euler()
cam.dof.focus_distance = (target - co.location).length * 0.85
sc.view_settings.exposure = 0.6
bpy.ops.render.render(write_still=True)
print('rendered', OUT)
