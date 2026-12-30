// Upper terrace and reflecting basin
{
 const tile='#164880',pool='#086fbb',x=-107;
 rect(tile,brick,x,74.62,9.69,4.36,1.74);
 rect(pool,water,x,74.62,9.22,4.1,.051,1.744);
 rect(tile,stone,x,71.76,9.69,2.03,.44);
 rect(pool,water,x,71.76,9.3,1.78,.04,.44);
 block(x,73.78,9.72,6.13);
 for(let s of [-1,1]){
 rect(cream,stone,x+s*4.72,74.63,.29,4.46,.14,1.74);
 rect(cream,stone,x+s*4.72,71.64,.29,2.12,.1,.44);
 }
 rect(cream,stone,x,70.74,9.69,.27,.1,.44);
 rect(cream,stone,x,76.76,9.69,.27,.14,1.74);
 for(let j=-22;j<=22;j++){
 let a=x+j*.2;
 line('#52abca',water,[[a,1.8,72.72],[a,1.77,72.37],[a,1.52,72.13],[a,.48,71.94]],.109);
 ball('#d6ede4',water,a,.485,71.9,.145,.09,.17)
 }
 for(let j=-5;j<=5;j++){
 let a=x+j*.775,H=1.45-.17*Math.abs(j);
 for(let s of [-1,1]){
 let pts=[];for(let i=0;i<=8;i++){let t=i/8;pts.push([a+s*t*.31,1.78+4*t*(1-t)*H,75.43-t*1.86])}
 line('#68bae3',water,pts,.027);
 }
 }
}
flush();
// Fine Arts arcade
{
 promenade([-107,109.5],[-107,206],6);
 promenade([-107,206],[-113,211],4);promenade([-113,211],[-113,254.5],4);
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
 for(let z of [135,151,166,179,195]){
 let a=-107+5.92*s;bench(a,z,-s*pi/2);lamp(a-s*.65,z+2.15)
 }
}
for(let z of [137,149,162,175,192,202])grove([[-114.6,z],[-100,z+4]]);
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
