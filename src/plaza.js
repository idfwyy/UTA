import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {yAt,upper,lower,midLevel,stepLevel,lip,turn,sideLips,fraction,split,corner,terrace} from './ground.js'
import {painted} from './light.js'
export function plaza(scene,block){
const V=T.Vector3,pi=Math.PI, tau=2*pi,brick='brick',stone='stone',paver='paver',lit='lit',wood='wood',pane='glass',iron='metal',grass='grassbase',sidewalk=stone
const cube='unit',cream='#ead6b4',wall='#ad6041',frame='#897563',glass='#38536a',rail='#243241',soil='#544233'
let seed=12467
function rng(){seed=seed*16807%2147483647;return seed/2147483647}
let batches=new Map()
function append(g,c,m,x=0,y=0,z=0,w=1,h=1,d=1,r=0){
 if(typeof m!=='string')m=wood
 if(g===cube){
 const s=Math.min(w,h,d)
 g=s>.064&&Math.abs(x)<40&&Math.abs(z)<48?new RoundedBoxGeometry(w,h,d,1,Math.min(.044,s*.18)):new T.BoxGeometry(w,h,d)
 }else g.scale(w,h,d)
 if(g.index)g=g.toNonIndexed()
 if(r?.isQuaternion)g.applyQuaternion(r);else if(r)g.rotateY(r)
 g.translate(x,y,z)
 const a=new Float32Array(g.attributes.position.count*3),col=new T.Color(c)
 for(let i=0;i<a.length;i+=3)col.toArray(a,i)
 g.setAttribute('color',new T.BufferAttribute(a,3))
 if(!batches.has(m))batches.set(m,[])
 batches.get(m).push(g)
}
function flush(){
 for(let [kind,gs] of batches){
 let mat=kind===lit?new T.MeshBasicMaterial({vertexColors:true}):painted(new T.MeshLambertMaterial({vertexColors:true}),kind)
 let mesh=new T.Mesh(mergeGeometries(gs),mat)
 mesh.castShadow=mesh.receiveShadow=kind!==lit;scene.add(mesh)
 }batches.clear()
}
function tube(c,m,a,b,r,s=r){
 let from=new V(...a),to=new V(...b),q=new T.Quaternion().setFromUnitVectors(new V(0,1,0),to.clone().sub(from).normalize())
 append(new T.CylinderGeometry(s,r,from.distanceTo(to),9),c,m,...from.lerp(to,.5).toArray(),1,1,1,q)
}
function ball(c,m,x,y,z,w,h,d){append(new T.SphereGeometry(1,10,7),c,m,x,y,z,w,h,d)}
function decal(canvas,x,y,z,w,h,a,k){
 let map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
 let mesh=new T.Mesh(new T.PlaneGeometry(w,h,16,6),painted(new T.MeshBasicMaterial({map,side:T.DoubleSide,alphaTest:.4}),k===2?'flag':'label'))
 mesh.position.set(x,y,z);mesh.rotation.y=a;scene.add(mesh);return mesh
}
function label(x,y,z,w,h,a,t,col){
 let cv=document.createElement('canvas');cv.width=t.length===1?160:960;cv.height=192
 let ctx=cv.getContext('2d');ctx.fillStyle=col;ctx.font='700 152px Arial';ctx.textAlign='center';ctx.fillText(t,cv.width/2,151,cv.width-8)
 decal(cv,x,y,z,w,h,a,3)
}
function box(c,m,x,y,z,w,h,d,r=0){append(cube,c,m,x,y,z,w,h,d,r)}
function rect(c,m,x,z,w,d,h=.02,y=0){box(c,m,x,y+h/2,z,w,h,d)}
function slab(x0,x1,z0,z1,level,col,mat,offset=0){
 const g=new T.BoxGeometry(1,1,1),v=g.attributes.position;
 for(let k=0;k<v.count;k++){
  const x=v.getX(k)>0?x1:x0,z=v.getZ(k)>0?z1:z0;
  v.setXYZ(k,x,v.getY(k)>0?level(x,z)+offset:-.072,z)
 }
 v.needsUpdate=true;g.computeVertexNormals();append(g,col,mat)
}
function upperCourt(){
 // Split the previous single high slab so no hidden plane bridges either descent.
 rect('#b7a394',sidewalk,-6,-56.4,94,53.2,.86,-.14);
 rect('#b7a394',sidewalk,-31.5,-22.4,43,14.8,.86,-.14);
 rect('#b7a394',sidewalk,-56,-38,11,46,.86,-.14);
 rect('#a56855',paver,-11,-31.15,84,2.7,.035,.69);
 rect('#a56855',paver,-31.5,-26.65,43,6.3,.035,.69);
 const cut=[-10,lip,...sideLips,10.99,turn,17.48,23.5,27.35];
 for(let k=0;k<cut.length-1;k++){
  const lo=cut[k],hi=cut[k+1],floor=stepLevel((lo+hi)/2);
  const height=(x,z)=>upper+(floor-upper)*fraction(z,-29.8,-26.82);
  for(const [a,b] of [[-29.8,-26.82],[-26.82,-23.5],[-23.5,split]]){
   const red=b<=-23.5||hi<=lip;
   slab(lo,hi,a,b,height,red?'#af7258':'#c1ad97',red?paver:sidewalk);
   if(sideLips.includes(hi)){
    // Warm pale coping and a narrow contrast strip read both up and down.
    slab(hi-.139,hi,a,b,height,'#e3ccb0',stone,.007);
    slab(hi-.043,hi-.014,a,b,height,'#bd8437',stone,.011);
   }
  }
 }
 // Three-and-a-half metre clear bypass, wrapping from the landing to the plaza.
 slab(-10,lip,split,corner,terrace,'#af7258',paver);
 slab(lip,turn,split,corner,terrace,'#c5b39b',sidewalk);
 slab(turn,27.35,split,corner,terrace,'#bca995',sidewalk);
 for(let z of [split,corner-.105])slab(lip,turn,z,z+.105,terrace,'#a06347',brick,.004);
 for(const [a,b] of [[27.35,31.43],[31.43,44]])slab(a,b,-20,corner,(x,z)=>midLevel(x),'#bca995',sidewalk);
 for(const [a,b] of [[lip,9.3],[9.3,10.65],[10.65,11.8],[11.8,turn],[turn,14.11],[14.11,23.8],[23.8,27.35],[27.35,31.43]]){
  const path=a<14.11;
  for(let j=0;j<5;j++){
   let z0=corner+(-7.2-corner)*j/5,z1=corner+(-7.2-corner)*(j+1)/5;
   slab(a,b,z0,z1,terrace,path?'#c2af98':'#ad7660',path?sidewalk:paver);
  }
 }
 // A flush apron carries the path past the old first bench.
 slab(lip,14.11,-7.2,-5.7,()=>lower,'#c2af98',sidewalk);
 slab(10.65,14.11,-5.7,8.96,()=>lower,'#bba98f',sidewalk);
 for(let x of [lip,14.005]){
  for(let j=0;j<5;j++){
   let z0=corner+(-7.2-corner)*j/5,z1=corner+(-7.2-corner)*(j+1)/5;
   slab(x,x+.105,z0,z1,terrace,'#9d5a43',brick,.007);
  }
 }
 // Main stair and separate far-side stair by the fountain.
 for(let i=0;i<5;i++){
  let h=.05+.134*(i+1),z=-10.4-i*.56;
  rect('#b09484',stone,(lip-10)/2,(z+corner)/2,10+lip,z-corner,h);
  rect('#d0b49f',stone,(lip-10)/2,z-.06,10+lip,.12,.013,h);
  let a=-20-i*.41,b=44-i*.41;
  let top=x=>midLevel(x)+(upper-midLevel(x))*(i+1)/5;
  for(const [u,v] of [[27.35,31.43],[31.43,b]]){
   slab(u,v,-41,a,top,'#a08e85',stone,-.002);
   slab(u,v,a-.115,a,top,'#fac136',stone,.009)
  }
  slab(b-.115,b,-41,a,top,'#fac136',stone,.011)
 }
 for(let x of [-9,-1.3,1.3]){
  for(let z of [-10.5,-11.8,-13.3])tube(rail,iron,[x,yAt(x,z),z],[x,yAt(x,z)+.87,z],.036);
  tube(rail,iron,[x,1.015,-10.5],[x,1.61,-13.3],.039)
 }
}
// The mall is a raised entrance terrace overlooking a lower plaza and the west lawns.
rect('#678047',grass,-135,-239,900,640,.3,-.3);
rect('#678047',grass,-135,402,900,600,.3,-.3);
rect('#b5a190',sidewalk,-6,-7,122,72,.14,-.122);
rect('#aa7762',paver,-4,1,110,50,.16,-.13);
upperCourt();

function facade(x,z,yaw,w,bays,front){
 function f(c,m,u,y,v,s,h,d){box(c,m,x+u*Math.cos(yaw)+v*Math.sin(yaw),y,z-u*Math.sin(yaw)+v*Math.cos(yaw),s,h,d,yaw)}
 let bw=w/bays;
 for(let k=0;k<=6;k++){
 let h=1.05+k*4.13;
 f(cream,stone,0,h,0,w+.09,k===6?1.04:.94,k===6?2.34:.32);
 if(k<6)f('#825641',brick,0,h+.51,-.045,w,.089,.37)
 }
 for(let i=0;i<=bays;i++){
 const u=i*bw-w/2;
 f('#92553a',brick,u,13.5,.159,.32,26.15,.38);
 f('#c99c77',brick,u,13.5,.353,.238,26.15,.05);
 for(let sign of [-1,1]){
 if((i==0&&sign==-1)||(i==bays&&sign==1))continue;
 for(let k=0;k<6;k++){
 if(front&&k===0&&Math.abs(u+sign*.97)<15.98)continue;
 if(front&&k===5&&Math.abs(u+sign*.97)<11)continue;
 let a=u+sign*.977,h=3.12+k*4.13;
 f(frame,stone,a,h,.10,1.36,3.29,.24);f(glass,pane,a,h,.231,1.046,3.07,.048);
 for(let side of [-1,1]){
 f('#907b6a',stone,a+side*.56,h,.29,.09,3.21,.25);
 f('#363e43',iron,a+side*.512,h,.277,.033,3.1,.121)
 }
 f('#605b58',iron,a,h+1.49,.326,1.106,.077,.24);
 f(cream,stone,a,h-.06,.267,1.07,.055,.07);
 f('#c5b5a4',stone,a,h-1.58,.3,1.42,.086,.29);
 }}
 }
 if(front){
 for(let i=-8;i<=8;i++){
 f(glass,pane,i*1.36,23.78,.13,1.35,3.24,.13);f(cream,stone,i*1.36-.67,23.8,.38,.175,3.52,.72)}
 f(cream,stone,11.56,23.8,.38,.175,3.52,.72);
 f('#414049',pane,0,2.77,.16,32,4.3,.46);
 for(let i=-12;i<=12;i++)f('#adb5b4',iron,i*1.31,2.83,.439,.073,4.2,.12);
 for(let h of [1.07,3.57,4.61])f('#c7c9bd',iron,0,h,.456,32,.07,.12);
 for(let a of [-5.22,0,5.22]){
 for(let u of [-.65,.65]){
 f('#212e37',pane,a+u,2.13,.52,1.25,2.78,.107);
 for(let j of [-1,1])f('#cec7af',iron,a+u+j*.615,2.16,.61,.073,2.81,.09);
 f(cream,iron,a+u,1.8,.648,1.18,.044,.08);
 f('#f6dbad',stone,a+u,2.51,.588,.34,.46,.012);
 }}
 f(cream,stone,0,5.045,1.63,32.43,1.28,3.59);
 for(let a of [-16,-8,-3.79,3.79,8,16])f(cream,stone,a,2.53,2.86,.51,4.08,.72);
 for(let a of [-14,-10,-6,-2,2,6,10,14])f('#ffe1a4',lit,a,4.377,1.64,.52,.07,.43);
 for(let i=0;i<7;i++)label(1.4+(i-3)*.935,5.078,-37.93,.83,1.045,0,'LIBRARY'[i],'#2b313e','','bold');
 }
}
block(1.4,-63,64.6,43.4);
box(wall,brick,1.4,13.02,-62.95,64.49,26.09,43.07);
for(let [a,b,c,d,e,f] of [[1.4,-41.39,0,64.6,8,true],[-30.87,-62.95,-pi/2,43.2,6,false],[33.65,-62.95,pi/2,43.2,6,false],[1.4,-84.52,pi,64.6,8,false]])facade(a,b,c,d,e,f);
rect('#8e8980',stone,1.4,-62.95,66.75,45.53,.17,26.37);
rect('#b3a18b',stone,1.4,-61.8,22.4,16,2.7,26.46);
for(let i=-4;i<=4;i++)rect('#7d7670',iron,1.4+i*2.33,-61.8,1.92,3.3,1.21,29);
flush();
const seats=[];
function bench(x,z,r=0,y=yAt(x,z)){
 function el(c,w,h,d,u,v,t){box(c,wood,x+u*Math.cos(r)+t*Math.sin(r),y+v,z-u*Math.sin(r)+t*Math.cos(r),w,h,d,r)}
 for(let i=-2;i<=2;i++)el('#96572f',2.41,.057,.099,0,.48,i*.108);
 for(let i=0;i<4;i++)el('#ae6f41',2.41,.103,.065,0,.64+i*.115,-.249-i*.017);
 for(let s of [-.89,.89]){el(rail,.077,.65,.07,s,.32,.165);el(rail,.076,.95,.079,s,.52,-.23);el(rail,.091,.074,.56,s,.619,0)}
 seats.push([x,z,r,y]);block(x,z,Math.abs(Math.cos(r))*1.9+.55,Math.abs(Math.sin(r))*1.9+.55)
}
for(let s of [-1,1]){
 for(let i of [-7,0,7]){
  if(s===1&&i===-7){seats.push(null);continue} // preserve seat indices for the other students
  bench(s*8.63,i, -s*pi/2);
 }
 for(let i of [16,23])bench(s*9,i, -s*pi/2);
 for(let x of [15,21,29,35])bench(x,11.7,pi);
 for(let z of [-34,-23])bench(s*25,z,-s*pi/2);
}
function lamp(x,z){
 const y=yAt(x,z);
 tube('#292c32',iron,[x,y,z],[x,y+4.05,z],.089,.054);
 for(let [h,w,t] of [[0,.217,.22],[.21,.146,.43],[3.85,.149,.22],[4.01,.23,.078],[4.73,.058,.19]])tube(rail,iron,[x,h+y,z],[x,h+y+t,z],w,w*.8)
 ball('#ffdf98',lit,x,y+4.383,z,.305,.417,.305);block(x,z,.39,.39)
}
for(let x of [-3.87,11.19])lamp(x,-37.71);
for(let s of [-1,1])for(let z of [-24.65,-11.34,6.9,25.5,47.3,66])lamp(s===1&&z===-11.34?15.55:s*(z>9?12.38:10.43),z);
for(let z of [-21,-12,5,16,30,46,63])lamp(46,z);
function flag(x,z,h,index){
 let c=document.createElement('canvas');c.width=640;c.height=360;let ctx=c.getContext('2d');
 function fill(color,a,b,w,h){ctx.fillStyle=color;ctx.fillRect(a,b,w,h)}
 function star(a,b,r,col){
 ctx.fillStyle=col;ctx.beginPath();for(let j=0;j<10;j++){let ang=pi*j/5,l=j%2?.395*r:r;ctx.lineTo(a+Math.sin(ang)*l,b-Math.cos(ang)*l)}ctx.closePath();ctx.fill()
 }
 const red='#bc2336',navy='#163470',white='#fff6db';
 fill(white,0,0,640,360);
 if(index===0){
 for(let i=0;i<13;i+=2)fill(red,0,i*360/13,640,360/13);
 fill(navy,0,0,258,194);
 for(let j=0;j<9;j++)for(let i=0;i<6-j%2;i++)star(21.5+43*i+j%2*21.5,12+j*21,7.8,white)
 }else if(index===1){
 fill(red,0,180,640,180);fill(navy,0,0,213,360);star(106,180,87,white)
 }else{
 fill('#093675',0,0,640,360);ctx.fillStyle=white;ctx.font='900 italic 213px Arial';ctx.fillText('UTA',72,254);star(531,104,49,'#f57f20')
 }
 tube('#c9c8bd',iron,[x,.064,z],[x,h,z],.16,.076);tube('#9e917b',iron,[x,.05,z],[x,.59,z],.45,.278);ball('#ebaf52',iron,x,h,z,.132,.132,.132);
 const yaw=-2.65,w=index?4.36:5.24;
 decal(c,x+Math.cos(yaw)*w/2,h-.21-w*.282,z-Math.sin(yaw)*w/2,w,w*.5625,yaw,2);
 block(x,z,.53,.53)
}
flag(-4.6,22,17.65,1);flag(0,20.45,20.2,0);flag(4.6,22,17.65,2);
// Library Mall anniversary chair. Local +Z faces the central walk.
// Approximate footprint from the Shen Lab UTA 130 gallery photo, looking southwest.
const chairX=18.38,chairZ=-1.28,chairYaw=-2.27;
function bigChair(){
 const a=chairYaw,c=Math.cos(a),s=Math.sin(a),h=.062;
 const blue='#105aa9',navy='#0a417c',orange='#ff7115',tangerine='#e45a0c',white='#fff8e4';
 const finish=[.56,.23,.71,.14,.32,.27,0];
 const local=(x,y,z)=>[chairX+x*c+z*s,h+y,chairZ-x*s+z*c];
 function timber(col,x,y,z,w,H,d,rx=0,rz=0,mat=finish){
  const q=new T.Quaternion().setFromEuler(new T.Euler(rx,a,rz,'YXZ'));
  append(cube,col,mat,...local(x,y,z),w,H,d,q)
 }
 function plank(col,outline,x,y,z,depth,rx=0){
  const contour=new T.Shape(outline.map(([u,v])=>new T.Vector2(u,v)));
  const g=new T.ExtrudeGeometry(contour,{depth:depth-.012,bevelSegments:2,bevelSize:.006,bevelThickness:.006});
  append(g,col,finish,...local(x,y,z),1,1,1,new T.Quaternion().setFromEuler(new T.Euler(rx,a,0,'YXZ')))
 }
 // Concrete pad set into a low brick planting bed.
 timber('#aa9781',0,-.022,0,4.8,.044,4.12,0,0,sidewalk);
 for(let i of [-1,1]){
  timber('#9d6046',i*2.35,.18,-.54,.205,.386,3.05,0,0,brick);
  timber('#b17b5b',i*2.35,.384,-.54,.237,.05,3.09,0,0,brick);
 }
 timber('#94583c',0,.18,-2.01,4.75,.385,.21,0,0,brick);
 timber('#b17b5b',0,.384,-2.01,4.8,.05,.232,0,0,brick);
 for(let i=-5;i<=5;i++){
  let [x,y,z]=local(i*.44,.41,-2.46);
  tuft(x,y,z,.48,.34,.49,['#49652a','#496226','#718330'][(i+6)%3],true)
 }
 for(let i of [-1,1]){
  // Orange front feet, sloping rails and the armrest brackets.
  timber(orange,i*.773,.802,.513,.071,1.598,.227);
  timber(tangerine,i*.718,.478,-.078,.09,.20,2.09,-.424);
  timber(orange,i*.715,.366,-.806,.1,.741,.214);
  timber(orange,i*.77,1.107,-.663,.085,.979,.132,-.179);
  for(let j of [-1,1])timber(orange,i*(.774+j*.063),1.44,.527,.084,.33,.196,0,-j*.173);
  const top=new T.Shape();top.moveTo(-.139,-.802);top.lineTo(.139,-.802);top.lineTo(.179,.745);top.quadraticCurveTo(.179,.837,.095,.837);top.lineTo(-.095,.837);top.quadraticCurveTo(-.179,.837,-.179,.745);top.closePath();
  const arm=new T.ExtrudeGeometry(top,{depth:.057,bevelSegments:3,bevelSize:.016,bevelThickness:.012});
  append(arm,orange,finish,...local(i*.88,1.588,.025),1,1,1,new T.Quaternion().setFromEuler(new T.Euler(pi/2,a,0,'YXZ')));
  for(let v of [.424,.575])ball('#cc6616',iron,...local(i*.777,1.32,v),.053,.052,.053)
 }
 let curve=[[-.796,.69],[.796,.69],[.796,.446]];
 for(let j=0;j<=16;j++){let x=.79-j*.09875;curve.push([x,.446+.112*(1.-(x/.79)**2)])}
 plank(orange,curve,0,0,.651,.089);
 timber(white,0,.74,.757,1.602,.177,.066,.10);
 for(let j=0;j<8;j++){
  let z=.685-j*.172;
  timber(white,0,.866-.049*j/7+.016*Math.cos(j*.796),z,1.604,.078,.164,j===0?.18:-.049);
 }
 for(let x of [-.77,.77]){
  for(let y of [.73,.777,.50,.594])ball('#a57a4e',iron,...local(x,y,y>.7?.797:.744),.009,.009,.009)
 }
 // Nine separately cut back slats, one continuous circular crown.
 const pitch=-.199,cos=Math.cos(pitch),sin=Math.sin(pitch),width=1.405,step=width/9;
 const crownHeight=x=>2.148-.323*(1.-Math.sqrt(Math.max(0,1-(x/.705)**2)));
 const back=(x,y,v)=>local(x,.769+y*cos-v*sin,-.55+y*sin+v*cos);
 for(let i of [0.235,.828,1.55]){
  let [x,y,z]=back(0,i,-.036);
  box(navy,finish,x,y,z,1.49,.118,.102,a)
 }
 for(let j=-4;j<=4;j++){
  let l=j*step-step/2+.011,r=j*step+step/2-.011;
  let profile=[[l,0],[r,0]];
  for(let u=0;u<=8;u++){let x=r-(r-l)*u/8;profile.push([x,crownHeight(x)])}
  plank(blue,profile,0,.769,-.55,.078,pitch)
 }
 // White lettering with the orange and blue star; the gaps remain open between boards.
 const cv=document.createElement('canvas');cv.width=1440;cv.height=496;
 const pen=cv.getContext('2d');
 function polygon(points,color){
  pen.beginPath();points.forEach(([x,y])=>pen.lineTo(x,y));pen.closePath();pen.fillStyle=color;pen.fill()
 }
 const ivory='#fffef3',nav='#093c7c',gold='#ff801b';
 pen.fillStyle=ivory;pen.beginPath();pen.moveTo(93,45);pen.lineTo(212,45);pen.lineTo(212,282);pen.bezierCurveTo(212,382,381,382,381,282);pen.lineTo(381,45);pen.lineTo(499,45);pen.lineTo(499,289);pen.bezierCurveTo(499,518,93,518,93,289);pen.fill();
 polygon([[532,45],[897,45],[897,143],[775,143],[775,452],[653,452],[653,143],[532,143]],ivory);
 polygon([[819,452],[1015,45],[1168,45],[1353,452],[1214,452],[1090,143],[953,452]],ivory);
 let star=[];
 for(let j=0;j<10;j++){let a=j*pi/5,r=j%2?62:161;star.push([1090+Math.sin(a)*r,290-Math.cos(a)*r])}
 polygon(star,nav);
 for(let j=0;j<10;j++){
  let p=[star[j],star[(j+1)%10]].map(([x,y])=>[1090+(x-1090)*.769,290+(y-290)*.769]);
  polygon([[1090,290],...p],j%2?gold:ivory)
 }
 for(let j=1;j<9;j++)pen.clearRect(j*160-6,0,12,496);
 const emblem=decal(cv,...back(0,1.694,.084),width,width*496/1440,0,3);
 emblem.rotation.set(pitch,a,0,'YXZ');
 // Leave an opening at the front of the brick border.
 for(let i=0;i<=16;i++){
  const p=local(-2.35+4.7*i/16,0,-2.01);block(p[0],p[2],.22,.22);
  for(let side of [-1,1]){const q=local(2.35*side,0,-2.01+2.97*i/16);block(q[0],q[2],.22,.22)}
 }
 // Keep collision on the chair, leaving the side paths open.
 for(let u of [-.72,0,.72])for(let v of [-.71,0,.61]){
  const [x,y,z]=local(u,0,v);block(x,z,.69,.69)
 }
}
// Per-leaf quads. Colour gradients follow each clump, with tapered wind weights.
const blades=[],leaves=[]
function dab(list,x,y,z,w,h,a,c,lean){
 let u=Math.cos(a)*w,v=Math.sin(a)*w
 const base=[x,y,z],tip=[x-v*lean,y+h,z+u*lean],mid=[x-v*lean*.45,y+h*.45,z+u*lean*.45]
 list.push([base,[mid[0]-u,mid[1],mid[2]-v],tip,[mid[0]+u,mid[1]+h*.14,mid[2]+v],c])
}
function field(list,kind){
 const p=[],colors=[],uv=[],ix=[]
 for(const [a,b,c,d,col] of list){
 let i=p.length/3
 p.push(...a,...b,...c,...d);uv.push(.5,0,0,.47,.5,1,1,.5)
 ix.push(i,i+1,i+2,i,i+2,i+3)
 for(const t of [.57,1,1.37,1.1])colors.push(col.r*t,col.g*t,col.b*t)
 }
 const g=new T.BufferGeometry()
 for(const [name,val,stride] of [['position',p,3],['color',colors,3],['uv',uv,2]])g.setAttribute(name,new T.Float32BufferAttribute(val,stride))
 g.setIndex(ix);g.computeVertexNormals()
 let m=new T.Mesh(g,painted(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),kind))
 m.receiveShadow=true;m.castShadow=kind==='leaf';scene.add(m)
}
function tuft(x,y,z,w,h,d,col){
 let base=new T.Color(col)
 append(new T.IcosahedronGeometry(1,1),base.clone().multiplyScalar(.61),stone,x,y,z,w*.93,h*.91,d*.93)
 for(let i=0;i<163;i++){
 let t=rng()*tau,b=rng()*2-1,l=Math.sqrt(1-b*b)*(.81+.28*rng()),r=w*(.037+.067*rng())
 dab(leaves,x+w*Math.sin(t)*l,y+h*b,z+d*Math.cos(t)*l,r,r*(.45+2*rng()),t+rng(),base.clone().multiplyScalar((.76+b*.52)*(.59+1.24*rng())),rng()*2.4-1.2)
 }
}
function meadow(x,z,w,d,y,n){
 rect('#6c883b',grass,x,z,w,d,.046,y-.047)
 for(let i=0;i<n;i++){
 let u=x+w*(rng()-.5),v=z+d*(rng()-.5),h=.055+.147*rng(),c=new T.Color().setHSL(.181+rng()*.06,.47,.22+.28*rng())
 for(let j=-1;j<2;j++)dab(blades,u+j*.023,y,v,.012,h*(.66+.48*rng()),tau*rng(),c,j*6)
 }
}
const green=['#628438','#326045','#b1b646'],rust=['#ac361d','#bf4816','#fc831b'],olive=['#79902a','#456033','#b5ad24'],honey=['#cd7512','#ef9e15','#ffce39']
function oak(x,z,h,p){
 let y=yAt(x,z),k=h/11
 let a=[x,y,z],b=[x+.26,y+h*.38,z-.18]
 block(x,z,.76,.76);tube('#54382c',wood,a,b,.42*k,.267*k)
 for(let i=0;i<9;i++){
 let t=i*2.39,r=(1-i/11)*3.7*k,u=x+r*Math.cos(t),v=z+r*Math.sin(t),j=h*(.64+i*.032)+y
 let fork=[x+(u-x)*.51,j-k*2.1,z+(v-z)*.31]
 tube('#523a33',wood,b,fork,k*.19,k*.124);tube('#604631',wood,fork,[u,j,v],.132*k,.04*k)
 for(let l=0;l<3;l++)tuft(u+1.14*k*Math.cos(l*2.19),j+l*k*.33,v+1.14*k*Math.sin(l*2.19),k*1.96,k*1.36,k*1.73,p[(i+l)%3])
 }
}
bigChair()
for(let [x,z,h,p] of [[-16.6,-30,12.8,olive],[20,-31,11.5,green],[-23,-30.8,10.4,rust],[29,-32,9.8,honey],[-12.8,-10.8,11.2,rust],[16.15,-7.24,12,olive],[-24.4,-14,11,green],[24,-14,8.2,rust],[-22,8.5,13,honey],[18.4,17.9,11.2,rust],[29,18,12,green],[38,19,11,olive],[-37,-8,14,green],[-35,6,10,olive],[-49,-9,13,rust],[27,-1,10,green],[-28,19,10.2,green]]){
 rect('#7d6250',brick,x,z,3.4,3.4,yAt(x,z)+.17);rect(soil,grass,x,z,3.11,3.11,.03,yAt(x,z)+.17);
 meadow(x,z,3.1,3.1,yAt(x,z)+.21,295);oak(x,z,h,p)
}
for(let i=0;i<16;i++)oak(-59+i*7.25,41+rng()*21,8+rng()*9,[green,honey,olive,rust][i%4])
for(let i=0;i<40;i++){
 let x=-72+i*3.7,z=65+rng()*8
 append(new T.IcosahedronGeometry(1,2),['#41736b','#496964','#6f9051'][i%3],stone,x,1,z,7,4+rng()*8,6)
 tuft(x,1,36+rng()*8,3+rng(),1+rng()*1.3,2.4,olive[i%3])
}
for(let i=0;i<7;i++){
 let z= -8+i*1.3
 tuft(-12.53,.5,z,.96,.52,.94,i%2?honey[2]:olive[i%3])
}
meadow(-15,-3,7.3,12,.063,1080)
for(let j of [-1,1])meadow(25*j,3,5.2,15,.062,760)

for(let s of [-1,1])for(let i=0;i<7;i++)oak(s*43,-32+i*11,11+rng()*5,[rust,green,olive][i%3])
for(let s of [-1,1])meadow(24*s,20,21,11,.061,840)
for(let i=0;i<36;i++)tuft(14+i*.75,.49,14,.83,.57,.77,green[i%3])
const px=-3.28,pz=5.7
block(px,pz,6.48,6.48)
rect('#83432e',brick,px,pz,6.28,6.28,.51);rect('#d09d6d',stone,px,pz,6.37,6.37,.079,.51);meadow(px,pz,6.1,6.1,.6,940)
tube('#674328',wood,[px,.55,pz],[px,10.31,pz],.34,.05)
for(let i=0;i<19;i++){
 let y=1.19+i*.5,w=.303*(11-y)
 for(let j=0;j<12;j++){
 const a=i*1.73+j*tau/12,c=Math.cos(a),s=Math.sin(a)
 tuft(px+c*w*.72,y+.27,pz+s*w*.72,w*.46,.6,w*.46,['#316d53','#397652','#214e40'][j%3])
 if(j%2===0)ball('#fff2b6',lit,px+c*w*1.24,y+.32,pz+s*w*1.24,.071,.072,.071)
 }}
for(let [x,z,r,w] of [[53,26,-pi/2,104],[-69,24,pi/2,77]]){
 const s=Math.sign(x)
 box('#a66645',brick,x+s*19,9,z,38,18,w)
 for(let j=0;j<4;j++)for(let i=-w*.48;i<w*.48;i+=4.2){
 box('#e4b789',stone,x-s*.1,2.7+j*4.2,z+i,.37,2.8,3.3)
 box('#30465a',pane,x-s*.18,2.7+j*4.2,z+i,.31,2.45,3.05)
 }
}
label(52.55,4.14,-2,12,1.1,-pi/2,'UNIVERSITY HALL','#efddb4')
for(let x of [-16,-8,-3.79,3.79,8,16])block(x+1.4,-38.53,.53,.77)
for(let x of [-9,-1.3,1.3])block(x,-11.9,.09,2.86)
flush();field(leaves,'leaf');field(blades,'grass')
}
