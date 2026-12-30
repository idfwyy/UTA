from osm import *
import json,os,base64
src=open('study.js').read()
def part(a,b):return src[src.index(a):src.index(b,src.index(a))]
def patch(s,a,b,t):return s[:s.index(a)]+t+s[s.index(b,s.index(a)):]
layout=[]
for way in ways:
 t=tags(way);p=[xyz(a) for a in pts(way)]
 if not any(-432<x<255 and -365<z<480 for x,z in p):continue
 if t.get('name')=='UTA Information':p=[(x,z+10) for x,z in p]
 if t.get('building') and t.get('name')=='Brazos Park':continue
 if t.get('building') and t.get('name'):
  layout.append([t['name'],int(t.get('building:levels',0)),p[:-1]])
 elif t.get('leisure')=='park':layout.append(['park',0,p[:-1]])
 elif t.get('bridge') or t.get('name')=='South Cooper Street':continue
 elif t.get('highway') in ('steps','pedestrian','footway','cycleway') and not t.get('indoor'):layout.append(['walk', 2 if t.get('surface')=='paving_stones' else 1 if t.get('highway')=='pedestrian' else 0,p])
 elif t.get('highway') in ('primary','secondary','tertiary'):layout.append(['street',0,p])
# North end of the extract stops short of the research quad. Approximate from UTA map.
layout.extend([
 ['Engineering Research',6,[[-422,-116],[-422,-40],[-395,-40],[-395,-116]]],
 ['Engineering Research',6,[[-422,-26],[-422,20],[-395,20],[-395,-26]]],
 ['Academic Building A',2,[[-485,-77],[-485,-54],[-462,-54],[-462,-77]]],
 ['Academic Building B',2,[[-481,-43],[-481,-17],[-457,-17],[-457,-43]]],
 ['Arlington Hall',3,[[-230,-459],[-230,-368],[-211,-368],[-211,-393],[-156,-393],[-156,-365],[-136,-365],[-136,-453],[-155,-453],[-155,-412],[-211,-412],[-211,-459]]],
 ['Research Wing',5,[[-385,-116],[-385,-91],[-340,-91],[-340,-116]]],
 ['Engineering Lab',3,[[-325,-116],[-325,-45],[-303,-45],[-303,-75],[-281,-75],[-281,-116]]]])
head=src[:src.index('const surface=')].replace('41,1,.06,95','63,1,.12,385').replace('bind(\'day\',0)','bind(\'day\',1)').replace('1024,1024,{depthTexture:new T.DepthTexture(1024,1024','3072,3072,{depthTexture:new T.DepthTexture(3072,3072').replace('-2.65,2.65,2.65,-2.65,.1,16','-169,169,144,-144,.1,600').replace('SphereGeometry(73','SphereGeometry(303').replace('vec3(.279,.202,-1)','vec3(.055,.165,1.)').replace('vec3(.53,.172,.051)','vec3(.99,.27,.069)').replace('vec3(.012,.146,.157)','vec3(.053,.193,.243)').replace('vec3(.004,.058,.079)','vec3(.012,.089,.142)').replace('c*.75+vec3(.077,.033,.015)','c*.73+mix(vec3(.36,.104,.067),vec3(.103,.057,.083),smoothstep(.13,.60,h))').replace('mix(.68,.71,day)','mix(.65,1.02,day)').replace('float y=.077','float y=.038')
head=head.replace('const uniforms={}',"const layout="+json.dumps(layout,separators=(',',':'))+";\nconst uniforms={}")
geom=part('const positions=',"const jacket=")
geom=geom.replace('const positions=', 'let positions=').replace('const ball=', 'const ball=').replace('1,22,16','1,10,7').replace('A.distanceTo(B),14','A.distanceTo(B),9').replace('))),24,r,7','))),16,r,6').replace('N=32','N=14')
post=part('const postCam=', 'let yaw=').replace('.06*95./(95.-texture2D(depth,u).r*94.94)', '.12*385./(385.-texture2D(depth,u).r*384.88)').replace('mix(.78,.24,day)','mix(.55,.22,day)').replace('mix(1.12,1.16,day)','mix(1.11,1.135,day)').replace('mix(1.,.86,day)','mix(1.,.84,day)')
post+=part('function size()', 'function draw(t)').replace('Math.max(1.5,devicePixelRatio),2','Math.max(1.18,devicePixelRatio),1.6').replace('1800000','1550000')
post=post.replace('1550000/(w*h)','pixelBudget/(w*h)')
s=head+open('shader.js').read()+geom+open('campus.js').read()+open('expansion.js').read()+open('districts.js').read()+open('landmarks.js').read()+open('south.js').read()+open('changes.js').read()+open('greens.js').read()+open('west.js').read()+open('soul.js').read()+open('people.js').read()+open('wildlife.js').read()+post+open('walk.js').read()+'\n'+src[src.index('function headData'):]
open('mall.js','w').write(s)
exec(open("pack.py").read())
