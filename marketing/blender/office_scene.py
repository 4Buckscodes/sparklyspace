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

carpet = tile_mat('carpet', (0.13, 0.15, 0.19), (0.115, 0.135, 0.17), 2.0, 0.95, bump=0.35, noise_scale=900)
wall_m = mat('wall', (0.93, 0.93, 0.9), 0.85)
ceil_m = tile_mat('ceiling', (0.9, 0.9, 0.88), (0.88, 0.88, 0.86), 1.67, 0.9, bump=0.05, noise_scale=120)
desk_top = mat('desktop', (0.93, 0.93, 0.92), 0.28, coat=0.2)
metal = mat('metal', (0.75, 0.77, 0.8), 0.28, metal=1.0)
black = mat('black', (0.015, 0.016, 0.018), 0.45)
fabric = mat('chairfab', (0.02, 0.022, 0.026), 0.9)
glass = mat('glass', (0.95, 0.98, 1.0), 0.0, trans=1.0, ior=1.45)
frame_m = mat('frame', (0.12, 0.13, 0.15), 0.35, metal=0.8)
screen_m = mat('screen', (0.01, 0.02, 0.04), 0.15, emit=(0.08, 0.2, 0.42), emit_s=0.12)
white_pl = mat('white_plastic', (0.9, 0.9, 0.9), 0.35)
pot = mat('pot', (0.92, 0.92, 0.9), 0.3, coat=0.4)
leaf = mat('leaf', (0.07, 0.3, 0.08), 0.45, coat=0.15)
led = mat('led', (1, 1, 1), 1.0, emit=(1.0, 0.97, 0.92), emit_s=11.0)
accent = mat('accent', (0.04, 0.12, 0.34), 0.7)
board = mat('board', (0.95, 0.95, 0.96), 0.12, coat=0.6)
mug_m = mat('mug', (0.9, 0.92, 0.95), 0.2, coat=0.6)
paper_m = mat('paper', (0.9, 0.9, 0.88), 0.9)

# ---------- room (x right, y depth, z up). room 12 x 9 x 2.9 ----------
RX, RY, RZ = 12.0, 9.0, 2.9
box('floor', (RX, RY, 0.2), (0, 0, -0.1), carpet, bev=0)
box('ceiling', (RX, RY, 0.2), (0, 0, RZ + 0.1), ceil_m, bev=0)
box('wall_left', (0.2, RY, RZ), (-RX / 2 - 0.1, 0, RZ / 2), wall_m, bev=0)
box('wall_right', (0.2, RY, RZ), (RX / 2 + 0.1, 0, RZ / 2), wall_m, bev=0)
box('wall_front', (RX, 0.2, RZ), (0, -RY / 2 - 0.1, RZ / 2), wall_m, bev=0)
# back wall with 3 windows
WY = RY / 2 + 0.1; wx = [-3.6, 0.0, 3.6]; ww, sill, wh = 3.0, 0.9, 1.7
box('back_low', (RX, 0.2, sill), (0, WY, sill / 2), wall_m, bev=0)
box('back_high', (RX, 0.2, RZ - sill - wh), (0, WY, sill + wh + (RZ - sill - wh) / 2), wall_m, bev=0)
edges = [-RX / 2] + sum([[x - ww / 2, x + ww / 2] for x in wx], []) + [RX / 2]
for i in range(0, len(edges), 2):
    a, b = edges[i], edges[i + 1]
    box(f'pier{i}', (b - a, 0.2, wh), ((a + b) / 2, WY, sill + wh / 2), wall_m, bev=0)
for x in wx:
    for dx in (-ww / 2 + 0.03, 0, ww / 2 - 0.03): box('mull', (0.06, 0.1, wh), (x + dx, WY - 0.05, sill + wh / 2), frame_m, 0.004)
    for dz in (0.03, wh - 0.03): box('rail', (ww, 0.1, 0.06), (x, WY - 0.05, sill + dz), frame_m, 0.004)
    box('sillplate', (ww + 0.1, 0.25, 0.04), (x, WY - 0.12, sill - 0.02), white_pl, 0.004)
# ceiling led panels (recessed look: dark frame + emissive)
for ix in range(-2, 3):
    for iy in range(-1, 3):
        x, y = ix * 2.4, iy * 2.4 - 0.6
        box('ledframe', (0.62, 0.62, 0.02), (x, y, RZ - 0.01), frame_m, 0.003)
        box('led', (0.58, 0.58, 0.01), (x, y, RZ - 0.025), led, 0)
# accent wall + whiteboard right wall
box('accent', (0.04, 5.2, 2.1), (RX / 2 - 0.02, 0.2, 1.25), accent, 0.01)
box('whiteboard', (0.03, 2.4, 1.1), (RX / 2 - 0.06, 0.2, 1.5), board, 0.005)
box('wbtray', (0.06, 2.4, 0.03), (RX / 2 - 0.08, 0.2, 0.93), metal, 0.003)
# skirting
box('skirt_b', (RX, 0.02, 0.1), (0, RY / 2 - 0.01, 0.05), white_pl, 0.003); box('skirt_r', (0.02, RY, 0.1), (RX / 2 - 0.01, 0, 0.05), white_pl, 0.003)

# ---------- furniture ----------
def desk(cx, cy, rot=0.0):
    c, s = math.cos(rot), math.sin(rot)
    def P(dx, dy, z): return (cx + dx * c - dy * s, cy + dx * s + dy * c, z)
    top = box('dtop', (1.6, 0.8, 0.035), P(0, 0, 0.74), desk_top, 0.012, (0, 0, rot))
    for dx in (-0.72, 0.72):
        for dy in (-0.34, 0.34): cylinder('leg', 0.022, 0.72, P(dx, dy, 0.36), metal, verts=24)
        box('rail', (0.03, 0.7, 0.03), P(dx, 0, 0.12), metal, 0.004, (0, 0, rot))
    box('modesty', (1.45, 0.02, 0.38), P(0, 0.36, 0.52), white_pl, 0.004, (0, 0, rot))
    # monitor
    cylinder('mstand', 0.012, 0.22, P(0, 0.22, 0.86), black, verts=16); box('mbase', (0.26, 0.17, 0.012), P(0, 0.19, 0.76), black, 0.004, (0, 0, rot))
    box('mon', (0.6, 0.025, 0.36), P(0, 0.2, 1.02), black, 0.006, (0, 0, rot)); box('scr', (0.575, 0.004, 0.335), P(0, 0.186, 1.02), screen_m, 0, (0, 0, rot))
    box('kb', (0.4, 0.14, 0.015), P(0, -0.12, 0.765), black, 0.004, (0, 0, rot)); sphere('mouse', 0.035, P(0.34, -0.1, 0.77), black, (1, 1.6, .6))
    if random.random() < 0.7:
        cylinder('mug', 0.04, 0.09, P(-0.5, 0.0, 0.81), mug_m, verts=24)
    if random.random() < 0.7: box('pad', (0.21, 0.15, 0.01), P(-0.35, -0.2, 0.765), paper_m, 0.002, (0, 0, rot + random.uniform(-.2, .2)))
    # chair (facing desk)
    zc = 0.0; ox, oy = P(0, -0.85, 0)[0], P(0, -0.85, 0)[1]
    def Q(dx, dy, z): return (ox + dx * c - dy * s, oy + dx * s + dy * c, z)
    cylinder('lift', 0.03, 0.32, Q(0, 0, 0.3), metal, verts=16)
    for k in range(5):
        a = k / 5 * math.tau + rot; arm = box('arm', (0.3, 0.045, 0.03), (ox + math.cos(a) * 0.15, oy + math.sin(a) * 0.15, 0.07), black, 0.008, (0, 0, a))
        sphere('wheel', 0.03, (ox + math.cos(a) * 0.3, oy + math.sin(a) * 0.3, 0.035), black, seg=12)
    box('seat', (0.5, 0.48, 0.09), Q(0, 0, 0.5), fabric, 0.035, (0, 0, rot)); box('back', (0.46, 0.07, 0.5), Q(0, -0.24, 0.82), fabric, 0.03, (-0.08, 0, rot))
    box('lumbar', (0.2, 0.05, 0.28), Q(0, -0.2, 0.6), black, 0.02, (0, 0, rot))
    for dx in (-0.27, 0.27): box('armrest', (0.05, 0.28, 0.025), Q(dx, 0.0, 0.66), black, 0.01, (0, 0, rot)); box('armpost', (0.03, 0.03, 0.17), Q(dx, 0.02, 0.58), black, 0.006)

for x in (-4.2, -1.4, 1.4, 4.2):
    desk(x, 1.2, math.pi); desk(x, -1.9, 0.0)
# a few desks rotated a bit for natural look handled by position; plants and cooler
def plant(x, y, s=1.0):
    cylinder('pot', 0.2 * s, 0.4 * s, (x, y, 0.2 * s), pot, verts=32, bev=0.01)
    for i in range(14):
        a = random.uniform(0, math.tau); t = random.uniform(.25, .7)
        sphere('leaf', 0.18 * s, (x + math.cos(a) * .12 * s, y + math.sin(a) * .12 * s, 0.7 * s + random.uniform(0, .25) * s), leaf, (0.35, 1.2, 0.08), (math.sin(a) * t, -math.cos(a) * t, a), seg=12)
plant(5.4, 3.6, 1.2); plant(-5.4, 3.6, 1.0)
for dx in (-4.2 + .55, 1.4 + .55): plant(dx, 1.45, 0.28)
# water cooler
box('cooler', (0.35, 0.35, 0.95), (-2.0, 4.2, 0.48), white_pl, 0.03); cylinder('bottle', 0.14, 0.4, (-2.0, 4.2, 1.18), mat('water', (0.7, 0.88, 1.0), 0.02, trans=1.0, ior=1.33), verts=32)
# glass partitions between desk pairs
for x in (-2.8, 0.0, 2.8):
    box('part', (0.02, 1.4, 1.3), (x, -0.35, 1.05), glass, 0); box('pf1', (0.04, 1.4, 0.03), (x, -0.35, 0.4), frame_m, 0.004); box('pf2', (0.04, 1.4, 0.03), (x, -0.35, 1.7), frame_m, 0.004)

# ---------- lighting ----------
w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
bg = w.node_tree.nodes['Background']
gt = w.node_tree.nodes.new('ShaderNodeTexGradient'); mpn = w.node_tree.nodes.new('ShaderNodeMapping'); tc = w.node_tree.nodes.new('ShaderNodeTexCoord'); ramp = w.node_tree.nodes.new('ShaderNodeValToRGB')
ramp.color_ramp.elements[0].color = (0.95, 0.96, 0.97, 1); ramp.color_ramp.elements[1].color = (0.45, 0.68, 0.95, 1); ramp.color_ramp.elements[0].position = 0.5; ramp.color_ramp.elements[1].position = 0.9
mpn.inputs['Rotation'].default_value = (0, math.pi / 2, 0)
w.node_tree.links.new(tc.outputs['Generated'], mpn.inputs['Vector']); w.node_tree.links.new(mpn.outputs['Vector'], gt.inputs['Vector']); w.node_tree.links.new(gt.outputs['Fac'], ramp.inputs['Fac']); w.node_tree.links.new(ramp.outputs['Color'], bg.inputs['Color'])
bg.inputs['Strength'].default_value = 3.2
sun = bpy.data.lights.new('sun', 'SUN'); sun.energy = 6.0; sun.angle = math.radians(2.5); sun.color = (1.0, 0.95, 0.88)
so = bpy.data.objects.new('sun', sun); sc.collection.objects.link(so)
d = Vector((0.35, -0.8, -0.45)).normalized(); so.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()

# ---------- camera ----------
cam = bpy.data.cameras.new('cam'); cam.lens = 21; cam.sensor_width = 36
cam.dof.use_dof = True; cam.dof.aperture_fstop = 11
co = bpy.data.objects.new('cam', cam); sc.collection.objects.link(co); sc.camera = co
co.location = (-5.4, -4.2, 1.5); target = Vector((1.4, 2.4, 1.0))
co.rotation_euler = (target - co.location).to_track_quat('-Z', 'Y').to_euler()
cam.dof.focus_distance = (target - co.location).length * 0.8
bpy.ops.render.render(write_still=True)
print('rendered', OUT)
