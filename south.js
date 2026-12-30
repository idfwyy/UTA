// West Street, garage forecourt and the connection to Nedderman Drive
for(let [x,z,w,d] of [[48,-239,198,9],[29,-230,10,12],[146,-143,8,201],[100,-130,94,6.5],[56,-290,8,105]]){
 rect('#34373d',asphalt,x,z,w,d,.096)
}
for(let x=-47;x<144;x+=7)if(Math.abs(x-54)>6)rect('#deb65f',stone,x,-239,3,.135,.102);
rect(concrete,sidewalk,55.7,-182.1,12.62,104.6,.101);
rect(concrete,sidewalk,31,-137,46,7,.099);
for(let a of [50.4,60.9])rect('#ac7150',paver,a,-182.15,.44,104.55,.107);
for(let z=-233;z< -131;z+=4)rect('#97887c',stone,55.7,z,12.6,.042,.107);
for(let z of [-215,-201,-162,-149])lamp(50.8,z);
rect(concrete,sidewalk,30,-232,39,3.6,.081);
rect('#34373d',asphalt,29,-229,10,13,.11);
for(let [x,z,r] of [[29,-227.5,pi],]){
 box(blueUTA,iron,x,3.35,z,11.8,1.08,.26,r);
 label(x+.15*Math.sin(r),3.36,z+.15*Math.cos(r),11.1,.69,r,'P    MAVERICK GARAGE','#fff7da');
 for(let s of [-1,1])box('#cfbda4',stone,x+s*5.72*Math.cos(r),1.53,z-s*5.72*Math.sin(r),.32,3,.41,r)
}
function parked(x,y,z,c,r=0){
 const cs=Math.cos(r),sn=Math.sin(r),at=(u,h,v)=>[x+u*cs+v*sn,y+h,z-u*sn+v*cs];
 function shell(color,mat,rings){
 let p=[],idx=[],N=12;
 rings.forEach(([h,w,b,f,R],j)=>{
 for(let k=0;k<4;k++)for(let t=0;t<3;t++){
 let a=k*pi/2+t*pi/4;
 p.push((k===0||k===3?1:-1)*(w-R)+Math.cos(a)*R,h,(k<2?f-R:b+R)+Math.sin(a)*R);
 let i=j*N+k*3+t,l=j*N+(k*3+t+1)%N;
 if(j)idx.push(i-N,i,l,l,l-N,i-N)
 }});
 let a=p.length/3-N;
 for(let i=1;i<N-1;i++)idx.push(a,a+i+1,a+i);
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();
 append(g,color,mat,x,y,z,1,1,1,[0,r,0])
 }
 let suv=c==='#33577e'||c==='#d9c9ad'||Math.sin(x+z)>.65,H=suv?1.66:1.4,B=suv?-1.76:-1.05;
 shell(c,[.18,.12,.5,.5,.12,.1,14],[[.24,.81,-2.09,2.07,.33],[.41,.96,-2.25,2.24,.37],[.69,.97,-2.25,2.21,.42],[.86,.926,-2.18,2.04,.4],[.96,.887,-2,1.29,.24]]);
 shell('#101929',[.18,.12,.5,.5,.12,.1,15],[[.927,.886,-1.955,1.34,.24],[H-.1,.74,B,.57,.29],[H,.683,B+.12,.45,.31]]);
 shell(c,[.18,.12,.5,.5,.12,.1,14],[[H-.05,.73,B+.04,.54,.28],[H+.029,.62,B+.17,.39,.33]]);
 box(black,iron,...at(0,.53,2.218),.89,.23,.055,r);
 box(cream,stone,...at(0,.485,2.255),.38,.117,.02,r);
 for(let s of [-1,1]){
 for(let v of [-.33,B+.18,.48])tube(v===-.33?black:c,iron,at(.89*s,.94,v===.48?1.21:v===-.33?v:-1.83),at(.735*s,H-.06,v),.038);
 ball(c,iron,...at(.96*s,1.026,.79),.12,.061,.115);
 for(let t of [-1,1]){
 box(t>0?'#fff2c2':'#fa4034',lit,...at(s*.638,.698,t*2.198),.455,.111,.083,r+t*s*.21);
 tube('#141820',stone,at(.775*s,.346,t*1.416),at(1.002*s,.346,t*1.416),.349);
 tube('#9fa6a4',iron,at(1.003*s,.346,t*1.416),at(1.019*s,.346,t*1.416),.208);
 }}
}
for(let j=0;j<5;j++){
 let y=.113+j*4.12;
 rect('#938c83',stone,30,-187,38,80,.34,y-.34);
 rect('#938c83',stone,29,-144.8,26,6.4,.34,y-.34);
 for(let x of [19,39])for(let z=-219;z< -149;z+=10)rect('#817568',stone,x,z,.72,.78,4.12,y);
 for(let i=0;i<18;i++){
 let z=-222+i*4;
 if(i%5===j||Math.abs(z+178)<6)continue;
 parked(46.25,y,z,['#a33421','#dfddcf','#395575','#c6bfb1','#454553'][(i+j)%5],pi/2);
 }
 for(let x of [15,21,37,44])parked(x,y,-224,['#9e4634','#d1cfc3','#315d81'][(x+j)%3],pi);
 for(let x of [20,36])parked(x,y,-144.4,j%2?'#8e3426':'#c9cac3',0);
 flush()
}
// Pickard's wedge, projecting masonry cheeks and two-storey shadow line
rect(concrete,sidewalk,64,-178,7.8,40,.12);
rect('#ab6948',brick,62.98,-180,3.6,29.1,16.97,8.43);
rect('#644337',brick,62.96,-180,3.63,29.1,.15,8.32);
for(let z of [-192,-167.7]){
 rect('#b67552',brick,62.94,z,3.6,4.94,8.43);block(62.94,z,3.6,4.94)
}
for(let i=0;i<10;i++)for(let j=0;j<4;j++){
 let z=-193+i*2.87,y=10.35+j*4.11;
 rect('#583826',brick,61.14,z,.18,1.86,2.44,y-1.22);
 rect('#162634',pane,61.02,z,.11,1.57,2.16,y-1.08);
 rect('#c1906d',stone,61,z,.43,1.83,.11,y-1.16)
}
rect('#1f3542',pane,62.98,-180,.42,19.1,8.31);
for(let i=-7;i<=7;i++)rect('#8a8981',iron,62.72,-180+i*1.31,.14,.077,8.32);
for(let y of [3.4,6.7])rect(rail,iron,62.69,-180,.18,19,.13,y);
doors(63.25,-180,-pi/2,'',8);
label(61.12,6.6,-167.7,4.36,.49,-pi/2,'PICKARD HALL');
label(62.99,6.6,-165.19,3.46,.4,0,'PICKARD HALL');
rect('#28495e',pane,67.31,-157,.44,15.5,8.31);
for(let i=0;i<11;i++)rect(rail,iron,67.04,-150-i*1.43,.11,.126,8.38);
flush();
// SEIR colonnade
rect('#d2c3ae',sidewalk,147,-31.6,12,23,.121);
rect('#e3eff9',silver,148,-31.8,11.7,19.5,.49,20.89);
rect('#be8049',wood,148,-31.8,11.5,19.35,.127,20.76);
for(let z of [-41,-36.5,-27,-22.5]){
 tube('#dae8f3',silver,[143,.05,z],[143,20.78,z],.245,.17);block(143,z,.5,.5);
 for(let x of [145,150])rect('#ffdf95',lit,x,z,.43,.43,.042,20.72)
}
for(let j=1;j<=5;j++)rect('#ac9e8d',stone,152,-56,.18,31.4,.05,j*3.92);
label(151.84,5.92,-55,25,.94,-pi/2,'SCIENCE & ENGINEERING INNOVATION & RESEARCH');
doors(152.1,-32,-pi/2,'SEIR',8);
promenade([58,-130],[59,-100],4);
promenade([138,-128],[138,33],4.7);
promenade([138,-32],[151,-32],6.3);
promenade([138,-113],[199,-113],4);
promenade([199,-113],[233,-60],4);
promenade([233,-60],[224,50],4);
promenade([224,50],[159,76],4);
promenade([159,76],[138,33],4);
grove([[128,-96],[131,-69],[132,-50],[130,-24],[132,9],[145,19],[169,-93],[187,-103],[206,-96],[215,-85],[217,-32],[215,-10],[220,27],[202,54]]);
for(let z of [-98,-74,-48,-18,16]){lamp(135,z);bench(134,z+3,pi/2);bin(134,z+5)}
flush();
// Study garden, retaining walls and chair clusters
rect('#ad7259',paver,-11,-255,36,20,.078);
rect(concrete,sidewalk,-20,-254,5.4,24,.094);
for(let [x,z,w,d] of [[-26,-256,4,13],[-8,-261,13,4],[3,-254,5,15],[-8,-248,13,3]]){
 rect('#a86b49',brick,x,z,w,d,.49);
 rect('#ebd5af',stone,x,z,w+.18,d+.18,.11,.49);
 rect('#526334',grass,x,z,w-1.04,d-1.04,.064,.6);
 block(x,z,w,d);
 for(let i=-4;i<=4;i++)tuft(x+(w>d?i*1.24:0),.92,z+(w<d?i*1.24:0),.87,.55,.89,olive[(i+6)%3],true)
}
grove([[-26,-254],[-9,-261],[3,-255],[-10,-248],[-99,-16],[15,32]]);
cluster(-12,-257,.34,1);cluster(-5,-252,3.54,0);
cluster(-99,-20.3,2.94,1);cluster(11,29,-1.94,0);cluster(-11,31,1.84,1);
cluster(15,59,-1.7,1);
for(let p of [[-23,-248],[-17,-261],[-96.7,-19],[14,29],[-13,34],[18,59],[61,-161],[61,-201],[134,-35],[-122,70],[-92,70]])bin(...p);
flush();
