// Share geometry by coat. The spine folds down from the haunches,
// and the tail counterbalances the forward bound.
flush();
function foxSquirrel(coat,highlight){
 const dark='#5c3828',belly='#eed1a1';
 let mesh=()=>new T.Mesh(take(),surface);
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
 let spine=mesh();root.add(spine);spine.position.y=.109;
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
 let nut=mesh();spine.add(nut);
 const tuftPath=[[0,0,.025],[-.104,.049,.05],[-.172,.15,.071],[-.174,.25,.083],[-.127,.348,.08],[-.045,.393,.058],[.031,.388,.026]];
 for(let j=1;j<tuftPath.length;j++){
 let [z,y,r]=tuftPath[j-1],[u,v,w]=tuftPath[j];
 tube(j<4?coat:highlight,fabric,[0,y,z],[0,v,u],r,w);
 ball(j<4?coat:highlight,fabric,0,v,u,w,w,w);
 for(let i=0;i<8;i++){
 let a=i*pi/4+j*.21;
 tube(i%3?highlight:coat,fabric,[r*.76*Math.cos(a),y,z+r*.76*Math.sin(a)],[w*1.08*Math.cos(a),v+.016,u+w*1.08*Math.sin(a)],.017,.001)
 }}
 let tail=mesh();root.add(tail);tail.position.set(0,.103,-.092);
 return root
}
const coats=[foxSquirrel('#99522c','#cb7c3e'),foxSquirrel('#836253','#b88f66')];
const scurry=[
[[-15, 16], [-17, 21], [-12, 19]],
[[-19, 10], [-16, 7], [-13, 11]],
[[6, 8], [3, 10], [4, 4]],
[[-5, -6], [-8, -3], [-4, 2]],
[[20, 7], [23, 4], [25, 8]],
[[-27, 2], [-31, 6], [-29, 10]],
[[-220, -73], [-222, -68], [-216, -71]],
[[-232, -79], [-238, -74], [-236, -81]],
[[-216, -55], [-212, -47], [-210, -55]],
[[-229, -50], [-223, -57], [-232, -54]],
[[-192, -41], [-187, -44], [-190, -38]],
[[-171, -57], [-166, -65], [-170, -66]],
[[-248, -57], [-252, -60], [-249, -62]],
[[-115, -12], [-109, -14], [-114, -16]],
[[-4, 10], [-1, 12], [-6, 13]],
[[-10, 5], [-12, 8], [-13, 4]],
[[6, -25], [9, -23], [5, -21]],
[[-318, -16], [-322, -14], [-320, -19]],
[[-286, -20], [-290, -23], [-284, -25]],
[[-253, 24], [-249, 22], [-250, 19]],
[[-240, 24], [-244, 19], [-243, 26]],
[[-168, -242], [-162, -245], [-164, -240]],
[[-158, -263], [-160, -259], [-156, -258]],
[[-81, -21], [-78, -24], [-82, -26]],
[[-50, -10], [-47, -14], [-51, -16]],
[[-244, 183], [-242, 186], [-247, 185]],
[[-242, 273], [-238, 271], [-239, 275]],
[[-130, 336], [-136, 334], [-132, 332]],
[[22, 180], [26, 184], [24, 177]],
[[-384, -33], [-381, -36], [-386, -38]],
[[136, -144], [134, -141], [139, -139]],
[[44, -115], [47, -111], [46, -117]],
[[-104, 298], [-101, 294], [-100, 300]]
].map((path,i)=>{
 let animal=coats[i%2].clone(),shadow=new T.Mesh(new T.PlaneGeometry(.52,.63),blobMat);
 shadow.rotation.x=-pi/2;world.add(animal,shadow);
 animal.scale.setScalar(1.08+.055*(i%4));
 return {path,animal,shadow,phase:i%6===0?0:i*2.67}
});
function forage(t){
 for(let {path,animal,shadow,phase} of scurry){
 let time=t+phase,leg=Math.floor(time/7),p=time%7,j=leg%3;
 let [x,z]=path[j],[u,v]=path[(j+1)%3],f=fraction(p,3.92,6.93),k=f*f*(3-2*f);
 x+=(u-x)*k;z+=(v-z)*k;
 animal.visible=shadow.visible=(eye.x-x)**2+(eye.z-z)**2<38*38;
 if(!animal.visible)continue;
 let y=yAt(x,z),run=Math.sin(f*pi),wave=Math.sin(f*12*pi),sniff=fraction(p,1.52,2.1)*(1-fraction(p,3.08,3.65));
 let [spine,tail]=animal.children,[face,nut]=spine.children;
 let look=Math.atan2(u-x,v-z);
 if(p<.86){
 let [a,b]=path[(j+2)%3],start=Math.atan2(x-a,z-b);
 look=start+Math.atan2(Math.sin(look-start),Math.cos(look-start))*fraction(p,0,.86)
 }
 animal.position.set(x,y+.017+run*.075*Math.abs(wave),z);
 shadow.position.set(x,y+.036,z);
 animal.rotation.y=look;
 spine.rotation.x=.06+sniff*(1.46+.07*Math.sin(p*17))+run*(1.04+.13*wave)+.028*Math.sin(time*9);
 face.rotation.x=.23-.55*spine.rotation.x+.088*Math.sin(time*14);
 face.rotation.y=.37*Math.sin(time*4)*(1-run-sniff);
 tail.rotation.x=.04-.72*run+.12*Math.sin(time*3.7);
 tail.rotation.z=.12*Math.sin(time*3.2)+.074*Math.sin(time*9);
 nut.visible=p<1.8||p>3.05&&p<3.96;
 nut.position.set(0,.119+.008*Math.sin(time*14),.148)
 }
}
