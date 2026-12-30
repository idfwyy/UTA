const fitted={};
for(const [name,[vertices,faces]] of Object.entries(TAILOR_DATA)){
 let g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(faces);g.computeVertexNormals();fitted[name]=g
}
const locks=[.14,.08,.5,.2,.16,.08,16];
const [hv,hi]=headData(),head=new T.BufferGeometry();
head.setAttribute('position',new T.Float32BufferAttribute(hv,3));head.setIndex(hi);head.computeVertexNormals();
const neckY=1.522;

const onCampus=[],shadows=[];
const palettes=[['#1959a6','#314767','#f5e6c7'],['#b13e28','#473644','#ded2bc'],['#a36939','#25304c','#9f4324'],['#3c4856','#322944','#fcdbc3'],['#417658','#b68468','#502922'],['#e5cbab','#464b67','#b33624'],['#292b38','#597597','#f1ddbf'],['#c66345','#372d32','#b0784c'],['#638cb8','#28242e','#efdfc3']];
// Avoid shading tiny facial, finger and hair meshes at a distance. Keep the
// same rig, wardrobe palette and animation phase through the transition.
function distantStudent(jacket,pants,shoe,flesh,hair,w,long,bag){
 const joints=[];
 function bone(j){while(joints.length<positions.length/3)joints.push(j)}
 ball(flesh,skin,0,1.63,0,.09,.134,.102);
 ball(hair,skin,0,1.712,-.022,.103,.082,.114);
 if(long)ball(hair,skin,0,1.588,-.068,.103,.166,.077);
 tube(flesh,skin,[0,1.36,0],[0,1.565,0],.068,.047);
 loft(jacket,fabric,[[0,.86,0,.184,.123],[0,1.,0,w*.93,.139],[0,1.32,0,w*1.1,.141],[0,1.42,0,.11,.093]]);
 if(bag)ball('#393742',denim,0,1.15,-.17,.193,.244,.12);
 bone(0);
 for(let j of [-1,1]){
 let x=.096*j;
 tube(pants,denim,[x,.907,0],[x,.46,0],.106,.078);bone(j);
 tube(pants,denim,[x,.484,0],[x,.11,-.012],.078,.066);
 ball(shoe,trim,x,.076,.05,.071,.073,.148);bone(2*j);
 let a=[w*j,1.334,0],b=[j*(w+.052),1.068,-.023],c=[j*(w+.043),.822,.038];
 ball(jacket,fabric,...a,.081,.073,.082);
 tube(jacket,fabric,a,b,.086,.077);tube(jacket,fabric,b,c,.078,.051);
 ball(flesh,skin,c[0],.77,.051,.038,.09,.043);bone(3*j)
 }
 let g=take();g.setAttribute('joint',new T.Float32BufferAttribute(joints,1));return g
}
function student(i,route,sitting){
 const [jacket,pants,shoe]=palettes[i%palettes.length],flesh=['#d7956a','#834a37','#efb98f','#af6942','#edaa82','#71422d','#c3754b'][i%7],hair=['#271a19','#432920','#190f12','#392825','#3b1f1e','#28151b','#61412e'][i%7];
 const long=i%4===1||i%5===2&&i%2===1;
 const joint=[];function mark(j){while(joint.length<positions.length/3)joint.push(sitting?0:j)}
 append(head,flesh,skin,0,neckY,0,.95+.016*(i%6),1,.99);

 for(let s of [-1,1])ball(flesh,skin,s*.082,1.619,-.005,.013,.027,.019);
function face(c,x,y,z,w,h,d,rot){ball(c,skin,x,neckY+y,z,w,h,d,rot)}
tube(flesh,skin,[0,1.39,-.02],[0,1.57,0],.059,.047);
for(const i of [-1,1]){
 face('#edddbe',i*.032,.118,.065,.015,.011,.016);
 face('#422821',i*.032+.001,.118,.080,.0058,.0056,.0016);
 face('#160f15',i*.032+.001,.118,.081,.0033,.0039,.0014);
 face('#fff3de',i*.032-.001,.120,.082,.0011,.001,.0009);
 line(hair,skin,[[i*.015,1.654,.088],[i*.034,1.659,.084],[i*.054,1.652,.074]],.0038);

 face(hair,i*.077,.145,.014,.016,.045,.052);
}
 // Tapered swept hair sections around the crown.
 ball(hair,locks,0,1.684,-.026,.095,.107,.107);
 ball(hair,locks,0,1.707,-.003,.099,.081,.107);
 const strands=i>=101?54:24;for(let j=0;j<(i%6===0?0:strands);j++){
 let a=j*tau/strands,dx=Math.sin(a),dz=Math.cos(a),back=1-Math.max(0,dz),length=.065+back*(long?.27:.084)+.006*Math.sin(j*1.57);
 let path=[];
 for(let k=0;k<6;k++){
 let t=k/5,spread=Math.sin(Math.min(1,t*1.72)*1.57),turn=(i%2?-1:1)*(.029*(1-t)+.011*Math.sin(t*4));
 path.push(new V(.09*spread*dx+turn,1.78-length*t*t-.004*Math.sin(a*4+t),-.012+.105*dz*spread-.022*back*t))
 }
 let curve=new T.CatmullRomCurve3(path);curve.arcLengthDivisions=20;const strand=new T.TubeGeometry(curve,7,.0125,5);
 const ap=strand.attributes.position;
 for(let k=0;k<ap.count;k++){
 let t=Math.floor(k/6)/7,p=curve.getPointAt(t);
 if(t>.68){let q=new V().fromBufferAttribute(ap,k).lerp(p,(t-.68)*2.98);ap.setXYZ(k,q.x,q.y,q.z)}
 }
 append(strand,new T.Color(hair).multiplyScalar(.71+.11*Math.sin(j*13)+.08*dz),locks)
 }
 if(long)for(let s of [-1,1])ball(hair,locks,s*.072,1.587,-.055,.039,.15,.071,[.15,0,0]);
 if(i%6===0){
 ball('#262931',fabric,0,1.737,-.001,.116,.078,.133);
 tube('#292b33',trim,[0,1.696,0],[0,1.727,0],.119,.115);
 ball('#20212a',trim,0,1.702,.122,.094,.01,.079)
 }
 if(i%3===1){
 for(let s of [-1,1]){
 let pts=[];for(let j=0;j<=12;j++)pts.push([s*.035+.029*Math.cos(j*pi/6),1.64+.023*Math.sin(j*pi/6),.09-.005*s*Math.cos(j*pi/6)]);
 line('#342534',trim,pts,.0025);tube(black,trim,[s*.062,1.646,.086],[s*.085,1.642,.006],.002)
 }tube(black,trim,[-.009,1.644,.093],[.009,1.644,.093],.003)}
 if(i%5===3){
 let wool=i%2?'#cf713d':'#e0b750';
 ball(wool,fabric,0,1.44,0,.142,.066,.134);
 line(wool,fabric,[[.095,1.46,.055],[.06,1.39,.113],[.062,1.24,.153],[.096,1.08,.145]],.041)
 }

 if(long&&i%2)ball(hair,0===i?trim:skin,0,1.733,-.096,.073,.064,.069);
 const w=long?.184:.203,scaleX=w/.203;
 append(fitted.sweater,jacket,fabric,0,0,0,scaleX,1,1);
 if(i%3===0){
 loft(jacket,denim,[[0,.914,.095,.132,.049],[0,.952,.099,.143,.061],[0,1.073,.089,.079,.049]],.002);
 for(let j of [-1,1])line('#c7bdac',trim,[[j*.043,1.42,.081],[j*.066,1.299,.146],[j*.057,1.19,.152]],.0033);
 
 }
 if(i%3===1){line('#302833',trim,[[0,.87,.14],[0,.94,.155],[0,1.05,.137],[0,1.137,.135],[0,1.214,.151],[0,1.296,.143],[0,1.395,.105]],.004);
 ball(jacket,denim,0,1.353,-.1,.184,.108,.109)}
 if(i%4!==1&&i%3!==0){
 let bag=i%3?'#303643':'#aa6940';
 ball(bag,denim,0,1.136,-.174,.195,.25,.105);
 ball('#664d47',denim,0,1.047,-.233,.149,.119,.053);
 for(let side of [-1,1])line(bag,denim,[[side*.154,1.027,-.173],[side*.157,1.169,.087],[side*.134,1.356,.10],[side*.14,1.411,-.037],[side*.128,1.231,-.2]],.025)
 }
 for(let j of [-1,1])if(i%3===1)line('#dec694',trim,[[j*.055,1.4,.087],[j*.068,1.275,.143],[j*.068,1.189,.147]],.0038);
 ball(pants,denim,0,.889,0,.19,.097,.124);
 mark(0);
 for(let j of [-1,1]){
 let x=j*.096,ky=sitting?.93:.48,kz=sitting?.4:0;
 let top=[x,.9,0],knee=[x,ky,kz],foot=[x,ky-.37,kz-.012];
 if(!sitting){
 append(fitted.jeans,pants,denim,x,0,0,long?.91:1,1,1);
 mark(j);
 append(fitted.shoe,shoe,trim,x,0,0);
 append(fitted.sole,'#b6b4aa',trim,x,0,0);
 for(let h=0;h<4;h++)box('#dbd8ca',trim,x,.128-h*.006,.043+h*.017,.072,.004,.006,.09*j);
 mark(2*j);
 append(fitted.sleeve,jacket,fabric,0,0,0,j*scaleX,1,1);
 append(fitted.hand,flesh,skin,j*.247*scaleX,.819,.048,j*.88,.91,.88);
 mark(j*3);
 continue
 }
 if(sitting)tube(pants,denim,top,knee,.101,.077);else loft(pants,denim,[[x,.46,0,.073,.076],[x,.52,.007,.08,.082],[x,.68,-.011,.092,.105],[x,.808,0,.10,.113],[x,.895,0,.092,.107]],.004);ball(pants,denim,...knee,.078,.08,.079);mark(j);
 if(sitting)tube(pants,denim,knee,foot,.076,.059);else loft(pants,denim,[[x,.096,-.012,.064,.067],[x,.14,-.009,.069,.072],[x,.22,-.017,.06,.068],[x,.34,-.018,.073,.085],[x,.48,0,.075,.074]],.004);ball(shoe,trim,x,ky-.401,kz+.046,.071,.068,.142);
 ball('#ded2bb',trim,x,ky-.446,kz+.051,.074,.026,.143);mark(2*j);
 let a=[j*w*.93,1.332,0],b=[j*(w+.061),1.069,sitting?.137:-.025],c=[j*(w+.045),sitting?.99:.815,sitting?.379:.092];
 ball(jacket,fabric,...a,.09,.087,.088);tube(jacket,fabric,a,b,.089,.073);ball(jacket,fabric,...b,.073,.076,.074);tube(jacket,fabric,b,c,.073,.05);ball(flesh,skin,c[0],c[1]-.045,c[2]+.02,.031,.06,.041);
 for(let k=0;k<4;k++)tube(flesh,skin,[c[0],c[1]-.075,c[2]-.009+.018*k],[c[0]-.014*j,c[1]-.134+.007*Math.abs(k-2),c[2]+k*.018],.011,.008);
 ball(flesh,skin,c[0]-.018*j,c[1]-.046,c[2]+.062,.013,.037,.014,[-.4,0,0]);mark(j*3)
 }
 let g=take();g.setAttribute('joint',new T.Float32BufferAttribute(joint,1));let mat=makeMaterial(null,1);Object.assign(mat.uniforms,{phase:{value:0},seedTime:{value:i*1.277},walking:{value:sitting?0:1},talk:{value:0},listen:{value:0}});
 let model=new T.Mesh(g,mat);model.scale.setScalar(.905+rng()*.158);world.add(model);
 if(sitting){let [x,z,r,y]=route;model.position.set(x,y+.48-.81*model.scale.x,z);model.rotation.y=r;return}
 model.userData.near=g;
 model.userData.far=distantStudent(jacket,pants,shoe,flesh,hair,w,long,i%4!==1&&i%3!==0);
 let start=new V(route[0],0,route[1]),end=new V(route[2],0,route[3]),len=start.distanceTo(end);
 const blob=new T.Mesh(new T.CircleGeometry(1,16),blobMat);blob.rotation.x=-pi/2;blob.scale.set(.37,.41,1);world.add(blob);
 onCampus.push({model,blob,start,end,len,speed:.98+rng()*.54,offset:rng()*len*2});
}
const blobMat=new T.ShaderMaterial({glslVersion:T.GLSL3,transparent:true,depthWrite:false,vertexShader:'out vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'in vec2 v;layout(location=0) out vec4 c;layout(location=1) out vec4 n;void main(){c=vec4(.019,.011,.024,.58*(1.-smoothstep(.01,.5,length(v-.5))));n=vec4(0.);}'});
let routes=[[-48,-26.5,26,-26.5],[28.9,-27.3,-37.83,-27.3],[-37,-28.68,24,-28.68],[-58,-25.7,25,-25.7],[-3.2,-36,-3.2,.2],[3.2,-34,3.2,17],[5,-32,5.2,11],[-6.3,-1,-6,-33],[6.89,35,6.5,-32],[-57,13,6,13],[5.1,14.2,-55.88,14.2],[13,27,43,27],[12.8,28.9,12.8,5.18],[32,8,13,8],[45,29,45,-16],[41,-5.7,29,-5.7],[-37,-27,-66,-27],[-57,-71,-57,9],[47.8,28.94,46.81,0.18],[1,-25,1,-36],[-12,-31.72,16.4,-31.72],[-58.8,12.87,-59.79,-25.79],[5.2,-19.7,23.5,-19.7],[-31.9,13.63,-7.26,13.63],[-46.8,14,-48,59]];
routes.push([-155,-26,-69,-26],[-69,-28,-145,-28],[-109,-27,-158,-27],[-51,-37,-51,-104],[-52,-103,-52,-46],[-101,-30,-101,-70],[-97,-110,-56,-110],[-52,-131,44,-130],[32,-97,32,-129],[-161,-69,-161,34],[-134.23,-107.41,-145.95,-108.39]);
routes.push([-161,-315,-161,-167],[-162,-213,-221,-213],[-207,-208,-207,-232],[-250,-32,-386,-32],[-377,-40,-377,-83],[-341,-54,-389,-54],[-245,-23,-245,66],[-160,-34,-243,-34],[-158,-139,-141,-139],[-240,68,-240,150],[-107,78.6,-107,145],[-105.7,184,-105.7,102],[-108.6,113,-108.6,188],[-113,221,-113,246],[22,65,22,155],[-88,-240,-88,-251],[59,-149,59,-220],[-132,-241,-62,-241],[-51,-146,-51,-230]);
routes.push([-433,-33,-367,-33],[-398,-32,-426,-32],[-160,-348,-160,-372],[-183,-358,-183,-388],[-136,-294,-136,-266],[-234,-141,-172,-141],[-171.8,-202.9,-171.8,-149.28]);
routes.push([-244,211,-244,278],[-246,278,-246,245],[-236,273,-254,273],[-235,254.5,-110,254.5],[-113,285,-113,365],[-99,314,-71,314],[22,182,22,253],[32,148,22,148],[-240,136,-240,179],[-434,121,-434,251]);
routes.forEach((r,i)=>student(i,r,false));for(let i of [0,3,4,7,9,12,14,16,20,22,24])if(seats[i])student(32+i,seats[i],true);
const chats=[];
for(let [i,[x,z]] of [[-2,-17],[-90,-29],[-106,139],[-242,267],[-313,-25],[-155,-263],[57,-208],[-28,-26],[17,31],[-229,-32]].entries()){
 let pair=[];
 for(let side of [-1,1]){
 let a=x+.78*side;
 student(113+i*2+(side+1)/2,[a,z,a+1,z],false);
 let who=onCampus.at(-1);who.social=true;if(i===0)who.model.scale.setScalar(side<0?.974:1.01);who.model.material.uniforms.walking.value=0;
 who.model.position.set(a,yAt(a,z)+.012,z);who.model.rotation.y=-side*1.32;
 who.blob.position.set(a,yAt(a,z)+.027,z);pair.push(who)
 }
 chats.push({x,z,pair,i})
}
function setDetail(model,d2){
 let {near,far}=model.userData;
 if(d2>30*30)model.geometry=far;
 else if(d2<26*26)model.geometry=near
}
function stroll(t){
 dialogue(t);
 for(let {model,blob,start,end,len,speed,offset,social} of onCampus){if(social)continue;
 let a=(offset+t*speed)%(2*len),f=a<len?a:2*len-a;
 model.position.lerpVectors(start,end,f/len);
 let {x,z}=model.position;
 let d=(eye.x-x)**2+(eye.z-z)**2;
 model.visible=blob.visible=d<8100;if(!model.visible)continue;
 setDetail(model,d);
 // Average the grade over a stride, keeping both feet close to a stair tread.
 let ax=(end.x-start.x)*.17/len,az=(end.z-start.z)*.17/len;
 model.position.y=.014+.48*yAt(x,z)+.26*(yAt(x+ax,z+az)+yAt(x-ax,z-az));
 let flip=T.MathUtils.smoothstep(a,len-.36,len+.36)-T.MathUtils.smoothstep(a,len*2-.36,len*2)*.5+.5*(1-T.MathUtils.smoothstep(a,0,.36));
 model.rotation.y=Math.atan2(end.x-start.x,end.z-start.z)+flip*pi;
 model.material.uniforms.walking.value=.25+.75*T.MathUtils.smoothstep(Math.min(f,len-f),0,.46);
 model.material.uniforms.phase.value=(t*speed+offset)*4.55;
 blob.position.set(x,model.position.y+.014,z);
 }
}
