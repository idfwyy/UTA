// GLSL materials share the film brush maps. P is world space and Q is the paint's rest space.
const sun=new V(.39,.46,.83).normalize(),moon=new V(-.5,.78,-.45).normalize();
// Project simple articulated proxies into a second low-cost orthographic shadow layer.
const movingShadow=new T.WebGLRenderTarget(1536,1536,{depthBuffer:false,format:T.RGBAFormat});
bind('crowdShade',movingShadow.texture);
const crowdScene=new T.Scene(),crowdCam=new T.Camera();
const silhouettes=new T.InstancedMesh(new T.SphereGeometry(1,7,5),new T.ShaderMaterial({
 uniforms:{day:uniforms.day,center:{value:new T.Vector2()}},side:T.DoubleSide,depthTest:false,depthWrite:false,
 vertexShader:`uniform vec2 center;uniform float day;void main(){
 vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
 vec2 u=p.xz-mix(vec2(-.5,-.45)/.78,vec2(.39,.83)/.46,day)*p.y;
 gl_Position=vec4((u-center)/61.,0.,1.);
 }`,
 fragmentShader:'void main(){gl_FragColor=vec4(1.);}'
}),1050);
silhouettes.frustumCulled=false;crowdScene.add(silhouettes);
const proxy=new T.Object3D(),root=new T.Object3D(),mat4=new T.Matrix4();
function projectCrowd(){
 silhouettes.material.uniforms.center.value.set(camera.position.x,camera.position.z);
 let idx=0;
 function add(x,y,z,w,h,d,angle=0){
  proxy.position.set(x,y,z);proxy.rotation.x=angle;proxy.scale.set(w,h,d);proxy.updateMatrix();
  silhouettes.setMatrixAt(idx++,mat4.multiplyMatrices(root.matrix,proxy.matrix))
 }
 for(let {model} of onCampus){
  if(!model.visible)continue;
  const phi=model.material.uniforms.phase.value;
  root.position.set(model.position.x,0,model.position.z);root.rotation.y=model.rotation.y;root.scale.copy(model.scale);root.updateMatrix();
  add(0,1.62,0,.121,.167,.127);add(0,1.127,-.049,.256,.415,.211);
  for(let j of [-1,1]){
   let a=j*Math.sin(phi)*.49;
   add(.10*j,.91-.434*Math.cos(a),.434*Math.sin(a),.103,.482,.093,-a);
   add(.245*j,1.087,-.23*Math.sin(a),.088,.343,.093,a*.68)
  }
 }
 silhouettes.count=idx;silhouettes.instanceMatrix.needsUpdate=true;
 renderer.setRenderTarget(movingShadow);renderer.render(crowdScene,crowdCam)
}

const materials=[];
function makeMaterial(map=null,kind=0){
 const m=new T.ShaderMaterial({uniforms:{...uniforms,atlas:{value:map}},glslVersion:T.GLSL3,side:T.DoubleSide,
 defines:{KIND:kind},
 vertexShader:`
 in vec3 dye;in vec4 params;in vec3 finish;
 out vec3 P,Q,N,C;flat out vec4 A;flat out vec3 B;out vec2 tex;
 uniform float time;
 #if KIND==1
 in float joint;uniform float phase,seedTime,walking,talk,listen;
 #endif
 void main(){
 vec3 q=position,n=normal;
 #if KIND==1
 float side=sign(joint),j=abs(joint),t=phase;
 float T=time+seedTime;
 float stepAng=side*sin(t)*walking;
 float breath=sin(T*2.7);
 float vocal=talk*(.52+.28*sin(T*22.)+.2*sin(T*31.));
 float sway=.014*cos(t)*walking+.012*sin(T*1.6);
 if(j>2.5){
 float elbow=.18+.16*cos(t)*walking+(side>0.?1.:.39)*talk*(1.03+.29*sin(T*4.));
 mat2 arm=mat2(cos(elbow),-sin(elbow),sin(elbow),cos(elbow));
 float blend=1.-smoothstep(1.04,1.12,q.y);
 q.yz=mix(q.yz,arm*(q.yz-vec2(1.069,-.025))+vec2(1.069,-.025),blend);
 n.yz=mix(n.yz,arm*n.yz,blend);
 }
 if(joint==0.&&q.y>1.395){
 vec3 startQ=q,startN=n;
 float headWeight=finish.z==16.?1.:smoothstep(1.43,1.54,q.y);
 float blink=smoothstep(.961,.998,cos(T*1.73+.69*sin(T*1.17)));
 float eyes=(1.-smoothstep(.013,.024,abs(q.y-1.64)))*smoothstep(.049,.075,q.z);
 q.y=mix(q.y,1.638,blink*eyes*.96);
 q.y+=.004*talk*smoothstep(1.646,1.653,q.y)*(1.-smoothstep(1.658,1.679,q.y))*eyes;
 q.y-=.006*vocal*(1.-smoothstep(1.564,1.572,q.y))*smoothstep(.049,.09,q.z);
 q.y+=.004*listen*smoothstep(.01,.021,abs(q.x))*smoothstep(.086,.098,q.z)*(1.-smoothstep(.002,.012,abs(q.y-1.569)));
 float nod=.043*sin(T*2.2)+listen*.078*sin(T*6.4)+talk*.045*sin(T*4.);
 float turn=.071*sin(T*1.54)+.099*walking*sin(T*.56);
 mat2 yaw=mat2(cos(turn),sin(turn),-sin(turn),cos(turn)),tilt=mat2(cos(nod),sin(nod),-sin(nod),cos(nod));
 q.yz=tilt*(q.yz-vec2(1.51,0.))+vec2(1.51,0.);n.yz=tilt*n.yz;q.xz=yaw*q.xz;n.xz=yaw*n.xz;q=mix(startQ,q,headWeight);n=mix(startN,n,headWeight);
 }
 float wind=finish.z==16.?(.06+.93*(1.-smoothstep(1.43,1.76,position.y))):0.;
 q.x+=wind*(.008*sin(T*5.+q.y*25.)+.008*walking*cos(t-.6));
 q.z+=wind*.006*sin(T*4.+q.x*31.);
 
 if(j>.5){
 float y=j>2.5?1.36:.91;
 float theta=j>2.5?-.31*stepAng*(1.-smoothstep(1.26,1.39,q.y)):.36*stepAng*(1.-smoothstep(.76,.916,q.y));
 if(j>.5&&j<2.5){
 float bend=max(0.,cos(t)*side)*.82*walking*(1.-smoothstep(.405,.545,position.y));
 mat2 knee=mat2(cos(bend),sin(bend),-sin(bend),cos(bend));
 q.yz=knee*(q.yz-vec2(.48,0))+vec2(.48,0);n.yz=knee*n.yz;
 }
 mat2 r=mat2(cos(theta),-sin(theta),sin(theta),cos(theta));
 q.yz=r*(q.yz-vec2(y,0))+vec2(y,0); n.yz=r*n.yz;
 }
 q.y+=.004*breath*smoothstep(.93,1.4,q.y)-.048*pow(sin(t),2.)*walking;
 if(j>1.5&&j<2.5)q.y=max(.001,q.y);
 q.x+=sway*smoothstep(.16,1.1,q.y);
 float twist=.074*walking*sin(t)*smoothstep(.9,1.33,q.y);
 mat2 spine=mat2(cos(twist),sin(twist),-sin(twist),cos(twist));
 q.xz=spine*q.xz;n.xz=spine*n.xz;
 #elif KIND==0
 if(finish.z==10.||finish.z==17.)q.xz+=min(1.,q.y*.12)*vec2(.079,.043)*sin(time*1.6+q.x*.67+q.y*.79+q.z*.4);
 #elif KIND==2
 q.z+=uv.x*(.39*sin(uv.x*7.-time*3.5+uv.y)+.12*sin(uv.x*15.-time*5.));
 q.y+=uv.x*(.17*sin(uv.x*8.-time*3.5+uv.y)-.39);
 n.x-=.61*cos(uv.x*7.-time*3.5+uv.y)*uv.x;
 #endif
 P=(modelMatrix*vec4(q,1.)).xyz;Q=position;N=mat3(modelMatrix)*n;C=dye;A=params;B=finish;tex=uv;
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
 fragmentShader:common+`
 in vec3 P,Q,N,C;flat in vec4 A;flat in vec3 B;in vec2 tex;
 uniform highp sampler2D shadowTex; uniform sampler2D atlas,crowdShade;uniform mat4 shadowMatrix;
 float vis(vec3 p){
 vec3 s=(shadowMatrix*vec4(p,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(s.xy-.5),vec2(.499))))return 1.;
 // Bilinear depth comparisons with a continuous sub-texel offset.
 vec2 at=s.xy*3072.-.5,f=fract(at),base=(floor(at)+.5)/3072.;
 vec4 tap=step(vec4(s.z-.00021),vec4(
  texture(shadowTex,base).r,texture(shadowTex,base+vec2(1.,0.)/3072.).r,
  texture(shadowTex,base+vec2(0.,1.)/3072.).r,texture(shadowTex,base+1./3072.).r));
 return mix(mix(tap.x,tap.y,f.x),mix(tap.z,tap.w,f.x),f.y);
 }
 float seams(vec2 uv,float size){
 vec2 f=abs(fract(uv+.5)-.5),aa=max(fwidth(uv),vec2(.0001));
 vec2 e=1.-smoothstep(vec2(size)-aa*.4,vec2(size)+aa*.6,f);
 return max(e.x*(1.-smoothstep(.18,.69,aa.x)),e.y*(1.-smoothstep(.18,.69,aa.y)));
 }
 void main(){
 vec3 n=normalize(N),rd=normalize(P-cameraPosition);
 if(dot(n,rd)>0.)n=-n;
 vec3 p=Q*A.z,w=n*n;w*=w;w/=dot(w,vec3(1.));
 float b=paint*(dot(w,vec3(texture(br0,p.zy).r,texture(br0,p.xz+vec2(.37,0)).r,texture(br0,p.xy+vec2(.71,.13)).r))-.5);
 float g=paint*(texture(br1,(p.xy+p.z*vec2(.7,.4))*1.9).r-.5);
 float dist=distance(P,cameraPosition),soft=A.w,mode=B.z;
 vec3 col=C; float ao=1.;
 if(mode==10.){
    float clusters=noise((P.xy+vec2(P.z*.83,P.z*-.58))*4.4);
    float leaves=noise((P.xz+vec2(P.y*.86,P.y)) * 13.);
    float fine=noise((P.xz+P.y*vec2(.74,-.41))*37.)*.58+noise((P.xy+P.z*vec2(.17,.8))*24.)*.42;
 clusters=clusters*.64+.36*noise(P.yz*5.4+P.x*.8);
 leaves=leaves*.6+.4*noise(P.xy*16.+P.z*.56);
 float density=clusters*.46+leaves*.33+fine*.21;
 col*=.32+.84*fine;
 
    if(density<.49-.164*abs(dot(n,rd)))discard;
    col*=.82+.41*smoothstep(.42,.6,density);
    n=normalize(n+vec3(b*.59,clusters*.96-.29,leaves-.5));
 }
 #if KIND==2 || KIND==3
 vec4 inkMap=texture(atlas,tex);
 if(inkMap.a<.43)discard;
 col=pow(inkMap.rgb,vec3(2.2));
 #endif
 if(mode==1.){
 vec2 cell=P.xz*vec2(2.65,5.3);cell.x+=mod(floor(cell.y),2.)*.5;
 col*=.85+.25*hash(floor(cell))-.24*seams(cell,.034);
 col*=.94+.12*noise(P.xz*63.)-.06*seams(cell,.087);
 col*=.92+.20*noise(P.xz*.65)+.065*noise(P.xz*15.);
 }else if(mode==2.){
 vec2 uv=vec2(dot(P.xz,abs(n.zx)),P.y)*vec2(3.6,10.);
 uv.x+=.5*mod(floor(uv.y),2.);
 col*=mix(.76+.42*hash(floor(uv)),1.,smoothstep(7.,40.,dist));
 col=mix(col,vec3(.47,.34,.24),seams(uv,.058)*.56*(1.-smoothstep(12.,34.,dist)));
 ao=.72+.28*smoothstep(.0,1.8,P.y);
 }else if(mode==3.){
 col*=.72+.46*noise(P.xz*.52+b*.2)+.26*noise(P.xz*12.);
 }else if(mode==4.){
 col*=.93+.13*hash(floor(P.xz/1.78))-.32*seams(P.xz/1.78,.006);
  col*=.90+.13*noise(P.xz*vec2(9.,100.))+.07*noise(P.xz*69.)-.075*seams(P.xz/1.78,.022);
 }else if(mode==11.){
 col*=.62+.39*noise(P.xz*.5)+.19*noise(P.xz*6.)+.39*(hash(floor(P.xz*95.))-.5)*(1.-smoothstep(3.,18.,dist));
 col*=.83+.17*smoothstep(.0,.34,abs(sin(P.x*.89+noise(P.xz*.2))));
 }else if(mode==6.){
 col*=.88+.21*noise(P.xz*vec2(.69,17.))-.40*seams(P.xz*vec2(.28,6.1),.026);
 }
 col*=max(.28,(1.+B.y*b)*(1.+B.y*.60*g));
 vec3 L=normalize(mix(vec3(-.5,.78,-.45),vec3(.39,.46,.83),day));
 vec3 key=mix(vec3(.42,.66,1.)*.91,vec3(1.47,.832,.45),day);
 vec3 fill=mix(vec3(.133,.19,.285),vec3(.198,.221,.322),day);
 vec3 amb=mix(vec3(.036,.058,.103),mix(vec3(.108,.079,.139),vec3(.28,.33,.494),n.y*.5+.5),day);
 float v=vis(P+n*.062),wl=dot(n,L);
 #if KIND==0
 if(P.y<1.07&&n.y>.61){
  vec2 uv=(P.xz-cameraPosition.xz)/122.+.5;
  float person=texture(crowdShade,uv).r*(1.-smoothstep(.43,.496,max(abs(uv.x-.5),abs(uv.y-.5))));
  v*=1.-person*.86;
 }
 #endif
 float l=min(wl*1.05+b*A.y,(v-.5)*2.6+b*.64);
 float m=max(wl,0.)*v*.87;
 float l2=dot(n,normalize(vec3(-.61,.64,-.54)))*.92+.06+b*A.y;
 vec3 lit=amb*ao+key*m+fill*max(l2,0.)*.56;
 vec3 o=lit*col;
 float rim=smoothstep(.42,.80,1.+dot(n,rd)+b*.18)*smoothstep(-.15,.45,dot(n,normalize(L+vec3(0,.25,0))));
 o+=(col*.75+.10)*key*rim*.23*B.x*(.3+.70*v);
 if(mode==2.||mode==4.||mode==1.){
 vec2 tc=vec2(P.x+P.z,P.y+P.z*.517);
 float grain=noise(tc*71.);
 if(mode==2.)o*=.73+.27*smoothstep(.0,.54,fract((P.y-1.55)/4.13));
 if(mode==1.||mode==4.){
 float sheen=pow(1.-abs(dot(rd,n)),4.)*noise(P.xz*.54);
 o+=mix(vec3(.013,.027,.059),vec3(.13,.081,.072),day)*sheen*(.32+.68*v);
 }
 o*=.91+.18*grain;
 o*=.94+.10*noise(tc*.86);
 }
 if(mode==14.||mode==15.){
 vec3 r=reflect(rd,n);
 vec3 env=mix(vec3(.024,.021,.035),mix(vec3(.91,.379,.222),vec3(.09,.113,.224),smoothstep(.0,.66,r.y)),smoothstep(-.04,.10,r.y));
 float f=pow(1.+dot(rd,n),4.);
 o=mix(o,env*(.18+.8*day),mode==14.?.145+.6*f:.49+.46*f);
 o+=key*pow(max(dot(r,L),0.),112.)*v;
 }
 if(mode==5.||mode==12.){
 vec3 r=reflect(rd,n);float cloud=noise(r.xz*5.+r.y*7.+b*.21);
 vec3 env=mix(vec3(.048,.063,.092),mix(vec3(.57,.249,.179),vec3(.079,.112,.199),smoothstep(.0,.43,r.y)),smoothstep(-.04,.18,r.y+.10*cloud));
 float trees=.045+.12*noise(r.xz*17.+P.xz*.07)+.038*noise(r.xz*91.);
 env=mix(env*.22+vec3(.012,.015,.023),env,smoothstep(trees-.015,trees+.015,r.y));
 float winLight=step(.69,hash(floor(vec2(P.x+P.z,P.y)/vec2(2.,4.))));
 if(P.y<4.6&&abs(P.z+41.)<.9){
  env=mix(env,vec3(.008,.027,.043),.51);
  winLight*=.34;
 }
 o=o*.09+env*(.24+.65*day)*(.58+.26*cloud+b*.39);
 o+=vec3(.86,.38,.106)*(.08+.57*(1.-day))*winLight*(.8+.36*b);
 if(P.y<4.15&&((abs(P.x+178.6)<1.45&&abs(P.z+70.)<4.)||(abs(P.z+88.)<1.65&&abs(P.x+246.)<3.4)))o=o*.105+vec3(.002,.006,.011);
 if(mode==5.&&abs(n.y)<.2){
 vec2 bay=vec2((P.x+P.z)/1.65,P.y/4.12);
 float phase=hash(floor(bay)),slat=step(.88,fract(P.y*8.));
 o=mix(o,vec3(.017,.061,.098)*(.45+.66*day),.13+.27*phase);
 o*=.89+.18*phase;
 if(phase>.63&&fract(bay.y)>.58+.17*phase)o+=vec3(.095,.075,.052)*(.35+day*.42)*(1.-.55*slat);
 }
 if(mode==12.){
  float fin=hash(floor(vec2((P.x+P.z)/1.48,P.y/4.12)));
  vec3 sky=mix(vec3(.023,.063,.102),vec3(.127,.34,.49),smoothstep(-.15,.36,r.y+.11*cloud));
  o=o*.32+sky*(.19+.79*day)*(.64+.26*fin+.25*cloud+.22*b);
  if(day>.5&&P.z>278.&&P.z<293.&&P.x< -189.&&P.x> -300.){
   vec3 reflection=mix(vec3(.021,.067,.094),vec3(.021,.147,.338),smoothstep(.045,.36,r.y));
   reflection*=.75+.28*cloud+.1*fin;
   reflection+=vec3(.142,.128,.102)*smoothstep(.66,.88,cloud)*smoothstep(.1,.38,r.y);
   o=mix(o,reflection,.84);
  }
  o+=vec3(.67,.46,.24)*(.44-.36*day)*winLight;
 }
 }else if(mode==13.)o=o*.47+col*vec3(.44,.5,.55)*(.26+.75*day)*(.79+.18*v+.13*b);
 else if(mode==7.)o=col*(3.3-day*1.38);
 else if(mode==8.){
 float ripple=noise(P.xz*vec2(9.,18.)+vec2(.46,-1.13)*time+.48*sin(P.z*9.+time));
 if(abs(P.x+107.)<5.2&&abs(P.z-74.)<4.){
 float swell=noise(P.xz*4.+vec2(time*.63,time*.9));
 vec2 rel=P.xz-vec2(-107.,74.83);
 bool rear=rel.y>0.;
 float reach=rear?length(rel*vec2(1.,1.61))-2.40:length(rel)-2.63;
 float impact=min(abs(reach),abs(rel.y-(rear?.75:-.86)));
 float froth=(1.-smoothstep(.02,.26,impact))*(.38+.63*ripple);
 swell+=.19*sin(37.*impact-5.2*time+1.1*swell)*exp(-1.4*impact);
 swell=clamp(swell,0.,1.);
 o=mix(vec3(.002,.077,.32),vec3(.013,.38,.67),swell*.69+.12*ripple)+vec3(.25,.51,.55)*froth;
 o*=.58+.49*day;
 }else o=mix(o,vec3(.036,.23,.27),.38);
 o+=vec3(1.,.64,.31)*pow(ripple,13.)*.37;
 }else if(mode==18.){
 vec2 rel=P.xz-vec2(-107.,74.83);
 float u=abs(n.x)>.001?atan(rel.x,-rel.y)*2.36:rel.x;
 float level=P.y*13.;
 float row=floor(level);
 vec2 cell=vec2(u*3.63+mod(row,2.)*.5,level);
 float mortar=seams(cell,.056);
 float slip=sqrt(max(.006,2.67-P.y));
 float sheet=noise(vec2(u*27.,slip*6.-time*3.3));
 float fine=noise(vec2(u*66.,P.y*17.+time*7.5));
 float streak=smoothstep(.455,.83,sheet*.61+fine*.39);
 float wet=smoothstep(.52,.85,noise(vec2(u*9.,P.y*.89+time*.24)));
 o*=.66+.39*hash(floor(cell));
 o=mix(o,vec3(.007,.120,.198),.115+.28*wet);
 o+=vec3(.21,.20,.155)*mortar*.68+vec3(.37,.64,.78)*streak*(.38+wet);
 o*=.52+.48*day;
 }else if(mode==20.||mode==21.){
 vec2 rel=P.xz-vec2(-107.,74.83);
 float a=atan(rel.x,rel.y),radius=length(rel);
 float streak=noise(vec2(a*34.,P.y*4.1+time*3.6));
 float crest=noise(vec2(a*13.,radius*10.-time*5.));
 if(mode==21.){
  o=o*.57+vec3(.022,.09,.115)*(.44+streak)+vec3(.42,.62,.71)*smoothstep(.68,.91,streak);
 }else{
  o=mix(vec3(.006,.125,.20),vec3(.09,.41,.51),crest);
  o+=vec3(.31,.55,.59)*pow(crest,5.);
 }
 o*=.48+.52*day;
 }else if(mode==19.){
 o=vec3(.23,.59,.69)*(.44+.59*day)*(.8+.34*sin(time*7.+P.x*24.));
 }else if(mode==9.)o=col*(.18+.12*day);
 else if(mode==10.||mode==17.)o+=col*key*(.08+.33*max(0.,-wl))*v;
 #if KIND==1
 o*=.97;
 if(mode==16.){
 float lines=sin(Q.x*1160.+Q.z*467.+Q.y*37.);o=mix(o,col*(.31+.21*v),.53);
 o*=.86+.18*lines;
 o+=vec3(.092,.069,.059)*pow(max(0.,dot(reflect(rd,n),L)),9.)*v;
 }else if(A.x<.60){
 float lip=(1.-smoothstep(.82,1.12,length((Q.xy-vec2(0.,1.568))*vec2(43.,115.))))*smoothstep(.079,.09,Q.z);
 o*=mix(vec3(1.),vec3(.94,.49,.56),lip);
 float occlusion=1.-.42*smoothstep(.01,.085,-Q.z);
 o*=occlusion;
 o+=vec3(.055,.019,.011)*max(0.,.42-wl)*col;
 o+=vec3(.069,.046,.031)*pow(max(0.,dot(reflect(rd,n),L)),19.)*v;
 }else{
 float weave=mix(hash(floor((Q.xy+Q.z*vec2(.6,.88))*640.)),.5,smoothstep(.45,1.9,dist));
 o*=.89+.14*weave;
 o+=vec3(.024,.023,.025)*pow(1.+dot(rd,n),3.);
 }
 #endif
 float mistAmt=1.-exp(-mix(.010,.00132,day)*max(0.,dist-mix(11.,40.,day)));
 vec3 fogTint=mix(vec3(.017,.072,.112),vec3(.066,.107,.152),day);
 o=mix(o,fogTint+pow(max(dot(rd,md()),0.),5.)*haze()*mix(.47,.046,day),mistAmt);
 beauty=vec4(o,1.);shape=vec4(n*.5+.5,A.x);
 }`});
 materials.push(m);return m
}
const surface=makeMaterial();
const fabric=[.92,.38,1.9,.06,.70,.39,0],denim=[.9,.36,2.4,.06,.6,.33,0],skin=[.56,.26,1.7,.08,.62,.21,0],trim=[.65,.26,2.6,.05,.48,.26,0];
const blueGlass=[.39,.23,.28,.13,.15,.33,12],silver=[.48,.24,.49,.11,.31,.36,13];
const stone=[.52,.29,.19,.14,.16,.42,0],brick=[.44,.31,.23,.13,.16,.41,2],paver=[0,.34,.27,.22,0,.59,1],iron=[.72,.26,.82,.19,.52,.36,0],wood=[.48,.42,.44,.14,.4,.49,6],grass=[.05,.49,.26,.24,.24,.74,3],pane=[.39,.2,.25,.13,.12,.33,5],sidewalk=[.04,.38,.29,.19,.08,.54,4],lit=[.14,.1,.86,.1,.1,.27,7],water=[.13,.49,.7,.1,.3,.46,8],shade=[0,0,.2,.4,0,0,9],leaf=[.12,.64,.45,.18,.2,.89,10];
