import bpy,math
bpy.ops.wm.read_factory_settings(use_empty=True)
p=[(0,.09),(.81,.09),(.83,0),(.94,0),(.97,.14)]
for i in range(33):
 t=i/32
 p.append((.98+1.03*math.sin(t*1.35),.15+1.22*(1-math.cos(t*1.35))/.781))
p.extend([(2,1.4),(1.99,1.43),(1.95,1.445),(1.91,1.42)])
p.extend([(x-.09,y+.09) for x,y in p[5:36][::-1]]+[(0,.24)])
n=128
m=bpy.data.meshes.new('Porcelain')
m.from_pydata([(r*math.cos(i*math.tau/n),r*math.sin(i*math.tau/n),z) for r,z in p for i in range(n)],[],[(j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i) for j in range(len(p)-1) for i in range(n)])
for f in m.polygons:f.use_smooth=True
o=bpy.data.objects.new('Bowl',m);bpy.context.collection.objects.link(o)
bpy.ops.export_scene.gltf(filepath=bpy.path.abspath(__import__('os').path.abspath('public/bowl.glb')))
