// Individual elevation families. Wall local coordinates go along each survey edge.
function customBays(name,put,L,k,h,cutCorner=false){
 let garage=name==='Maverick Parking Garage',uc=name.includes('Hereford'),nh=name==='Nedderman Hall',pk=name==='Pickard Hall',art=name==='Fine Arts Building',rh=name==='Ransom Hall',sci=name==='Science Hall',hc=name==='Health Center',er=name==='Engineering Research'||name==='Research Wing',ee=name.startsWith('Earth &'),wool=name==='Woolf Hall';
 if(name.startsWith('School of Social Work')){
 let n=Math.ceil(L/1.45);
 put('#3c748a',blueGlass,.5,h/2,L+.18,h,.49);
 for(let j=0;j<k;j++){
 put('#7997a7',iron,.5,j*4.12+.33,L+.18,.67,.73);
 put('#d0dbe0',iron,.5,j*4.12+3.31,L,.097,.72)
 }
 for(let i=0;i<n;i++)put(i%5?'#344958':'#bbc9ce',iron,i/n,h/2,.12,h,i%5?.79:1.28);
 put('#486171',iron,.5,h-.1,L+.56,.78,1.63);
 if(L<9)put('#bed1d8',stone,.5,h/2,L+.08,h,1.33);
 return true
 }
 if(name==='SEIR Building'){
 let n=Math.ceil(L/1.74);
 put('#49758e',blueGlass,.5,h/2,L+.12,h,.45);
 for(let j=0;j<k;j++){
 put('#9bb4c3',iron,.5,j*4.12+.44,L+.18,.83,.58);
 put('#bdc4bf',iron,.5,j*4.12+3.14,L,.072,.61)
 }
 for(let i=0;i<n;i++)put(i%4?'#92a8af':'#dad6c5',iron,i/n,h/2,.105,h,i%4?.72:1.37);
 if(L<6||L>28&&L<34)put('#e4eff6',silver,.5,h/2,L,h,.93);
 return true
 }
 if(pk){
 if(L>11){
 let n=Math.round((L-6)/2.66);
 for(let j=2;j<k;j++)for(let i=0;i<n;i++){
 let t=(3+(L-6)*(i+.5)/n)/L,y=4.12*j+2.1;
 put('#58372d',brick,t,y,1.83,2.38,.67);
 put('#182633',pane,t,y,1.54,2.16,.71);
 put('#b48a6c',stone,t,y-1.13,1.83,.13,.93)
 }
 if(!cutCorner&&L>24)for(let i=0;i<Math.floor(L/12);i++)put('#273540',pane,(i+.5)/Math.floor(L/12),3.65,7.8,6.9,.64)
 }
 return true
 }
 if(!(garage||uc||nh||pk||art||rh||sci||hc||er||ee||wool))return false;
 if(L<2.7)return true;
 let bays=Math.max(1,Math.round(L/(garage?(L>21&&L<22?5.45:8):uc?6.3:er?3.35:pk?2.9:rh?3.56:art?3.2:sci?4.75:5.2))),w=L/bays;
 for(let j=0;j<k;j++){
 let y=2.23+4.12*j;
 if(garage){
 if(j){
 put('#cebda3',stone,.5,y-1.51,L+.1,1.02,1.03);
 put('#ece0c7',stone,.5,y-1,L+.15,.16,1.16);
 put('#514e50',iron,.5,y-.59,L,.065,.76);}
 }else if(art||er||nh||uc){
 put(art?'#bca68e':er?'#b89470':uc?'#c69d6f':'#ab7555',stone,.5,y-1.65,L+.26,art?.67:.25,art?1.65:1.01)
 }
 for(let i=0;i<bays;i++){
 let t=(i+.5)/bays;
 if(garage){
 if(!j&&!(L>81&&L<82&&i===5))put('#b49e8f',stone,t,h*.5,.72,h,1.33);
 put('#ecd698',lit,t,y+1.11,1.55,.045,.65);continue
 }
 if(pk&&j<2||nh&&L<9||er&&j===0&&i%4===0)continue;
 let W=w*(rh?.45:pk?.47:nh?.945:hc?.76:uc?.94:art?.81:sci?.8:er?.93:.71),H=rh?2.7:nh?1.38:pk?1.86:art?3.17:uc?3.16:sci?2.28:er?2.81:2.13;
 put(rh||pk?'#624e40':art||uc?'#463837':'#c7b39b',stone,t,y,W+.18,H+.18,.64);
 put(er?'#234e67':pk||art||rh?'#172531':'#283949',pane,t,y,W,H,.72);
 if(!pk&&!rh&&!art)put('#9e9a8d',iron,t,y,.075,H,.82);
 if(sci||hc||rh||er||uc)put(sci?'#dac8aa':'#908d80',iron,t,y+.39,W,.074,.81);
 if(sci||rh||pk||er)put('#d1b999',stone,t,y-H/2-.12,W+.32,.164,sci?1.42:.93);
 if(!j&&(art||uc||hc||wool))put(art?'#e3cfb1':uc?'#bd926c':'#b7734e',art?stone:brick,i/bays,h*.5,art?.5:.69,h,art?2.4:1.8);
 }
 }
 return true
}
// A recessed Cooper road keeps the three pedestrian crossings continuous at campus level.
const crossings=[-240,-107,22],blueUTA='#154d91',sand='#d6b98f';
rect('#484755',asphalt,-135,91.5,900,21,.18,-6.08);
for(let s of [-1,1]){
 let z=91.5+s*10.5;
 rect('#98867a',stone,-135,z,900,.5,6.11,-6);
 for(let [l,r] of [[-585,-459],[-430,315]])rect('#ded2bf',stone,(l+r)/2,z,r-l,.69,.2,.01);
 rect('#b59a83',sidewalk,-135,z+s*2.5,900,4.76,.059);
 for(let j=-461;j<=170;j+=5)rect('#85776d',stone,j,z-s*.22,.24,.23,5.98,-5.96);
 for(let [a,b] of [[-550,-459],[-430,-244],[-236,-111],[-103,18],[26,230]]){
 rect('#b77854',brick,(a+b)/2,z,b-a,.53,1.1);
 rect(buff,stone,(a+b)/2,z,b-a,.63,.15,1.1)
 }
 for(let d of [3.33,6.61])for(let x=-464;x<220;x+=9)rect('#e4d8b7',stone,x,91.5+s*d,3.46,.125,.027,-5.9);
 for(let d of [.16,9.74])rect(d<1?'#eabd58':'#ebdfc9',stone,-135,91.5+s*d,900,.12,.03,-5.9);
}
for(let x of crossings){
 rect(buff,stone,x,91.5,8,23,1.00);
 rect('#b7795c',paver,x,91.5,6.8,23,.02,1.00);
 for(let s of [-1,1]){
 let a=x+s*3.81;
 rect('#be9071',brick,a,91.5,.37,21,.51,1.01);
 rect('#ddd2b9',stone,a,91.5,.51,21,.12,1.52);
 for(let y of [1.64,2.37])rect(rail,iron,a,91.5,.076,21,.083,y);
 for(let i=0;i<74;i++)rect(rail,iron,a,81.1+i*.284,.046,.05,.74,1.64);
 rect(blueUTA,iron,a,91.5,.55,9.65,1.27,.36);
 label(a+s*.29,1.01,91.5,8.2,.78,s*pi/2,'U T A   •   MAVERICKS','#fff3ce');
 }
 for(let dir of [-1,1]){
 let z=dir<0?77:106,w=dir<0&&x===-107?9:4,L=w===9?38:11.6;
 rect('#b67653',paver,x,z-dir*1.6,w*2,3.2,1.01);
 rect(concrete,sidewalk,x,z+dir*5.1,2*w,4.1,.074);if(dir<0)rect(concrete,sidewalk,x,67.4,7.2,5.6,.073);
 for(let i=0;i<8;i++){
 let h=1.01-i*.12;
 // Only the side flights continue past the fountain.
 for(let offset of w===9?[-6.9,6.9]:[0]){
  let width=w===9?4.2:2*w;
  rect('#b48368',brick,x+offset,z+dir*(i+.5)*.42,width,.421,h);
  rect('#efd1a1',stone,x+offset,z+dir*(i+.87)*.42,width,.11,.046,h-.041)
 }
 }
 for(let s of [-1,1]){
 let a=x+w*s,b=a+L*s,g=u=>1.01-.96*Math.abs(u-a)/L;
 slab(Math.min(a,b),Math.max(a,b),Math.min(z,z-dir*3),Math.max(z,z-dir*3),g,concrete,sidewalk);
 rect(concrete,sidewalk,b+s*1.5,z-dir*1.5,3,3,.065);
 rect(concrete,sidewalk,b+s*1.5,z+dir*2,3,4,.065);
 for(let v of [z-dir*.07,z-dir*2.93]){
 for(let u of [.15,.94])tube(rail,iron,[a,g(a)+u,v],[b,g(b)+u,v],.048);
 for(let i=0;i<L;i+=2)rect(rail,iron,a+i*s,v,.071,.071,.96,g(a+i*s));
 block((a+b)/2,v,L,.09)
 }
 for(let u of w===9?[5.21,8.94]:[3.91]){
 let k=x+s*u;
 tube(rail,iron,[k,1.96,z],[k,1,z+dir*3.36],.052);
 for(let i of [0,4,8])rect(rail,iron,k,z+dir*i*.42,.077,.077,.96,1.01-.12*i);
 block(k,z+dir*1.68,.08,3.36)
 }
 lamp(x+s*3.8,z-dir*3.1)
 }
 }
 flush()
}
for(let x=-425;x<142;x+=26)if(crossings.every(v=>Math.abs(v-x)>8))lamp(x,80.5);
function roadCar(x,z,c){parked(x,-5.9,z,c,z>91?pi/2:-pi/2)}
flush()
const traffic=[];
for(let lane=0;lane<6;lane++){
 let s=lane%2?1:-1,z=91.5+s*(1.68+3.3*Math.floor(lane/2));
 for(let j=0;j<12;j++){
 let x0=j*66+lane*14+(j*lane%7)*2;
 roadCar(0,z,['#984430','#33577e','#adb2ba','#d9c9ad','#292e32'][(lane+2*j)%5]);
 let car=new T.Mesh(take(),surface);
 world.add(car);traffic.push({car,x0,s,speed:16-Math.floor(lane/2)*1.6})
 }}
function drive(t){
 for(let {car,x0,s,speed} of traffic){
 let x=((x0+t*speed*s)%792+792)%792-510;
 car.position.x=x;car.visible=Math.abs(x-eye.x)<193&&eye.z> -51
 }
}
// Former E.H. Hereford University Center. Portico, landing, stepped approach and balcony.
const ucBrick='#c29a6e';
rect('#ba7653',paver,-204,-217,56,24,.068);
for(let j=0;j<5;j++){
 let z=-225-j*.42;
 rect('#b4a695',stone,-204,(z-234)/2,13.3,z+234,.05+.146*(j+1));
 rect('#e1cfb3',stone,-204,z-.065,13.31,.134,.014,.05+.146*(j+1))
}
for(let x of [-210.35,-204,-197.65]){
 for(let z of [-225.2,-227.2,-231.4])tube(rail,iron,[x,yAt(x,z),z],[x,yAt(x,z)+.91,z],.047);
 tube(rail,iron,[x,1.1,-225.2],[x,1.69,-227.2],.065);
 tube(rail,iron,[x,1.69,-227.2],[x,1.69,-231.4],.065);
 block(x,-228.3,.13,6.18)
}
for(let x of [-211.35,-196.65]){
 rect(ucBrick,brick,x,-230.6,1.57,7.6,1.48);block(x,-230.6,1.54,7.6);
 for(let z of [-227.8,-233])rect(ucBrick,brick,x,z,1.47,1.5,5.7);
 rect(buff,stone,x,-230.6,1.68,7.7,.15,1.48)
}
rect(ucBrick,brick,-204,-230,16.87,8.85,1.51,5.43);
rect('#e2cfb2',stone,-204,-230,17.2,9.2,.17,6.94);
label(-204,6.08,-225.53,14.45,.74,0,'E. H. HEREFORD UNIVERSITY CENTER','#28262a');
rect('#162b37',pane,-204,-233.18,13.1,.8,4.75,.77);
for(let j=-5;j<=5;j++)rect(rail,iron,-204+j*1.25,-232.74,.107,.16,4.71,.78);
for(let h of [.94,3.44])rect(rail,iron,-204,-232.73,13.1,.17,.15,h);
for(let i=-4;i<5;i+=2)rect('#ffda92',lit,-204+i*1.39,-229,.42,.42,.07,5.4);
block(-204,-233.4,13.1,1.61);
for(let h of [4.29,8.66])rect(ucBrick,brick,-183,-232,27.5,4,.56,h);
for(let i=0;i<6;i++){
 let x=-195+i*5;
 rect(ucBrick,brick,x,-230.57,.86,1.25,8.69);block(x,-230.57,.86,1.25);
 if(i<5){
 rect(rail,iron,x+2.5,-230.29,5,.11,.098,5.83);
 for(let j=0;j<18;j++)rect(rail,iron,x+.28*j,-230.29,.05,.054,1.13,4.75)
 }
}
doors(-168.1,-274,pi/2,'UNIVERSITY CENTER',10,true,.98);
street([-158,-274],[-171,-274],9,concrete,.06,sidewalk);
for(let x of [-221,-187]){bed(x-4,-227,9);bench(x,-224);lamp(x-3,-224);bin(x+2,-224)}
flush();
// Anchor additional named entries to their approach paths.
doors(-181.5,15,pi/2,'EARTH & ENVIRONMENTAL SCIENCES',11.6);
doors(-178.6,-70,pi/2,'WOOLF HALL',7.2);
doors(-123,-170.7,0,'COLLEGE HALL',6);
doors(-136.6,-192,-pi/2,'HONORS COLLEGE',8);
doors(-40,-154,-pi/2,'TRIMBLE HALL',6);
doors(-106,-262,-pi/2,'HEALTH CENTER',6);
doors(-86,-254.8,0,'HEALTH CENTER',6.7);
doors(-20,-266,0,'BUSINESS BUILDING',7);
doors(-140.7,4,-pi/2,'SCIENCE HALL',7);
doors(-162,107.55,pi,'',10);

doors(-25,183,-pi/2,'TEXAS HALL',8);
doors(-246,-88,0,'WOOLF HALL',6);

doors(-303,-57,pi/2,'ENGINEERING LAB',6);
flush();
for(let x of [-171,-154]){
 rect('#ba8d66',brick,x,106.71,3,2.54,19.32);block(x,106.71,3,2.54)
}
rect('#cfb797',stone,-162,105,20,4.74,.8,5.03);
label(-162,5.44,102.58,12,.58,pi,'FINE ARTS BUILDING');
rect('#a16e51',brick,-99.4,112,3.64,3.45,15.6);
rect(blueUTA,pane,-99.4,110.18,3,.34,10,5);
label(-99.4,9.81,109.97,2.51,1.07,pi,'UTA','#fff4de');
block(-99.4,112,3.64,3.45);
flush();
// Research quad. Leave the ground-floor connection open under the upper labs.
rect('#bfa580',stone,-390,-103.5,11,24.95,16.94,5.4);
for(let j=0;j<4;j++){
 rect('#30596b',pane,-390,-90.9,10.9,.63,2.99,6.35+j*4.09);
 for(let x=-395;x<=-385;x+=2)rect(frame,iron,x,-90.52,.081,.11,3,6.35+j*4.09)
}
rect('#b8b2a3',iron,-390,-90.38,12,.6,1.22,5.29);
label(-390,5.96,-90.02,10.9,.67,0,'ENGINEERING RESEARCH');
for(let z of [-79,-21]){
 rect('#ddbc91',stone,-394.2,z,5.1,7.76,27.91);block(-394.2,z,5.1,7.76);
 rect('#235373',pane,-391.52,z,.28,4.5,25.77);
 for(let j=0;j<23;j++)rect(rail,iron,-391.31,z,.16,4.55,.059,1.1+j*1.08)
}
rect('#3a5f6e',pane,-394.57,-48.7,.75,22.6,23.5);
for(let j=0;j<12;j++)rect('#ada593',iron,-394.12,-37.7-j*2,.15,.093,23.5);
for(let j=0;j<11;j++)rect('#aeb1ad',iron,-394.09,-48.7,.24,22.6,.17,2+j*2.09);
doors(-394,-54,pi/2,'',11);
flush()
// Paved spines, arcades and smaller approach walks.
function promenade(a,b,w=5.5){
 let dx=b[0]-a[0],dz=b[1]-a[1],D=Math.hypot(dx,dz),ux=dx/D,uz=dz/D;
 street(a,b,w+.85,'#a86850',.049,paver);
 street(a,b,w,'#c7b7a5',.059,sidewalk);
 for(let j=5;j<D-1;j+=8)box('#aa7258',paver,a[0]+ux*j,.068,a[1]+uz*j,.31,.037,w,Math.atan2(-dz,dx))
}
for(let [a,b,w] of [
 [[-160,72],[-160,-333],6], [[-158,-33],[-390,-33],6.4], [[-246,-34],[-246,75]], [[-252,25],[-245,25],7],
 [[-377,-27],[-377,-88]], [[-393,-54],[-331,-54],6], [[-390,-125],[-390,-53]], [[-365,-21],[-365,-82],3.4],
 [[-158,-214],[-247,-214],6], [[-167,-143],[-138,-143],3], [[-160,-139],[-138,-139],4],
 [[-160,15],[-180,15]], [[-160,-70],[-178,-70]], [[-160,4],[-141,4]], [[-160,-163],[-99,-163]],
 [[-99,-163],[-99,-239],4], [[-51,-147],[-51,-238]], [[-86,-241],[-86,-254]],
 [[-158,-241],[-51,-241]],
 [[-247,71],[46,71],4], [[-240,105],[-240,186],4], [[-233,104.4],[-112,104.4],3],
 [[-107,106],[-107,111]], [[22,106],[22,192]], [[-168,-123],[-245,-123],3],
 [[-25,183],[-29,183],4], [[-30,180],[-30,108],4], [[-30,109],[22,109],4]
 ])promenade(a,b,w);
for(let [x,z,w,d] of [[-385,-54,16,22],[-252,23,12,22],[-149,-139,14,10],[-204,-207,24,6],[-91,-249,19,8],[-163,-269,9,23],[-244,118,10,11],[-319,-17,17,11],[-124,-166,13,6],[-44,-155,9,10]]){
 rect('#ad725a',paver,x,z,w,d,.074)
}
flush();
// Trees are grouped into small batches so distant blocks can be culled.
for(let row of [
 [[-223,-221],[-185,-221],[-174,-224],[-232,-206],[-186,-200],[-215,-201],[-244,-227],[-254,-209],[-262,-228],[-202,-182],[-177,-181]],
 [[-151,-194],[-149,-210],[-145,-232],[-151,-253],[-151,-272],[-153,-290],[-151,-301],[-142,-321],[-150,-339],[-139,-349]],
 [[-148,-149],[-149,-129],[-169,-132],[-168,-151],[-171,-174],[-151,-170],[-148,-177],[-174,-193],[-170,-201]],
 [[-100,-250],[-75,-249],[-63,-249],[-81,-288],[-99,-283],[-103,-271],[-120,-279]],
 [[-175,23],[-168,37],[-177,52],[-170,61],[-170,7],[-166,-17],[-169,-41],[-173,-54],[-170,-80],[-171,-95]],
 [[-192,-23],[-210,-20],[-220,-9],[-236,-21],[-239,-41],[-216,-41],[-197,-40],[-245,-52],[-229,-65]],
 [[-257,-42],[-287,-22],[-305,-20],[-332,-20],[-349,-21],[-356,-43],[-341,-42],[-325,-42],[-261,-61]],
 [[-382,-75],[-383,-43],[-370,-74],[-356,-71],[-348,-79],[-331,-67],[-338,-89],[-371,-18],[-371,16],[-370,43]],
 [[-256,7],[-252,41],[-249,52],[-253,66],[-226,67],[-204,65],[-176,66],[-132,66],[-122,66],[-91,66]],
 [[-206,107],[-227,107],[-232,114],[-249,120],[-252,142],[-248,164],[-62,110],[-44,119],[-41,140],[-34,159]],
 [[-39,-175],[-40,-189],[-42,-208],[-58,-219],[-55,-157],[-43,-163],[-103,-194],[-107,-211],[-91,-236]],
 [[91,-165],[125,-159],[113,-149],[139,-197]]
 ])grove(row);
for(let x=-184;x>=-379;x-=19){
 lamp(x,-28.25);lamp(x,-37.51);
 if(x>-350){bench(x+3,-38.4);bed(x,-40.2,6)}
}
for(let z=-45;z>-338;z-=19){
 lamp(-155.5,z);if(z!==-273)lamp(-164.6,z);
 if(z<-154){bench(-154,z+3,-pi/2);bin(-154,z===-197?z+1:z+5)}
}
for(let [x,z] of [[-384,-62],[-384,-46],[-370,-60],[-370,-43],[-219,-207],[-182,-218],[-147,-144],[-145,-134],[-97,-247],[-77,-247],[-254,12],[-253,36],[-90,-234],[-169,104],[-199,104],[-147,68]]){
 lamp(x,z);bench(x+2.1,z);bed(x+.35,z-1.23,5)
}
for(let [x,z] of [[-186,-226],[-153,-133],[-175,-268],[-361,-44],[-238,-48],[-103,-246],[-113,67]])rack(x,z);
for(let z of [-223,-221,-219]){bed(-214,z,3);bed(-196,z,3)}
for(let [x,z] of [[-187,-221],[-219,-220],[-380,-70],[-379,-41],[-146,-151],[-148,-132],[-77,-251],[-99,-252],[-291,-26],[-119,65]]){
 rect('#a16b4f',brick,x,z,3.4,3.4,.24);rect(soil,grass,x,z,3.25,3.25,.035,.24);
 block(x,z,2.95,2.95);
 oak(x,z,9+rng()*3.1,[green,olive,honey,rust][Math.floor(4*rng())])
}
flush()
// Plinths, recessed columns and signs at pedestrian height.
for(let [x,z,r,name] of [[-150,-136,-pi/2,'RANSOM HALL'],[-173,8,pi/2,'EARTH & ENVIRONMENTAL'],[-173,-63,pi/2,'WOOLF HALL'],[-169,-265,pi/2,'UNIVERSITY CENTER'],[-365,-59,pi/2,'ENGINEERING RESEARCH'],[-93,-251,0,'HEALTH CENTER'],[-85,64,0,'SCIENCE HALL']]){
 box('#ab7053',brick,x,.31,z,3.53,.61,.48,r);
 box(blueUTA,iron,x,1.02,z,3.26,.92,.29,r);
 box('#e79440',iron,x,.62,z,3.28,.073,.32,r);
 for(let dir of [-1,1])label(x+.159*dir*Math.sin(r),1.08,z+.159*dir*Math.cos(r),2.94,.225,r+(dir===1?0:pi),name,'#f5efdf');
 block(x,z,.54+3*Math.abs(Math.cos(r)),.54+3*Math.abs(Math.sin(r)))
}
flush()
