// Boundaries follow the surveyed perimeter. Preserve courts, gaps and passages.
const solids=layout.filter(([n])=>!['street','walk','park','UTA University Library'].includes(n)).map(([n,h,p])=>{
 if(n==='Nedderman Hall')p=[...p.slice(0,12),[-325,-10.96],[-325,-4.4],[-311,-4.4],[-311,-10.89],...p.slice(12)];
 let X=p.map(v=>v[0]),Z=p.map(v=>v[1]);
 return [Math.min(...X)-.8,Math.max(...X)+.8,Math.min(...Z)-.8,Math.max(...Z)+.8,p,n]
});
function insideWall(x,z){
 for(let [x0,x1,z0,z1,p,name] of solids){
 if(name==='Fine Arts Building'&&Math.abs(x+107)<5.5&&z>109&&z<131)continue;
 if(name==='Pickard Hall'&&Math.hypot(x-64.29,z+227.03)<11.62)continue;
 if(x<x0||x>x1||z<z0||z>z1)continue;
 let hit=false;
 for(let i=0;i<p.length;i++){
 let [a,b]=p[i],[u,v]=p[(i+1)%p.length],dx=u-a,dz=v-b;
 let f=Math.max(0,Math.min(1,((x-a)*dx+(z-b)*dz)/(dx*dx+dz*dz||1)));
 if((x-a-dx*f)**2+(z-b-dz*f)**2<.48)return true;
 if((b>z)!=(v>z)&&x<a+dx*(z-b)/dz)hit=!hit
 }
 if(hit)return true
 }
 return false
}
const asphalt=[.02,.14,.25,.24,.03,.24,11],concrete='#c5b097',buff='#ddc696';
const apronGrade=(x,z)=>.05+.67*fraction(x,-68,-61.5)*(1-fraction(x,41,47))*fraction(z,-93,-83)*(1-fraction(z,-15,-10));
for(let [a,b] of [[-68,-61.5],[-61.5,-53],[-53,41],[41,47]]){
 for(let [c,d] of [[-93,-83],[-83,-61],[-61,-41],[-41,-15],[-15,-10]]){
 if(b<=-53||d<=-83||a>=41&&d<=-41||a===-53&&d===-10){
 let end=d===-10?-10:b;
 slab(a,end,c,d,apronGrade,concrete,sidewalk,.001)
 }
 }
}
for(let [a,b] of [[-68,-61.5],[-61.5,-53]]){
 slab(a,b,-30,-23.5,apronGrade,'#aa6851',paver,.016)
}
for(let [a,b] of [[-105,-93],[-93,-83],[-83,-32]]){
 slab(-54.4,-47.6,a,b,apronGrade,'#cdbba8',sidewalk,.013);
 for(let x of [-54.5,-47.6])slab(x,x+.15,a,b,apronGrade,'#97523b',brick,.019)
}
rect('#b16e51',paver,-114,-26.69,92,8,.058);
rect('#c4b59e',sidewalk,-114,-26.69,92,6.1,.069);
for(let i=-159;i<-69;i+=6)rect('#a25f46',paver,i,-26.69,.32,6.3,.077);
rect('#bfa995',sidewalk,-132,-39,9.3,11,.066);
rect('#b9a691',sidewalk,-110,4,6,47,.061);
rect('#ad664b',paver,-40.4,-127,36,28,.064);
rect(concrete,sidewalk,-54,-131,25,15,.072);
for(let a of [7,9,11]){
 let g=new T.RingGeometry(a,a+.27,72);append(g,'#e1bb86',stone,-42,.084,-128,1,1,1,[-pi/2,0,0])
}
// Narrow service drive and its scored curbs, storm drains and loading apron.
rect('#56545b',asphalt,3.5,-112,7.4,37,.081);
rect('#615d5b',asphalt,3.5,-98,26,10,.082);
for(let x of [-.32,7.32]){
 rect(buff,stone,x,-119.65,.23,21.5,.2);rect(buff,stone,x,-104.1,.23,2.2,.2);
 for(let z of [-111,-125]){
 let xx=x+(x<0?.45:-.45);
 rect(black,iron,xx,z,.55,1,.09);
 for(let j=-5;j<=5;j++)rect('#777876',iron,xx,z+j*.085,.53,.03,.014,.09)
 }
}
for(let x of [-6,13])for(let j=0;j<6;j++)rect('#ebc17c',stone,x,-102+j*1.4,3,.095,.09);
for(let x of [-8,0,8]){
 rect('#60584f',iron,x,-85,5.6,1.45,4.4);block(x,-85,5.6,1.6);
 for(let j=0;j<16;j++)box('#a49988',iron,x,.21+j*.24,-85.82,4.8,.214,.12);
 for(let d of [-1,1])tube('#d99830',iron,[x+d*2.7,.64,-86.7],[x+d*2.7,1.82,-86.7],.097)
}
rect(rail,iron,0,-86,24,4,.31,4.34);
flush();
function connector(points){
 for(let i=1;i<points.length;i++){
 let [a,b]=points[i-1],[c,d]=points[i],L=Math.hypot(c-a,d-b),r=Math.atan2(c-a,d-b);
 function beam(u,y,v,w,h,l,col,m){box(col,m,a+u*Math.cos(r)+v*Math.sin(r),y,b-u*Math.sin(r)+v*Math.cos(r),w,h,l,r)}
 for(let h of [5,8.42])beam(0,h,L/2,4.6,.4,L+.56,buff,stone);
 beam(0,6.72,L/2,3.91,3.1,L+.28,'#30566b',pane);
 for(let side of [-1,1]){
 for(let j=0;j<=Math.ceil(L/1.45);j++)beam(side*2,6.74,j*L/Math.ceil(L/1.45),.14,3.2,.082,frame,iron);
 for(let h of [5.42,6.2,7.88])beam(side*2,h,L/2,.16,.08,L+.4,frame,iron)
 }
 if(i>1)for(let u of [-1.53,1.53]){
 beam(u,2.46,0,.55,4.92,.72,buff,stone);block(a+u*Math.cos(r),b-u*Math.sin(r),.61,.77)
 }
 }
 flush()
}
connector([[-87,-11.6],[-87,-19],[-92,-40],[-92,-47.6]]);
connector([[-80,-115],[-80,-105]]);
function doors(x,z,r,name,w,solid=true,rise=0){
 function piece(c,m,a,y,b,W,H,D){box(c,m,x+a*Math.cos(r)+b*Math.sin(r),y+rise,z-a*Math.sin(r)+b*Math.cos(r),W,H,D,r)}
 const modern=/ENGINEERING|HOSPITAL|SEIR|WOOLF|SOCIAL|CAPPA|PLANETARIUM/.test(name),classic=/HALL|HONORS|COLLEGE/.test(name);
 for(let side of [-1,1]){
 piece(classic?'#944e38':'#52525a',classic?brick:iron,side*(w/2+.175),1.83,.51,.34,3.63,1.11);
 piece('#f5d995',lit,side*(w/2-.38),3.59,1.45,.43,.04,.35);
 piece('#363d45',iron,side*(w/2-.44),1.64,.822,.55,.81,.027);
 piece(side<0?'#d38c56':'#397396',stone,side*(w/2-.44),1.64,.846,.49,.73,.02);
 for(let j=0;j<4;j++)piece(cream,stone,side*(w/2-.44),1.55+j*.069,.86,j===3?.22:.37,.017,.012)
 }
 piece('#1d3341',pane,0,1.81,.48,w,3.6,.51);
 piece(modern?rail:classic?buff:"#d2bc99",modern?iron:stone,0,3.99,1,w+.85,.71,2.48);
 piece('#968774',stone,0,4.41,1,w+1,.14,2.65);
 for(let i=-3;i<=3;i++)piece(frame,iron,w*i/6,1.88,.784,.075,3.65,.094);
 for(let h of [.24,2.58])piece(frame,iron,0,h,.789,w,.09,.08);
 for(let i of [-1,1])piece(frame,iron,i*.14,1.22,.88,.058,.59,.065);
 if(name)label(x+2.26*Math.sin(r),4+rise,z+2.26*Math.cos(r),w*.93,.51,r,name,modern?'#f7ebcf':'#242933');
 piece(concrete,sidewalk,0,.035,2,w+2,.11,5);
 if(solid)block(x+.62*Math.sin(r),z+.62*Math.cos(r),Math.abs(Math.cos(r))*w+.55,Math.abs(Math.sin(r))*w+.55)
}
doors(-86.5,-12.25,pi,'S C I E N C E   H A L L',7);
doors(-69.36,6,pi/2,'SCIENCE HALL',6);
doors(-79,-45.17,0,'CHEMISTRY RESEARCH',8);
doors(-129,-108.8,0,'RANSOM HALL',6);
doors(-138.62,-139,-pi/2,'RANSOM HALL',6);
doors(-108,-75,0,'CARLISLE HALL',6);
doors(76,-109.5,0,'LIFE SCIENCE',7);
doors(-1,-139.3,0,'HAMMOND HALL',6);
flush();
// Preston's three recessed arches and ornamental stone columns.
rect('#c3a078',brick,-132,-43.79,8,1.35,5.85);
for(let j of [-1,0,1]){
 let x=-132+2.25*j;
 rect('#342922',wood,x,-43.04,1.95,.16,2.82);
 for(let s of [-1,1]){
 rect('#233039',pane,x+s*.44,-42.934,.74,.076,1.78,.69);
 rect(buff,iron,x+s*.115,-42.868,.05,.05,.45,1.02)
 }
 append(new T.CircleGeometry(.975,28,0,pi),'#242021',shade,x,2.79,-42.948);
 for(let i=0;i<17;i++){
 let a=(i+.5)*pi/17;
 append(cube,i%2?buff:cream,stone,x+1.055*Math.cos(a),2.79+1.055*Math.sin(a),-42.89,.218,.199,.35,[0,0,a])
 }
 ball('#ffde94',lit,x,3.16,-42.78,.134,.19,.134)
}
for(let i=0;i<4;i++){
 let x=-135.375+2.25*i;
 tube(buff,stone,[x,.05,-42.77],[x,2.76,-42.77],.193,.16);
 for(let y of [.08,.31,2.5,2.67])rect(cream,stone,x,-42.77,.45,.168+.28,.144,y)
}
block(-132,-43.52,8,2.1);
for(let h of [4.9,5.23,9.04,12.95])rect(buff,stone,-131.7,-43.65,18.48,1.75,.13,h);
label(-132,4.43,-42.96,4.76,.413,0,'P R E S T O N   H A L L');
for(let x of [-138.6,-125.6])for(let j=-3;j<4;j++)tuft(x+j*.63,.54,-42.12,.55,.53,.63,'#73353b',true);
flush();
// Planetarium rotunda, horizontal curtain wall and projecting roof.
const rotunda=new T.CylinderGeometry(10,10,16.7,64);
append(rotunda,'#d1bda1',stone,-72.37,8.36,-132.5);
for(let i=0;i<=16;i++)append(new T.CylinderGeometry(10.055,10.055,.044,64),'#a49988',stone,-72.37,.1+i,-132.5);
for(let [r,y,h,c] of [[8.2,17.4,1.8,glass],[9.32,18.39,.35,rail],[9.43,18.61,.13,cream]])append(new T.CylinderGeometry(r,r,h,48),c,stone,-72.37,y,-132.5);
for(let i=0;i<6;i++)block(-72.37,-132.5+1.6*i,2*Math.sqrt(100-2.56*i*i),1.6),block(-72.37,-132.5-1.6*i,2*Math.sqrt(100-2.56*i*i),1.6);
for(let z of [-147,-118.44]){
 rect('#1c5060',pane,-67.32,z,2,10,16.56);
 for(let j=0;j<16;j++)rect('#9aacae',iron,-66.29,z,.28,10,.083,.46+j);
 for(let i=-2;i<=2;i++)rect(frame,iron,-66.15,z+2*i,.26,.08,16.6)
}
doors(-62.5,-131,pi/2,'P L A N E T A R I U M',7.4);
label(-62.23,13.81,-132.5,6.5,.42,pi/2,'UT ARLINGTON','#827466');
flush()
// Street furniture and vegetation are illustrative. Batch by walking corridor.
function grove(row){
 for(let [x,z] of row){
 if(insideWall(x,z))continue;
 let y=yAt(x,z),h=8+5*rng(),palette=[green,honey,olive,green,rust][Math.floor(rng()*5)];
 tube('#4c342d',stone,[x,y-.12,z],[x+.13,y+h*.55,z],.32,.155);block(x,z,.59,.59);
 for(let k=0;k<7;k++){
 let a=k*tau/7,r=h*(.17+rng()*.16),u=x+Math.cos(a)*r,v=z+Math.sin(a)*r,t=y+h*(.59+rng()*.21);
 tube('#4c342d',stone,[x,y+h*(.23+.03*k),z],[u,t,v],.155,.043);
 tuft(u,t,v,h*.244,h*.199,h*.211,palette[k%3],true)
 }
 tuft(x,y+.85*h,z,h*.33,h*.221,h*.32,palette[1],true)
 }
 flush()
}
function bed(x,z,count,dx=1,dz=0){
 for(let j=0;j<count;j++)tuft(x+dx*j,.43,z+dz*j,.74,.43+rng()*.34,.77,[green,olive,green][j%3][Math.floor(rng()*3)],true)
}
function rack(x,z){
 for(let j=0;j<6;j++){
 let a=x+j*.71;
 line('#5a6473',iron,[[a,.03,z],[a,.79,z],[a+.26,.95,z],[a+.52,.79,z],[a+.52,.03,z]],.037)
 }
 block(x+2,z,4.32,.14)
}
function bin(x,z){
 let y=yAt(x,z),i=Math.abs(Math.round(x+z))%3;
 let c=['#c8b59a','#a69688','#c68865'][i];
 tube('#786352',stone,[x,y,z],[x,y+.12,z],.38);
 tube(c,stone,[x,y+.12,z],[x,y+.93,z],.41,.45);
 tube(['#295783','#b85626','#537565'][i],iron,[x,y+.93,z],[x,y+1,z],.455);
 tube(c,stone,[x,y+1,z],[x,y+1.09,z],.46,.43);
 tube('#191a20',shade,[x,y+1.09,z],[x,y+1.1,z],.285);
 block(x,z,.76,.76)
}
for(let x of [-72,-96,-117,-140,-155]){
 lamp(x,-22.3);lamp(x,-31.18);
 for(let z of [-21.3,-32.1]){
 rect('#174b85',fabric,x,z,.045,.88,1.57,2.38);
 rect('#e7742a',fabric,x,z,.05,.88,.12,2.39);
 for(let y of [2.35,3.98])box(black,iron,x,y,z+(z<-30?.43:-.43),.065,.055,1.11);
 for(let dir of [-1,1])label(x+dir*.03,3.23,z,.8,.31,dir*pi/2,'UTA','#fff5dc','','bold')
 }
}
for(let x of [-78,-105,-122,-146]){
 bench(x,-31.5);bench(x,-21.6,pi);bin(x+2,-31.63);
 rect('#aa6747',paver,x,-31.44,5.3,1.93,.07);
 rect('#aa6747',paver,x,-21.83,5.3,2.31,.07);
 bed(x-3,-33.45,7);bed(x-3,-20,7)
}
rack(-81,-15.65);rack(-152,-32);rack(-121,-41);
for(let x of [-155,-144,-137,-126,-114,-102,-93,-84,-74]){
 bed(x,-18,3);bed(x,-34.7,3)
}
flush();
grove([-153,-144,-132,-120,-94,-83,-74].map(x=>[x,-17.2]));
grove([-154,-143,-124,-112,-105,-85,-75].map(x=>[x,-36.3]));
grove([-160,-151,-147,-135,-103,-88,-68,-58,-43,-23,-4,18,37,62].map(z=>[-151,z]));
grove([-149,-130,-108,-84,-60,-43,-12,16,33,58].map(z=>[-170,z]));
grove([[-146,-97],[-135,-96],[-123,-96],[-108,-56],[-105,-43],[-112,-4],[-111,18],[-114,8],[-102,-138],[-112,-138],[-83,-109],[-61,-79],[-61,-66]]);
for(let z of [-42,-60,-79,-100]){
 lamp(-55.25,z);lamp(-46.65,z);bench(-46.1,z+2.4,-pi/2);bin(-46.2,z+4.3)
}
for(let z of [-55,-75]){
 rect('#a16a4a',brick,-36.6,z,4.42,12,.91);
 rect(soil,grass,-36.6,z,4.21,11.78,.94);
 for(let i=0;i<11;i++)tuft(-36.6,1.25,z+i-5,1.66,.71,.92,green[i%3],true)
}
grove([[-36,-55],[-36,-75],[-43,-46],[-43,-66],[-43,-83]]);
for(let z of [-140,-116]){
 lamp(-57,z);lamp(-33,z);
 bench(-45,z,z===-140?0:pi);
 bed(-56,z+(z===-140?-1:1),3);bed(-48,z+(z===-140?-1:1),9)
}
for(let z of [-142,-121])bed(-64.4,z,6,0,1);
grove([[-56,-142],[-39,-143],[-57,-115],[-36,-114],[-25,-119],[-19,-138],[-12,-112],[17,-114],[25,-119],[42,-109]]);
for(let x of [-19,-6,13]){
 lamp(x,-135.5);bench(x,-125.6,pi);bed(x-3,-123.8,7)
}
street([9.6,-130],[9.6,-102.7],3.51,concrete,.041,sidewalk);
street([-19,-130],[-19,-96],3.1,concrete,.041,sidewalk);
street([-45,-107],[50,-107],3.55,concrete,.048,sidewalk);
rect('#4f5154',asphalt,3.5,-107,7.4,4,.085);
for(let x of [.56,1.56,2.56,3.56,4.56,5.56,6.56])rect('#dfd1b8',stone,x,-107,.43,2.82,.094);
rack(16,-90);rack(-30,-137);
for(let z of [-92,-77,-62,-47,-34]){lamp(45,z);lamp(56,z);bench(54.7,z,-pi/2);bed(53,z-3,6,0,1)}
grove([[-17,36],[-32,45],[-46,57],[-54,41],[16,48],[38,56],[26,39],[34,32],[41,44]]);
grove([[54,-115],[57,-98],[70,-97],[82,-101],[63,-84],[68,-71],[62,-54],[67,-42],[80,-39],[90,-33],[83,-17],[86,-4],[59,-33]]);
for(let x of [-150,-135,-120,-101,-70]){lamp(x,-107);lamp(x,-114)}
for(let z of [-85,-68,-52,-38,1,18,40,62]){lamp(-156,z);bench(-155,z+3,-pi/2)}
flush()
rect('#bdad96',sidewalk,51,-68.5,4.2,80,.059);
rect('#a4694d',paver,53.22,-68.5,.28,80,.065);
rect('#a4694d',paver,48.79,-68.5,.28,80,.065);
street([51,-107],[53,-128],3.8,concrete,.049,sidewalk);
block(1.4,-84.55,64.6,.44);
for(let x of [-25,23,51])block(x+.3,x<0?-38.1:x==23?-30:-10,6.46,.28);
flush();
