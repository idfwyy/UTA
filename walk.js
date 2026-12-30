let yaw=0,pitch=0,dirty=true,previous=-1,clock=0,spot=0;
const eye=camera.position;
let shadowFocus=new V(-36,5,-34);
function lighting(day){
 uniforms.day.value=day;
 $('sun').textContent=day?'☀  Sunset':'☾  Night';
 const target=shadowFocus;
 lightCam.position.copy(day?sun:moon).multiplyScalar(304).add(target);
 lightCam.lookAt(target);lightCam.updateMatrixWorld();
 uniforms.shadowMatrix.value.multiplyMatrices(lightCam.projectionMatrix,lightCam.matrixWorldInverse);
 world.children.forEach(o=>o.visible=o===staticWorld);world.overrideMaterial=depthMat;
 renderer.setRenderTarget(shadow);renderer.clear();renderer.render(world,lightCam);
 world.overrideMaterial=null;world.children.forEach(o=>o.visible=true);dirty=true
}
const views=[
 [-5.92,-.46,1.73,1.3,8,-40],
 [4.1,-21.9,1.72,-1,6.01,8],
 [46.42,-3.82,1.85,25,6.38,-28],
 [26,32,71,-1,2,-8],
 [chairX-3.55,chairZ-2.98,1.62,chairX,1.48,chairZ],
 [-127,-31,1.69,-131.5,3.8,-44],
 [-73,-26.8,1.69,-93,4,-28],
 [-36,-125,1.7,-67,7,-133],
 [9.6,-112,1.68,1.5,5,-87],
 [-191,-206,1.68,-204,4,-234],
 [-155,-141,1.68,-138,3.4,-139],
 [-241,9,1.68,-255,5,25],
 [-377,-61,1.68,-395,5,-67],
 [54,-234,1.68,70,4,-221],
 [41,-247,1.68,28,3,-226],
 [-92,-237,1.68,-83,3,-255],
 [-107,65,1.68,-107,3,119],
 [-161,74,1.68,-160,6,110],
 [-237,91,1.68,-212,-5,92],
 [19,92,1.68,-6,-5,92],
 [-160,9,1.68,-181,4,19],
 [-336,-22,69,-324,0,-16],
 [-377,-33,1.68,-412,4,-33],
 [-241,-12,1.68,-253.4,1.7,-17],
 [-137,-281,1.68,-137,2,-254],
 [-153,-191,1.68,-136,3.6,-192],
 [-183,-362,1.68,-183,5.2,-394],
 [-161,-71,1.68,-178,3.45,-70],
 [-193,-190,1.68,-204,2.8,-230],
 [-427,-67,1.68,-462,3,-67],
 [140,-66,1.68,152,7,-34],
 [-20,-245,1.68,-13,2,-258],
 [-136,78.5,1.68,-107,3,79],
 [6,35,1.68,8,2,24],
 [-98,-26,1.68,-99,1.45,-19],
 [47,-239,1.68,-51,2,-239],
 [56,-213,1.68,55,2,-165],
 [-35,-239,1.68,-51,2,-249],
 [-240,24,1.68,-258,4,25],
 [-388,-78,1.68,-390,4,-91],
 [-318,-25,1.68,-318,3,-5],
 [-372,-30,1.68,-356,1.6,-18],
 [-269,-39,1.68,-269,1.9,-124],
 [185,-145,1.68,215,6,-155],
 [69,-250,1.68,115,1.9,-284],
 [130,-154,1.68,111,1.6,-140],
 [-16.38,16.1,.75,-15,.28,16],
 [-221.38,-72.9,.75,-220,.28,-73],
 [-245,252,1.68,-245,6.8,282],[-228,267.8,1.68,-247,6,283],
 [-151,-270,1.68,-168,2.2,-274],[-160,-251,1.68,-152,1,-240],
 [-240,65,1.68,-238,2.45,84],[-404,65,1.68,-398,1.5,28],
 [-162,316,1.68,-138,4,342],[-87,306,1.68,-67,3,314],
 [22,139,1.68,36,3,148],[-177,255,1.68,-158,3,248],
 [36,249,1.68,56,2,186],[-444,124,1.68,-444,2,18]
,[-107,65,1.68,-107,1.88,74],[-107,101,1.68,-107,3.25,115],[-107,115,1.68,-107,2.45,131],[-107,140,1.68,-107,4,127]
,[-2,-14.6,1.51,-2,1.43,-17],[-106,141.6,1.53,-106,1.36,139],[-239,87,1.68,-218,1.7,91]
,[-1.97,-15.79,1.62,-2,2.168,-17],[-2.22,-16.71,1.51,-2.78,2.218,-17]
,[-107,186,1.68,-107,1.83,205],[-108,228,1.68,-107,2.2,200],[-41,-239,1.68,-57,1.37,-239],[-229,252,1.68,-245,7,281],[-100,68.5,1.68,-107,1.68,74]
,[-107,82.4,1.68,-107,1.95,75.5]
];
function reset(j){
 if(j===46||j===47)scurry[j===46?0:6].phase=21-clock%21+.68;
 spot=j;$('where').value=j;
 let [x,z,y,tx,ty,tz]=views[j];eye.set(x,yAt(x,z)+y,z);
 yaw=Math.atan2(x-tx,z-tz);pitch=Math.atan2(ty-eye.y,Math.hypot(x-tx,z-tz));
 document.querySelectorAll('[data-j]').forEach((el,i)=>el.setAttribute('aria-pressed',String(i===j)));
 dirty=true
}
function can(x,z){
 if((x+107.42)**2+(z-204.37)**2<5.32**2)return false;
 if(x< -482||x>291||(x>147&&z>80)||(x>242&&z> -115)||(x>147&&z< -350)||z>467||z< -435||(z< -353&&(x< -255||x> -118))||(x< -431&&z< -129)||(x< -270&&z< -143)||((x< -320||x>50)&&z>280)||(z>80.8&&z<102.2&&(x< -458||x> -431)&&!crossings.some(u=>Math.abs(x-u)<3.49))||insideWall(x,z))return false;
 return !blocks.some(([a,b,c,d])=>x>a-.2&&x<b+.2&&z>c-.2&&z<d+.2)
}
$('where').onchange=e=>{reset(+e.target.value);e.target.blur()};
let last=0,keys={},stickX=0,stickY=0;
function move(dt){
 let h=+!!keys.d-!!keys.a+stickX,f=+!!keys.w-!!keys.s-stickY;
 if(keys.arrowleft)yaw+=dt*1.49;if(keys.arrowright)yaw-=dt*1.49;
 if(keys.arrowup)pitch=Math.min(1.4,pitch+dt);if(keys.arrowdown)pitch=Math.max(-1.4,pitch-dt);
 if(!(h||f))return;
 if(spot===3||spot===21)reset(0);
 let s=dt*(keys.shift?7.2:3.66)/Math.max(1,Math.hypot(h,f)),dx=(h*Math.cos(yaw)-f*Math.sin(yaw))*s,dz=(-f*Math.cos(yaw)-h*Math.sin(yaw))*s;
 let n=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.13));
 function step(x,z){if(can(x,z)&&Math.abs(yAt(x,z)-yAt(eye.x,eye.z))<.32){eye.x=x;eye.z=z}}
 for(let i=0;i<n;i++){step(eye.x+dx/n,eye.z);step(eye.x,eye.z+dz/n)}
 eye.y+=(yAt(eye.x,eye.z)+1.68-eye.y)*(1.-Math.exp(-dt*11));
}
// Use whole display frames, a smoothed frame cost and separate thresholds for up/down.
const budgets=[890000,1250000,1650000,2150000];
let quality=2,pixelBudget=budgets[quality],avgCost=1/60,slow=0,fast=0,nextResize=4000;
document.addEventListener('visibilitychange',()=>{previous=performance.now();keys={};drag=null;stickX=stickY=0});

function draw(t){
 requestAnimationFrame(draw);
 if(document.hidden)return;
 let elapsed=Math.max(0,(t-previous)*.001);
 if(!dirty&&elapsed<.006)return;
 let dt=Math.min(.052,elapsed);
 if(elapsed<.15&&elapsed>0){
  avgCost+=(elapsed-avgCost)*.045;
  slow=avgCost>.036?slow+1:0;fast=avgCost<.018?fast+1:0;
 }
 if(t>nextResize&&((slow>85&&quality>0)||(fast>520&&quality<budgets.length-1))){
  quality+=slow>85?-1:1;
  pixelBudget=budgets[quality];slow=fast=0;nextResize=t+16000;size()
 }
 previous=t;dirty=false;clock+=dt;uniforms.time.value=clock;
 move(dt);liftHint();$('exitBridge').hidden=!(eye.z>72&&eye.z<109&&crossings.some(x=>Math.abs(eye.x-x)<51));if(Math.hypot(eye.x-shadowFocus.x,eye.z-shadowFocus.z)>105){shadowFocus.set(eye.x,5,eye.z);lighting(uniforms.day.value)}
 flight(clock);forage(clock);drive(clock);stroll(clock);projectCrowd();
 camera.rotation.set(pitch,yaw,0,'YXZ');
 renderer.setRenderTarget(buffer);renderer.render(world,camera);
 blurPass(buffer.textures[0],glowB,1,0,1);blurPass(glowB.texture,glowA,0,1,0);
 renderer.setRenderTarget(null);renderer.render(grade,postCam)
}
function exitBridge(){
 const x=crossings.reduce((a,b)=>Math.abs(a-eye.x)<Math.abs(b-eye.x)?a:b);
 eye.set(x,1.73,70);yaw=0;pitch=0;keys={};stickX=stickY=0;dirty=true
}
$('exitBridge').onclick=exitBridge;
let drag=null;
canvas.onpointerdown=e=>{drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 yaw-=(e.clientX-drag.x)*.0031;pitch=T.MathUtils.clamp(pitch-(e.clientY-drag.y)*.0030,-1.42,1.42);
 drag.x=e.clientX;drag.y=e.clientY;dirty=true;
};
canvas.onlostpointercapture=()=>drag=null;
function stick(e){
 let r=$('stick').getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/33,y=(e.clientY-r.top-r.height/2)/33,w=Math.max(1,Math.hypot(x,y));
 stickX=x/w;stickY=y/w;$('nub').style.transform='translate('+stickX*29+'px,'+stickY*29+'px)'
}
$('stick').onpointerdown=e=>{$('stick').setPointerCapture(e.pointerId);stick(e)};
$('stick').onpointermove=e=>{if($('stick').hasPointerCapture(e.pointerId))stick(e)};
$('stick').onlostpointercapture=()=>{stickX=stickY=0;$('nub').style.transform=''};
document.querySelectorAll('[data-j]').forEach((el,i)=>el.onclick=()=>reset(i));
$('sun').onclick=()=>lighting(1-uniforms.day.value);
onkeydown=e=>{
 if($("index").open)return;
 let k=e.key.toLowerCase();keys[k]=true;if(e.repeat)return;
 if(e.target===$('where'))return;
 if(k==='e')takeLift();if(k==='n')$('sun').click();if(k==='r')reset(0);if(k>='1'&&k<='9'&&k.length===1)reset(+k-1);
 if(k==='h')$('hud').hidden=!$('hud').hidden;
 if(k==='i'||k==='b'){let u=uniforms[k==='i'?'ink':'paint'];u.value=1-u.value;dirty=true}
};
onkeyup=e=>{keys[e.key.toLowerCase()]=false};onblur=()=>keys={};
const lines=[
 ["Did you see Dr. Microwave today?","By the library, about ten minutes ago.","Was he asleep on the steps again?","Yeah. He had a whole crowd watching him."],
 ["Are you heading to the MAC?","Yeah, after I drop off these books.","Want me to wait for you?","Meet me by the bridge in five."],
 ["How did your exam go?","I barely finished the last question.","That last page was rough.","Right? Let's get some coffee."],
 ["Do you hear that?","The birds?","No, that squirrel just dropped an acorn.","Oh! That nearly hit my bag."],
 ["Have you started the lab yet?","I got the camera working.","Can you show me after class?","Sure, I'll be in Nedderman."]
];
let voicesOn=false,said='',synth=window.speechSynthesis;
$('voice').onclick=()=>{
 voicesOn=!voicesOn&&!!synth;if(!voicesOn)synth?.cancel();said='';
 $('voice').textContent=synth?'Voices · '+(voicesOn?'On':'Off'):'Voices unavailable'
};
function dialogue(t){
 let closest=4.3,subtitle='',key='',speaker=0;
 for(let {pair,x,z,i} of chats){
 let r=Math.hypot(eye.x-x,eye.z-z),at=t+i*4.39,beat=Math.floor(at/3.8),p=at%3.8,active=beat%2;
 let line=lines[i%lines.length][beat%4],duration=Math.min(3.4,.65+line.length*.064);
 let intensity=T.MathUtils.smoothstep(p,0,.26)*(1-T.MathUtils.smoothstep(p,duration-.28,duration));
 pair.forEach(({model,blob},j)=>{
 model.visible=blob.visible=r<81;setDetail(model,r*r);
 let u=model.material.uniforms;
 u.talk.value=j===active?intensity:0;
 u.listen.value=j!==active?intensity:0;
 });
 if(r<closest&&p<duration+.27){
 closest=r;subtitle=line;key=i+'-'+beat;speaker=active
 }
 }
 $('caption').hidden=!subtitle;
 if($('caption').textContent!==subtitle)$('caption').textContent=subtitle;
 if(voicesOn&&key!==said){
 synth.cancel();said=key;
 if(key){
 let msg=new SpeechSynthesisUtterance(subtitle),v=synth.getVoices().filter(a=>a.localService&&a.lang.startsWith('en'));
 if(v.length)msg.voice=v[speaker%v.length];msg.lang='en-US';msg.pitch=speaker?1.09:.91;msg.rate=1.07;synth.speak(msg)
 }}
}

onresize=size;size();reset(0);lighting(1);draw(0);$('msg').remove();$('hud').hidden=false;
{
 const preset=[29,29,26,31,57,10,7,7,25,50,20,23,12,61,7,15,8,49,14,40,54,13,5,10,22,30,43,6,17,8,36,55,58,0,56,2,27];
 const near={1:[-431,-29,-457,-29],5:[-108,-61,-108,-75],7:[-79,-31,-79,-45],11:[-283,-57,-303,-57],14:[-1,-122,-1,-139],16:[76,-94,76,-110],24:[-390,-80,-390,-91],28:[-40,183,-25,183],29:[-83,-286,-83,-297],30:[-23,-239,-23,-226],32:[69,258,69,272],35:[32,10,53,10]};
 const names=[...new Set(layout.map(x=>x[0]).filter(n=>!['park','street','walk'].includes(n)))].sort();
 names.forEach((n,i)=>{
 if(near[i]){
 let [x,z,u,v]=near[i];
 for(let d=0;d<8;d+=.5)if(can(x+d,z)){
 preset[i]=views.length;views.push([x+d,z,1.68,u,3.4,v]);$('where').add(new Option(n,preset[i]));break
 }}
 let b=document.createElement('button');b.textContent=n==='UTA University Library'?'Central Library':n;
 b.onclick=()=>{$('index').close();reset(preset[i]??0)};$('dest').appendChild(b)
 });
 $('directory').onclick=()=>{keys={};$('index').showModal()};
 $('done').onclick=()=>$('index').close();
 let ctx,enabled=true;
 function sing(){
 if(enabled&&ctx?.state==='running'&&!document.hidden&&uniforms.day.value>.5){
 let base=2250+Math.random()*1350;
 for(let j=0;j<3;j++){
 let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+j*.157;
 o.frequency.setValueAtTime(base*(1+j*.064),t);o.frequency.exponentialRampToValueAtTime(base*1.41,t+.062);o.frequency.exponentialRampToValueAtTime(base*.89,t+.12);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.009,t+.019);g.gain.exponentialRampToValueAtTime(.00002,t+.126);
 o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.13)
 }}
 setTimeout(sing,3600+Math.random()*5800)
 }
 function startSound(){if(!enabled||!window.AudioContext)return;if(!ctx){ctx=new AudioContext();setTimeout(sing,380)}if(ctx.state==='suspended')ctx.resume().catch(()=>{})}
 addEventListener('pointerdown',startSound);addEventListener('keydown',startSound);
 $('birds').onclick=()=>{enabled=!enabled;$('birds').textContent='Birdsong · '+(enabled?'On':'Off');if(enabled)startSound();else ctx?.suspend()}
}
