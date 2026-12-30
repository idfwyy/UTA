// Invisible collision proxies follow measured VRM segment lengths. Visual meshes
// remain skinned to their original rig. Release to the get-up action from the hips.
import R from '@dimforge/rapier3d-compat'
import * as T from 'three'
const V=T.Vector3,Q=T.Quaternion,wp=b=>b.getWorldPosition(new V())
export function ragdoll(world,a,v){
 const links=[],lookup={}
 function link(from,to,parent,r,m){
 const node=a.bone(from),end=a.bone(to)
 let x=wp(node),y=wp(end),d=y.clone().sub(x),origin=x.clone().lerp(y,.5)
 const initial=new Q().setFromUnitVectors(new V(0,1,0),d.clone().normalize())
 const body=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(...origin.toArray()).setRotation(initial).setAngularDamping(4).setLinearDamping(1.08).setCcdEnabled(true))
 world.createCollider(R.ColliderDesc.capsule(Math.max(.01,d.length()/2-r*.86),r).setCollisionGroups(0x0004fffd).setRestitution(.04).setFriction(.7).setMass(m),body)
 body.setLinvel(v,true)
 let info={body,node,end,origin,initial}
 if(parent){
 let p=lookup[parent]
 let joint=R.JointData.spherical(x.clone().sub(p.origin).applyQuaternion(p.initial.clone().invert()),x.clone().sub(origin).applyQuaternion(initial.clone().invert()))
 world.createImpulseJoint(joint,p.body,body,true).setContactsEnabled(false)
 }
 links.push(info);lookup[from]=info
 }
 link('hips','chest',null,.137,19)
 link('chest','neck','hips',.146,14)
 link('neck','head','chest',.112,5)
 for(let s of ['left','right']){
 link(s+'UpperArm',s+'LowerArm','chest',.071,3)
 link(s+'LowerArm',s+'Hand',s+'UpperArm',.052,2)
 link(s+'UpperLeg',s+'LowerLeg','hips',.099,7)
 link(s+'LowerLeg',s+'Foot',s+'UpperLeg',.066,5)
 }
 return {
 position(){return new V().copy(links[0].body.translation())},
 pose(weight){
 let target=this.position().add(new V(0,-.059,0))
 let hip=links[0].node
 hip.position.lerp(hip.parent.worldToLocal(target),weight)
 for(let {node,end,body} of links){
 let q=node.parent.getWorldQuaternion(new Q())
 let d=wp(end).sub(wp(node)).normalize()
 let u=new V(0,1,0).applyQuaternion(body.rotation())
 let delta=new Q().setFromUnitVectors(d,u)
 node.quaternion.premultiply(new Q().slerp(q.clone().invert().multiply(delta).multiply(q),weight))
 }
 },
 remove(){links.forEach(l=>world.removeRigidBody(l.body))}
 }
}
