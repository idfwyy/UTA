// Central fountain. The two catch basins have different floor levels.
// A continuous, asymmetric spillway fits below the rear coping on the bridge.
{
 const x=-107,z=74.83, cascade=[.06,0,.3,.4,.05,0,18],foam=[.02,0,.3,.4,.08,0,19],
   lip=[.04,0,.3,.4,.06,0,20], crown=[.09,0,.3,.4,.06,0,21],
   limestone='#d5bf9e', sandstone='#9c7354', pool='#127aa1';
 // Half-ellipse depth varies smoothly across the two sides of the tower.
 function shell(mat,c,profile){
  let verts=[],ix=[],N=96;
  for(let j=0;j<profile.length;j++){
   let [y,r,d]=profile[j];
   for(let i=0;i<N;i++){
    let a=tau*i/N,s=Math.sin(a),k=j*N+i,l=j*N+(i+1)%N;
    verts.push(r*Math.cos(a),y,(s<0?r:d)*s);
    if(j)ix.push(k-N,k,l,l,l-N,k-N)
   }
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setIndex(ix);g.computeVertexNormals();
  append(g,c,mat,x,0,z)
 }
 // Retaining wall core, with spill lips feeding the two vertical faces.
 rect(sandstone,stone,x,74.78,9.55,1.31,1.95);
 for(let side of [-1,1]){
  let rear=side>0, floor=rear?1.01:.02, waterY=rear?1.41:.48, face=rear?75.51:74.04;
  rect('#ac6439',cascade,x,face,9.45,.125,2.13-floor,floor);
  rect(pool,lip,x,face,9.46,.167,.072,2.10);
  for(let i=-1;i<=1;i+=2){
   rect(sandstone,stone,x+i*4.79,face+side*.37,.3,1.07,2.24-floor,floor);
   rect(limestone,stone,x+i*4.79,face+side*.37,.345,1.12,.079,2.24)
  }
  for(let i=-34;i<=34;i++){
   let u=.134*i;
   if(Math.abs(u)<2.47)continue;
   ball('#9edfe2',foam,x+u,waterY+.006,face+side*.116,.113,.021+.018*Math.sin(i*2),.094)
  }
 }
 rect(pool,water,x,74.775,9.35,1.49,.053,2.114);
 // Upper pool and sill on the bridge. The back edge ends before the walkway.
 rect(sandstone,brick,x,76.25,9.83,1.52,.39,1.01);
 rect(pool,water,x,76.19,9.46,1.31,.034,1.376);
 rect(sandstone,brick,x,76.92,9.86,.26,.53,1.01);
 rect(limestone,stone,x,76.92,9.92,.34,.106,1.54);
 for(let s of [-1,1]){
  rect(sandstone,brick,x+s*4.78,76.2,.3,1.53,.54,1.01);
  rect(limestone,stone,x+s*4.78,76.4,.35,.99,.11,1.54)
 }
 // Lower pool and continuous stone wall, with a projecting curved top course.
 let path=[[4.86,74.12]];
 for(let i=0;i<=64;i++){let a=pi*i/64;path.push([4.86*Math.cos(a),73.01-2.22*Math.sin(a)])}
 path.push([-4.86,74.12]);
 poly(path.map(([u,v])=>[x+u,v]),pool,water,.48);
 let verts=[],ix=[];
 for(let i=0;i<path.length;i++){
  let [u,v]=path[i],a=path[Math.max(0,i-1)],b=path[Math.min(i+1,path.length-1)];
  let dx=a[0]-b[0],dz=a[1]-b[1],len=Math.hypot(dx,dz);
  for(let [off,h] of [[-.14,0],[-.14,.568],[-.19,.58],[-.19,.668],[-.17,.687],[.17,.687],[.19,.668],[.19,.58],[.14,.568],[.14,0]]){
   let k=verts.length/3;
   verts.push(x+u+off*dz/len,h,v-off*dx/len);
   if(i&&k%10)ix.push(k-11,k-10,k,k,k-1,k-11)
  }
 }
 let wallGeo=new T.BufferGeometry();wallGeo.setAttribute('position',new T.Float32BufferAttribute(verts,3));wallGeo.setIndex(ix);wallGeo.computeVertexNormals();
 append(wallGeo,limestone,stone);
 // Wet brick slopes and an unbroken film of water turning over the crown.
 shell(cascade,'#ae643b',[[.28,2.69,1.51],[1.38,2.39,1.48],[2.44,2.04,1.29],[2.57,1.99,1.25]]);
 shell(lip,pool,[[2.57,1.99,1.25],[2.63,1.96,1.22],[2.66,1.88,1.19],[2.66,.88,.88]]);
 append(new T.CylinderGeometry(.875,1.035,.93,12), '#56433a',crown,x,3.115,z);
 append(new T.CylinderGeometry(.876,.88,.026,12),pool,lip,x,3.59,z);
 for(let side of [-1,1])for(let i=0;i<88;i++){
  let a=pi*(i+.5)/88,k=Math.cos(a),v=Math.sin(a),rear=side>0,
    u=(rear?2.44:2.69)*k,d=(rear?1.53:2.69)*v;
  if(d<(rear?.725:.96))continue;
  ball('#8cdfe2',foam,x+u,(rear?1.41:.48)+.004,z+side*d,.091,.032+.016*Math.sin(i*5),.09)
 }
 block(x,73.85,9.96,6.51)
}
flush();
// Fine Arts arcade
{
 promenade([-107,109.5],[-107,193],6);
 for(let side of [-1,1]){
  let last=[-107,187];
  for(let j=0;j<=20;j++){
   let a=(-.5+.816*j/20)*pi;
   let b=[-107.42+side*12.23*Math.cos(a),204.37+12.23*Math.sin(a)];
   promenade(last,b,3.14);last=b
  }
  let a=side<0?-113:-99;
  promenade(last,[a,218],3.17);promenade([a,218],[a,254.5],3.17)
 }
 rect('#cfb495',stone,-107,120.1,12.5,18.5,.4,5.45);
 rect('#a76b54',paver,-107,120,12,18,.062);
 for(let i=-3;i<=3;i++)rect(cream,stone,-107+2*i,120,.22,18.3,.43,5.04);
 for(let i=0;i<=9;i++){
 let z=111+2*i;rect('#d3bfa4',stone,-107,z,12.3,.23,.44,5.03);
 if(i%2)for(let s of [-1,1])rect('#ffebc4',lit,-107+s,z,1.31,.2,.034,5)
 }
 for(let s of [-1,1]){
 let x=-107+s*6;
 rect('#a65d43',brick,x,120,.45,18,5.52);
 for(let z of [111.5,117,123,128.6]){
 rect('#a35941',brick,x-s, z,.98,1.08,5.37);block(x-s,z,1,1.1);
 rect(buff,stone,x-s,z,1.12,1.16,.32,4.79);
 }
 for(let z of [114.35,125.86]){
 rect('#8c4734',brick,x-1.44*s,z,1.26,3.93,.57);block(x-1.44*s,z,1.26,3.93);
 rect(cream,stone,x-s*1.44,z,1.36,4,.105,.56);
 for(let j=-2;j<=2;j++)tuft(x-s*1.44,.92,z+j*.67,.64,.43,.62,j%2?'#57833a':'#87a241',true)
 }
 rect(rail,iron,x-.28*s,120,.14,5,3.9);
 for(let j=-1;j<=1;j++){
 rect('#203548',blueGlass,x-.39*s,120+j*1.49,.1,1.4,3.62);
 rect(cream,iron,x-.46*s,120+j*1.49+.55,.06,.03,.59,.84)
 }
 label(x-.45*s,4.23,120,3.8,.44,-s*pi/2,'FINE ARTS','#ffebce','#363941');
 for(let z of [135,151,166,179]){
 let a=-107+5.92*s;bench(a,z,-s*pi/2);lamp(a-s*.65,z+2.15)
 }
}
for(let z of [137,149,162,175])grove([[-114.6,z],[-100,z+4]]);
for(let s of [-1,1]){
 rect('#253e52',iron,-107,120+9.4*s,11.7,.27,.78,4.47);
 label(-107,4.85,120+9.55*s,8.7,.52,s<0?pi:0,s<0?'FINE ARTS    /    MAC   ↑':'COOPER STREET    /    LIBRARY   ↑','#ffefd5')
}
westSign(-111.6,183,pi,['MAVERICK ACTIVITIES','↑  Greek Row Drive','→  MAC at next crossing']);
westSign(-117,249,pi,['→  MAC','↑  Physical Education','←  Administration']);
}
flush();
label(-83,3.99,-294.74,5,.43,0,'THERMAL ENERGY PLANT');
label(-390,4,-88.31,5.41,.45,0,'RESEARCH WING');
label(-62.27,5.27,-131,6.31,.42,pi/2,'CHEMISTRY & PHYSICS','#f0daba','#203844');
for(let s of [-1,1]){
 let x=-107+s*3.72;
 for(let i=0;i<10;i++)tube('#cec8bb',iron,[x,i%2?2.29:1.64,81+i*2.1],[x,i%2?1.64:2.29,83.1+i*2.1],.052);
 for(let y of [1.64,2.31])rect('#dad1bd',iron,x,91.5,.09,21,.083,y);
}
for(let [x,z,r] of [[-111,130,pi],[-103,131,0],[-111,178,pi]]){
 rect('#334754',iron,x,z,1.79,.141,1.31,.81);block(x,z,1.8,.15);
 for(let s of [-1,1])rect('#364146',iron,x+.69*s,z,.078,.074,.88);
 label(x,1.93,z+.081*Math.cos(r),1.52,.16,r,'FINE ARTS   /   EVENTS','#ffe9c3');
 for(let j=-1;j<=1;j++){
 let a=x+j*.529;rect(['#c57347','#deb963','#458391'][j+1],stone,a,z,.484,.158,.81,.93);
 label(a,1.12,z+.084*Math.cos(r),.44,.087,r,['RECITAL','ART','FILM'][1+j],'#162738');
 ball('#ede3c9',stone,a,1.47,z,.134,.136,.092)
 }
}
flush();
const flock=[];
for(let i=0;i<12;i++){
 let bird=new T.Group();world.add(bird);
 ball('#353849',stone,0,0,0,.078,.082,.211);
 bird.add(new T.Mesh(take(),surface));
 for(let s of [-1,1]){
 tube('#323442',stone,[0,0,0],[s*.23,.055,-.02],.073,.044);
 tube('#282b38',stone,[s*.23,.055,-.02],[s*.52,-.018,-.115],.048,.007);
 bird.add(new T.Mesh(take(),surface))
 }flock.push(bird)
}
function flight(t){
 flock.forEach((b,i)=>{
 let a=t*.21+i*.093,r=24+i%5*2;
 b.position.set((i<6?-107:-5)+r*Math.sin(a),10+i%4+Math.sin(a*4),(i<6?90:-15)+r*Math.cos(a));
 b.rotation.y=a+pi/2;
 b.children[1].rotation.z= -Math.max(-.4,Math.sin(t*2+i))*.77*Math.sin(t*15+i);b.children[2].rotation.z=-b.children[1].rotation.z
 })
}

// Greek Row Drive ends at the Fine Arts pedestrian walk. Map centerline radius 7.73 m.
{
 const x=-107.42,z=204.37;
 function disk(c,m,r,y,h){
  append(new T.CylinderGeometry(r,r,h,96),c,m,x,y+h/2,z)
 }
 disk('#333640',asphalt,10.31,.02,.123);
 disk('#bdb49f',stone,5.17,.143,.17);
 disk('#ab4335',stone,5.19,.146,.107);
 disk('#905745',paver,4.93,.31,.018);
 disk('#53362a',stone,4.2,.321,.037);
 for(let i=0;i<80;i++){
  let a=i*tau/80,dx=Math.sin(a),dz=Math.cos(a);
  if(dz<.87){
   box('#c7b6a2',stone,x+dx*10.32,.20,z+dz*10.32,.86,.19,.22,a);
   box('#a73e30',stone,x+dx*10.19,.204,z+dz*10.19,.82,.096,.065,a)
  }
  if(i%2===0){
   tuft(x+dx*3.74,.6,z+dz*3.74,.55,.32,.53,green[i%3],true);
   for(let j=0;j<3;j++)ball(i%6?'#d24a37':'#f5c17c',stone,x+dx*(3.97+j*.075),.81+.05*Math.sin(i+j),z+dz*(3.97+j*.075),.065,.076,.065)
  }
 }
 for(let i=-4;i<=4;i++){
  for(let s of [-1,1]){
   let a=i*.135;
   box('#ded3ae',stone,x+s*7.65*Math.cos(a),.152,z+7.65*Math.sin(a),.11,.014,.67,-a*s)
  }
 }
 // Low live oak, planted off-center with a spreading canopy.
 let base=[x+.48,.33,z-.21],fork=[x+.1,2.23,z-.22];
 tube('#473326',stone,base,fork,.39,.275);
 for(let i=0;i<11;i++){
  let a=i*2.4,k=Math.cos(a),v=Math.sin(a),d=2.6+1.14*Math.sin(i*5);
  let b=[x+k*d*.63,2.85+.46*Math.sin(i),z+v*d*.63],tip=[x+k*d,4.18+.73*Math.sin(i*7),z+v*d];
  tube('#513629',stone,fork,b,.174,.11);tube('#53392b',stone,b,tip,.105,.045);
  tuft(...tip,2.28,1.39,1.98,olive[i%3]);
 }
 tuft(x,5.35,z,2.28,1.41,2.4,green[0]);
 for(let dx=-2;dx<=2;dx+=2){
  tube('#353942',iron,[x+dx,.07,191],[x+dx,.96,191],.085);
  tube('#efdda6',stone,[x+dx,.81,191],[x+dx,.89,191],.089);
  block(x+dx,191,.17,.17)
 }
}
flush();
// Vehicle gate at the pedestrian extension of South West Street.
{
 const x=-57.1,z=-239;
 rect('#34373d',asphalt,-54,-239,6.5,8.88,.097);
 rect('#beb8a8',stone,x,z-4.09,1.21,1.4,.19);
 rect('#303944',iron,x,z-4.09,.62,.66,1.23,.19);
 rect('#f8b32f',iron,x,z-4.09,.64,.68,.36,1.06);
 rect('#323641',iron,x,z-4.09,.70,.72,.096,1.42);
 tube('#9fabad',silver,[x-.33,1.18,z-4.09],[x+.45,1.18,z-4.09],.184);
 rect('#f2eee0',stone,x+.41,z,.108,8.65,.154,1.1);
 for(let k=-4;k<=4;k++)rect('#c13125',stone,x+.41,z+k*.96,.122,.478,.166,1.094);
 rect('#3e4549',iron,x+.41,z+4.04,.18,.18,1.1,.103);
 block(x,z-4.09,.66,.77);block(x+.41,z,.14,8.71);
 rect('#efeee1',stone,x+1.85,z,.23,7.8,.019,.093);
 rect('#696d6a',iron,x+.41,z-4.89,.08,.08,2.33);
 rect('#99291f',iron,x+.41,z-4.89,.11,1.23,.58,1.94);
 label(x+.473,2.23,z-4.89,1.17,.27,pi/2,'NO ENTRY','#fff7e6');
}
flush();
