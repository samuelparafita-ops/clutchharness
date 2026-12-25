// Herramientas de postura: apoyar al muñeco en un sitio, llevar una mano o un pie a un punto (dos huesos) y girar el tronco
import {T} from './jugador.js';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),_q=new T.Quaternion(),_q2=new T.Quaternion();
export const cl=u=>Math.max(0,Math.min(1,u)),io=u=>{u=cl(u);return u*u*(3-2*u)},eo=u=>1-Math.pow(1-cl(u),3),mix=(a,b,u)=>a+(b-a)*u,bk=u=>{u=cl(u)-1;return 1+2.2*u*u*u+1.2*u*u};
export {V};
export function cuerpo(F){
 const wp=n=>F.nodo(n).getWorldPosition(V());
 const gira=(n,Q)=>{const b=F.nodo(n);b.parent.getWorldQuaternion(_q);b.getWorldQuaternion(_q2);b.quaternion.copy(_q.invert().multiply(Q).multiply(_q2));b.updateMatrixWorld(true)};
 const eje=(n,x,y,z,a)=>gira(n,new T.Quaternion().setFromAxisAngle(V(x,y,z).normalize(),a));
 // pon: clip (o pose ya mezclada, con «ref» = clip) en un punto; ry=0 mira hacia la cámara (+z). El rumbo propio de cada clip se mide una vez y se descuenta
 const rum={};const rumbo=(k,p)=>rum[k]??=(()=>{F.position.set(0,0,0);F.rotation.set(0,0,0);F.lugar(p);const x=wp('upperarm_l').sub(wp('upperarm_r')).add(wp('thigh_l').sub(wp('thigh_r')));return Math.atan2(-x.z,x.x)})();
 const pon=(k,t,x,y,z,ry=0,ref)=>{const p=typeof k=='string'?F.pose(k,t):k;if(typeof k=='string'&&ref===undefined)ref=k;const a=ref?rumbo(ref,p):0;F.position.set(0,0,0);F.rotation.set(0,ry-a,0);const w=F.lugar(p);F.position.set(x-w.x,y,z-w.z);F.updateMatrixWorld(true)};
 const dos=(N,T0,polo,cara,l)=>{F.updateMatrixWorld(true);const A=wp(N[0]),B=wp(N[1]),C=wp(N[2]),l1=A.distanceTo(B),l2=B.distanceTo(C),D=T0.clone().sub(A),d=Math.min(D.length(),(l1+l2)*.992);D.normalize();
  const p=polo.clone();p.addScaledVector(D,-p.dot(D)).normalize();const c=(l1*l1+d*d-l2*l2)/(2*l1*d),sn=Math.sqrt(Math.max(0,1-c*c)),Bn=A.clone().addScaledVector(D,l1*c).addScaledVector(p,l1*sn),Cn=A.clone().addScaledVector(D,d);
  gira(N[0],new T.Quaternion().setFromUnitVectors(B.clone().sub(A).normalize(),Bn.sub(A).normalize()));const B2=wp(N[1]);gira(N[1],new T.Quaternion().setFromUnitVectors(wp(N[2]).sub(B2).normalize(),Cn.sub(B2).normalize()))};
 // mano: dir = hacia dónde apuntan los dedos, hacia = hacia dónde mira la palma
 const mano=(l,T0,polo,dir,hacia)=>{dos(['upperarm_'+l,'lowerarm_'+l,'hand_'+l],T0,polo);if(!dir)return;const h='hand_'+l,H=wp(h);gira(h,new T.Quaternion().setFromUnitVectors(wp('middle_01_'+l).sub(H).normalize(),dir.clone().normalize()));
  const e=wp('middle_01_'+l).sub(H).normalize(),pal=wp('index_01_'+l).sub(wp('pinky_01_'+l)).cross(e).normalize();if(l=='l')pal.negate();const n=hacia.clone();n.addScaledVector(e,-n.dot(e)).normalize();gira(h,new T.Quaternion().setFromAxisAngle(e,Math.atan2(e.dot(pal.clone().cross(n)),pal.dot(n))))};
 // pie: además orienta la punta
 const pie=(l,T0,polo,punta)=>{dos(['thigh_'+l,'calf_'+l,'foot_'+l],T0,polo);if(punta){const f=wp('foot_'+l);gira('foot_'+l,new T.Quaternion().setFromUnitVectors(wp('ball_'+l).sub(f).normalize(),punta.clone().normalize()))}};
 const puno=(l,a)=>{for(const d of['index','middle','ring','pinky'])for(const j of['01','02','03']){const b=F.getObjectByName(`${d}_${j}_${l}`);if(b){b.userData.q0??=b.quaternion.clone();b.quaternion.copy(b.userData.q0);b.rotateX(a)}}};
 // brazos cruzados delante del pecho
 const cruza=()=>{F.updateMatrixWorld(true);const L=wp('upperarm_l'),R=wp('upperarm_r'),x=L.clone().sub(R).setY(0).normalize(),f=V(-x.z,0,x.x);if(f.dot(wp('ball_l').sub(wp('foot_l')))<0)f.negate();const c=L.clone().add(R).multiplyScalar(.5).add(V(0,-.22,0));
  const P=(a,b,e)=>c.clone().addScaledVector(x,a).addScaledVector(f,b).add(V(0,e,0));
  mano('r',P(.13,.235,.0),V(0,-1,0).addScaledVector(x,-.55),x.clone().add(V(0,.25,0)).addScaledVector(f,-.35),f.clone().negate());
  mano('l',P(-.12,.29,.03),V(0,-1,0).addScaledVector(x,.55),x.clone().negate().add(V(0,.15,0)).addScaledVector(f,-.45),f.clone().negate())};
 // mira: gira la cabeza (y un poco el cuello) hasta que la cara apunte a P
 const ib={};const cara=()=>{if(!ib.q){const k=F.skin.skeleton,n=k.bones.findIndex(b=>b.name=='Head'),m=k.boneInverses[n].clone().invert();ib.q=new T.Quaternion().setFromRotationMatrix(m).invert()}return V(0,0,1).applyQuaternion(ib.q).applyQuaternion(F.nodo('Head').getWorldQuaternion(new T.Quaternion()))};
 const mira=(P,k=1)=>{F.updateMatrixWorld(true);for(const [n,p] of[['neck_01',.35],['Head',1]]){const d=P.clone().sub(wp('Head')).normalize(),Q=new T.Quaternion().setFromUnitVectors(cara(),d),a=2*Math.acos(Math.min(1,Math.abs(Q.w)));gira(n,new T.Quaternion().slerp(Q,k*p*Math.min(1,.95/Math.max(a,1e-3))))}};
 return{wp,gira,eje,pon,mano,pie,puno,cruza,mira}}
