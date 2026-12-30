const [hv,hi]=headData(),head=new T.BufferGeometry();
head.setAttribute('position',new T.Float32BufferAttribute(hv,3));head.setIndex(hi);head.computeVertexNormals();
const neckY=1.522;

const onCampus=[],shadows=[];
const palettes=[['#1959a6','#314767','#f5e6c7'],['#b13e28','#473644','#ded2bc'],['#eca44a','#25304c','#9f4324'],['#63507d','#322944','#fcdbc3'],['#417658','#b68468','#502922'],['#e5cbab','#464b67','#b33624'],['#292b38','#597597','#f1ddbf'],['#c66345','#372d32','#b0784c'],['#638cb8','#28242e','#efdfc3']];
function student(i,route,sitting){
 const [jacket,pants,shoe]=palettes[i%palettes.length],flesh=['#d7956a','#834a37','#efb98f','#af6942','#edaa82','#71422d','#c3754b'][i%7],hair=['#271a19','#432920','#190f12','#6e3726','#3b1f1e','#28151b','#b97839'][i%7];
 const long=i%4===1||i%5===2;
 const joint=[];function mark(j){while(joint.length<positions.length/3)joint.push(sitting?0:j)}
 append(head,flesh,skin,0,neckY,0,.95+.016*(i%6),1,.99);
 ball('#5a2827',skin,0,1.565,.097,.019,.0045,.004);
 for(let s of [-1,1])ball(flesh,skin,s*.082,1.619,-.005,.013,.027,.019);
function face(c,x,y,z,w,h,d,rot){ball(c,skin,x,neckY+y,z,w,h,d,rot)}
tube(flesh,skin,[0,1.39,-.02],[0,1.57,0],.065,.057);
for(const i of [-1,1]){
 face('#edddbe',i*.032,.118,.065,.015,.011,.016);
 face('#422821',i*.032+.001,.118,.080,.0058,.0056,.0016);
 face('#160f15',i*.032+.001,.118,.081,.0033,.0039,.0014);
 face('#fff3de',i*.032-.001,.120,.082,.0011,.001,.0009);
 line(hair,skin,[[i*.015,1.654,.088],[i*.034,1.659,.084],[i*.054,1.652,.074]],.0038);
 line('#642d24',skin,[[0,1.568,.101],[i*.013,1.568,.098],[i*.021,1.571,.091]],.0016);
 face(hair,i*.077,.145,.014,.016,.045,.052);
 for(let j=0;j<5;j++)face(hair,i*(.02+j*.011),.175+j*.003,.083-j*.005,.013,.031,.015,[0,0,-.72]);
}
face(hair,0,.121,-.052,.086,.095,.068);

 face(hair,0,.198,-.006,.099,.067,.114);
 for(let k=-6;k<=6;k++){
 let sign=i%2?1:-1;
 face(hair,k*.013,.187+.013*Math.sin(k*.42+i),.082-.0012*k*k,.024,.037,.03,[.35,.2,.55*sign]);
 }
 if(long)for(let k=-4;k<=4;k++){
 let x=k*.019;
 tube(hair,skin,[x,1.686,-.07],[x*1.25,1.45+.031*Math.sin(k),-.124],.033,.016)
 }
 if(long)for(let j of [-1,1])face(hair,j*.073,.054,-.047,.043,.19,.084,[.22,0,-j*.09]);
 if(i%6===0){face('#c23d26',0,.215,0,.112,.081,.125);tube('#a33121',trim,[0,1.681,0],[0,1.738,0],.119,.12)}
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
 if(i%6===0)ball('#a33121',trim,0,1.706,.116,.103,.011,.077);
 if(long&&i%2)ball(hair,0===i?trim:skin,0,1.755,-.068,.081,.086,.081);
 const w=long?.185:.217;
 loft(jacket,fabric,[[0,.86,0,.18,.127],[0,.93,0,.194,.135],[0,1.04,0,w*.84,.114],[0,1.21,0,w,.144],[0,1.356,0,w*1.07,.118],[0,1.42,0,.102,.088]],.006);
 ball(jacket,fabric,0,1.417,-.019,.115,.047,.104);
 if(i%3){line('#302833',trim,[[0,.87,.137],[0,1.06,.13],[0,1.214,.147],[0,1.395,.105]],.004);
 ball(jacket,denim,0,1.353,-.1,.184,.108,.109)}
 if(i%4!==1){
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
 let start=new V(route[0],0,route[1]),end=new V(route[2],0,route[3]),len=start.distanceTo(end);
 const blob=new T.Mesh(new T.CircleGeometry(1,16),blobMat);blob.rotation.x=-pi/2;blob.scale.set(.37,.41,1);world.add(blob);
 onCampus.push({model,blob,start,end,len,speed:.98+rng()*.54,offset:rng()*len*2});
}
const blobMat=new T.ShaderMaterial({glslVersion:T.GLSL3,transparent:true,depthWrite:false,vertexShader:'out vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'in vec2 v;layout(location=0) out vec4 c;layout(location=1) out vec4 n;void main(){c=vec4(.019,.011,.024,.58*(1.-smoothstep(.01,.5,length(v-.5))));n=vec4(0.);}'});
let routes=[[-48,-26.5,26,-26.5],[29,-27.7,-38,-27.7],[-37,-28.68,24,-28.68],[-58,-25.7,25,-25.7],[-3.2,-36,-3.2,.2],[3.2,-34,3.2,17],[5,-32,5.2,11],[-6.3,-1,-6,-33],[6.89,35,6.5,-32],[-57,13,6,13],[5.2,15,-56,15],[13,27,43,27],[11.6,29,11.6,5],[32,8,13,8],[45,29,45,-16],[41,-5.7,29,-5.7],[-37,-27,-66,-27],[-57,-71,-57,9],[49,29,48,0],[1,-25,1,-36],[-12,-31.72,16.4,-31.72],[-60,13,-61,-26],[5.2,-19.7,23.5,-19.7],[-32,15,-7,15],[-46.8,14,-48,59]];
routes.push([-155,-26,-69,-26],[-69,-28,-145,-28],[-109,-27,-158,-27],[-51,-37,-51,-104],[-52,-103,-52,-46],[-101,-30,-101,-70],[-97,-110,-56,-110],[-52,-131,44,-130],[32,-97,32,-129],[-161,-69,-161,34],[-134,-109,-146,-110]);
routes.push([-161,-315,-161,-167],[-162,-213,-221,-213],[-207,-208,-207,-232],[-250,-32,-386,-32],[-377,-40,-377,-83],[-341,-54,-389,-54],[-245,-23,-245,66],[-160,-34,-243,-34],[-158,-139,-141,-139],[-240,68,-240,150],[-107,78.6,-107,145],[-105.7,184,-105.7,102],[-108.6,113,-108.6,203],[22,65,22,155],[-88,-240,-88,-251],[59,-149,59,-220],[-132,-241,-58,-241],[-51,-146,-51,-230]);
routes.push([-433,-33,-367,-33],[-398,-32,-426,-32],[-160,-348,-160,-372],[-183,-358,-183,-388],[-136,-294,-136,-266],[-234,-141,-172,-141],[-171,-203,-171,-149]);
routes.push([-244,211,-244,278],[-246,278,-246,245],[-236,273,-254,273],[-235,254.5,-110,254.5],[-113,285,-113,365],[-99,314,-71,314],[22,182,22,253],[32,148,22,148],[-240,136,-240,179],[-434,121,-434,251]);
routes.forEach((r,i)=>student(i,r,false));for(let i of [0,3,4,7,9,12,14,16,20,22,24])if(seats[i])student(32+i,seats[i],true);
const chats=[];
for(let [i,[x,z]] of [[-2,-17],[-90,-29],[-106,139],[-242,267],[-313,-25],[-155,-263],[57,-208],[-28,-26],[17,31],[-229,-32]].entries()){
 let pair=[];
 for(let side of [-1,1]){
 let a=x+.78*side;
 student(101+i*2+(side+1)/2,[a,z,a+1,z],false);
 let who=onCampus.at(-1);who.social=true;who.model.material.uniforms.walking.value=0;
 who.model.position.set(a,yAt(a,z)+.012,z);who.model.rotation.y=-side*1.32;
 who.blob.position.set(a,yAt(a,z)+.027,z);pair.push(who)
 }
 chats.push({x,z,pair,i})
}
function stroll(t){
 dialogue(t);
 for(let {model,blob,start,end,len,speed,offset,social} of onCampus){if(social)continue;
 let a=(offset+t*speed)%(2*len),f=a<len?a:2*len-a;
 model.position.lerpVectors(start,end,f/len);
 let {x,z}=model.position;
 model.visible=blob.visible=(eye.x-x)**2+(eye.z-z)**2<8100;if(!model.visible)continue;
 model.position.y=yAt(x,z)+.021;
 let flip=T.MathUtils.smoothstep(a,len-.36,len+.36)-T.MathUtils.smoothstep(a,len*2-.36,len*2)*.5+.5*(1-T.MathUtils.smoothstep(a,0,.36));
 model.rotation.y=Math.atan2(end.x-start.x,end.z-start.z)+flip*pi;
 model.material.uniforms.walking.value=.25+.75*T.MathUtils.smoothstep(Math.min(f,len-f),0,.46);
 model.material.uniforms.phase.value=t*speed*4.73+offset;
 blob.position.set(x,model.position.y+.014,z);
 }
}
