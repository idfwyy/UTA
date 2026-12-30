// The open bay uses two independent building footprints, joined above pedestrian level.
rect('#ceb084',stone,-408.5,-33,27.1,14.2,19.47,6.12);
for(let x of [-395,-422]){
 let side=x===-395?1:-1;
 rect('#a0acac',iron,x+side*.52,-33,1.28,14.42,1.22,5.91);
 label(x+side*1.18,6.5,-33,12.4,.72,side*pi/2,'ENGINEERING RESEARCH','#172936');
 for(let j=0;j<4;j++){
 let y=7.44+j*4.42;
 rect('#365f6d',pane,x+side*.12,-33,.53,14,3.35,y);
 for(let k=-4;k<=4;k++)rect(frame,iron,x+side*.44,-33+k*1.53,.11,.075,3.35,y);
 rect('#b89e79',stone,x+side*.4,-33,.44,14.5,.18,y-.25)
 }
}
for(let x=-397;x>-422;x-=5){
 rect('#ae9677',stone,x,-33,.46,14,.49,5.68);
 for(let z of [-38,-28])rect('#fff1b2',lit,x,z,.21,1.55,.056,5.62)
}
for(let z of [-39.4,-26.6]){
 rect('#c6ac8e',stone,-408.5,z,27,.55,5.95);block(-408.5,z,27,.55);
 for(let x of [-397,-409,-420])rect(buff,stone,x,z,1.4,.97,6)
}
promenade([-435,-33],[-366,-33],9);
promenade([-427,-121],[-427,29],4.6);
rect('#4b505c',asphalt,-444,-46,14,182,.085);
for(let x of [-451,-437])rect(buff,stone,x,-46,.31,182,.19);
for(let z=-127;z<44;z+=7)rect('#efbf5e',stone,-444,z,.126,3,.094);
for(let j=-6;j<=6;j++)rect(frame,stone,-444+j,-67,.54,5,.1);
for(let x of [-454,-434]){
 promenade([x,-125],[x,36],5);
 for(let z of [-94,-71,-52,-31,-13,10])lamp(x+1.98,z)
}
promenade([-462,-67],[-452,-67],5);
doors(-462,-67,pi/2,'ACADEMIC BUILDING A',8);
doors(-457,-29,pi/2,'ACADEMIC BUILDING B',7);
grove([[-430,-81],[-431,-54],[-431,-41],[-431,-11],[-458,-84],[-457,-77],[-458,-48],[-465,-6],[-451,18]]);
flush();
// Small engineering garden. The Bent is an interpretation, not a transcription.
{
 const x=-253.4,z=-17,metal='#bd8943';
 function ring(r,w,y,c,m,start=0,angle=tau){
 append(new T.RingGeometry(r,r+w,64,1,start,angle),c,m,x,y,z,1,1,1,[-pi/2,0,0])
 }
 ring(0,5.45,.095,'#a56247',paver);ring(3.98,.31,.106,buff,stone);ring(5.23,.24,.106,buff,stone);
 for(let j=0;j<28;j++){
 let a=j*tau/28;
 if(j>1&&j<7||j>10&&j<20||j>23){
 let u=x+5.73*Math.cos(a),v=z-5.73*Math.sin(a);
 box('#ae8466',brick,u,.28,v,.92,.55,1.33,a);
 box(buff,stone,u,.593,v,1,.11,1.34,a);
 block(u,v,.91,.94);
 tuft(x+6.54*Math.cos(a),.54,z-6.54*Math.sin(a),.93,.58,.88,green[j%3],true)
 }}
 rect('#927557',stone,x,z,1.93,2.47,.26,.11);
 append(new T.CylinderGeometry(.95,1.32,1.14,4,1,false,pi/4),'#d7bc93',stone,x,.94,z,1,1,1.25);
 rect(buff,stone,x,z,1.54,1.95,.14,1.5);block(x,z,1.95,2.46);
 for(let s of [-1,1]){
 tube(metal,iron,[x,1.6,z+s*.73],[x,3.25,z+s*.26],.098);
 label(x+s*.878,.94,z,1.29,.202,s*pi/2,'TAU BETA PI','#443325','#cbb48e')
 }
 for(let [y,d] of [[1.91,1.87],[3.19,.98]])rect(metal,iron,x,z,.23,d,.27,y);
 tube(metal,iron,[x,3.4,z],[x,3.73,z],.07);
 append(new T.TorusGeometry(.235,.062,9,28),metal,iron,x,3.91,z,1,1,1,[0,pi/2,0]);
 label(x+.123,2.056,z,1.36,.206,pi/2,'Τ     Β     Π','#44322c');
 bench(-261,-18,pi/2);lamp(-260,-24);
}
flush();
// Low slatted Adirondack chairs, alternating school colours.
function lawnChair(x,z,r,c){
 let o=positions.length/3;
 function slat(u,y,v,w,h,d,angle=0){append(cube,c,wood,u,y,v,w,h,d,[angle,0,0])}
 for(let j=-3;j<=3;j++){
 let h=.89-.014*j*j;
 slat(j*.091,.377,.01,.084,.048,.69,-.183);
 slat(j*.091,.32+h*.5,-.415,.084,h,.055,-.305)
 }
 for(let s of [-1,1]){
 slat(s*.345,.297,.215,.069,.59,.097);
 slat(s*.322,.226,-.139,.065,.095,.91,-.48);
 slat(s*.372,.609,.014,.148,.061,.855,-.04);
 slat(s*.343,.437,-.29,.06,.37,.079,.09)
 }
 slat(0,.824,-.6,.746,.079,.06,-.3);
 slat(0,.334,.29,.71,.116,.05);
 for(let i=o;i<positions.length/3;i++){
 for(let ar of [positions,normals]){
 let u=ar[i*3],v=ar[i*3+2];ar[i*3]=u*Math.cos(r)+v*Math.sin(r);ar[i*3+2]=v*Math.cos(r)-u*Math.sin(r)
 }
 positions[i*3]+=x;positions[i*3+1]+=.053;positions[i*3+2]+=z
 }
 block(x,z,.82,.89)
}
const orangeSeat='#fa6513',blueSeat='#1058ac';
function cluster(x,z,r,i){
 for(let j=-1;j<2;j++)lawnChair(x+1.51*j*Math.cos(r),z-1.51*j*Math.sin(r),r-j*.235,(i+j)%2?orangeSeat:blueSeat)
}
rect('#698642',grass,-204,-173,59,58,.044);
for(let [i,x,z,r] of [[1,-182,-191,-1.6],[0,-211,-192,.52],[1,-217,-170,1.36],[0,-193,-158,pi],[1,-188,-174,-2.1],[0,-226,-186,.86],[0,-197,-196,pi]])cluster(x,z,r,i);
promenade([-237,-204],[-237,-136],4);
promenade([-171,-204],[-171,-127],4);
promenade([-236,-141],[-170,-141],4);
promenade([-160,-192],[-137,-192],4);
rect(buff,stone,-137.11,-192,.42,10.12,.99,5.3);label(-137.35,5.8,-192,8.74,.67,-pi/2,'C O L L E G E   H A L L','#33292a');
for(let z of [-199,-185]){
 bed(-138,z-2,5,0,1);lamp(-140,z)
}
grove([[-179,-198],[-179,-164],[-180,-145],[-225,-149],[-231,-174],[-228,-194],[-209,-150],[-146,-182],[-145,-203]]);
flush();
// Brazos Park stage at the west end of the mapped green.
rect('#678b45',grass,-132,-276,44,40,.065);
rect('#c49e79',stone,-136.5,-258,15.8,9.65,.57);
rect('#51352d',wood,-136.5,-258,15.9,9.69,.106,.57);
rect('#353538',shade,-136.5,-254.2,14.92,.48,4.55,.61);
block(-136.5,-258,15.8,9.68);
for(let s of [-1,1]){
 let x=-136.5+s*7.54;
 rect('#af7252',brick,x,-258,1.05,8.52,4.97);
 rect('#af7252',brick,x,-262,.65,.71,4.89);
 for(let j=0;j<3;j++)box(black,iron,x-s*1.04,4.22-j*.38,-262.34,.74,.35,.49);
}
for(let j=0;j<4;j++)rect(buff,stone,-136.5,-264+j*.36,6.3,.39,.21+j*.151);
block(-136.5,-263.45,6.3,1.67);
for(let s of [-1,1])append(cube,'#667066',iron,-136.5+s*4.42,5.46,-258,9.13,.3,11.28,[0,0,-s*.128]);
rect(cream,stone,-136.5,-263.52,18,.26,.51,4.82);
label(-136.5,5.08,-263.67,5.72,.38,pi,'B R A Z O S   P A R K');
for(let j=-4;j<=4;j++)ball('#ffdb8c',lit,-136.5+1.27*j,4.65,-261.5,.126,.126,.126);
for(let [i,x,z,r] of [[1,-128,-276,-.49],[0,-145,-276,.39],[0,-131,-283,-.12],[1,-142,-283,.16],[1,-123,-271,-.71]])cluster(x,z,r,i);
for(let z of [-305,-325,-344]){lamp(-131,z);bench(-130,z,pi/2)}
grove([[-114,-268],[-113,-287],[-118,-258],[-153,-298],[-151,-311],[-142,-329]]);
flush();
// Residence hall frontage and arrival court.
promenade([-160,-332],[-160,-380],5);
promenade([-239,-355],[-132,-355],6);
promenade([-183,-353],[-183,-392],7);
rect('#b47254',paver,-183,-386,31,13,.076);
rect('#be8f69',brick,-183,-392.45,52,1.2,13.06);
for(let s of [-1,1]){
 let x=-183+s*7.4;
 let face=new T.Shape([new T.Vector2(-7.4,0),new T.Vector2(7.4,0),new T.Vector2(7.4,12.8),new T.Vector2(0,17.2),new T.Vector2(-7.4,12.8)]);
 append(new T.ExtrudeGeometry(face,{depth:.72,bevelEnabled:false}),'#bd8761',brick,x,0,-392);
 rect('#b38261',brick,x,-391.4,1.72,.67,1.67,16.46);
 for(let a of [-4.86,0,4.86]){
 rect('#294860',pane,x+a,-391.26,3.8,.22,11.36,.62);
 for(let y of [4.5,8.55,12.39])rect('#c4ac96',stone,x+a,-391.09,3.89,.27,.68,y-.42);
 rect(rail,iron,x+a,-391,.082,.09,11.5,.6)
 }
 for(let a of [-7.16,-2.38,2.38,7.16])rect('#cd976c',brick,x+a,-391.19,.83,1.27,12.71)
}
block(-183,-392,52,2.95);
doors(-183,-390.86,0,'ARLINGTON HALL',8.5);
for(let x of [-201,-166]){bed(x-5,-387,10);lamp(x,-382);bench(x,-381)}
rect('#99816e',stone,-193,-375,6.22,1.49,1.43);
label(-193,1,-374.23,5.65,.42,0,'ARLINGTON HALL');
block(-193,-375,6.3,1.55);
bed(-196,-373.65,7);
grove([[-201,-379],[-201,-370],[-168,-374],[-173,-365],[-157,-357],[-220,-361],[-193,-350],[-230,-342],[-152,-346]]);
flush();
for(let s of [-1,1])for(let j=0;j<3;j++){
 let x=-183+s*(16.7+j*3.65);
 for(let h of [1.45,5.74,10]){
 rect('#303d4a',pane,x,-391.76,2,.18,1.96,h);
 rect('#d8c4aa',stone,x,-391.65,2.24,.25,.14,h-.09);
 rect(rail,iron,x,-391.64,.067,.12,1.96,h)
 }
}
flush()
