"""Pass a directory with the original OGA zips and both Standard GLBs. Requires ImageMagick."""
import sys,json,struct,zipfile,subprocess,gzip
from pathlib import Path
def parse(data):
 n=struct.unpack_from('<I',data,12)[0]
 return json.loads(data[20:20+n]),data[28+n:]
def save(j,bin,path):
 j['buffers']=[dict(byteLength=len(bin))]
 raw=json.dumps(j,separators=(',',':')).encode()
 raw+=b' '*(-len(raw)%4)
 data=struct.pack('<4sIII4s',b'glTF',2,28+len(raw)+len(bin),len(raw),b'JSON')+raw+struct.pack('<I4s',len(bin),b'BIN\0')+bin
 Path(path).write_bytes(gzip.compress(data,5,mtime=0))
def pack(j,buf,images={}):
 b=bytearray()
 for i,a in enumerate(j['bufferViews']):
  start=a.get('byteOffset',0)
  part=buf[start:start+a['byteLength']]
  if i in images:
   part=subprocess.check_output(['convert','-','-resize','768x768>','-strip','-quality','92','webp:-'],input=part)
   # VRM 0 clients expect ordinary PNG maps, including alpha for cutouts.
   part=subprocess.check_output(['convert','webp:-','-strip','png:-'],input=part)
  a.update(byteOffset=len(b),byteLength=len(part)); b.extend(part); b.extend(b'\x00'*(-len(b)%4))
 return b
def student(name):
 with zipfile.ZipFile(base/(name+'.zip')) as z:
  j,buf=parse(z.read(next(x for x in z.namelist() if x.endswith('.vrm'))))
 images=set()
 for img in j['images']:
  images.add(img['bufferView']);img['mimeType']='image/png'
 save(j,pack(j,buf,images),'assets/cast/'+name+'.vrm.gz')
def motion(i):
 file=f'UAL{i}_Standard.glb'
 j,buf=parse((base/file).read_bytes())
 animations=[a for a in j['animations'] if a['name'] in 'Walk_Loop Idle_Loop Idle_Talking_Loop Jog_Fwd_Loop Sitting_Enter Sitting_Exit Sitting_Idle_Loop LayToIdle Idle_FoldArms_Loop Idle_Rail_Call Yes'.split()]
 nodes=j['nodes']
 for n in nodes:
  n.pop('mesh',None);n.pop('skin',None)
 result=dict(asset=j['asset'],nodes=nodes,scenes=j['scenes'],scene=0,animations=animations,accessors=[],bufferViews=[])
 remap={}
 for a in animations:
  ch=[];sam=[]
  for c in a['channels']:
   t=c['target']
   if t['path']!='rotation' and not(t['path']=='translation' and nodes[t['node']]['name']=='pelvis'):continue
   s=a['samplers'][c['sampler']]
   for k in ['input','output']:
    old=s[k]
    if old not in remap:
     ac=j['accessors'][old].copy()
     bv=j['bufferViews'][ac['bufferView']].copy()
     ac['bufferView']=len(result['bufferViews']);result['bufferViews'].append(bv)
     remap[old]=len(result['accessors']);result['accessors'].append(ac)
    s[k]=remap[old]
   c['sampler']=len(sam);sam.append(s);ch.append(c)
  a.update(channels=ch,samplers=sam)
 save(result,pack(result,buf),'assets/motion/'+file+'.gz')
base=Path(sys.argv[1])
for name in sys.argv[2:]:
 if name.isdigit():motion(int(name))
 else:student(name)
