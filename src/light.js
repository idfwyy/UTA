import * as T from 'three'
import inkFile from '../look/brush.bin?url'
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js'

export const time={value:0},sunset={value:1},paint={value:1},ink={value:1}
const tex=new T.DataTexture(new Uint8Array(await (await fetch(inkFile)).arrayBuffer(),0,1024*1024),1024,1024,T.RedFormat)
tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.generateMipmaps=true;tex.minFilter=T.LinearMipMapLinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true
const uniforms={paper:{value:tex},uTime:time,uPaint:paint,evening:sunset}
export function painted(mat,kind='stone'){
 const surface=kind==='skin'||kind==='cloth'||kind==='hair'
 mat.customProgramCacheKey=()=>kind
 mat.onBeforeCompile=s=>{
 Object.assign(s.uniforms,uniforms)
 s.vertexShader='varying vec3 anchor;uniform float uTime;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
 anchor=position;
 ${kind==='leaf'||kind==='grass'?`transformed.x+=uv.y*${kind==='grass'?'.043':'.095'}*(sin(uTime*1.7+position.x*.96+position.z*.58)+.32*sin(3.4*uTime+position.x*.34));`:''}
 ${kind==='flag'?'transformed.z+=uv.x*.34*sin(uv.x*6.-4.*uTime+uv.y); transformed.y-=uv.x*.27;':''}
 ${kind==='cloth'?'transformed.z+=.005*sin(anchor.y*14.+uTime*2.)*smoothstep(.08,.17,abs(anchor.x));':''}
 `)
 s.fragmentShader='varying vec3 anchor; uniform sampler2D paper;uniform float uPaint;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 p=anchor;vec3 norm=abs(cross(dFdx(p),dFdy(p)));vec2 q=norm.y>max(norm.x,norm.z)?p.xz:norm.x>norm.z?p.zy:p.xy;
 vec2 uvw=q*${surface?'2.6':'.47'};
 float b=texture2D(paper,uvw).r-.49;
 float dry=texture2D(paper,uvw*2.4+vec2(.14,.27)).r-.48;
 float hue=texture2D(paper,uvw*.33).r-.5;
 vec3 tint=vec3(1.0)+uPaint*((b*.39+dry*.23)+vec3(.26,.06,-.23)*hue)*${kind==='skin'?'.32':'1.'};
 ${kind==='brick' ||kind==='paver'?`vec2 tile=q*vec2(${kind==='brick'?'3.75,10.8':'3.85,7.70'});tile.x+=.5*mod(floor(tile.y),2.);
 float id=fract(sin(dot(floor(tile),vec2(33.77,98.41)))*3127.);
 vec2 edge=abs(fract(tile)-.5);vec2 line=smoothstep(vec2(.471)-fwidth(tile)*.55,vec2(.495)+fwidth(tile)*.55,edge);
 tint*=.82+id*.28+hue*.18;
 tint=mix(tint,vec3(${kind==='brick'?'1.26,1.52,1.57':'.55,.57,.66'}),max(line.x,line.y)*(1.-smoothstep(.19,1.,length(fwidth(tile)))));
 tint*=.73+.27*smoothstep(.0,.29,p.y);
 `:''}
 ${kind==='wood'?'tint*=.82+.36*texture2D(paper,q*vec2(.5,8.)).r;':''}
 ${kind==='glass'?'tint*=vec3(.9,1.,1.21)*(.82+.29*sin(p.y*1.37)+.19*cos(p.x*.7));':''}
 ${kind==='cloth'?`float v=p.y+sin(p.x*18.+p.z*9.)*.019+b*.001;
 float seam=1.-smoothstep(.001,.003,abs(abs(p.x)-.145));
 tint*=1.+seam*(.15+.15*sin(p.y*390.));
 float fold=sin(v*99.+sin(v*42.)*.99)*.5+.5;
 tint*=.98+.13*fold-.16*pow(1.-fold,4.);
 tint*=.94+.12*texture2D(paper,q*19.).r;`:''}
 ${kind==='hair'?'tint*=.66+.69*texture2D(paper,q*vec2(23.,.62)).r;':''}
 ${kind==='leaf'?'tint*=vec3(1.35,1.24,.98)*(1.17+.47*hue);':''}
 diffuseColor.rgb*=max(vec3(.25),tint);
 `)
 }
 return mat
}
export function lighting(scene,camera,renderer){
 scene.fog=new T.FogExp2(0x7896b0,.0098)
 const key=new T.DirectionalLight(0xffdea4,3.1),fill=new T.HemisphereLight(0xcedeFF,0x97889f,1.65)
 key.castShadow=true; key.shadow.mapSize.set(2048,2048)
 Object.assign(key.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:.5,far:145})
 key.shadow.normalBias=.019;key.shadow.bias=-.00011
 key.target.position.set(5,0,-5);scene.add(key,fill,key.target)
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFShadowMap
 const sky=new T.Mesh(new T.SphereGeometry(180,40,22),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms,
 vertexShader:'varying vec3 d; void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 d;uniform sampler2D paper;uniform float evening;
 void main(){
 vec3 v=normalize(d);float h=max(v.y,0.);
 float r=length(v-normalize(vec3(.45,.32,1.)));
 vec2 q=v.xz/(h+.18)*.19;
 float b=texture2D(paper,q*.23).r;float s=texture2D(paper,q*vec2(.35,1.06)).r;
 vec3 sky=mix(vec3(1.,.55,.21),vec3(.035,.39,.62),smoothstep(.0,.52,h));
 sky=mix(sky,vec3(1.,.72,.46),smoothstep(.58,.86,b*.69+s*.31)*.78);
 sky+=vec3(1.,.47,.13)*exp(-r*6.)*.67;
 sky=mix(vec3(.014,.026,.088)*(.56+b),sky,evening);
 gl_FragColor=vec4(sky+vec3(2.5,1.6,.65)*(1.-smoothstep(.044,.048,r)),1.);}`}))
 scene.add(sky)
 const target=new T.WebGLRenderTarget(1,1,{depthTexture:new T.DepthTexture(1,1),samples:2})
 const quad=new FullScreenQuad(new T.ShaderMaterial({uniforms:{img:{value:target.texture},depth:{value:target.depthTexture},ink},
 vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position,1.);}',
 fragmentShader:`uniform sampler2D img,depth;uniform float ink;varying vec2 v;
 float z(vec2 p){return .05/(1.-.999773*texture2D(depth,p).x);}
 void main(){vec2 p=1./vec2(textureSize(img,0));float d=z(v);
 float e=max(max(z(v+p*vec2(1,0)),z(v+p*vec2(0,1))),max(z(v-p*vec2(1,0)),z(v-p*vec2(0,1))));
 vec3 c=texture2D(img,v).rgb;
 // Curvature of linear view depth highlights hard creases but leaves brush marks alone.
 vec2 h=p*vec2(1.,0.),k=p*vec2(0.,1.);
 float bend=abs(z(v+h)+z(v-h)-2.*d)+abs(z(v+k)+z(v-k)-2.*d);
 c*=1.-.105*ink*smoothstep(.003,.017,bend/d);
 c*=1.-ink*.25*smoothstep(.04,.21,(e-d)/d);
 c=c*(1.+.14*c)/(1.+.44*c);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`}))
 return ()=>{
 const dusk=sunset.value
 key.position.set(dusk?55:-50,dusk?39:64,-23)
 key.color.set(dusk?0xffdfae:0x719ff8);key.intensity=dusk?4.1:1.1
 fill.intensity=dusk?2.12:.44;scene.fog.color.set(dusk?0x7599af:0x23385b)
 sky.position.copy(camera.position)
 target.setSize(renderer.domElement.width,renderer.domElement.height)
 renderer.setRenderTarget(target);renderer.render(scene,camera);renderer.setRenderTarget(null);quad.render(renderer)
 }
}
