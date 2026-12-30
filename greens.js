// Nedderman, on the long elevation facing the engineering labs
{
rect('#b2714e',brick,-318,-4.17,14.38,.59,5.3);
rect('#223443',pane,-318,-4.53,13.72,.28,5.11);
rect('#956349',wood,-318,-7.7,14.2,6.94,.28,5.11);
for(let s of [-1,1]){
 rect('#9d5a3d',brick,-318+s*7,-7.71,.49,6.95,5.3);
 for(let j=0;j<6;j++){
 let a=(j+.5)*pi/12;
 box('#b06a43',brick,-318+s*(4.98+1.87*Math.cos(a)),2.56,-6.79+1.87*Math.sin(a),.43,5.12,.55,-s*a)
 }
 for(let z of [-6.5,-9.9])rect('#ffdea2',lit,-318+s*4.21,z,.72,.32,.06,5.076)
}
for(let i=-4;i<=4;i++)rect(frame,iron,-318+i*1.25,-4.735,.093,.14,5.12);
for(let y of [.21,2.84,4.32])rect(frame,iron,-318,-4.74,10.42,.15,.095,y);
for(let i of [-3,-1,1,3])for(let s of [-1,1])rect(cream,iron,-318+1.25*i+s*.16,-4.89,.052,.112,.73,.84);
rect('#4a5256',iron,-318,-11.42,14.27,1.46,.79,5.01);
label(-318,5.4,-12.18,10.86,.599,pi,'N E D D E R M A N   H A L L','#fff7e3');
rect(concrete,sidewalk,-318,-8.2,13.56,7.5,.115);
rect('#ab755a',paver,-318,-14.6,19,6.52,.096);
promenade([-318,-17],[-318,-33],5.4);
for(let x of [-325,-311]){block(x,-6,3.9,2.63);bin(x,-13.4)}
for(let x of [-360,-354]){
 rect('#ad7660',paver,x+1.74,-20,5.8,3,.084);rack(x,-20)
}
promenade([-365,-21],[-348,-21],3.1);
// North/south connection beside the lab and Woolf to the old UC
promenade([-269,-33],[-269,-127],5.6);
promenade([-269,-127],[-246,-127],5.6);
promenade([-246,-127],[-246,-214],5.6);
promenade([-269,-66],[-245,-66],3.8);
for(let z of [-48,-76,-101,-118])lamp(-273,z);
for(let z of [-147,-175,-201])lamp(-250,z);
flush()
}
// Smart Hospital projecting glass gallery and shaded drop-off
{
rect('#495965',iron,211,-145.5,9.15,41.8,8.18,4.78);
rect('#acb5b9',silver,211,-145.5,9.38,42.14,.31,4.58);
rect('#253c49',iron,211,-145.5,10.87,43.49,.56,12.78);
rect('#406e80',blueGlass,206.45,-145.5,.26,40.62,7.17,5.09);
for(let i=0;i<30;i++){
 let z=-125.17-i*1.4;
 rect(i%5?'#283d49':'#a8bec7',iron,206.2,z,.31,.088,7.39,5.01);
 if(i%3===0)rect('#e6cf9f',lit,209,z,.7,.39,.07,4.54)
}
for(let y of [5.32,8.55,11.61])rect('#a1b6bd',iron,206.11,-145.5,.17,40.58,.12,y);
for(let z of [-125,-166]){
 rect('#416b83',blueGlass,211,z,8.95,.3,7.23,5.1);
 for(let i=0;i<6;i++)rect('#bcccd2',iron,207+i*1.5,z,.088,.53,7.43,5.02)
}
for(let z of [-128,-136,-154,-163]){
 tube('#b8c7ce',silver,[208,.05,z],[208,4.59,z],.31);block(208,z,.61,.61)
}
rect('#d0c5b0',sidewalk,207,-145,16,44,.121);
doors(214.96,-145,-pi/2,'SMART HOSPITAL',10);
rect('#233947',iron,205.92,-145.5,.43,41.5,.98,4.57);
label(205.68,5.06,-145,27,.72,-pi/2,'SCHOOL OF SOCIAL WORK   •   SMART HOSPITAL','#faf3df','#233947');
promenade([198,-113],[198,-188],5.3);
promenade([148,-145],[204,-145],6);
promenade([148,-188],[214,-188],4);
doors(216.42,-181,-pi/2,'SCHOOL OF SOCIAL WORK',9);
promenade([198,-181],[216,-181],6);
for(let x of [158,172,186,202]){lamp(x,-149);bench(x,-151);bin(x+2,-151)}
grove([[160,-161],[183,-163],[189,-136],[174,-138],[191,-194],[203,-173],[165,-182],[208,-193],[156,-210]]);
flush()
}
// Planting beds with limestone caps, chairs and shaded walks behind Pickard
{
promenade([64,-139],[137,-139],4.1);
promenade([111,-130],[111,-157],3.2);
for(let x of [85,101,121,131]){
 rect('#ac6949',brick,x,-146,6.62,4.53,.43);
 rect('#e4cead',stone,x,-146,6.78,4.68,.125,.43);
 rect('#667840',grass,x,-146,5.99,3.89,.039,.555);
 block(x,-146,6.62,4.53);
 for(let i=-2;i<=2;i++)tuft(x+i,.86,-145.1,.79,.57,.7,green[(i+3)%3],true);
 cluster(x,-142.52,.07,x%3);bin(x+3,-142.7)
}
grove([[85,-146],[101,-146],[121,-146],[131,-146]]);
cluster(114,-153,-.53,1);cluster(127,-154,.36,0);
for(let p of [[18,-231],[40,-231],[65,-232],[95,-232],[132,-231],[59,-146],[-73,-21],[-110,-20],[-81,67],[-128,68]])bin(...p);
lawnChair(-85,68,2.95,orangeSeat);lawnChair(-83.46,68,-2.87,blueSeat);
lawnChair(-111,-20.4,2.99,orangeSeat);lawnChair(-112.49,-20.4,-2.84,blueSeat);
flush()
}
// Commuter lot from mapped perimeter. Separate car aisles and pedestrian crossings.
{
poly([[62.84,-244.95],[65.12,-338],[269.03,-336.47],[289.55,-243.44]],'#464852',asphalt,.118);
for(let x of [75,146,210,259])rect('#464852',asphalt,x,-245,8,10,.122);
rect('#464852',asphalt,62,-257,10,7,.121);
rect('#464852',asphalt,62,-327,10,7,.121);
rect('#41454d',asphalt,213,-239,141,9,.098);
for(let x=154;x<282;x+=7)rect('#deb65f',stone,x,-239,3,.14,.104);
const paint=['#e2e0d9','#a4aaaf','#334f6a','#474448','#7b2e29','#b8b5ac','#222e39'];
for(let row=0;row<10;row++){
 let z=-252-row*8.7;
 for(let k=0;k<66;k++){
 let x=72+k*3;
 if([75,146,210,259].some(c=>Math.abs(c-x)<5))continue;
 rect('#ded5b8',stone,x-1.48,z,.087,5.28,.126);
 rect('#ded5b8',stone,x+1.48,z,.087,5.28,.126);
 let roll=Math.abs(Math.sin(643*k+249*row+21)*143.8)%1;
 if(roll<.32&&!([95,172,231].some(u=>Math.abs(u-x)<2.5)&&[-266,-301,-330].some(v=>Math.abs(v-z)<3.8))){
 parked(x,.127,z,paint[Math.floor(roll*190)%7],row%2?pi:0);
 block(x,z,1.91,4.5)
 }
 }
 flush()
}
for(let x of [95,172,231])for(let z of [-266,-301,-330]){
 rect('#b7afa4',stone,x,z,2.05,2.12,.35);block(x,z,2,2);
 tube(rail,iron,[x,.35,z],[x,8,z],.115,.073);
 rect(rail,iron,x,z,2.45,.41,.18,8);
 for(let s of [-1,1])rect('#ffe6a3',lit,x+s*.87,z,.65,.37,.06,7.96)
}
for(let x of [75,146,210])for(let i=-4;i<=4;i++)rect('#efe7d4',stone,x+i*.84,-247,.4,2.7,.135);
flush()
}
