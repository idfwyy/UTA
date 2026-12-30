import {MeshoptSimplifier as simplify} from 'meshoptimizer'
import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {VRMLoaderPlugin,VRMUtils} from '@pixiv/three-vrm'
import {painted} from './light.js'
import {yAt} from './ground.js'
const V=T.Vector3,Q=T.Quaternion,wp=b=>b.getWorldPosition(new V()),wq=b=>b.getWorldQuaternion(new Q())
const loader=new GLTFLoader().register(parser=>new VRMLoaderPlugin(parser))
const files=Object.values(import.meta.glob('../assets/students/**/*.{vrm,VRM}',{eager:true,query:'?url',import:'default'}))
const cast=Object.values(import.meta.glob('../assets/cast/*.gz',{eager:true,query:'?url',import:'default'}))
const motions=Object.values(import.meta.glob('../assets/motion/*.gz',{eager:true,query:'?url',import:'default'}))
async function load(url,vrm=false){
 const data=await (await fetch(url)).arrayBuffer()
 const buf=new Uint8Array(data)[0]===31?await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():data
 return (vrm?loader:new GLTFLoader()).parseAsync(buf,'')
}
const map={Head:'head',neck_01:'neck',pelvis:'hips',spine_01:'spine',spine_02:'chest',spine_03:'upperChest'}
for(const [s,side] of [['l','left'],['r','right']]){
 for(const [n,b] of Object.entries({hand:'Hand',clavicle:'Shoulder',upperarm:'UpperArm',lowerarm:'LowerArm',thigh:'UpperLeg',calf:'LowerLeg',foot:'Foot',ball:'Toes'}))map[n+'_'+s]=side+b
 for(const f of ['index','middle','ring','pinky','thumb'])for(let i=0;i<3;i++)map[f+'_0'+(i+1)+'_'+s]=side+(f==='pinky'?'Little':f[0].toUpperCase()+f.slice(1))+(f==='thumb'?['Metacarpal','Proximal','Distal']:['Proximal','Intermediate','Distal'])[i]
}
// Convert a local key into the source's model-space change from rest.
// Normalized VRM bones receive deltas, with the VRM 0 forward axis reversed.
function clip(rig,source,actor){
 let tracks=[]
 for(const t of source.tracks){
 let [name,k]=t.name.split('.'),bone=actor.bone(map[name])
 if(!bone||!map[name])continue
 let orig=rig.getObjectByName(name),p=wq(orig.parent),inv=wq(orig).invert(),values=[],flip=actor.flip
 if(k==='quaternion'){
 for(let j=0;j<t.values.length;j+=4){
 let q=new Q().fromArray(t.values,j).premultiply(p).multiply(inv).normalize()
 values.push(q.x*flip,q.y,q.z*flip,q.w)
 }
 tracks.push(new T.QuaternionKeyframeTrack(bone.uuid+'.quaternion',t.times,values))
 }else if(k==='position'){
 for(let j=0;j<t.values.length;j+=3){
 const d=new V().fromArray(t.values,j).sub(orig.position).applyQuaternion(p).multiplyScalar(bone.position.y/.917)
 d.x*=flip;d.z*=flip;values.push(...d.add(bone.position).toArray())
 }
 tracks.push(new T.VectorKeyframeTrack(bone.uuid+'.position',t.times,values))
 }
 }
 return new T.AnimationClip(source.name,source.duration,tracks)
}
function wave(a){
 const keys=[0,.32,.54,.81,1.04,1.25,1.58],tracks=[]
 for(let [bone,angles] of [['rightUpperArm',[1.32,.48,.36,.38,.34,.43,1.32]],['rightLowerArm',[.15,-1.79,-1.77,-1.86,-1.78,-1.71,.15]],['rightHand',[0,-.21,.31,-.31,.31,-.24,0]]]){
 let values=angles.flatMap(z=>new Q().setFromEuler(new T.Euler(0,0,z*a.flip)).toArray())
 tracks.push(new T.QuaternionKeyframeTrack(a.bone(bone).uuid+'.quaternion',keys,values))
 }
 return new T.AnimationClip('Wave',1.58,tracks)
}
function aim(b,target,child){
 const q=wq(b.parent),start=wp(b)
 const delta=new Q().setFromUnitVectors(wp(child).sub(start).normalize(),target.clone().sub(start).normalize())
 b.quaternion.premultiply(q.clone().invert().multiply(delta).multiply(q))
}
function reach(a,side,arm,target,pole){
 const b=a.bone(side+(arm?'UpperArm':'UpperLeg')),m=a.bone(side+(arm?'LowerArm':'LowerLeg')),end=a.bone(side+(arm?'Hand':'Foot'))
 const origin=wp(b),l1=wp(m).distanceTo(origin),l2=wp(end).distanceTo(wp(m))
 const dir=target.clone().sub(origin),d=T.MathUtils.clamp(dir.length(),.01,l1+l2-.0001)
 dir.normalize()
 const v=(l1*l1+d*d-l2*l2)/(2*d)
 const axis=pole.addScaledVector(dir,-dir.dot(pole)).normalize()
 aim(b,origin.addScaledVector(dir,v).addScaledVector(axis,Math.sqrt(Math.max(0,l1*l1-v*v))),m)
 aim(m,target,end)
}
const tint=[0xffdcc1,0xc38b6c,0xc17f56,0xffdcc5]
export async function students(scene,progress){
 await simplify.ready
 const libs=await Promise.all(motions.map(url=>load(url)))
 let count=0
 return Promise.all([...files,cast[0],cast[1],cast[0],cast[2]].slice(0,Math.max(4,files.length)).map(async(url,i)=>{
 let gl=await load(url,true),vrm=gl.userData.vrm
 if(!vrm)throw Error('Invalid avatar '+url)
 VRMUtils.rotateVRM0(vrm)
 VRMUtils.combineSkeletons(vrm.scene)
 let root=new T.Group();scene.add(root);root.add(vrm.scene)
 const bone=name=>name&&vrm.humanoid.getNormalizedBoneNode(name),raw=name=>vrm.humanoid.getRawBoneNode(name)
 const height=wp(bone('head')).y+.115
 root.scale.setScalar([1.79,1.83,1.84,1.69][i%4]/height)
 const flip=vrm.meta.metaVersion==='0'?-1:1
 const originals=new Map(),lod=[]
 VRMUtils.removeUnnecessaryVertices(vrm.scene)
 vrm.scene.traverse(o=>{
 if(!o.isMesh)return
 o.castShadow=o.receiveShadow=true;o.frustumCulled=false
 const g=o.geometry
 if((files.length>8)&&g.index?.count>450&&!g.groups.length){
 const small=g.clone()
 const [index]=simplify.simplify(new Uint32Array(g.index.array),g.attributes.position.array,3,Math.floor(g.index.count*.128)*3,.013)
 small.setIndex(new T.BufferAttribute(index,1));lod.push({o,g,small})
 }
 let adapt=m=>{
 if(originals.has(m))return originals.get(m)
 const name=m.name||'',skin=/SKIN/.test(name),kind=skin?'skin':/Hair/.test(name)?'hair':/CLOTH/.test(name)?'cloth':'skin'
 let color=m.color?.clone()||new T.Color()
 if(/Tops/.test(name)&&i===0)color.multiply(new T.Color(0x3877ce))
 if(/Tops/.test(name)&&i===2)color.multiply(new T.Color(0xe7753f))
 if(/Hair/.test(name)&&i===2)color.setRGB(3.7,1.67,1.42)
 if(/Tops/.test(name)&&i===3)color.multiply(new T.Color(0x94c5ac))
 if(skin)color.multiply(new T.Color(tint[i%4]))
 if(/Bottoms/.test(name)&&i!==3)color.setRGB(2.45,3.45,4.95)
 if(/Shoes/.test(name)&&i!==3)color.setRGB(3.45,3.25,3.08)
 let mat=painted(new T.MeshLambertMaterial({map:m.map,color,side:m.side,alphaTest:.35,transparent:false,name,depthWrite:true}),kind)
 if(i===3&&/Accessory/.test(name))mat.visible=false
 originals.set(m,mat);return mat
 }
 o.material=Array.isArray(o.material)?o.material.map(adapt):adapt(o.material)
 })
 raw('head').scale.multiplyScalar(.94)
 const a={root,lod,vrm,bone,raw,flip,locks:{},i,mixer:new T.AnimationMixer(vrm.scene),actions:{},rate:1+[.04,-.058,.012,-.023][i%4]}
 if(i<=2&&raw('chest'))a.pack=pack(a)
 for(let lib of libs)for(let c of lib.animations)a.actions[c.name]=a.mixer.clipAction(clip(lib.scene,c,a))
 a.actions.Wave=a.mixer.clipAction(wave(a))
 a.play=(id,speed=a.rate)=>{
 if(a.id===id)return
 const next=a.actions[id]
 if(a.action)a.action.fadeOut(.32)
 next.reset().setEffectiveTimeScale(speed).fadeIn(.32).play()
 if(['Sitting_Exit','Sitting_Enter','LayToIdle'].includes(id)){next.setLoop(T.LoopOnce,1);next.clampWhenFinished=true}
 a.action=next;a.id=id
 }
 a.play(['Idle_Talking_Loop','Walk_Loop','Idle_Loop','Sitting_Idle_Loop'][i%4])
 a.mixer.update(.5+i*.27);vrm.update(0)
 a.shade=new T.Mesh(new T.PlaneGeometry(1.12,.76),new T.ShaderMaterial({
 vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'varying vec2 u;void main(){gl_FragColor=vec4(.031,.02,.034,.46*(1.-smoothstep(.03,.5,length(u-.5))));}',transparent:true,depthWrite:false}))
 a.shade.rotation.x=-Math.PI/2;scene.add(a.shade)
 progress(++count);return a
 }))
}
export function pose(a,t,dt,cam,talking=false){
 const {root,vrm,bone,i}=a
 a.shade.position.set(root.position.x,yAt(root.position.x,root.position.z)+.018,root.position.z)
 a.mixer.update(dt)
 if(a.pack){
 const offset=bone('chest').rotation.z
 a.sway=T.MathUtils.damp(a.sway||0,-offset*.83,6,dt)
 a.pack.rotation.z=a.sway
 }
 if(a.greetAt!==undefined && t-a.greetAt>1.29){a.actions.Wave.fadeOut(.27);a.greetAt=undefined}
 const head=bone('head'),gaze=cam.position.clone().sub(wp(head)),front=new V(0,0,1).applyQuaternion(root.quaternion)
 if(gaze.length()<6&&gaze.clone().normalize().dot(front)>.25&&i===0){
 let target=gaze.applyQuaternion(root.quaternion.clone().invert())
 head.rotateY(T.MathUtils.clamp(Math.atan2(target.x,target.z),-.49,.49)*T.MathUtils.smoothstep(6-gaze.length(),0,1.8))
 head.rotateX(-a.flip*T.MathUtils.clamp(Math.atan2(target.y,target.length()),-.28,.3))
 if(vrm.lookAt)vrm.lookAt.target=cam
 }
 const m=vrm.expressionManager
 let blink=(t+i*1.27)%(3.63+.31*i)
 m?.setValue('blink',Math.max(0,1-Math.abs(blink-.11)/.094))
 let phonemes=[.05,.5,.26,.7,.08,.27,0,.09,.77,.21,0,.22,.08]
 let n=t*10
 a.open=T.MathUtils.damp(a.open||0,talking?phonemes[Math.floor(n)%phonemes.length]:0,17,dt)
 m?.setValue('aa',a.open);m?.setValue('happy',.03)
 for(let [side,s] of [['left',1],['right',-1]]){
 if(i===2&&!a.crashed){
 reach(a,side,true,root.localToWorld(new V(s*.183,1.02,.304)),new V(s*.6,-1,-.2).applyQuaternion(root.quaternion))
 reach(a,side,false,root.localToWorld(new V(s*.04,.1,s*.116)),new V(0,0,1).applyQuaternion(root.quaternion))
 const boot=bone(side+'Foot')
 boot.quaternion.copy(wq(boot.parent).invert().multiply(wq(vrm.scene)))
 }else if(!a.crashed){
 let foot=bone(side+'Foot'),p=wp(foot),y=yAt(p.x,p.z)+.09
 if(i===0){
 const anchor=a.locks[side]??=p.clone()
 p.copy(anchor);p.y=y
 }
 if(i===3&&a.id==='Sitting_Idle_Loop')p.y=y
 if(i===1){
 let lock=a.locks[side]
 if(p.y>y+.076||lock&&lock.distanceTo(p)>.27)delete a.locks[side]
 else if(p.y<y+.027&&!lock)a.locks[side]=p.clone()
 if(a.locks[side]){let q=a.locks[side];p.x=q.x;p.z=q.z;p.y=yAt(q.x,q.z)+.09}
 }
 if(p.y<=y+.024){
 p.y=y
 const rot=i===1?wq(foot):vrm.scene.getWorldQuaternion(new Q())
 reach(a,side,false,p,new V(0,0,1).applyQuaternion(root.quaternion))
 foot.quaternion.copy(wq(foot.parent).invert().multiply(rot))
 }
 }
 }
 if(i===0){
 // Relax extended fingers during the conversational gesture.
 for(let [s,k] of [['left',1],['right',-1]])for(let name of ['Index','Middle','Ring','Little']){
 const joint=bone(s+name+'Intermediate')
 if(joint)joint.rotateZ(-.115*a.flip*k)
 }}
 if(a.rag)a.rag.pose(a.weight)
 if(!a.ready){
 vrm.humanoid.update();root.updateMatrixWorld(true)
 vrm.springBoneManager?.reset();a.ready=true
 }
 vrm.update(Math.min(1/30,dt))
}

function pack(a){
 // Stitched canvas panels follow the upper chest, with their own inertial sway.
 let group=new T.Group(),bone=a.raw('chest')
 bone.add(group)
 const outline=new T.Shape()
 outline.moveTo(-.14,0);outline.lineTo(.14,0);outline.quadraticCurveTo(.159,.01,.15,.28)
 outline.bezierCurveTo(.144,.46,-.144,.46,-.15,.28);outline.quadraticCurveTo(-.16,.01,-.14,0)
 for(let q of [0,1]){
 let geo=new T.ExtrudeGeometry(outline,{depth:.087,bevelSize:.019,bevelThickness:.02,bevelSegments:3})
 let panel=new T.Mesh(geo,painted(new T.MeshLambertMaterial({color:q?0x935430:0x2d3442}),'cloth'))
 if(q){panel.scale.set(.87,.52,.43);panel.position.set(0,.02,-.054)}
 group.add(panel);panel.castShadow=true
 }
 for(let s of [-1,1]){
 const path=new T.CatmullRomCurve3([[.096,.39,.062],[.138,.454,.175],[.147,.431,.28],[.151,.28,.341],[.155,.132,.31],[.199,.092,.21],[.134,.071,.08]].map(([x,y,z])=>new V(s*x,y,z)))
 let ribbon=new T.TubeGeometry(path,30,.024,8)
 let strap=new T.Mesh(ribbon,painted(new T.MeshLambertMaterial({color:0x41302a}),'cloth'))
 group.add(strap)
 }
 group.position.set(0,-.185,-.248*a.flip)
 if(a.flip<0)group.rotation.y=Math.PI
 return group
}
