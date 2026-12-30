"""Regenerate fitted clothing and hands with blender -b -P model.py."""
import bpy, json, math
from mathutils import Vector
from math import sin,cos,pi
bpy.ops.wm.read_factory_settings(use_empty=True)
parts={}
def mesh(name,V,F,sub=1):
 m=bpy.data.meshes.new(name);m.from_pydata(V,[],F);m.update()
 obj=bpy.data.objects.new(name,m);bpy.context.collection.objects.link(obj)
 bpy.context.view_layer.objects.active=obj
 if sub:
  mod=obj.modifiers.new('Smooth tailoring','SUBSURF');mod.levels=sub
  bpy.ops.object.modifier_apply(modifier=mod.name)
 m=obj.data;m.calc_loop_triangles()
 parts[name]=[[round(x,5) for v in m.vertices for x in v.co],[k for tri in m.loop_triangles for k in tri.vertices]]
def loft(name,rings,wrinkle=.003,n=16):
 V=[];F=[]
 for j,(y,x,z,w,d) in enumerate(rings):
  for i in range(n):
   a=2*pi*i/n
   f=wrinkle*(sin(5*a+j*.76)+.45*cos(7*a-j*2.5))
   V.append((x+sin(a)*(w+f),y+f*.9,z+cos(a)*(d+f)))
   k=j*n+i;l=j*n+(i+1)%n
   if j:F.append((k-n,l-n,l,k))
 F.extend([tuple(reversed(range(n))),tuple(range(len(V)-n,len(V)))])
 mesh(name,V,F)
loft('sweater',[(.855,0,0,.179,.128),(.865,0,0,.186,.132),(.904,0,0,.186,.133),(.917,0,0,.205,.151),(.952,0,.002,.214,.155),(.969,0,0,.186,.131),(.986,0,0,.201,.144),(1.036,0,0,.179,.136),(1.1,0,0,.182,.125),(1.21,0,0,.213,.148),(1.287,0,0,.23,.142),(1.369,0,-.004,.216,.113),(1.407,0,-.009,.16,.106),(1.427,0,-.009,.096,.084),(1.447,0,-.009,.091,.08)],.006,24)
loft('sleeve',[(.806,.247,.047,.043,.046),(.818,.247,.045,.045,.046),(.85,.247,.042,.046,.05),(.863,.247,.04,.062,.066),(.88,.247,.034,.067,.072),(.904,.248,.033,.055,.061),(.942,.25,.013,.072,.076),(1.01,.256,-.008,.073,.084),(1.046,.258,-.024,.078,.079),(1.066,.256,-.022,.067,.067),(1.086,.256,-.024,.084,.088),(1.11,.254,-.024,.069,.071),(1.19,.243,-.012,.079,.086),(1.28,.226,0,.087,.095),(1.35,.207,0,.088,.1),(1.399,.18,0,.063,.073),(1.406,.166,0,.028,.051)],.004)
loft('shoe',[(.028,0,.048,.069,.147),(.044,0,.05,.07,.149),(.077,0,.049,.068,.152),(.09,0,.047,.066,.145),(.112,0,.005,.061,.101),(.15,0,-.015,.06,.069),(.155,0,-.016,.059,.063)],0)
loft('sole',[(.001,0,.047,.062,.134),(.009,0,.05,.069,.149),(.036,0,.05,.071,.152),(.045,0,.05,.071,.152)],0)
loft('jeans',[(.105,0,-.012,.069,.073),(.125,0,-.013,.072,.074),(.143,0,-.008,.078,.083),(.169,0,-.016,.061,.064),(.186,0,-.013,.07,.079),(.28,0,-.022,.068,.081),(.36,0,-.016,.077,.091),(.424,0,-.005,.073,.078),(.446,0,.001,.083,.082),(.459,0,0,.073,.071),(.49,0,.002,.079,.083),(.528,0,.007,.083,.088),(.65,0,-.01,.094,.11),(.79,0,-.003,.101,.124),(.9,0,0,.096,.11)],.004)
# Orient MakeHuman's relaxed hand in the local direction of the sleeve.
v=[];faces=[];g=''
for line in open('look/head.obj'):
 a=line.split()
 if not a:continue
 if a[0]=='v':v.append(Vector(map(float,a[1:])))
 if a[0]=='g':g=a[1]
 if a[0]=='f' and g=='body':
  f=[int(p.split('/')[0])-1 for p in a[1:]]
  if all(v[k].x>3.7 and v[k].y<2.79 for k in f):faces.append(f)
p=Vector((4.15,2.52,1.75));down=Vector((.52,-1,1.06)).normalized()
front=Vector((-.45,.23,.81));front=(front-down*down.dot(front)).normalized()
side=front.cross(down)
def fit(a):
 d=a-p
 return (.094*d.dot(side),-.094*d.dot(down),.094*d.dot(front))
ids=sorted(set(k for f in faces for k in f));lookup={i:k for k,i in enumerate(ids)}
mesh('hand',[fit(v[k]) for k in ids],[[lookup[i] for i in f] for f in faces],0)
for k,(v,f) in parts.items():print(k,len(v)//3,min(v[1::3]),max(v[1::3]))
json.dump(parts,open('look/tailoring.json','w'),separators=(',',':'))
