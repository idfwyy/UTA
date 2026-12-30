import {ragdoll} from './fall.js'
import R from '@dimforge/rapier3d-compat'
import * as T from 'three'
import {yAt} from './ground.js'
import {scooter,squirrel,part} from './props.js'
const V=T.Vector3,Q=T.Quaternion,Y=new V(0,1,0),damp=T.MathUtils.damp
export async function simulation(scene,actors,boxes){
 await R.init()
 const world=new R.World({x:0,y:-9.81,z:0}),dt=1/60
 world.timestep=dt
 const staticBox=(x,y,z,w,h,d)=>world.createCollider(R.ColliderDesc.cuboid(w/2,h/2,d/2).setTranslation(x,y,z).setFriction(.76))
 staticBox(0,-.45,0,145,1,145)
 staticBox(-2,.335,-28,19,.77,29.6)
 for(let i=0;i<5;i++)staticBox(-1.35,.025+.067*(i+1),-10.68-i*.56,17.3,.05+.134*(i+1),.56)
 for(let [x,z,w,d] of boxes)staticBox(x,yAt(x,z)+1,z,w,2,d)
 const kin=(x,y,z,shape)=>{
 const b=world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(x,y,z))
 world.createCollider(shape.setFriction(.62),b);return b
 }
 let bodies=actors.map(a=>{let p=a.root.position;return kin(p.x,p.y+.9,p.z,R.ColliderDesc.capsule(.59,.236))})
 let player=kin(0,1,-22,R.ColliderDesc.capsule(.58,.25))
 const driver=world.createCharacterController(.008)
 driver.enableSlide=true
 const {bike,wheels}=scooter(scene),rider=actors[2],walker=actors[1],sitter=actors[3]
 const ax=new V(0,0,1)
 let velocity=1.23,turn=0,wait=0,sitClock=0
 const pet=squirrel(scene),nut=part(scene,new T.IcosahedronGeometry(.042,2),0x90512d,0,0,0)
 const seed=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(-.61,1.05,-15.2).setLinearDamping(.43).setAngularDamping(.85))
 world.createCollider(R.ColliderDesc.ball(.042).setMass(.038).setRestitution(.49).setFriction(.64),seed)
 seed.setLinvel({x:.19,y:.2,z:.2},true)
 const critter=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(-.45,.85,-17.45).lockRotations().setCcdEnabled(true))
 world.createCollider(R.ColliderDesc.ball(.127).setFriction(.81).setMass(.48),critter)
 let hop=.5,tail=0,tailV=0,aim=0;pet.rotation.y=-1.23
 let pathT=0,rideV=2.4,angle=Math.PI/2,lean=0,crash=null
 const loop=new T.CatmullRomCurve3([[8,-5.6],[12,-4],[11.7,1],[10.5,3],[4,2],[1,-.6],[2,-4.9]].map(([x,z])=>new V(x,.05,z)),true)
 const length=loop.getLength()
 function tip(){
 if(crash)return
 let p=bike.position
 const b=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(p.x,p.y+.28,p.z).setRotation(bike.quaternion).setAngularDamping(1.8).setLinearDamping(1.7).setCcdEnabled(true))
 world.createCollider(R.ColliderDesc.cuboid(.1,.08,.55).setTranslation(0,-.2,0).setMass(9).setCollisionGroups(0x0002fffb).setRestitution(.22),b)
 world.createCollider(R.ColliderDesc.cuboid(.285,.045,.05).setTranslation(0,.96,.39).setMass(2).setCollisionGroups(0x0002fffb),b)
 b.setAngvel(ax.clone().applyQuaternion(bike.quaternion).multiplyScalar(3.8),true)
 bodies[2].setEnabled(false)
 const fall=ragdoll(world,rider,new V(1.62,.37,rideV*.76).applyQuaternion(bike.quaternion))
 rider.rag=fall
 crash={b,fall,t:0,from:p.clone(),q:bike.quaternion.clone()}
 }
 function ride(){
 if(crash){
 const {b,fall,from,q}=crash
 const u=T.MathUtils.smoothstep(crash.t+=dt,1.9,4.0)
 bike.quaternion.copy(b.rotation()).slerp(q,u)
 bike.position.copy(b.translation()).sub(new V(0,.28,0).applyQuaternion(bike.quaternion)).lerp(from,u)
 rider.crashed=true
 rider.weight=T.MathUtils.smoothstep(crash.t,0,.18)*(1-T.MathUtils.smoothstep(crash.t,1.85,2.36))
 rider.root.quaternion.copy(q)
 let fallPoint=fall.position()
 fallPoint.y=.05
 rider.root.position.copy(fallPoint).lerp(from.clone().add(new V(0,.155,0)),T.MathUtils.smoothstep(crash.t,2.87,4))
 if(crash.t>1.9)rider.play('LayToIdle')
 if(u===1){
 world.removeRigidBody(b);fall.remove();rider.rag=null;crash=null;rideV=0;rider.crashed=false;rider.play('Idle_Loop');bodies[2].setEnabled(true)
 }return
 }
 rideV=damp(rideV,2.46,2,dt)
 pathT=(pathT+dt*rideV/length)%1
 const p=loop.getPointAt(pathT),v=loop.getTangentAt(pathT)
 const delta=T.MathUtils.euclideanModulo(Math.atan2(v.x,v.z)-angle+Math.PI,2*Math.PI)-Math.PI
 angle+=delta
 lean=damp(lean,T.MathUtils.clamp(-rideV*delta/(9.81*dt),-.35,.35),6,dt)
 bike.position.copy(p);bike.rotation.set(0,angle,lean,'YXZ')
 rider.root.position.copy(p).add(new V(0,.155,0).applyQuaternion(bike.quaternion))
 rider.root.quaternion.copy(bike.quaternion)
 for(let w of wheels)w.rotation.x+=rideV*dt/.11
 let pp=player.translation()
 if(Math.hypot(pp.x-p.x,pp.z-p.z)<.99&&rideV>1.4)tip()
 }
 function step(eye){
 player.setNextKinematicTranslation({x:eye.x,y:yAt(eye.x,eye.z)+.85,z:eye.z})
 let p=walker.root.position
 let dist=Math.hypot(p.x-eye.x,p.z-eye.z)
 let dir=turn%2?-1:1
 let jog=turn%4===1
 let target=Math.min(jog?2.42:1.23,Math.sqrt(Math.max(0,(dir>0?6.7-p.x:p.x+7.8)*4)))
 let arriving=target<.08
 if(dist<1.33||wait>0)target=0
 velocity=damp(velocity,target,6,dt)
 if(wait>0){
 wait-=dt
 walker.root.rotation.y=Math.PI/2+Math.PI*(turn-1+T.MathUtils.smoothstep(1.52-wait,.28,1.34))
 }else if(arriving&&dist>=1.33){turn++;wait=1.52}
 p.x+=velocity*dt*dir;p.y=yAt(p.x,p.z)
 walker.play(velocity<.14?'Idle_Loop':jog?'Jog_Fwd_Loop':'Walk_Loop')
 if(velocity>=.14)walker.action.setEffectiveTimeScale(velocity/(jog?2.83:1.17))
 sitClock=(sitClock+dt)%28
 sitter.play(sitClock<16?'Sitting_Idle_Loop':sitClock<18.5?'Sitting_Exit':sitClock<25.5?'Idle_FoldArms_Loop':'Sitting_Enter')
 ride()
 for(let a of actors){
 let v=a.root.position
 bodies[a.i].setNextKinematicTranslation({x:v.x,y:v.y+.89,z:v.z})
 }
 if((hop-=dt)<=0&&Math.abs(critter.linvel().y)<.15){
 let v=critter.translation()
 if(Math.abs(v.z-(aim?-18.3:-15.53))<.62)aim=1-aim
 critter.setLinvel({x:(-.65-v.x)*1.7,y:1.87,z:aim?-1.74:1.74},true)
 hop=.48+(aim?.24:.57)
 }
 world.step()
 nut.position.copy(seed.translation());nut.quaternion.copy(seed.rotation())
 let v=critter.linvel()
 pet.position.copy(critter.translation());pet.position.y-=.12;pet.rotation.y=damp(pet.rotation.y,aim?-2.68:-.6,12,dt)
 let spine=pet.userData.spine
 spine.rotation.x=damp(spine.rotation.x,Math.abs(v.z)>.5?1.13-v.y*.18:.08,23,dt)
 tailV+=(81*(-spine.rotation.x*.72-tail)-12*tailV)*dt;tail+=tailV*dt;pet.userData.tail.rotation.x=tail
 }
 function move(x,z,dx,dz){
 const skip=c=>c.parent()!==player&&(c.parent()!=null||c.translation().y>=1)
 player.setTranslation({x,y:yAt(x,z)+.87,z},false)
 driver.computeColliderMovement(player.collider(0),{x:dx,y:0,z:dz},undefined,undefined,skip)
 const m=driver.computedMovement()
 return [T.MathUtils.clamp(x+m.x,-15,24),T.MathUtils.clamp(z+m.z,-32,13)]
 }
 return {step,move,world,tip,pet,bike}
}
