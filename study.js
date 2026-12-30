// All assets are embedded at the end. RGB calculations stay linear until the grade.
const renderer=new T.WebGLRenderer({antialias:false,powerPreference:'high-performance'});
const canvas=renderer.domElement;
document.body.prepend(canvas);
const V=T.Vector3,world=new T.Scene(),camera=new T.PerspectiveCamera(41,1,.06,95);
const uniforms={},bind=(k,v)=>(uniforms[k]={value:v});
bind('day',0);bind('time',0);bind('ink',0);bind('paint',.075);bind('pixel',new T.Vector2());
bind('lamp',new V(.59,1.036,.34));bind('shadowMatrix',new T.Matrix4());
let data=atob(brushBytes());
for(let j=0;j<2;j++){
 let a=new Uint8Array(1048576);
 for(let i=0;i<a.length;i++)a[i]=data.charCodeAt(i+j*a.length);
 const tex=new T.DataTexture(a,1024,1024,T.RedFormat);
 tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true;tex.minFilter=T.LinearMipmapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true;
 bind('br'+j,tex);
}
data=null;
const hdr=renderer.extensions.has('EXT_color_buffer_float');
const buffer=new T.WebGLRenderTarget(2,2,{count:2,depthTexture:new T.DepthTexture(2,2,T.UnsignedIntType),minFilter:T.NearestFilter,magFilter:T.NearestFilter});
if(hdr)buffer.textures[0].type=T.HalfFloatType;
const shadow=new T.WebGLRenderTarget(1024,1024,{depthTexture:new T.DepthTexture(1024,1024,T.UnsignedIntType)});
shadow.depthTexture.minFilter=shadow.depthTexture.magFilter=T.NearestFilter;
const lightCam=new T.OrthographicCamera(-2.65,2.65,2.65,-2.65,.1,16);
const depthMat=new T.MeshDepthMaterial({side:T.DoubleSide});
bind('shadowTex',shadow.depthTexture);
const common=`
uniform sampler2D br0,br1;
uniform float day,time,paint;
float sat(float x){return clamp(x,0.,1.);}
float hash(vec2 p){vec3 x=fract(p.xyx*vec3(.1031,.103,.0973));x+=dot(x,x.yzx+33.33);return fract((x.x+x.y)*x.z);}
float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);}
float fbm(vec2 p){float a=.53,v=0.;for(int i=0;i<4;i++){v+=noise(p)*a;p=mat2(1.74,1.04,-1.04,1.74)*p+13.6;a*=.49;}return v;}
vec3 md(){return normalize(mix(vec3(-.178,.232,-1),vec3(.279,.202,-1),day));}
vec3 mist(){return mix(vec3(.016,.056,.086),vec3(.53,.172,.051),day);}
vec3 haze(){return mix(vec3(.08,.185,.25),vec3(.55,.27,.10),day);}
vec3 valley(vec3 d){
 float az=atan(d.x,-d.z);
 return mix(vec3(.014,.042,.065),vec3(.093,.051,.053),day)*(.8+.42*noise(vec2(az*22.,7.)));
}
layout(location=0) out vec4 beauty;
layout(location=1) out vec4 shape;
`;
const sky=new T.Mesh(new T.SphereGeometry(73,48,24),new T.ShaderMaterial({
 glslVersion:T.GLSL3,side:T.BackSide,depthWrite:false,uniforms,
 vertexShader:`out vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,
 fragmentShader:common+`
in vec3 ray;
void main(){
 vec3 d=normalize(ray),M=md();float h=d.y,a=atan(d.x,-d.z),ang=acos(clamp(dot(M,d),-1.,1.));
 vec2 uv=vec2(a,h);
 float b=(texture(br0,uv*vec2(.65,1.65)).r-.5)*paint;
 float g=(texture(br1,uv*3.).r-.5)*paint;
 vec3 mid=mix(vec3(.017,.052,.105),vec3(.012,.146,.157),day),top=mix(vec3(.007,.017,.05),vec3(.004,.058,.079),day);
 vec3 c=mix(mix(mist()*1.14,mid,smoothstep(-.018,.24,h+b*.028)),top,smoothstep(.15,.68,h));
 float rad=mix(.028,.019,day),power=mix(1.,.85,day);
 c+=haze()*(.5*exp(-max(0.,ang-rad)/.045)+.41*exp(-ang/.27))*power;
 float cl=fbm(uv*vec2(4.6,13.)+vec2(4.12+time*.004,3.16))+.12*b;
 float cm=smoothstep(.48,.67,cl)*smoothstep(.016,.118,h);
 c=mix(c,mix(c*.44+vec3(.007,.016,.025),c*.75+vec3(.077,.033,.015),day),cm*.82);
 c+=haze()*smoothstep(.48,.56,cl)*(1.-smoothstep(.56,.69,cl))*exp(-ang/.22)*.49;
 if(day>.5){
 vec2 p=d.xz/(max(.06,h+.075))*vec2(.76,1.48)+vec2(time*.009,3.1);
 float f=fbm(p+fbm(p*1.7)*.7);
 vec3 horizon=mix(vec3(1.,.374,.162),vec3(.54,.23,.296),smoothstep(.012,.25,h));
 vec3 zenith=mix(horizon,vec3(.072,.104,.244),smoothstep(.12,.73,h));
 c=mix(zenith,mix(vec3(1.,.485,.246),vec3(.244,.126,.217),smoothstep(.43,.69,f)),smoothstep(.355,.62,f)*smoothstep(.01,.14,h)*.82);
 c+=vec3(.72,.293,.089)*exp(-ang*3.2)+vec3(1.,.69,.27)*exp(-ang*19.);
 }
 vec2 cell=uv*38.;vec2 id=floor(cell);float st=hash(id+11.);
 float rr=length(fract(cell)-.2-.6*vec2(hash(id),hash(id+33.)));
 float ss=.014+.028*st*st;
 c+=vec3(.47,.73,1.)*step(.54,st)*exp(-rr*rr/(ss*ss))*(.71+.29*sin(time*2.+st*40.))*(1.-cm)*smoothstep(.025,.18,h)*(1.-day);
 float cr=fbm((d.xy-M.xy)/rad*1.95+2.6)+.17*b;
 vec3 disc=mix(mix(vec3(.98,.9,.66),vec3(.43,.55,.59),smoothstep(.41,.62,cr)),vec3(1.9,1.38,.73),day);
 c=mix(c,disc*(1.-.22*pow(min(1.,ang/rad),2.)),(1.-smoothstep(rad-.0009,rad+.0009,ang))*(1.-.47*cm));
 // Five painted ridgelines, with a broken treeline near the valley floor.
 for(int k=0;k<5;k++){
 float i=float(k),p=a*(2.3+1.43*i)+7.1*i;
 float y=.077-i*.032+(.12-.009*i)*(fbm(vec2(p,3.*i+2.))-.46)+b*.013;
 float x=a*(125.-14.*i);float t=hash(vec2(floor(x),i));
 y+=step(1.5,i)*(.009+.026*t)*(1.-abs(fract(x)-.5)*2.);
 vec3 ridge=mix(vec3(.029,.076,.112)+haze()*.30*exp(-ang/.32),mix(vec3(.004,.015,.029),vec3(.07,.039,.058),day),i/4.);
 ridge+=vec3(.014,.038,.042)*(1.-smoothstep(y-.08,y,h))*.69;
 c=mix(c,ridge*(1.+.38*b+.13*g),1.-smoothstep(y-.001,y+.001,h));
 }
 c*=mix(.68,.71,day)*(1.+b*.31+g*.084);
 float bank=smoothstep(-.004,.033,h+(.011*noise(uv*47.)-.006)+b*.005);
 beauty=vec4(mix(valley(d),c,bank),1.);shape=vec4(.5,.5,1.,0.);
}`}));
sky.frustumCulled=false;sky.renderOrder=-1;world.add(sky);
const surface=new T.ShaderMaterial({uniforms,glslVersion:T.GLSL3,side:T.DoubleSide,
vertexShader:`
in vec3 dye;in vec4 params;in vec3 finish;out vec3 P,N,C;flat out vec4 A;flat out vec3 B;
void main(){P=position;N=normal;C=dye;A=params;B=finish;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,
fragmentShader:common+`
in vec3 P,N,C;flat in vec4 A;flat in vec3 B;
uniform vec3 lamp;
uniform highp sampler2D shadowTex;
uniform mat4 shadowMatrix;
float visibility(vec3 p){
 vec3 s=(shadowMatrix*vec4(p,1.)).xyz*.5+.5;
 if(any(greaterThan(abs(s.xy-.5),vec2(.498))))return 1.;
 float v=0.;
 for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)v+=step(s.z-.00024,texture(shadowTex,s.xy+vec2(i,j)/1024.).r);
 return v/9.;
}
void main(){
 vec3 n=normalize(N),rd=normalize(P-cameraPosition);
 if(dot(rd,n)>0.)n=-n;
 vec3 p=P*A.z,w=n*n;w*=w;w/=dot(w,vec3(1.));
 float b=paint*(dot(w,vec3(texture(br0,p.zy).r,texture(br0,p.xz+vec2(.37,0)).r,texture(br0,p.xy+vec2(.71,.13)).r))-.5);
 float g=paint*(texture(br1,(p.xy+p.z*vec2(.7,.4))*1.9).r-.5);
 float dist=distance(P,cameraPosition),soft=A.w;
 vec3 col=C*(1.+B.y*b)*(1.+B.y*.55*g)*mix(vec3(1.),vec3(.84,1.,1.22),.35*(.5-b));
 float ao=1.;
 if(B.z==1.){
 float path=1.-smoothstep(.49,1.09,abs(P.x-.37*sin(P.z*.95)+b*.31)-.08*noise(P.xz*6.));
 col=mix(col,mix(vec3(.28,.225,.18),vec3(.19,.145,.13),fbm(P.xz*1.9))*(1.+.62*b+.32*g),path);
 col*=.54+.58*noise(P.xz*1.15+b*.24)+.22*noise(P.xz*8.);
 vec2 f=P.xz-vec2(.0,.014);ao=.94-.38*exp(-dot(f,f)*3.);
 for(int i=0;i<2;i++){vec2 q=(f-vec2(i==0?-.137:.143,i==0?.1:-.06))*vec2(9.,5.5);ao*=1.-.93*exp(-dot(q,q));}
 }
 vec3 L=normalize(mix(vec3(-.5,.78,-.45),vec3(-.5,.62,.6),day));
 vec3 key=mix(vec3(.42,.66,1.)*1.25,vec3(1.28,.9,.56)*.98,day);
 vec3 fill=mix(vec3(.235,.250,.30)*.95,vec3(.16,.22,.31)*.90,day);
 vec3 amb=mix(mix(vec3(.034,.042,.05),vec3(.095,.056,.036),day),mix(vec3(.06,.092,.15),vec3(.08,.118,.155),day),n.y*.5+.5);
 float vis=visibility(P+n*.0035),wl=dot(n,L);
 float l=min(wl*1.05+b*A.y,(vis-.5)*2.6+b*.8);
 float m=.52*smoothstep(-.01,.10+soft,l)+.48*smoothstep(.4,.53+soft,l);
 float l2=dot(n,normalize(mix(vec3(.45,.45,.8),vec3(.62,.35,.7),day)))*.92+.06+b*A.y;
 vec3 lit=amb*ao+key*m*mix(1.,ao,.35)+fill*(.5*smoothstep(-.12,.05+soft,l2)+.5*smoothstep(.36,.50+soft,l2))*mix(1.,ao,.7);
 vec3 delta=lamp-P;float d2=dot(delta,delta);
 float q=(dot(n,normalize(delta))+.22)/1.22+b*A.y*.55;
 vec3 warm=vec3(1.,.41,.082)*(.245+.009*sin(4.*time))*(1.-day);
 lit+=warm*(.55*smoothstep(-.02,.22,q)+.45*smoothstep(.25,.62,q))/(d2+.04);
 vec3 o=lit*col;
 float rim=smoothstep(.42,.80,1.+dot(n,rd)+b*.18)*smoothstep(-.15,.45,dot(n,normalize(L+vec3(0,.25,0))));
 o+=(col*.75+.10)*key*rim*B.x*(.30+.70*vis);
 o+=key*(.036*pow(max(0.,dot(n,normalize(L-rd))),28.)*vis);
 if(B.z==2.)o=mix(vec3(5.,2.25,.42),vec3(.38,.19,.064)*lit,day)*(1.+.36*b);
 if(B.z==1.||B.z==3.)o*=mix(.54,.23,smoothstep(1.,12.,length(P.xz)))*ao;
 float f=1.-exp(-mix(.05,.0115,day)*max(0.,dist-mix(4.2,5.5,day)));
 float hm=mix(.07,.025,day)*exp(-max(0.,P.y+.02)/.42)*(1.-exp(-max(0.,dist-1.5)*.30));
 o=mix(o,mix(mist(),haze(),pow(max(dot(md(),rd),0.),8.)*.75),sat(f+hm*(.45+1.1*noise(P.xz*.55+time*.02))));
 o=mix(o,valley(rd),smoothstep(9.,29.,dist));
 beauty=vec4(o,1.);shape=vec4(n*.5+.5,A.x);
}`});
// Surface parameters: ink, brush strength, frequency, softness, rim, variation, mode.
const fabric=[.92,.38,1.9,.06,.70,.38,0],denim=[.9,.36,2.4,.06,.6,.33,0],skin=[.56,.26,1.7,.08,.62,.21,0],trim=[.65,.26,2.6,.05,.48,.26,0],earth=[0,.60,.42,.2,.1,.51,1],grass=[0,.23,.78,.25,.15,.34,3],rock=[.44,.5,.9,.08,.48,.36,3],glow=[0,0,2,.1,0,.1,2];
const positions=[],normals=[],dye=[],params=[],finish=[],indices=[];
const dummy=new T.Object3D(),up=new V(0,1,0),sphere=new T.SphereGeometry(1,22,16);
function append(geom,color,p=fabric,x=0,y=0,z=0,w=1,h=1,d=1,rotation=null){
 const offset=positions.length/3,c=new T.Color(color),v=new V();
 dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.quaternion.identity();
 if(rotation instanceof T.Quaternion)dummy.quaternion.copy(rotation);
 else if(rotation)dummy.rotation.set(...rotation);
 dummy.updateMatrix();
 const nm=new T.Matrix3().getNormalMatrix(dummy.matrix);
 const a=geom.attributes;
 for(let j=0;j<a.position.count;j++){
 v.fromBufferAttribute(a.position,j).applyMatrix4(dummy.matrix);positions.push(v.x,v.y,v.z);
 v.fromBufferAttribute(a.normal,j).applyNormalMatrix(nm);normals.push(v.x,v.y,v.z);
 dye.push(c.r,c.g,c.b);params.push(p[0],p[1],p[2],p[3]);finish.push(p[4],p[5],p[6]);
 }
 if(geom.index)for(const i of geom.index.array)indices.push(offset+i);
 else for(let i=0;i<a.position.count;i++)indices.push(offset+i)
}
const ball=(...a)=>append(sphere,...a);
function tube(c,m,a,b,r,s=r){
 let A=new V(...a),B=new V(...b),q=new T.Quaternion().setFromUnitVectors(up,B.clone().sub(A).normalize());
 append(new T.CylinderGeometry(s,r,A.distanceTo(B),14),c,m,...A.lerp(B,.5).toArray(),1,1,1,q)
}
function line(c,m,pts,r){append(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new V(...p))),24,r,7),c,m)}
function loft(c,m,rings,fold=.003){
 let v=[],ix=[],N=32;
 for(let j=0;j<rings.length;j++){
 const [x,y,z,w,d]=rings[j];
 for(let i=0;i<N;i++){
 let a=i/N*Math.PI*2,f=fold*(Math.sin(5*a+j*.73)+.55*Math.cos(8*a-j*1.24));
 v.push(x+Math.sin(a)*(w+f),y+f*.65,z+Math.cos(a)*(d+f));
 if(j){let b=j*N+i,k=j*N+(i+1)%N;ix.push(b-N,k-N,k,k,b,b-N)}
 }}
 for(let i=2;i<N;i++){let top=v.length/3-N;ix.push(0,i,i-1,top,top+i-1,top+i)}
 const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(v,3));geom.setIndex(ix);geom.computeVertexNormals();append(geom,c,m);
}
let seed=6723;function rng(){seed=seed*16807%2147483647;return seed/2147483647}
const jacket='#3c6198',blue='#21457c',scarf='#ac392c',pants='#425774',shoe='#b83625',flesh='#df9669',hair='#302025',metal='#423338',brass='#b67939',sole='#dfc29c';
const [hv,hi]=headData(),head=new T.BufferGeometry();
head.setAttribute('position',new T.Float32BufferAttribute(hv,3));head.setIndex(hi);head.computeVertexNormals();
const neckY=1.522;
append(head,flesh,skin,0,neckY,0);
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
loft('#b63425',fabric,[[0,1.671,0,.103,.117],[0,1.738,-.008,.104,.115],[.009,1.786,-.019,.08,.087],[.019,1.808,-.028,.035,.044],[.019,1.81,-.03,.005,.006]],.0026)
loft('#df4b30',fabric,[[0,1.67,0,.108,.119],[0,1.681,0,.112,.123],[0,1.724,-.003,.111,.124],[0,1.735,-.004,.106,.12]],.0007);
for(let j=0;j<60;j++){
 let a=j*Math.PI/30,xx=.111*Math.sin(a),zz=.124*Math.cos(a);
 tube('#b73625',trim,[xx,1.68,zz],[xx,1.726,zz-.003],.00145)
}
append(new T.BoxGeometry(.035,.036,.004),sole,trim,.041,1.698,.115,1,1,1,[0,.39,0])
// Tailored outer layer, collar, scarf and drawcords
loft(jacket,fabric,[[0,.871,0,.18,.117],[0,.91,0,.188,.119],[0,.96,0,.202,.135],[0,1.02,0,.184,.126],[0,1.12,0,.181,.125],[0,1.26,0,.207,.14],[0,1.355,0,.23,.121],[0,1.393,0,.182,.091],[0,1.424,0,.087,.079]],.006)
loft(blue,fabric,[[0,.86,0,.185,.121],[0,.907,0,.193,.128]],.0015)
ball(blue,fabric,0,1.357,-.081,.217,.12,.119);
for(let i of [-1,1]){
 ball(jacket,fabric,i*.118,1.388,-.04,.084,.064,.132,[.28,0,i*-.28]);
 line(blue,trim,[[i*.175,.963,.066],[i*.128,1.009,.098],[i*.097,1.054,.11]],.006);
 line(sole,trim,[[i*.093,1.375,.103],[i*.074,1.278,.139],[i*.091,1.179,.129]],.0038)
}
line('#182d45',trim,[[0,.865,.124],[0,.963,.137],[0,1.071,.128],[0,1.253,.142],[0,1.387,.106]],.006);
loft(scarf,fabric,[[0,1.329,.021,.08,.131],[0,1.364,.026,.14,.129],[0,1.412,.016,.151,.134],[0,1.444,.017,.128,.107],[0,1.486,.006,.104,.093]],.008)
ball('#ec6034',fabric,-.012,1.423,.105,.141,.036,.041,[.1,0,-.17])
for(let i of [-1,1]){
 const u=i<0?.08:-.07;
 const leg=(y,z,w,d,x)=>[i*x,y,z+u*Math.max(0,1-y),w,d];
 loft(pants,denim,[leg(.114,0,.069,.071,.147),leg(.176,.001,.073,.075,.14),leg(.201,0,.065,.068,.14),leg(.252,0,.069,.075,.14),leg(.41,.016,.074,.079,.125),leg(.47,.016,.074,.082,.12),leg(.496,.021,.076,.09,.119),leg(.515,.014,.079,.085,.118),leg(.677,.008,.089,.108,.104),leg(.817,.0,.101,.111,.091),leg(.926,.0,.095,.106,.09)],.004)
 line('#667d99',trim,[[i*.216,.18,u*.8],[i*.203,.37,u*.59],[i*.199,.49,u*.52],[i*.19,.79,u*.14]],.0025);
 const x=i*.147;
 loft(shoe,trim,[[x,.025,u+.048,.076,.149],[x,.075,u+.051,.076,.151],[x,.096,u+.034,.074,.127],[x,.13,u,.071,.097],[x,.158,u-.01,.069,.071]],.001)
 ball(sole,trim,x,.029,u+.05,.079,.032,.159);
 for(let j=0;j<3;j++)tube(sole,trim,[x-.042,.092+j*.012,u+.151-j*.018],[x+.042,.092+j*.012,u+.151-j*.018],.004);
}
loft(jacket,fabric,[[-.255,.789,.06,.048,.054],[-.26,.894,.038,.074,.077],[-.266,.974,0,.073,.082],[-.267,1.048,-.025,.079,.079],[-.25,1.13,-.02,.071,.074],[-.226,1.26,0,.085,.093],[-.196,1.349,0,.078,.079],[-.177,1.389,-.005,.044,.061]],.0045)
tube(blue,fabric,[-.256,.773,.067],[-.26,.845,.049],.052,.062)
ball(flesh,skin,-.251,.736,.073,.039,.074,.047);
for(let i=0;i<4;i++)ball(flesh,skin,-.249,.682+i*.003,.043+i*.019,.014,.032,.012,[0,0,-.23]);
ball(flesh,skin,-.222,.737,.104,.018,.043,.018);
tube(jacket,fabric,[.198,1.301,0],[.339,1.036,.054],.094,.076)
ball(jacket,fabric,.196,1.295,0,.088,.095,.09)
ball(blue,fabric,.34,1.04,.059,.081,.073,.081)
tube(jacket,fabric,[.34,1.039,.067],[.53,1.223,.309],.082,.059);
tube(blue,trim,[.48,1.179,.25],[.54,1.229,.313],.066,.056)
ball(flesh,skin,.568,1.241,.336,.051,.045,.048);
for(let j=0;j<4;j++)ball(flesh,skin,.554+j*.017,1.245,.367,.011,.029,.018)
ball(flesh,skin,.596,1.26,.335,.035,.016,.021)
// Practical lantern, the only amber emitter
const [lx,ly,lz]=uniforms.lamp.value.toArray();
line(metal,trim,[[lx-.075,1.13,lz],[lx-.079,1.196,lz],[lx,1.239,lz],[lx+.078,1.196,lz],[lx+.075,1.13,lz]],.005)
tube('#ffd679',glow,[lx,.952,lz],[lx,1.115,lz],.058,.067)
for(const [y,w,h,col] of [[.939,.079,.027,metal],[.955,.079,.008,brass],[1.118,.083,.014,metal],[1.13,.085,.022,brass],[1.151,.044,.026,metal]])tube(col,trim,[lx,y-h/2,lz],[lx,y+h/2,lz],w,w*.9)
for(let j=0;j<4;j++){let a=j*Math.PI/2+.785,x=lx+.049*Math.cos(a)*1.42,z=lz+.049*Math.sin(a)*1.42;tube(metal,trim,[x,.94,z],[x,1.122,z],.005)}
const heroCount=indices.length;
append(new T.PlaneGeometry(110,110),'#2e5145',earth,0,0,0,1,1,1,[-Math.PI/2,0,0])
const stone=new T.IcosahedronGeometry(1,1);
for(let j=0;j<370;j++){
 let x=(rng()-.5)*15,z=3-rng()*16,k=.015+rng()**3*(Math.abs(x)>1.1?.41:.046);
 if(Math.abs(x)<.55&&Math.abs(z)<.55)continue;
 append(stone,['#53514f','#4b5052','#776255'][j%3],rock,x,.0,z,k,k*(.38+rng()*.49),k*.8,[0,rng()*6,.24*rng()])
}
for(let j=0;j<5500;j++){
 let x=rng()*17-8.5,z=3-rng()*15;
 if(Math.abs(x-.37*Math.sin(z*.95))<.55+rng()*.64)continue;
 const h=.044+rng()**2*.18;
 for(let l=-1;l<=1;l++){
 let s=positions.length/3,f=(l*(.16+.38*rng())+.25*rng()-.08)*h;
 positions.push(x-.012,0,z,x+.012,0,z,x+f,h*(.56+.47*rng()),z+.1*h);
 indices.push(s,s+1,s+2);
 for(let i=0;i<3;i++){normals.push(-.44,.66,.65);dye.push(...(i===2?[.19,.30,.113]:[.018,.056,.036]));params.push(...grass.slice(0,4));finish.push(...grass.slice(4))}
 }}
const meshGeo=new T.BufferGeometry();
for(const [attr,array,size] of [['position',positions,3],['normal',normals,3],['dye',dye,3],['params',params,4],['finish',finish,3]])meshGeo.setAttribute(attr,new T.Float32BufferAttribute(array,size))
meshGeo.setIndex(indices);world.add(new T.Mesh(meshGeo,surface));
// A separate screen-space pass uses only geometry for ink. Quarter-size
// highlight extraction keeps the glow independent of silhouette contrast.
const postCam=new T.OrthographicCamera(-1,1,1,-1,0,1);
function screen(fragment,values){
 const sc=new T.Scene();
 sc.add(new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:values,depthTest:false,depthWrite:false,vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:fragment})));
 return sc
}
const glowA=new T.WebGLRenderTarget(2,2),glowB=glowA.clone();
const bu={src:{value:null},dir:{value:new T.Vector2()},threshold:{value:0}};
const blur=screen(`
 varying vec2 v;uniform sampler2D src;uniform vec2 dir;uniform float threshold;
 void main(){vec3 c=vec3(0.);
 for(int i=-4;i<=4;i++){
 float j=float(i);vec3 a=texture2D(src,v+dir*j).rgb;
 float l=max(a.r,max(a.g,a.b));c+=a*mix(1.,smoothstep(.43,1.45,l),threshold)*exp(-.12*j*j);}
 gl_FragColor=vec4(c*.2,1.);}`,bu);
const grade=screen(`
varying vec2 v;
uniform highp sampler2D image,depth,norm,bloom,grain;
uniform float day,ink,paint;
uniform vec2 px;
float z(vec2 u){return .06*95./(95.-texture2D(depth,u).r*94.94);}
vec3 aces(vec3 a){return clamp(a*(2.51*a+.03)/(a*(2.43*a+.59)+.14),0.,1.);}
float edge(vec2 offset,float center,vec4 n){
 vec2 u=v+offset*px;
 float other=z(u);
 vec4 m=texture2D(norm,u);
 float dz=(other-center)/max(center,.01);
 float dn=1.-dot(n.xyz*2.-1.,m.xyz*2.-1.);
 return max(smoothstep(.005,.023,dz),smoothstep(.31,.75,dn)*.74*step(0.,dz))*n.a;
}
void main(){
 vec4 n=texture2D(norm,v);
 float d=z(v);
 float line=max(max(edge(vec2(1,0),d,n),edge(vec2(-1,0),d,n)),max(edge(vec2(0,1),d,n),edge(vec2(0,-1),d,n)));
 vec3 c=texture2D(image,v).rgb;
 if(d<68.){
 float occ=0.;
 for(int i=0;i<10;i++){
 float a=float(i)*2.4;
 vec2 delta=vec2(cos(a),sin(a))*px*(2.+float(i)*clamp(7./d,.35,1.7));
 float height=d-z(v+delta);
 occ+=smoothstep(.002*d,.022*d,height)*(1.-smoothstep(.06,.38+min(d,10.)*.035,height));
 }
 c*=1.-min(.39,.066*occ);
 }
 c=mix(c,vec3(.003,.003,.007),line*ink*.99);
 c+=texture2D(bloom,v).rgb*mix(.78,.24,day);
 vec2 dv=(v-.5)*vec2(1.225,1.072);
 c*=1.35*mix(1.,.86,day)*(1.-.34*smoothstep(.30,.82,length(dv)));
 float mx=max(.0001,max(c.r,max(c.g,c.b)));
 c=mix(aces(c),c*aces(vec3(mx)).r/mx,.50);
 float l=dot(c,vec3(.2126,.7152,.0722));
 c=max(vec3(0),vec3(l)+(c-l)*mix(.96,.955,day));
 c=pow(c,vec3(1./2.2))+vec3(-.006,.002,.016)*(1.-l)*(1.-l);
 float gr=(texture2D(grain,gl_FragCoord.xy*(1.7/1024.)).r-.5)*.008*paint;
 gl_FragColor=vec4(c*(1.+gr*1.5)+gr*.25,1.);
}`,{image:{value:buffer.textures[0]},norm:{value:buffer.textures[1]},depth:{value:buffer.depthTexture},bloom:{value:glowA.texture},grain:uniforms.br1,day:uniforms.day,ink:uniforms.ink,paint:uniforms.paint,px:uniforms.pixel});
let yaw=0,pitch=0,zoom=1,focus=.89,dirty=true,previous=-1;
function lighting(day){
 uniforms.day.value=day;
 for(const id of ['day','night'])$(id).setAttribute('aria-pressed',String(id===(day?'day':'night')));
 const target=new V(0,.9,0);
 lightCam.position.copy(new V(-.5,day?.62:.78,day?.6:-.45).normalize().multiplyScalar(7)).add(target);
 lightCam.lookAt(target);lightCam.updateMatrixWorld();
 uniforms.shadowMatrix.value.multiplyMatrices(lightCam.projectionMatrix,lightCam.matrixWorldInverse);
 sky.visible=false;world.overrideMaterial=depthMat;meshGeo.setDrawRange(0,heroCount);
 renderer.setRenderTarget(shadow);renderer.clear();renderer.render(world,lightCam);
 meshGeo.setDrawRange(0,Infinity);world.overrideMaterial=null;sky.visible=true;dirty=true;
}
function size(){
 let w=innerWidth,h=innerHeight,s=Math.min(Math.max(1.5,devicePixelRatio),2,Math.sqrt(1800000/(w*h)));
 camera.aspect=w/h;camera.updateProjectionMatrix();
 renderer.setPixelRatio(s);renderer.setSize(w,h);
 w=canvas.width;h=canvas.height;
 buffer.setSize(w,h);for(const g of [glowA,glowB])g.setSize(Math.ceil(w/4),Math.ceil(h/4));
 uniforms.pixel.value.set(1/w,1/h);dirty=true
}
function blurPass(from,to,x,y,extract){
 bu.src.value=from;bu.dir.value.set(x/glowA.width,y/glowA.height);bu.threshold.value=extract;
 renderer.setRenderTarget(to);renderer.render(blur,postCam)
}
function draw(t){
 requestAnimationFrame(draw);
 if(!dirty&&t-previous<1000/24-2)return;
 previous=t;dirty=false;uniforms.time.value=t*.001;
 const d=Math.max(3.65,2.17/camera.aspect)/zoom;
 let y=focus+.54*Math.min(1,Math.max(0,zoom-1)),a=pitch-.088;
 camera.position.set(d*Math.cos(a)*Math.sin(yaw),y+d*Math.sin(a),d*Math.cos(a)*Math.cos(yaw));
 camera.lookAt(0,y,0);
 renderer.setRenderTarget(buffer);renderer.render(world,camera);
 blurPass(buffer.textures[0],glowB,1,0,1);
 blurPass(glowB.texture,glowA,0,1,0);
 renderer.setRenderTarget(null);renderer.render(grade,postCam)
}
const pointers=new Map();
function span(){let [a,b]=pointers.values();return Math.max(1,Math.hypot(b.x-a.x,b.y-a.y))}
function dolly(q){zoom=T.MathUtils.clamp(zoom*q,.75,3.1);dirty=true}
canvas.onpointerdown=e=>{pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture(e.pointerId)};
canvas.onpointermove=e=>{
 const p=pointers.get(e.pointerId);if(!p)return;
 let before=pointers.size===2?span():0;
 if(!before){yaw-=(e.clientX-p.x)*.006;pitch=T.MathUtils.clamp(pitch+(e.clientY-p.y)*.003,-.074,.62)}
 p.x=e.clientX;p.y=e.clientY;if(before)dolly(span()/before);dirty=true
};
canvas.onlostpointercapture=e=>pointers.delete(e.pointerId);
canvas.onwheel=e=>{e.preventDefault();dolly(Math.exp(-e.deltaY*.0012))};
$('reset').onclick=()=>{yaw=pitch=0;zoom=1;dirty=true};
$('night').onclick=()=>lighting(0);$('day').onclick=()=>lighting(1);
onkeydown=e=>{
 let k=e.key.toLowerCase();
 if(k==='d'||k==='n')lighting(+(k==='d'));
 if(k==='r')$('reset').click();
 if(k==='h')$('dock').hidden=!$('dock').hidden;
 if(k==='i'||k==='b'){let u=uniforms[k==='i'?'ink':'paint'];u.value=1-u.value;dirty=true}
};
onresize=size;size();lighting(0);draw(0);
$('msg').remove();$('dock').hidden=false;
function headData(){return HEAD_DATA}
function brushBytes(){return 'BRUSH_DATA'}
