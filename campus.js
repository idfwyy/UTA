// The coordinate system is in metres. X points south, Z west towards Cooper Street.
const pi=Math.PI, tau=2*pi,staticWorld=new T.Group();world.add(staticWorld);
function take(){
 let geo=new T.BufferGeometry();
 for(let [k,ar,n] of [['position',positions,3],['normal',normals,3],['dye',dye,3],['params',params,4],['finish',finish,3]])geo.setAttribute(k,new T.Float32BufferAttribute(ar,n));
 geo.setIndex(indices);positions=[];normals=[];dye=[];params=[];finish=[];indices=[];
 return geo
}
function flush(){if(indices.length)staticWorld.add(new T.Mesh(take(),surface))}
const cube=new T.BoxGeometry(),cream='#e6d6bb',wall='#b57954',frame='#e2dacc',black='#293039',glass='#293847',rail='#37404a',base='#987568',soil='#435332';
function box(c,m,x,y,z,w,h,d,r=0){append(cube,c,m,x,y,z,w,h,d,[0,r,0])}
function rect(c,m,x,z,w,d,h=.02,y=0){box(c,m,x,y+h/2,z,w,h,d)}
function poly(points,c,m,level){
 const path=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)));
 append(new T.ShapeGeometry(path),c,m,0,level,0,1,1,1,[-pi/2,0,0]);
}
const blocks=[],trees=[],drawables=[];
function block(x,z,w,d){blocks.push([x-w/2,x+w/2,z-d/2,z+d/2])}
function street(a,b,w,c,y,m){const [x,z]=a,[u,v]=b;box(c,m,(x+u)/2,y,(z+v)/2,Math.hypot(x-u,z-v)+.09,.04,w,Math.atan2(z-v,u-x))}
function label(x,y,z,w,h,angle,text,color='#362f32',bg='',font='600',space=0){
 const cv=document.createElement('canvas');cv.width=1024;cv.height=Math.max(64,Math.floor(1024*h/w));
 const ctx=cv.getContext('2d'); if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,1024,cv.height)}
 ctx.font=font+' '+cv.height*.88+'px Arial, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color;
 ctx.fillText(text,512,cv.height*.535,1008);
 decal(cv,x,y,z,w,h,angle,3)
}
function decal(cv,x,y,z,w,h,angle,kind){
 const tex=new T.CanvasTexture(cv);tex.anisotropy=4;
 let g=new T.PlaneGeometry(w,h,kind==2?24:1,kind==2?10:1);
 let ct=g.attributes.position.count;
 for(let [k,data] of [['dye',[1,1,1]],['params',[.17,.31,.61,.12]],['finish',[.2,.35,0]]])g.setAttribute(k,new T.Float32BufferAttribute(Array(ct).fill(data).flat(),data.length));
 let mesh=new T.Mesh(g,makeMaterial(tex,kind));mesh.position.set(x,y,z);mesh.rotation.y=angle;world.add(mesh);return mesh
}
// Along the library facade, outside the main door corridor and the bike racks.
const entranceDecks=[[-13.35,-35.22,13.3,4.52,.72],[16.45,-35.22,13.3,4.52,.72]];
// Local east terrace. Surveyed path axes in the OSM extract, heights estimated.
// 1534323247 steps, 1534325900 incline, 1534325903 return, 1534323243 fountain approach.
const upper=.72,middle=.36,lower=.05,lip=7.31,turn=12.95,split=-17.55,corner=-13.83;
const fraction=(n,a,b)=>Math.min(1,Math.max(0,(n-a)/(b-a)));
const sideLips=[7.95,8.69,9.43];
const midLevel=x=>middle-(middle-lower)*fraction(x,27.35,31.43);
const crossGrade=x=>upper-(upper-middle)*fraction(x,lip,turn);
const stepLevel=x=>x<lip?upper:x<turn?upper-.12*sideLips.filter(t=>x>=t).length:midLevel(x);
const returnGrade=(x,z)=>lower+(crossGrade(x)-lower)*(1-fraction(z,corner,-7.2));
function terrace(x,z){
 if(z<=-29.8)return upper;
 if(z<split){
  let t=stepLevel(x);
  return upper+(t-upper)*fraction(z,-29.8,-26.82)
 }
 if(z<corner)return x<turn?crossGrade(x):midLevel(x);
 if(x>=lip)return x<turn?returnGrade(x,z):lower+(midLevel(x)-lower)*(1-fraction(z,corner,-7.2));
 if(z>=-10.4)return lower;
 return lower+.134*Math.min(5,Math.ceil((-z-10.4)/.56));
}
function yAt(x,z){
 if(z>115&&z<460){
  if(Math.hypot(x+107.42,z-204.37)<10.4)return .146;
  if(Math.abs(z-262)<5.2||Math.abs(x+106)<4.55&&z>=211||Math.abs(x+444)<7.1)return .119;
  if(Math.abs(x+245)<14&&z>=268&&z<282)return .1;
  return .076
 }
 if(Math.abs(z+274)<5.85&&x<=-162.5&&x>=-168.6)return .08+.15*Math.min(6,1+Math.floor((-162.5-x)/.4));
 if(Math.abs(x+204)<6.65&&z>=-234&&z<=-225)return .05+.146*Math.min(5,Math.ceil((-225-z)/.42));
 if(z>72&&z<110)for(let center of [-240,-107,22]){
 let d=Math.abs(x-center),front=z<91.5,w=front&&center===-107?9:4,l=w===9?38:11.6;
 let t=front?77-z:z-106;
 if(t<=0&&d<=w)return 1.01;
 if(t>0&&t<3.36&&d<=w)return .05+.12*Math.ceil((3.36-t)/.42);
 if(t<=0&&t>=-3&&d>w&&d<w+l)return .05+.96*(1-(d-w)/l)
 }
 for(const [cx,cz,w,d,base] of entranceDecks)
  if(Math.abs(x-cx)<=w/2 && Math.abs(z-cz)<=d/2)return base+.179;
 if(x>=27.35&&x<=44&&z< -20&&z>=-41.5){
  const t=midLevel(x);
  return t+(upper-t)*Math.min(5,Math.ceil(Math.min(44-x,-20-z)/.41))/5;
 }
 if(x>=31.43&&z>=-20&&z<=-7.2)return lower;
 if(x>=-10&&x<31.43&&z>=-30&&z<=-7.2)return terrace(x,z);
 if(x>=48&&x<=54&&Math.abs(z-10)<5)return lower+Math.min(4,Math.ceil((x-48)/.46))*.16;
 if(x>=-68&&x<=47&&z<=-10&&z>=-93){
 let sx=fraction(x,-68,-61.5)*(1-fraction(x,41,47));
 if(z> -41&&x>27)return lower;
 return lower+.67*sx*fraction(z,-93,-83)*(1-fraction(z,-15,-10))
 }
 return lower
}
// Solid slabs with independently graded corners. Reuse the walk surface function for rendering.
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
for(let [n,h,P] of layout){
 if(n==='walk'||n==='street'){
 for(let k=1;k<P.length;k++){
 let [x,z]=P[k];
 if(Math.max(z,P[k-1][1])>80&&Math.min(z,P[k-1][1])<103)continue;
 if(n==='walk'&&x>-55&&x<42&&z< -15&&z> -89)continue;
 if(n==='walk'&&x> -45&&x<40&&z>=-15&&z<23&&P[k-1][1]<24)continue;
 street(P[k-1],P[k],n==='walk'?(h?6.8:3.1):10,n==='walk'?(h==2?'#b26b50':'#bda994'):'#52535a',n==='walk'?(h?.036:.021):.006,n==='walk'?(h==2?paver:sidewalk):stone)
 }
 }else if(n==='park'){poly(P,'#74873f',grass,.054)}
}
for(const x of [-10.55]){rect(wall,brick,x,-12.9,.99,5.3,1.04);rect(cream,stone,x,-12.9,1.02,5.32,.095,1.04);block(x,-12.9,1,5.3)}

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
// Neighbouring buildings retain their downloaded footprints and hand-built facade rhythms.
for(const [n,levels,P] of layout){
 if(['park','walk','street','UTA University Library'].includes(n)||P.length<3)continue;
 const uh=n==='University Hall',sci=n==='Science Hall',lab=n==='Chemistry Research Building',life=n==='Life Science Building';
 const detailed=uh||sci||lab||life||n==='Preston Hall';
 const k=n==="Maverick Activities Center"?4:n==='SEIR Building'?5:n==='Maverick Parking Garage'?5:levels||(uh?4:life?5:3),h=k*4.12+.68;
 const c=({'Ransom Hall':'#d5bd97','EH Hereford University Center':'#c99e69','Engineering Research':'#bc6945','Research Wing':'#bd724a','Health Center':'#b67352','Fine Arts Building':'#c99976','Nedderman Hall':'#af704c','Maverick Parking Garage':'#baa289','Pickard Hall':'#b5714c','Woolf Hall':'#b37b58','Science Hall':'#ba8c61'})[n]|| (n==='Preston Hall'?'#cca978':uh?'#b97c60':sci?'#bd8c62':lab?'#ad694d':'#aa7c61');
 poly(P,'#77727a',stone,h+.19);
 for(let i=0;i<P.length;i++){
 const [x,z]=P[i],[u,v]=P[(i+1)%P.length],dx=u-x,dz=v-z,dist=Math.hypot(dx,dz);
 if(dist<.09)continue;
 function place(col,mat,t,y,w,h,d){box(col,mat,x+t*dx,y,z+t*dz,w,h,d,Math.atan2(-dz,dx))}
 if(n==='Fine Arts Building'&&[12,13,37].includes(i)){
 let N=Math.round(dist/1.78),W=dist/N;
 place('#a1664c',brick,.5,(h+5.5)/2,dist+.05,h-5.5,.48);
 for(let f=0;f<3;f++){
 let y=5.5+f*3.91;
 place('#dcc7a6',stone,.5,y+.25,dist+.1,.52,1.48);
 for(let j=0;j<N;j++){
 let t=(j+.5)/N;
 place('#443638',iron,t,y+2.21,W-.18,3.32,.56);
 place('#263e44',pane,t,y+2.21,W-.28,3.16,.61);
 place('#a58b75',iron,t,y+2.81,W-.25,.045,.69);
 }
 }
 place(cream,stone,.5,h,dist+.2,.41,1.61);
 for(let j=0;j<=N;j++)place('#d6bea4',stone,j/N,(h+5.5)/2,.22,h-5.5,1.32);
 for(let side of [-1,1]){
 let a=Math.min(x,u),b=Math.max(x,u);
 if(side<0)b=Math.min(b,-113);else a=Math.max(a,-101);
 if(b>a){let t=((a+b)/2-x)/dx;
 place('#a75b42',brick,t,2.75,b-a,5.5,.48);
 if(b-a>6){place(rail,iron,t,2.25,b-a-1,4.4,.53);place(glass,pane,t,2.25,b-a-1.21,4.15,.61);
 for(let j=a+1;j<b-1;j+=1.35)place(frame,iron,(j-x)/dx,2.25,.055,4.2,.71)}
 }}
 continue
 }
 if(n==='CAPPA Building'&&dist>4.5){
  place('#b18c63',brick,.5,h/2,dist+.22,h,.48);
  place('#293541',blueGlass,.5,2.23,dist-.32,3.89,.56);
  let N=Math.ceil(dist/3.7),span=dist/N;
  for(let b=0;b<N;b++){
   place('#bf956d',brick,b/N,2.45,.54,4.9,1.51);
   place('#a49d93',iron,(b+.5)/N,2.26,.065,3.83,.72);
  }
  place('#d5c9b8',stone,.5,4.55,dist+.23,.64,1.93);
  place('#203647',pane,.5,7.22,dist-.22,3.67,.61);
  for(let j=0;j<N*2;j++)place('#998872',iron,j/(2*N),7.2,.07,3.71,.95);
  for(let y of [5.22,9.28,h])place('#ded2bd',stone,.5,y,dist+.32,.27,1.25);
  for(let j=0;j<N;j++)place('#243038',pane,(j+.5)/N,11.29,.81,1.11,.62);
  continue
 }
 if(n==='Maverick Activities Center'&&z<292&&v<292){
   place('#bda186',brick,.5,h/2,dist+.16,h,.4);
   if(Math.abs(dx)>2&&(x<=-253&&u<=-253||x>=-237&&u>=-237)){
    for(let [y,H,C,M] of [[4.3,6.5,'#34596b',blueGlass],[12.3,8,'#47738c',blueGlass],[8,1.2,'#c3c8c6',silver],[16.65,1.1,'#d3d8d2',silver]]){
      place(C,M,.5,y,dist+.08,H,.76)
    }
    let count=Math.ceil(dist/1.68);
    for(let j=0;j<count;j++)place(frame,iron,j/count,8.54,.085,15.25,1);
    for(let y of [1,3,5.2,7.3,10.5,12.4,14.3,16.1])place(frame,iron,.5,y,dist,.088,1);
    place(cream,stone,.5,17.22,dist+.2,.21,1.6)
   }
   continue
 }
 if(n==='Pickard Hall'&&(i===2||i===3)){
 const span=dist-13,t=i===2?span/(2*dist):1-span/(2*dist);
 place(c,brick,.5,(h+7.45)/2,dist+.26,h-7.45,.53);
 place(c,brick,t,3.72,span,7.49,.53);
 place('#aba197',stone,.5,h-.13,dist+.41,.65,1.03);
 customBays(n,place,dist,k,h,true);
 for(let j=0;j<4;j++){
 let a=(j+.5)*span/4+(i===3?13:0);
 place('#223942',pane,a/dist,3.4,8.9,5.94,.7);
 for(let l=-2;l<=2;l++)place('#827568',iron,(a+l*1.72)/dist,3.4,.098,6,.81);
 place(frame,iron,a/dist,3.2,9,.088,.84)
 }
 continue
 }
 if(n==='Nedderman Hall'&&i===11){
  place(c,brick,.5,(h+5.22)/2,dist+.24,h-5.22,.53);
  for(let [a,b] of [[x,-325],[-311,u]])place(c,brick,((a+b)/2-x)/dx,2.61,b-a,5.22,.53);
  place('#aaa294',stone,.5,h-.13,dist+.41,.65,1.03);
  customBays(n,(col,m,t,Y,W,H,D)=>{if(Y>5.2||Math.abs(x+t*dx+318)>7+W/2)place(col,m,t,Y,W,H,D)},dist,k,h);
  continue
 }
 if(n!=='Maverick Parking Garage'&&n!=='SEIR Building'&&!n.startsWith('School of Social Work'))place(c,brick,.5,h/2-.2,dist+.26,h+.4,.53);place('#aba197',stone,.5,h-.13,dist+.41,.65,1.03);
 if(customBays(n,place,dist,k,h))continue;
 if(n==='Chemistry & Physics Building'&&i<6)continue;
 if(!detailed&&dist>3.2){
 const civic=['Texas Hall','Business Building','University Administration Building','CAPPA Building','Physical Education'].includes(n);
 const historic=['Hammond Hall','College Hall','Carlisle Hall','Trimble Hall','Arlington Hall'].includes(n);
 const metal=n==='Thermal Energy Plant',N=Math.max(1,Math.round(dist/(historic?3.28:civic?4.73:4.18))),W=dist/N;
 place(metal?'#536673':historic?'#d2ad80':'#e0cfad',stone,.5,h-.59,dist+.15,.17,1.23);
 if(civic)place('#ac997f',stone,.5,4.09,dist+.07,.44,1.53);
 for(let j=0;j<N;j++){
 let t=(j+.5)/N;
 if(metal){
 place('#455361',iron,t,h*.54,W-.44,h*.68,.62);
 for(let a=0;a<19;a++)place('#8c9194',iron,t,h*.22+a*h*.035,W-.4,.09,.87);
 continue
 }
 if(civic||!historic&&j%3===0)place(civic?'#d2b499':'#aa7960',civic?stone:brick,j/N,h*.48,.37,h*.96,civic?1.28:.97);
 for(let f=0;f<k;f++){
 let Y=2.24+4.12*f,H=historic?2.26:civic&&!f?3.31:1.84,B=W*(historic?.49:civic?.79:.91);
 if(n==='Texas Hall'&&f&&j%4!==0){place('#ad7455',brick,t,Y,W*.84,3.87,.66);continue}
 place(historic?'#724034':'#67544d',stone,t,Y,B+.23,H+.23,.606);
 place(historic?'#314145':'#19364b',pane,t,Y,B,H,.65);
 place(historic?'#e0bd93':'#adb2ad',iron,t,Y,.057,H,.74);
 place(historic?'#d5ba92':'#8d908e',iron,t,Y+H*.23,B,.065,.74);
 place(historic?'#d9c9a0':'#cfb99c',stone,t,Y-H/2-.1,B+.33,.156,.93);
 if(historic)place('#d3ae80',stone,t,Y+H/2+.13,B+.36,.22,.76)
 }}
 continue
 }
 if(!detailed||dist<3)continue;
 let count=Math.round(dist/(sci?5.1:uh?6.6:5.8)),ww=dist/count;
 for(let j=0;j<count;j++){
 let center=(j+.5)/count;
 for(let l=0;l<k;l++){
 let cy=2.46+l*4.1,hh=uh?1.35:sci?2.37:2.69;
 if(uh&&l===0)continue;
 place('#d1c1ad',stone,center,cy,ww*.709,hh+.25,.65);
 place('#233746',pane,center,cy,ww*.65,hh,.68);
 for(let a of [-1,1])place('#acaca2',iron,center+a*.11/count,cy,.074,hh,.75);
 place('#d9c3ab',stone,center,cy-hh*.5-.11,ww*.73,.13,.95)
 }
 if(uh||lab)place('#a97960',brick,j/count,h/2,.25,h,.88)
 }
 if(uh||lab)place('#c6b29a',stone,.5,4.62,dist,.43,.95)
 }
 flush()
}
flush();

box('#1a2631',pane,53.09,2.42,10,.89,4,12);
for(let a=-4;a<=4;a++)rect(rail,iron,52.59,10+a*1.27,.18,.105,4.45);
rect('#bba995',stone,52.3,10,2.92,15,.62,4.22);label(50.81,4.58,10,9.3,.8,-pi/2,'U N I V E R S I T Y   H A L L');
for(let j=0;j<4;j++)rect('#918374',stone,51.25+j*.23,10,6.5-j*.46,10,.05+(j+1)*.16);
for(let z of [4.35,15.65])rect(cream,stone,51.51,z,.5,.78,4.35);
// Low brick basins, raised copper-coloured pipes, water and ceramic planters.
const fx=39,fz=-13;
function fountain(){
 for(let i=0;i<2;i++){
 let a=i?5.7:11,b=i?11:5.7;
 rect('#773e33',brick,fx,fz,a,b,.52);rect('#996252',brick,fx,fz,a+.16,b+.16,.106,.52);
 rect('#23565c',water,fx,fz,a-.73,b-.73,.013,.627+.007*i)
 }
 for(let i=0;i<9;i++)for(let j=0;j<9;j++){
 let x=(i-4)*.458,z=(j-4)*.458,r=Math.hypot(x,z);if(r>2.17)continue;
 let h=Math.max(.85,3.6-r*1.36+.41*Math.sin(x*2.9-z*1.59)+rng()*.37);
 tube(i%3?'#994629':'#b35539',iron,[fx+x,.55,fz+z],[fx+x,h,fz+z],.219);
 tube('#54271d',iron,[fx+x,h,fz+z],[fx+x,h+.022,fz+z],.176);
 }
 for(let i=0;i<28;i++){
 let a=tau*i/28,l=1.5+rng()*.68,h=1.55+rng()*2.4;
 let path=[];for(let j=0;j<8;j++){let t=j/7,d=l+1.46*t;path.push([fx+Math.sin(a)*d,.66+4*h*t*(1-t),fz+Math.cos(a)*d])}
 line('#85c3ce',water,path,.012+rng()*.019)
 }
 for(let i of [-1,1])for(let j of [-1,1]){
 let x=fx+3.36*i,z=fz+3.32*j;
 tube('#ad5035',stone,[x,.04,z],[x,.8,z],.34,.54);tube('#dc7d4d',stone,[x,.76,z],[x,.88,z],.59);
 ball('#3f6e39',leaf,x,.85,z,.59,.29,.59);
 for(let l=0;l<22;l++){let a=rng()*tau;ball(['#fbba48','#e36062','#e8a6ee'][l%3],fabric,x+.47*Math.cos(a),1.036+rng()*.141,z+.47*Math.sin(a),.098,.094,.113)}
 }
 block(fx,fz,11.3,6.1);block(fx,fz,6.1,11.3)
}
fountain();
function table(x,z,y,r=0){
 function piece(c,m,u,v,w,h,d){box(c,m,x+u*Math.sin(r),y+v,z+u*Math.cos(r),w,h,d,r)}
 for(let u of [-.36,.36])piece(rail,iron,u,.3775,1.64,.755,.075);
 for(let i=-2;i<=2;i++)piece('#c89357',wood,i*.165,.802,2.38,.094,.157);
 for(let s of [-1,1]){
 piece('#bd8450',wood,.79*s,.457,2.4,.097,.397);
 for(let v of [-1,1])box('#91633d',wood,x+.79*s*Math.sin(r)+v*Math.cos(r),y+.22,z+.79*s*Math.cos(r)-v*Math.sin(r),.13,.46,.32,r)
 }
 block(x,z,2.32,1.91)
}
const seats=[];
function bench(x,z,r=0,y=yAt(x,z)){
 function el(c,w,h,d,u,v,t){box(c,wood,x+u*Math.cos(r)+t*Math.sin(r),y+v,z-u*Math.sin(r)+t*Math.cos(r),w,h,d,r)}
 for(let i=-2;i<=2;i++)el('#96572f',2.41,.057,.099,0,.48,i*.108);
 for(let i=0;i<4;i++)el('#ae6f41',2.41,.103,.065,0,.64+i*.115,-.249-i*.017);
 for(let s of [-.89,.89]){el(rail,.077,.65,.07,s,.32,.165);el(rail,.076,.95,.079,s,.52,-.23);el(rail,.091,.074,.56,s,.619,0)}
 seats.push([x,z,r,y]);block(x,z,Math.abs(Math.cos(r))*1.9+.55,Math.abs(Math.sin(r))*1.9+.55)
}
for(let [x,z,w,d,y] of [...entranceDecks,[-20.4,-3.57,9.31,15.1,.054]]){
 rect('#7e4c39',brick,x,z,w,d,y+.11);rect('#936241',wood,x,z,w+.07,d+.07,.069,y+.11);
 if(y>.5){for(let j of [-4.66,0,4.66])table(x+j,z,y+.179)}
 else {for(let i of [-3,3])for(let j of [-4,1,5])table(x+i,z+j,y+.18,pi/2)}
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
for(let x of [-25,23,51]){
 let z=x<0?-38.1:x==23?-30:-10,y=yAt(x,z);
 for(let j=-4;j<=4;j++)line('#6e7980',iron,[[x+j*.72,y,z],[x+j*.72,y+.79,z],[x+j*.72+.3,y+.94,z],[x+j*.72+.60,y+.79,z],[x+j*.72+.60,y,z]],.042)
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
for(let x of [-55,-43,-30,27,38])lamp(x,-29.4);
for(let [x,z] of [[-5,-36],[6.4,-36],[-12,-13],[16.3,-12.4],[-34,-28],[46,-23],[28,-13],[48,16]]){
 bin(x,z)
}
flush();
// Flags are painted on procedural fabric, held along the hoist by the vertex shader.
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
const crown=new T.IcosahedronGeometry(1,0),sprig=new T.IcosahedronGeometry(1,1);
sprig.computeVertexNormals();
const organic=new T.IcosahedronGeometry(1,1);
const op=organic.attributes.position;
for(let i=0;i<op.count;i++){
 let x=op.getX(i),y=op.getY(i),z=op.getZ(i);
 let d=.93+.115*Math.cos(21*x+19*y-17*z);
 op.setXYZ(i,x*d,y*d,z*d)
}

function tuft(x,y,z,w,h,d,color,bush=false){
 const c=new T.Color(color),off=positions.length/3;
 append(bush?crown:organic,c,leaf,x,y,z,w,h,d,[rng()*.32,rng()*tau,.16*rng()]);
 for(let i=off;i<positions.length/3;i++){
 let f=1+.085*Math.sin(positions[i*3]*5+positions[i*3+1]*4+positions[i*3+2]*3);
 for(let j=0;j<3;j++){
 let a=i*3+j;normals[a]=(positions[a]-[x,y,z][j])/[w,h,d][j];positions[a]=[x,y,z][j]+(positions[a]-[x,y,z][j])*f;
 dye[a]*=Math.max(.42,.91+.44*(positions[i*3+1]-y)/h)
 }}
 const count=bush?12:60;
 if(!bush&&w>.8){
 // Peripheral twigs with individual leaves cut into the silhouette.
 let phase=x+z*.297;
 for(let v=0;v<28;v++){
 let a=phase+2.39996*v,b=v/14-1,co=Math.sqrt(1-b*b),dx=co*Math.sin(a),dz=co*Math.cos(a);
 for(let l=0;l<6;l++){
 const k=a+l*2.22,u=x+dx*w*(1+.035*l),t=z+dz*d*(1+.035*l),r=y+b*h+.067*l-.128;
 let j=positions.length/3,mx=.139*Math.sin(k),mz=.139*Math.cos(k);
 positions.push(u,r,t,u+mx*.52-mz*.33,r+.035,t+mz*.52+mx*.33,u+mx,r+.037+.068*Math.sin(k*4),t+mz,u+mx*.52+mz*.33,r+.024,t+mz*.52-mx*.33);
 indices.push(j,j+1,j+2,j,j+2,j+3);
 for(let e=0;e<4;e++){
 let f=.69+.22*Math.cos(k*4)+.14*e;
 normals.push(dx,.51+b*.48,dz);dye.push(c.r*f,c.g*f,c.b*f);params.push(.04,.04,.09,.48);finish.push(.18,.12,17)
 }
 }
 }
 }
 for(let i=0;i<count;i++){
 let a=rng()*tau,b=rng()*2-1,co=Math.sqrt(1-b*b),nx=Math.cos(a)*co,nz=Math.sin(a)*co;
 let u=x+nx*w*.954,v=y+b*h*.947,t=z+nz*d*.954,s=Math.min(w,d)*(.049+rng()*.115);
 let j=positions.length/3;
 positions.push(u-s,v,t-s*.25,u+s,v-s*.22,t+s*.36,u+s*.47,v+s,t-s*.55,u,v,t+s);
 indices.push(j,j+1,j+2,j+2,j+1,j+3,j+3,j,j+2);
 let f=.66+.66*rng()+b*.33;
 for(let k=0;k<4;k++){
 normals.push(nx,b+.17,nz);dye.push(c.r*f,c.g*f,c.b*f);params.push(...leaf.slice(0,4));finish.push(...leaf.slice(4))
 }
 }
}
function oak(x,z,h,palette){
 let y=yAt(x,z);if(Math.abs(x)>60)y=.04;
 let trunk='#503b35',r=h*.033;
 tube(trunk,stone,[x,y-.18,z],[x+.13,y+h*.49,z-.09],r,r*.54);block(x,z,r*1.72,r*1.72);
 for(let j=0;j<8;j++){
 let a=j*2.4+x*3.1,dx=Math.sin(a),dz=Math.cos(a),w=h*(.21+.15*rng());
 let a0=[x+.09,y+h*(.236+rng()*.21),z],a1=[x+dx*w*.54,y+h*(.45+rng()*.147),z+dz*w*.54];
 tube(trunk,stone,a0,a1,r*.53,r*.28);
 for(let k=0;k<3;k++){
 let end=[x+w*dx+(rng()-.5)*w,y+h*(.59+rng()*.234),z+w*dz+(rng()-.5)*w];
 tube(trunk,stone,a1,end,r*.26,.052);
 tuft(...end,h*(.139+rng()*.12),h*(.109+rng()*.095),h*.191,palette[Math.floor(rng()*palette.length)])
 }}
 for(let j=0;j<6;j++)tuft(x+(rng()-.5)*h*.46,y+h*(.82+rng()*.14),z+(rng()-.5)*h*.46,h*.23,h*.14,h*.22,palette[j%3]);
 if(positions.length>260000)flush()
}
let olive=['#788035','#928731','#53662b'],rust=['#b74528','#d36729','#a74527'],green=['#4e682e','#47602c','#6e792e'],honey=['#c67e21','#e2a635','#ad591c'];
for(let [x,z,h,p] of [[-16.6,-30,12.8,olive],[20,-31,11.5,green],[-23,-30.8,10.4,rust],[29,-32,9.8,honey],[-12.8,-10.8,11.2,rust],[16.15,-7.24,12,olive],[-24.4,-14,11,green],[24,-14,8.2,rust],[-22,8.5,13,honey],[18.4,17.9,11.2,rust],[29,18,12,green],[38,19,11,olive],[-37,-8,14,green],[-35,6,10,olive],[-49,-9,13,rust],[27,-1,10,green],[-28,19,10.2,green]]){
 rect('#7d6250',brick,x,z,3.4,3.4,yAt(x,z)+.17);rect(soil,grass,x,z,3.11,3.11,.03,yAt(x,z)+.17);
 oak(x,z,h,p)
}
for(let i=0;i<40;i++){
 let [x,z]=i<10?[-62,-57+i*13]:i<20?[48,-63+(i-10)*13]:i<30?[-71+15*(i-20),68]:[-45+10*(i-30),-96];
 if(i>=30&&x>=-15&&x<=15)continue;
 if(i===2)z=-35;
 oak(x+rng()*3,z,8+rng()*8,[olive,honey,green,rust,green][i%5])
}
for(let [x,z,n,ax] of [[-27,-13,20,0],[27,-8,15,0],[-30,-18,12,1],[14,14,23,1],[14,24,24,1],[-43,10,17,1],[-23,-24,12,1],[11,-24,12,1]]){
 for(let i=0;i<n;i++)tuft(x+i*ax,(z===-24&&x>0?.53:.62)+rng()*.33,z+i*(1-ax),.87,.77,.9,['#567238','#737833','#354f33'][i%3],true)
}
flush();
// The evergreen and pole group are aligned with the west end of the entrance walk.
const pineX=-3.28,pineZ=5.7;
rect('#915238',brick,pineX,pineZ,6.28,6.28,.51);rect('#b77250',stone,pineX,pineZ,6.37,6.37,.079,.51);rect(soil,grass,pineX,pineZ,6.06,6.06,.05,.59);
block(pineX,pineZ,6.48,6.48);
tube('#604332',stone,[pineX,.48,pineZ],[pineX,10.18,pineZ],.39,.073);
for(let j=0;j<24;j++){
 let y=1.19+j*.392,r=(10.9-y)*.31;
 for(let i=0;i<16;i++){
 let a=i*tau/16+j*2.39,w=r*(.80+.16*rng()),dx=Math.cos(a),dz=Math.sin(a);
 let col=['#205b43','#245940','#3c6841','#30583a'][i%4];
 let x=pineX+dx*w,z=pineZ+dz*w;
 append(crown,col,leaf,pineX+dx*w*.51,y+.31,pineZ+dz*w*.51,w*.66,.57,w*.36,[0,-a,.0]);
 tuft(x,y+rng()*.27,z,r*.215+.09,.375,r*.225+.06,col,true);
 if(i%2==0)ball('#ffd398',lit,x+dx*r*.236,y+.19,z+dz*r*.236,.069,.069,.069)
 }}
flush();
// Historical marker beside the Library Mall flagpoles.
const mx=-1.87,mz=26.56;
tube('#34353a',iron,[mx,.03,mz],[mx,1.92,mz],.056);
box('#c4a66e',iron,mx,1.63,mz,.81,1.03,.089);
box('#243436',iron,mx,1.63,mz-.018,.773,.98,.082);
ball('#393b38',iron,mx,2.08,mz,.271,.215,.036);
label(mx,2.127,mz-.07,.195,.193,pi,'★','#e1c08d');
label(mx,1.95,mz-.065,.729,.068,pi,'THE UNIVERSITY OF TEXAS','#dfc58f');
label(mx,1.882,mz-.065,.399,.065,pi,'AT ARLINGTON','#dfc58f');
for(let j=0;j<18;j++)box('#b2a483',iron,mx,1.793-j*.033,mz-.06,.565+rng()*.127,.008,.004);
block(mx,mz,.8,.2);
flush();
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
bigChair();flush();
