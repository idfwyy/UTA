import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {painted} from './light.js'
const V=T.Vector3
export function part(parent,g,color,x,y,z){
 let o=new T.Mesh(g,painted(new T.MeshLambertMaterial({color}),'cloth'))
 o.castShadow=true;o.receiveShadow=true;o.position.set(x,y,z);parent.add(o);return o
}
export function scooter(scene){
 const bike=new T.Group(),wheels=[]
 scene.add(bike)
 function rod(a,b,w,c){
 let v=new V(...a),u=new V(...b)
 let m=part(bike,new T.CylinderGeometry(w,w,v.distanceTo(u),14),c,...v.clone().lerp(u,.5).toArray())
 m.quaternion.setFromUnitVectors(new V(0,1,0),u.sub(v).normalize())
 }
 part(bike,new RoundedBoxGeometry(.185,.065,.92,3,.025),0x27354b,0,.124,0)
 for(let s of [-1,1]){
 let g=new T.Group();bike.add(g);g.position.set(0,.11,.47*s);wheels.push(g)
 part(g,new T.TorusGeometry(.088,.025,9,24),0x252337,0,0,0).rotation.y=Math.PI/2
 part(g,new T.CylinderGeometry(.071,.071,.042,20),0xb9b6a3,0,0,0).rotation.z=Math.PI/2
 for(let k=0;k<4;k++)part(g,new T.BoxGeometry(.05,.022,.14),0x334152,0,0,0).rotation.x=k*Math.PI/4
 rod([s*.028,.12,.47*s],[s*.028,.17,.35*s],.019,0x212631)
 }
 rod([0,.11,.47],[0,1.24,.39],.035,0x176463)
 rod([-.305,1.24,.39],[.305,1.24,.39],.021,0x152238)
 part(bike,new RoundedBoxGeometry(.09,.14,.078,2,.02),0x222833,0,1.2,.4)
 return {bike,wheels}
}
export function squirrel(scene){
 const pi=Math.PI,skin=0,fabric=0,lit=0,wood=0
 let g=new T.Group()
 function mesh(){let old=g;g=new T.Group();return old}
 function ball(color,m,x,y,z,w,h,d,angles=[0,0,0]){
 let b=part(g,new T.SphereGeometry(1,11,8),color,x,y,z);b.scale.set(w,h,d);b.rotation.set(...angles)}
 function tube(c,m,a,b,r,s=r){
 let from=new V(...a),to=new V(...b),delta=to.clone().sub(from)
 part(g,new T.CylinderGeometry(s,r,delta.length(),9),c,...from.lerp(to,.5).toArray()).quaternion.setFromUnitVectors(new V(0,1,0),delta.normalize())
 }
function foxSquirrel(coat,highlight){
 const dark='#5c3828',belly='#eed1a1';
 ball(coat,fabric,0,.115,-.034,.084,.097,.101);
 for(let s of [-1,1]){
 ball(coat,fabric,s*.063,.087,-.023,.046,.079,.078,[.38,0,0]);
 ball(dark,skin,s*.066,.019,.012,.026,.017,.073)
 }
 let root=mesh();
 ball(coat,fabric,0,.08,.035,.073,.135,.071,[.3,0,0]);
 ball(belly,fabric,0,.072,.083,.059,.113,.033,[.26,0,0]);
 for(let s of [-1,1]){
 tube(coat,fabric,[s*.052,.126,.04],[s*.061,.069,.103],.029,.02);
 tube(highlight,fabric,[s*.061,.069,.103],[s*.024,.106,.14],.021,.012);
 ball(dark,skin,s*.022,.106,.14,.013,.017,.016)
 }
 let spine=mesh();root.userData.spine=spine;root.add(spine);spine.position.y=.109;
 ball(coat,fabric,0,0,0,.068,.062,.074);
 ball(belly,fabric,0,-.024,.054,.039,.028,.041);
 ball('#281916',skin,0,-.012,.092,.014,.01,.009);
 for(let s of [-1,1]){
 ball(coat,fabric,s*.039,.055,-.027,.024,.042,.017,[.04,0,-s*.21]);
 ball('#bd805a',skin,s*.039,.063,-.014,.014,.025,.006);
 ball(belly,skin,s*.049,.005,.039,.019,.021,.018);
 ball('#181518',skin,s*.053,.007,.043,.016,.017,.016);
 ball('#fff5cf',lit,s*.061,.013,.054,.004,.004,.004)
 }
 let face=mesh();spine.add(face);face.position.set(0,.184,.079);
 ball('#bc752d',wood,0,0,0,.024,.03,.024);
 ball('#613920',wood,0,.019,0,.027,.014,.027);
 tube('#4e341e',wood,[0,.02,0],[.009,.044,0],.004);
 let nut=mesh();nut.visible=false;spine.add(nut);
 const tuftPath=[[0,0,.025],[-.104,.049,.05],[-.172,.15,.071],[-.174,.25,.083],[-.127,.348,.08],[-.045,.393,.058],[.031,.388,.026]];
 for(let j=1;j<tuftPath.length;j++){
 let [z,y,r]=tuftPath[j-1],[u,v,w]=tuftPath[j];
 tube(j<4?coat:highlight,fabric,[0,y,z],[0,v,u],r,w);
 ball(j<4?coat:highlight,fabric,0,v,u,w,w,w);
 for(let i=0;i<8;i++){
 let a=i*pi/4+j*.21;
 tube(i%3?highlight:coat,fabric,[r*.76*Math.cos(a),y,z+r*.76*Math.sin(a)],[w*1.08*Math.cos(a),v+.016,u+w*1.08*Math.sin(a)],.017,.001)
 }}
 let tail=mesh();root.userData.tail=tail;root.add(tail);tail.position.set(0,.103,-.092);
 return root
}
 let animal=foxSquirrel('#a9592a','#cd7c33');scene.add(animal)
 return animal
}
