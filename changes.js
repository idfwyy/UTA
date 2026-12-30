// Follow West 3rd to the cross street and return along West 4th.
{
const tar='#34373d';
rect(tar,asphalt,-51,-291,8,104,.099);
rect(tar,asphalt,2.5,-344,115,8,.104);
rect(tar,asphalt,-73,-286,44,6,.102);
for(let x of [-56.6,-45.4])rect(concrete,sidewalk,x,-292,2.75,92,.095);
for(let z=-251;z>-341;z-=7)for(let x of [-51,56])rect('#e4bc62',stone,x,z,.12,3,.112);
for(let x=-47;x<56;x+=7)rect('#e4bc62',stone,x,-344,3,.12,.115);
for(let i=0;i<24;i++){
 let a=(i+.5)*pi/48;
 box(tar,asphalt,-45-6*Math.sin(a),.055,-245+6*Math.cos(a),.93,.105,8.2,a+pi);
 box('#dfb466',stone,-45-6*Math.sin(a),.112,-245+6*Math.cos(a),.45,.008,.13,a+pi)
}
for(let i=-4;i<=4;i++)rect('#e9ddc9',stone,-51+i*.91,-249,.47,3.5,.117);
for(let z of [-259,-271,-305,-328])lamp(-57.75,z);
for(let p of [[48,-245.7],[46.8,-245.7],[-59,-244],[-58,-244]])bin(...p);
rect(concrete,sidewalk,44,-246,13,3,.095);
doors(-23,-225.92,pi,'TRIMBLE HALL',6.5);
doors(-43.12,-271,-pi/2,'BUSINESS BUILDING',6);
doors(-63.33,-263.8,pi/2,'HEALTH CENTER',6);
doors(-83,-297,0,'',5.4);
flush()
}
// Recessed, segmented glass corner below the brick superstructure.
{
 const x=64.29,z=-227.03,theta=.0219;
 function at(a,r){return [x+r*Math.cos(a+theta),z+r*Math.sin(a+theta)]}
 const arc=[[x,z]];
 for(let j=0;j<=24;j++){
 let a=j*pi/48,[u,v]=at(a,13);
 arc.push([u,v]);
 rect('#705849',iron,u,v,.107,.107,7.49);
 if(j===24)break;
 let b=a+pi/96,[p,q]=at(b,12.974),R=-pi/2-theta-b;
 box('#213d50',pane,p,3.72,q,.875,7.46,.12,R);
 for(let h of [.18,2.81,5.54,7.28])box('#a9977e',iron,p,h,q,.872,.115,.2,R);
 if(j%4===1){let [l,m]=at(b,9);rect('#f7d997',lit,l,m,.34,.34,.08,7.34)}
 }
 poly(arc,'#ba926c',stone,7.435);
 poly(arc,concrete,sidewalk,.127);
 rect(concrete,sidewalk,69,-226.2,16,16,.111);
 let [a,b]=at(pi/4,12.96);
 doors(a,b,-3*pi/4,'PICKARD HALL',6.8,false);
 label(64.04,8.01,-221.95,8.3,.61,-pi/2,'PICKARD HALL');
 for(let i=0;i<11;i++){
 let [u,v]=at(.06+.145*i,6.5);
 box('#a26b4c',paver,u,.132,v,1.03,.011,.17,-pi/2-.06-.145*i)
 }
 flush()
}
// NH entrance, under-canopy lighting, mullions and paired doors
{
 rect('#a96043',brick,-258,25,6,22,9.73);block(-258,25,6,22);
 rect('#254354',pane,-254.85,25,.53,17.8,8.8);
 for(let j=-7;j<=7;j++)rect('#ad9981',iron,-254.51,25+j*1.24,.19,.097,8.81);
 for(let h of [.37,3,4.77,7.53])rect(frame,iron,-254.53,25,.22,17.87,.113,h);
 for(let z of [22.24,27.76])doors(-254.71,z,pi/2,'',5.27);
 rect('#ad704f',brick,-252,25,7.32,19,.93,5.2);
 rect('#dbba8c',stone,-252,25,7.57,19.25,.18,6.13);
 rect('#253644',iron,-248.29,25,.15,17.5,.89,5.22);
 for(let z of [16.3,33.7]){
 rect('#b57a51',brick,-250,z,1.24,1.29,5.2);block(-250,z,1.24,1.29);
 for(let y of [.1,.61,4.81])rect(buff,stone,-250,z,1.34,1.4,.19,y)
 }
 for(let z=18;z<34;z+=2)rect('#ffe2a9',lit,-250.96,z,.42,.42,.065,5.15);
 label(-248.19,5.68,25,11,.68,pi/2,'N E D D E R M A N   H A L L','#ffedcb');
 rect(concrete,sidewalk,-251,25,8.5,16,.079);
 for(let z of [13.5,36.6]){bed(-254,z,5);bench(-251,z+(z<20?-1.5:1.5),z<20?pi:0)}
 flush()
}
// Two enclosed ERB lobbies and a continuous pedestrian axis along the north walk.
rect('#244358',pane,-390,-90.93,10.8,.69,5.52);block(-390,-103.5,11,25);
for(let j=-5;j<=5;j++)rect(rail,iron,-390+j,-90.54,.08,.17,5.53);
doors(-390,-90.57,0,'',7);
rect('#2e495b',pane,-394.83,-67,.76,13.68,9.45);
for(let j=-5;j<=5;j++)rect(frame,iron,-394.4,-67+j*1.26,.12,.079,9.45);
doors(-394.52,-67,pi/2,'ENGINEERING RESEARCH',10.5);
promenade([-377,-67],[-393,-67],7);
promenade([-435,-33],[-457,-33],5);
for(let j=-6;j<=6;j++)rect(frame,stone,-444+j,-33,.54,4.6,.121);
for(let [x,z] of [[-244,16.85],[-242,26.07],[-253,41],[-388,-59],[-389,-74],[-376,-40]]){
 rect('#b29983',sidewalk,x+1.77,z,5.3,2.12,.072);
 rack(x,z)
}
flush()
rect('#bfa580',stone,-390,-103.6,11,24.6,5.4);
rect('#33556b',pane,-390,-116.05,10.7,.52,4.72);
for(let i=-4;i<=4;i++)rect(frame,iron,-390+i*1.22,-116.37,.08,.1,4.73);
flush()
