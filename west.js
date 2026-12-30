// UC raised entrance, steps and side rails
{
 rect(buff,stone,-166.6,-274,3.4,11.7,.98);
 for(let i=0;i<6;i++){
  let x=-162.7-.4*i;
  rect(wall,brick,x,-274,.401,11.7,.18+i*.15);
  rect(cream,stone,x,-274,.413,11.72,.05,.18+i*.15)
 }
 for(let z of [-279.72,-276.5,-271.5,-268.28]){
  line(rail,iron,[[-162.55,.14,z],[-162.55,1.12,z],[-164.9,1.92,z],[-166.6,1.92,z],[-166.6,.96,z]],.047);
  rect(rail,iron,-164.9,z,.08,.08,.94,.98);block(-164.55,z,4,.09)
 }
 for(let z of [-240,-207]){
  rect(concrete,sidewalk,-152.7,z,6,3,.09);rack(-155,z)
 }
}
flush();
// Covered crossings. Two-sided lifts link the sidewalk and upper ramp.
const lifts=[];
for(let x of [-240,22]){
 const steel='#536275';
 rect(steel,iron,x,91.5,8.6,22.6,.22,5.81);
 for(let s of [-1,1]){
  let a=x+3.76*s;
  for(let j=0;j<8;j++){
   let z=81+j*3;
   rect(steel,iron,a,z,.18,.19,4.3,1.55);
   if(j<7)tube(steel,iron,[a,j%2?5.72:1.72,z],[a,j%2?1.72:5.72,z+3],.096);
   if(s===1){
    rect(steel,iron,x,z,7.6,.2,.21,5.61);
    rect('#ffebba',lit,x,z,2,.15,.065,5.53)
   }
  }
  let u=x+6.3,v=s<0?75.35:107.65;
  lifts.push({u,v,s});
  rect('#a7664d',brick,u,v,3.85,3.18,7.2);block(u,v,3.85,3.18);
  rect(steel,iron,u,v,4.36,3.63,.31,7.19);
  rect(cream,stone,u,v,4.5,3.82,.11,7.49);
  rect(concrete,sidewalk,u,v+s*3.3,4.44,3.53,.077);
  for(let side of [-1,1]){
   let z=v+side*1.62,h=side===s?0:.83;
   rect('#244058',blueGlass,u,z,2.97,.14,6.55);
   for(let i of [-1,1]){
    rect('#a1adb0',silver,u+i*.53,z+side*.12,1.038,.15,2.47,h);
    rect(steel,iron,u+i*1.11,z+side*.12,.084,.21,2.5,h)
   }
   for(let y of [4,5.2,6.46])rect(frame,iron,u,z+side*.08,3,.09,.064,y);
   label(u,2.81+h,z+side*.221,2.36,.46,side>0?0:pi,'↕   ELEVATOR','#fff8dd',blueUTA);
   rect('#ffc97a',lit,u+1.29,z+side*.12,.1,.09,.17,h+1.29)
  }
 }
 flush()
}
const liftButton=document.createElement('button');
liftButton.style.cssText='position:fixed;top:130px;right:16px;background:#142635;color:white;padding:12px;border-radius:18px;z-index:10';
liftButton.hidden=true;document.body.append(liftButton);
function liftNear(){return lifts.find(({u,v})=>Math.abs(eye.x-u)<1.97&&Math.abs(eye.z-v)<4.7)}
function liftHint(){
 let l=liftNear();liftButton.hidden=!l;
 if(l){let t=(eye.z-l.v)*l.s>0?'E · Ride up to bridge':'E · Ride down to campus';if(liftButton.textContent!==t)liftButton.textContent=t}
}
function takeLift(){
 let l=liftNear();if(!l)return;
 let {u,v,s}=l,up=(eye.z-v)*s>0,z=v+s*(up?-3.15:3.35);
 if(!can(u,z))return;
 eye.set(u,yAt(u,z)+1.68,z);yaw=up?pi/2:s>0?pi:0;pitch=0;
 keys={};dirty=true;liftHint();renderer.domElement.animate([{opacity:.18},{opacity:1}],{duration:450})
}
liftButton.onclick=takeLift;
// Roads are slightly above the base-map paths. Stripe crossings at the walking axes.
{
 const tar='#404450',white='#eae2d1';
 const paint=["#c5d2d9","#faf2dc","#476174","#b03421","#273344","#776454","#878c9a"];
 function road(x,z,w,d){
  rect(tar,asphalt,x,z,w,d,.112);
  let along=w>d;
  for(let i=4;i<Math.max(w,d)-2;i+=7){
   let a=along?x-w/2+i:x,b=along?z:z-d/2+i;
   if(Math.abs(a+245)<6||Math.abs(a+106)<7||Math.abs(a-22)<6||Math.abs(b-262)<8&&!along)continue;
   rect('#edbc63',stone,a,b,along?3:.115,along?.115:3,.122)
  }
 }
 road(-444,155,14,221);road(-154,262,588,10);road(-106.8,335,9,248);road(143,186,10,152);
 rect('#504e51',asphalt,-444.5,91.5,29,24,.47,-.37);
 for(let a of [-458.8,-430.2])rect(buff,stone,a,91.5,.4,22,1.16);
 for(let z of [81,102])rect(tar,asphalt,-444,z,14,1,.119);
 for(let x of [-454,-434])promenade([x,35],[x,254.5],4.6);
 for(let z of [254.5,269.5])promenade([-447,z],[140,z],4.1);
 for(let x of [-113,-99])promenade([x,255],[x,449],3.75);
 for(let x of [-245,-106,22,-312]){
  for(let j=-4;j<=4;j++)rect(white,stone,x+j*.79,262,.47,9.8,.145);
  for(let s of [-1,1])rect(white,stone,x+5*s,262+2.53*s,.41,4.46,.13)
 }
 for(let z of [254,269,336])for(let j=-3;j<=3;j++)rect(white,stone,-106,z+j*.84,8.98,.51,.142);
 for(let [a,b,w] of [[[-240,109],[-240,180],5.6],[[-240,180],[-245,196],5.6],[[-245,195],[-245,282],6.5],[[22,109],[22,270],5],[[22,148],[36,148],5],[[55,186],[55,205],6],[[-99,314],[-67,314],4],[[-185,336],[-113,336],4],[[-138,335],[-138,341],7],[[-181,270],[-181,336],4],[[-192,287],[-181,287],5],[[-113,367],[-117,367],5],[[-156,249],[-156,255],6],[[-258,273],[-232,273],5]])promenade(a,b,w);
 function lot(x,z,w,d,rows,seed){
  rect('#484953',asphalt,x,z,w,d,.095);
  let N=Math.floor((w-12)/2.93);
  for(let j=0;j<rows;j++){
   let b=z+(j-(rows-1)/2)*(d-6)/Math.max(rows-1,1);
   for(let i=0;i<=N;i++){
    let a=x+(i-N/2)*2.93;
    rect(white,stone,a,b,.103,5.22,.109);
    if(i<N&&Math.abs(Math.sin(seed+j*67+i*125)*147)%1<.235){
     parked(a+1.465,.1,b,paint[(i+3*j+seed)%7],j%2?pi:0);
     block(a+1.465,b,1.93,4.51)
    }
   }
  }
  flush()
 }
 lot(-149,303,58,52,4,1);lot(88,230,98,48,4,2);
 lot(110,160,54,92,7,3);lot(-6,313,53,78,6,4);
 lot(-288,133,68,42,3,5);lot(-398,44,60,24,2,6);
 for(let [x,z,w,d] of [[-175,272,6,11],[42,254,6,8],[134,254,6,8],[137,140,8,6],[-30,270,6,10],[-120,286,21,6],[-319,205,6,104],[-432,44,12,7],[-371,56,6,27]])rect(tar,asphalt,x,z,w,d,.103);
 for(let x of [-245,-106,22])for(let s of [-1,1]){
  let a=x+s*6,b=262+s*5.65;
  rect(rail,iron,a,b,.085,.085,2.78);block(a,b,.1,.1);
  box('#fdbe42',iron,a,2.39,b,.077,.68,.68);
  label(a-s*.051,2.39,b,.64,.35,-s*pi/2,'WALK','#292832','#ffbf41')
 }
}
// Projecting glass lantern with suspended entry canopy, east face of MAC.
{
 const x=-245,alloy='#c5ccd0',alum='#8d9da5',glaze='#234966';
 rect('#b97253',paver,x,275,29,14,.085);
 rect('#ccbba4',sidewalk,x,275,14,14,.10);
 for(let i=-3;i<=3;i++)rect('#b89c83',stone,x+i*2,275,.035,14,.105);
 for(let i=0;i<7;i++)rect('#b89c83',stone,x,269+i*2,14,.035,.105);
 rect('#133f6c',blueGlass,x,281.25,15.95,2.1,20.68,0);
 for(let side of [-1,1]){
  // Curved glass bands project beyond the ground-level arcade.
  for(let i=0;i<19;i++){
   let a=i*1.94,off=(a+1)*.0058,z=284.5+a*a*.0029;
   let u=x+side*(9.32+a),theta=-side*off;
   box('#1b537a',blueGlass,u,10.23,z,2.01,9.83,.26,theta);
   for(let y of [5.55,7.36,9.17,10.98,12.79,14.6])box('#b4c6c7',silver,u,y,z-.195,2.02,.091,.16,theta);
   box('#b5c1bd',silver,u-.94*side,10.23,z-.22, .071,9.85,.153,theta);
   box('#d6cabc',stone,u,4.87,z+.94,2.07,.89,2.94,theta);
   box('#cacccc',silver,u,15.35,z+.9,2.07,.63,3.72,theta);
   if(i%4===1)tube('#cec0a9',stone,[u,.08,z+.4],[u,4.67,z+.4],.23)
  }
 }
 block(x,281.22,16,2.2);
 for(let s of [-1,1]){
  rect('#ddc5a2',stone,x+8.59*s,283.65,1.56,8.76,18.6);
  block(x+8.59*s,283.65,1.56,8.76);
  for(let j=1;j<=13;j++)rect('#a49078',stone,x+8.59*s,279.245,1.55,.075,.038,j*1.33);
  rect(alloy,silver,x+7.78*s,282, .28,5,20.82);
  rect('#355668',blueGlass,x+13*s,286.45,7.51,.44,16.95);
  for(let j=0;j<5;j++)rect(alloy,silver,x+s*(9.6+1.6*j),286.17,.09,.18,16.95);
  for(let j=0;j<9;j++)rect(alloy,silver,x+s*13,286.12,7.5,.15,.11,1+j*1.95);
  rect(cream,stone,x+13*s,286.38,7.51,.84,.55,16.82);
  bed(x+s*10.7,284,10,s,0);
  bench(x+11*s,276,pi);bin(x+13.7*s,276);lamp(x+9.8*s,271);
  rack(x+17*s-2,277);
 }
 for(let i=-5;i<=5;i++)rect(alum,silver,x+1.55*i,280.13,.094,.24,20.68);
 for(let j=0;j<=11;j++)rect(alloy,silver,x,280.12,15.64,.19,.09,.48+1.81*j);
 rect('#182e42',pane,x,279.94,12.6,.22,3.72);
 for(let i=-6;i<=6;i++){
  rect(frame,silver,x+i*1.04,279.78,.075,.17,3.75);
  if(i%2===0&&Math.abs(i)<6)for(let s of [-1,1])rect(frame,iron,x+i*1.04+s*.16,279.61,.051,.079,.68,.95)
 }
 for(let h of [.16,2.68,3.72])rect(frame,silver,x,279.78,12.52,.14,.12,h);
 for(let [h,w,d,z] of [[4.1,16.3,5.6,277.67],[20.76,24.4,13,280.9]]){
  rect('#bb8758',wood,x,z,w,d,.21,h);
  rect(alloy,silver,x,z,w+.3,d+.3,.41,h+.21);
  for(let u=-6;u<=6;u+=2)rect('#fff0c0',lit,x+u,z-1,.52,.29,.034,h-.03)
 }
 rect(alloy,silver,x,274.76,16.6,.26,.98,3.95);
 label(x,4.44,274.61,14.84,.79,pi,'MAVERICK ACTIVITIES CENTER','#182734');
 for(let u of [-7.36,7.36]){
  tube(alloy,silver,[x+u,.08,275.64],[x+u,4.17,275.64],.173);block(x+u,275.64,.35,.35);
  tube(alum,silver,[x+u,4.66,275.18],[x+u,8.12,280],.047)
 }
 const cv=document.createElement('canvas');cv.width=cv.height=512;
 const ctx=cv.getContext('2d');ctx.fillStyle='#faf7e9';ctx.fillRect(0,0,512,512);
 ctx.fillStyle='#004b92';ctx.font='bold 495px Georgia,serif';ctx.textAlign='center';ctx.fillText('A',256,425,454);
 ctx.strokeStyle='#fff';ctx.lineWidth=14;ctx.font='bold 225px Arial';ctx.strokeText('★',256,354);ctx.fillStyle='#e96819';ctx.fillText('★',256,354);
 rect(cream,stone,x,279.84,4.28,.35,4.28,11.01);decal(cv,x,13.15,279.64,4.25,4.25,pi,3);
 flush()
}
doors(-68,314,-pi/2,'TRINITY HALL',7);
doors(-138,340.68,pi,'PHYSICAL EDUCATION',9);
doors(-116.52,367,pi/2,'PHYSICAL EDUCATION',8);
doors(35.77,148,-pi/2,'UNIVERSITY ADMINISTRATION',10);
doors(55,186,0,'UNIVERSITY ADMINISTRATION',10);
doors(-156,249.72,0,'CAPPA',7);
doors(-199,249.57,0,'ARCHITECTURE • PLANNING • PUBLIC AFFAIRS',13);
doors(-236.3,146,-pi/2,'FINE ARTS BUILDING',8);
doors(-162,189.2,0,'FINE ARTS BUILDING',9);

label(69.9,2.1,271.48,3,.53,pi,'UTA INFORMATION','#fff',blueUTA);
function westSign(x,z,r,names){
 rect(blueUTA,iron,x,z,3.5,.23,1.78,.64);block(x,z,3.5,.23);
 rect('#e87c31',iron,x,z,3.54,.24,.082,2.42);
 for(let u of [-1.46,1.46])rect(rail,iron,x+u,z,.105,.1,.72);
 names.forEach((n,i)=>label(x,2.11-.52*i,z+.126*Math.cos(r),3.21,.32,r,n,'#fff8eb'))
}
westSign(-244,175,pi,['↑  Maverick Activities Center','←  Fine Arts','←  CAPPA']);
westSign(26,134,pi,['←  Administration','→  Texas Hall','↑  West Nedderman Dr']);
westSign(-117,273,pi,['→  MAC','↑  Physical Education','←  Trinity Hall']);
westSign(-249,252,pi,['WEST NEDDERMAN DR','↑  MAC','→  UTA Boulevard']);
label(-226,1.62,271.87,2.48,.61,pi,'UTA   /   MAC','#f7e9d5');
westSign(-226,272,0,['↑  North bridge','←  CAPPA','←  Greek Row Dr']);
westSign(-440,112,0,['UTA BOULEVARD','↑  Academic A & B','↑  South Cooper St']);
flush();
grove([[-268,275],[-261,281],[-229,281],[-219,274],[-206,277],[-189,275],[-253,230],[-252,203],[-248,159],[-247,134],[-248,118],[-89,308],[-83,324],[-86,342],[-75,329],[30,186],[32,202],[14,228],[29,235],[-45,242],[-54,224],[-73,229],[-125,274],[-192,316],[-176,348],[-365,36],[-385,66]]);
for(let x=-283;x<=110;x+=28){
 if(Math.abs(x+245)<10||Math.abs(x+106)<11||Math.abs(x-22)<10||Math.abs(x-70)<6)continue;
 lamp(x,257.02);if(x%3===0)bench(x,250)
}
for(let z of [121,164,199,228]){
 lamp(-236.8,z);lamp(25.1,z)
}
flush();
