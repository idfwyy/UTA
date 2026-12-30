import * as T from 'three'
import {lighting,time,sunset,paint,ink} from './light.js'
import {simulation} from './sim.js'
import {lines} from './dialogue.js'
import {plaza} from './plaza.js'
import {yAt} from './ground.js'
import {students,pose} from './actors.js'
const $=s=>document.getElementById(s)
const scene=new T.Scene(),camera=new T.PerspectiveCamera(51,1,.05,220),V=T.Vector3
const renderer=new T.WebGLRenderer({powerPreference:'high-performance',preserveDrawingBuffer:true})
document.body.prepend(renderer.domElement)
function size(){camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(1.5,devicePixelRatio,Math.sqrt(1900000/innerWidth/innerHeight)));renderer.setSize(innerWidth,innerHeight)}
window.onresize=size;size()
const draw=lighting(scene,camera,renderer)
const boxes=[]
const load=students(scene,n=>$('progress').textContent='Loading students · '+n+' / 4')
plaza(scene,(...b)=>boxes.push(b))
const actors=await load
const start=[[2,-16.2,-2.87],[-2.1,-14.8,1.57],[8,-5.6,1.57],[8.18,0,-1.57]]
actors.forEach(({root},i)=>{let [x,z,angle]=i<4?start[i]:[-13+(i-4)%6*3.4,-26+Math.floor((i-4)/6)*2,0];root.position.set(x,yAt(x,z)+(i===2?.153:0),z);root.rotation.y=angle})
const sim=await simulation(scene,actors,boxes)
const shots=[
 [-1.14,-22,2.32,6.5,3.22,-2,54],
 [1.33,-19.14,1.72,2,1.64,-16.2,42],
 [1.7,-17.24,2.36,2,2.35,-16.2,24],
 [1.49,-17.19,2.07,1.95,2.011,-16.46,23],
 [11.83,-6.38,1.71,18.38,1.51,-1.28,48],
 [2,-8,1.73,-3,4.5,6,53],
 [0,-7.4,1.73,1,7,-39,52],
 [5.7,-1.1,1.2,8.55,1,0,44],
 [8,-8.65,1.41,8,1.2,-5.6,47],
 [-2.1,-18.2,1.93,-2.1,1.59,-14.8,41]
]
function view(i){
 let [x,z,h,u,y,v,f]=shots[i];camera.position.set(x,h,z);camera.lookAt(u,y,v);camera.fov=i===0&&camera.aspect<1.38?2*Math.atan(Math.tan(.47)*1.5/camera.aspect)*180/Math.PI:f;camera.updateProjectionMatrix()
}
const canvas=renderer.domElement,keys=new Set(),stick=new T.Vector2(),velocity=new V()
const names=['Library Mall','Student portrait','Face','Hand','UTA chair','Christmas tree','Central Library','Bench','Scooter','Walk']
const menu=$('views')
names.forEach((n,i)=>menu.add(new Option(n,i)))
let yaw,pitch,drag,t=0,previous=0,lag=0,voice=false,last=-1
camera.rotation.order='YXZ'
function jump(i){
 view(i);menu.value=i;yaw=camera.rotation.y;pitch=camera.rotation.x
 velocity.set(0,0,0);keys.clear()
}
jump(0)
menu.onchange=()=>{jump(+menu.value);menu.blur()}
$('sun').onclick=()=>{$('sun').textContent=(sunset.value=1-sunset.value)?'Sunset':'Night'}
$('voice').onclick=()=>{voice=!voice;$('voice').textContent=voice?'Voices on':'Voices off';if(!voice)window.speechSynthesis?.cancel()}
window.onkeydown=e=>{
 const k=e.key.toLowerCase()
 if(e.target===menu||e.repeat)return
 keys.add(k)
 if(k==='h')$('hud').hidden=!$('hud').hidden
 if(k==='r')jump(0)
 if(k==='n')$('sun').click()
 if(k==='i')ink.value=1-ink.value
 if(k==='b')paint.value=1-paint.value
 if(k>='1'&&k<='9')jump(+k-1)
}
window.onkeyup=e=>keys.delete(e.key.toLowerCase())
window.onblur=()=>{drag=null;keys.clear();stick.set(0,0);previous=0}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag=e}
canvas.onpointermove=e=>{
 if(!drag||e.pointerId!==drag.pointerId)return
 yaw-=(e.clientX-drag.clientX)*.0031;pitch-=(e.clientY-drag.clientY)*.003;drag=e
}
canvas.onlostpointercapture=()=>drag=null
let pad=$('pad')
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
pad.onpointermove=e=>{
 if(!pad.hasPointerCapture(e.pointerId))return
 const r=pad.getBoundingClientRect()
 stick.set((e.clientX-r.left-50)/40,(50-e.clientY+r.top)/40).clampLength(0,1)
}
pad.onlostpointercapture=()=>stick.set(0,0)
function step(dt){
 let x=+keys.has('d')-keys.has('a')+stick.x,z=+keys.has('w')-keys.has('s')+stick.y
 yaw+=(keys.has('arrowleft')-keys.has('arrowright'))*1.49*dt
 pitch=T.MathUtils.clamp(pitch+(keys.has('arrowup')-keys.has('arrowdown'))*1.42*dt,-1.42,1.42)
 camera.rotation.y=T.MathUtils.damp(camera.rotation.y,yaw,19,dt)
 camera.rotation.x=T.MathUtils.damp(camera.rotation.x,pitch,19,dt)
 const eye=camera.position
 const goal=new V(x,0,-z).clampLength(0,1).multiplyScalar(keys.has('shift')?7.2:3.66).applyAxisAngle(new V(0,1,0),camera.rotation.y)
 velocity.lerp(goal,1-Math.exp(-10*dt))
 if(velocity.lengthSq()>.00001){
 camera.fov=T.MathUtils.damp(camera.fov,innerWidth<innerHeight?74:54,8,dt);camera.updateProjectionMatrix()
 let [u,v]=sim.move(eye.x,eye.z,dt*velocity.x,dt*velocity.z)
 eye.x=u;eye.z=v
 eye.y=T.MathUtils.damp(eye.y,yAt(u,v)+1.68,13,dt)
 }
 sim.step(eye)
}
function tick(clock,dt,render=true){
 time.value=clock;lag+=dt
 while(lag>=1/60){step(1/60);lag-=1/60}
 let near=camera.position.distanceTo(actors[0].root.position)<4.3
 let j=Math.floor(clock/3.8)%4,line=lines[0][j]
 if(near&&last!==j){
 if(voice&&window.speechSynthesis){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(line))}
 if(last===-1&&clock>3){actors[0].actions.Wave.reset().setLoop(T.LoopOnce,1).fadeIn(.22).play();actors[0].greetAt=clock}
 last=j
 }
 if(!near)last=-1
 let active=near&&clock%3.8<Math.min(3.4,.65+line.length*.064)
 $('speech').textContent=active?line:''
 if(actors.length>8){
 let ranked=[...actors].sort((a,b)=>a.root.position.distanceToSquared(camera.position)-b.root.position.distanceToSquared(camera.position))
 ranked.forEach((a,i)=>a.lod.forEach(({o,g,small})=>o.geometry=i<8?g:small))
 }
 actors.forEach(a=>pose(a,clock,dt,camera,!a.i&&active))
 if(render)draw()
}
const test=new URLSearchParams(location.search).has('test')
if(test)window.debug={sim,actors,scene,camera,renderer,view:jump,tick,boxes,keys}
$('loading').remove()
if(!test){
 $('hud').hidden=false
 let samples=0,cost=0
 renderer.setAnimationLoop(now=>{
 if(previous&&now-previous<200){
 cost+=now-previous
 if(++samples===90){
 const ratio=renderer.getPixelRatio(),target=matchMedia('(pointer:coarse)').matches?33.3:16.67
 const max=Math.min(1.5,devicePixelRatio,Math.sqrt(1900000/innerWidth/innerHeight))
 const next=T.MathUtils.clamp(ratio*(cost/samples>target*1.23?.87:cost/samples<target*1.025?1.08:1),Math.min(.77,max),max)
 if(Math.abs(next-ratio)>.04)renderer.setPixelRatio(next)
 cost=samples=0
 }
 }
 let dt=previous?Math.min(.083,(now-previous)*.001):.0167
 previous=now;t+=dt;tick(t,dt)
 })
}
