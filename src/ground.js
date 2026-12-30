export const entranceDecks=[[-13.35,-35.22,13.3,4.52,.72],[16.45,-35.22,13.3,4.52,.72]];
// Local east terrace. Surveyed path axes in the OSM extract, heights estimated.
// 1534323247 steps, 1534325900 incline, 1534325903 return, 1534323243 fountain approach.
export const upper=.72,middle=.36,lower=.05,lip=7.31,turn=12.95,split=-17.55,corner=-13.83;
export const fraction=(n,a,b)=>Math.min(1,Math.max(0,(n-a)/(b-a)));
export const sideLips=[7.95,8.69,9.43];
export const midLevel=x=>middle-(middle-lower)*fraction(x,27.35,31.43);
export const crossGrade=x=>upper-(upper-middle)*fraction(x,lip,turn);
export const stepLevel=x=>x<lip?upper:x<turn?upper-.12*sideLips.filter(t=>x>=t).length:midLevel(x);
export const returnGrade=(x,z)=>lower+(crossGrade(x)-lower)*(1-fraction(z,corner,-7.2));
export function terrace(x,z){
 if(z<=-29.8)return upper;
 if(z<split){
  let t=stepLevel(x);
  return upper+(t-upper)*fraction(z,-29.8,-26.82)
 }
 if(z<corner)return x<turn?crossGrade(x):midLevel(x);
 if(x>=lip)return x<turn?returnGrade(x,z):lower+(midLevel(x)-lower)*(1-fraction(z,corner,-7.2));
 if(z>=-10.4)return lower;
 return lower+.134*Math.min(5,Math.ceil((-z-10.4)/.56));
}
export function yAt(x,z){
 if(z>115&&z<460){
  if(Math.hypot(x+107.42,z-204.37)<10.4)return .146;
  if(Math.abs(z-262)<5.2||Math.abs(x+106)<4.55&&z>=211||Math.abs(x+444)<7.1)return .119;
  if(Math.abs(x+245)<14&&z>=268&&z<282)return .1;
  return .076
 }
 if(Math.abs(z+274)<5.85&&x<=-162.5&&x>=-168.6)return .08+.15*Math.min(6,1+Math.floor((-162.5-x)/.4));
 if(Math.abs(x+204)<6.65&&z>=-234&&z<=-225)return .05+.146*Math.min(5,Math.ceil((-225-z)/.42));
 if(z>72&&z<110)for(let center of [-240,-107,22]){
 let d=Math.abs(x-center),front=z<91.5,w=front&&center===-107?9:4,l=w===9?38:11.6;
 let t=front?77-z:z-106;
 if(t<=0&&d<=w)return 1.01;
 if(t>0&&t<3.36&&d<=w)return .05+.12*Math.ceil((3.36-t)/.42);
 if(t<=0&&t>=-3&&d>w&&d<w+l)return .05+.96*(1-(d-w)/l)
 }
 for(const [cx,cz,w,d,base] of entranceDecks)
  if(Math.abs(x-cx)<=w/2 && Math.abs(z-cz)<=d/2)return base+.179;
 if(x>=27.35&&x<=44&&z< -20&&z>=-41.5){
  const t=midLevel(x);
  return t+(upper-t)*Math.min(5,Math.ceil(Math.min(44-x,-20-z)/.41))/5;
 }
 if(x>=31.43&&z>=-20&&z<=-7.2)return lower;
 if(x>=-10&&x<31.43&&z>=-30&&z<=-7.2)return terrace(x,z);
 if(x>=48&&x<=54&&Math.abs(z-10)<5)return lower+Math.min(4,Math.ceil((x-48)/.46))*.16;
 if(x>=-68&&x<=47&&z<=-10&&z>=-93){
 let sx=fraction(x,-68,-61.5)*(1-fraction(x,41,47));
 if(z> -41&&x>27)return lower;
 return lower+.67*sx*fraction(z,-93,-83)*(1-fraction(z,-15,-10))
 }
 return lower
}
