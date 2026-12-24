// Figura 3D anatómica (BodyParts3D, CC BY 4.0) con un esqueleto mínimo hecho en el sombreador: cadera, rodilla, tobillo, hombro, codo y tronco.
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
const U={hip:{value:new T.Vector2()},kne:{value:new T.Vector2()},ank:{value:new T.Vector2()},sho:{value:new T.Vector2()},elb:{value:new T.Vector2()},abd:{value:new T.Vector2()},lean:{value:0},head:{value:0},glow:{value:0},pulse:{value:0},ghost:{value:0},rim:{value:new T.Color('#ff5a3c')}};
export {U,T};
const POSE=`
attribute float aArm;varying vec3 vR;varying float vA;
uniform vec2 hip,kne,ank,sho,elb,abd;uniform float lean,head;
mat3 rx(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 rz(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
void rot(inout vec3 p,inout vec3 n,vec3 c,mat3 m){p=c+m*(p-c);n=m*n;}
void pose(inout vec3 p,inout vec3 n){
 bool R=position.x<0.;float sg=R?-1.:1.;float ax=abs(p.x),y=p.y,z=p.z;
 float arm=aArm;
 if(arm>0.){float a=R?elb.x:elb.y,s=R?sho.x:sho.y,b=R?abd.x:abd.y;
  rot(p,n,vec3(sg*.215,1.115,-.035),rx(-a*smoothstep(1.165,1.06,y)*smoothstep(.5,.9,arm)));
  rot(p,n,vec3(sg*.155,1.375,-.03),rz(sg*b*arm)*rx(-s*arm));}
 if(y<1.02){float h=R?hip.x:hip.y,k=R?kne.x:kne.y,a=R?ank.x:ank.y;
  rot(p,n,vec3(sg*.07,.075,-.03),rx(-a*smoothstep(.12,.05,y)));
  rot(p,n,vec3(sg*.082,.452,-.018),rx(k*smoothstep(.53,.38,y)*(1.-arm)));
  float yy=y+(z>0.?z*.25:z*.35);float w=smoothstep(.98,.80,yy)*(1.-arm);
  rot(p,n,vec3(sg*.085,.885,-.012),rx(-h*w));}
 float t=mix(smoothstep(.9,1.2,y),1.,smoothstep(.0,.5,arm));
 rot(p,n,vec3(0.,1.48,-.03),rx(head*smoothstep(1.42,1.52,y)*(1.-arm)));
 rot(p,n,vec3(0.,.95,-.02),rx(lean*t));}
`;
function mat(o,extra,ropa=''){const m=new T.MeshStandardMaterial(o);m.customProgramCacheKey=()=>extra+ropa;m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+POSE).replace('#include <beginnormal_vertex>','vec3 pp=position,pn=normal;vR=position;'+ropa+'pose(pp,pn);vec3 objectNormal=pn;').replace('#include <begin_vertex>','vec3 transformed=pp;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float glow,pulse,ghost;varying vec3 vR;varying float vA;uniform vec3 rim;').replace('#include <color_fragment>','#include <color_fragment>\n'+(ropa?COLOR:'')).replace('#include <opaque_fragment>',extra+'\n#include <opaque_fragment>')};return m}
const clean=g=>{const o=new T.BufferGeometry();for(const k of ['position','normal']){const a=g.attributes[k],f=new Float32Array(a.count*3);for(let i=0;i<a.count;i++){f[3*i]=a.getX(i);f[3*i+1]=a.getY(i);f[3*i+2]=a.getZ(i)}o.setAttribute(k,new T.BufferAttribute(f,3))}o.setIndex(g.index);o.setAttribute('aArm',new T.BufferAttribute(new Float32Array(o.attributes.position.count),1));return o};
// pesos del brazo: componente conexa por debajo de la axila y difusión por la malla
function brazos(g){const p=g.attributes.position,n=p.count,id=new Int32Array(n),M=new Map(),P=[];
 for(let i=0;i<n;i++){const k=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>Math.round(v*5e3)).join();let j=M.get(k);if(j===undefined){j=P.length;M.set(k,j);P.push([p.getX(i),p.getY(i),p.getZ(i)])}id[i]=j}
 const N=P.map(()=>new Set()),ix=g.index?g.index.array:[...Array(n).keys()];for(let i=0;i<ix.length;i+=3)for(let a=0;a<3;a++){const u=id[ix[i+a]],v=id[ix[i+(a+1)%3]];N[u].add(v);N[v].add(u)}
 const flood=Y=>{const m=new Uint8Array(P.length);const st=[];P.forEach((q,i)=>{if(q[1]<.86&&Math.abs(q[0])>.215){m[i]=1;st.push(i)}});while(st.length)for(const v of N[st.pop()])if(!m[v]&&P[v][1]<Y){m[v]=1;st.push(v)}return m};
 let Y=1.0,m=flood(Y);while(Y<1.4){const k=flood(Y+.005);let t=0;for(let i=0;i<P.length;i++)if(k[i]&&Math.abs(P[i][0])<.1)t++;if(t)break;Y+=.005;m=k}
 window.axila=Y;let w=P.map((q,i)=>m[i]&&q[1]<Y-.015?1:Math.abs(q[0])>.2&&q[1]>1?1:0),pin=P.map((q,i)=>(m[i]&&q[1]<Y-.05)||Math.abs(q[0])<.1||(q[1]<Y-.05)||q[1]>1.47||Math.abs(q[0])>.215);
 for(let t=0;t<220;t++){const z=w.slice();for(let i=0;i<w.length;i++)if(!pin[i]&&N[i].size){let a=0;for(const v of N[i])a+=w[v];z[i]=a/N[i].size}w=z}
 const A=g.attributes.aArm;
 // tela y botas: se alisa la malla para que caiga como ropa y no marque el cuerpo
 const tela=P.map((q,i)=>(w[i]<.5?(q[1]>.575&&q[1]<1.435?1:0):(q[1]>1.2?1:0))||(q[1]<.085&&w[i]<.5?1:0));
 const Q=P.map(q=>q.slice());let S=P.map(q=>q.slice());for(let t=0;t<70;t++){const Z=S.map(q=>q);for(let i=0;i<S.length;i++)if(tela[i]&&N[i].size&&!(S[i][1]<.1&&t>14)&&!(w[i]>.5&&t>10)){let a=[0,0,0];for(const v of N[i])for(let k=0;k<3;k++)a[k]+=S[v][k];Z[i]=a.map(v=>v/N[i].size)}S=Z}
 const at=g.attributes.position;for(let i=0;i<n;i++)at.setXYZ(i,...S[id[i]]);
 const nx=[];for(let i=0;i<ix.length;i+=3){const v=[ix[i],ix[i+1],ix[i+2]].map(k=>P[id[k]]);const lo=Math.min(...v.map(q=>q[1])),a=Math.min(...v.map(q=>q[0])),b=Math.max(...v.map(q=>q[0]));if(lo<.80&&lo>.5&&a<0&&b>0)continue;nx.push(ix[i],ix[i+1],ix[i+2])}g.setIndex(nx);for(let i=0;i<n;i++)A.setX(i,w[id[i]])}
// equipación genérica, sin club ni parecido con nadie
const ROPA=`float ay=position.y,axx=abs(position.x);
 float sh=(1.-step(.5,aArm))*smoothstep(.575,.585,ay)*(1.-smoothstep(1.0,1.01,ay));pp+=normal*vec3(position.x*normal.x<0.?.25:1.,1.,1.)*sh*(.022+.016*smoothstep(.80,.58,ay));
 float ca=smoothstep(.955,.96,ay)*(1.-smoothstep(1.43,1.44,ay))*mix(1.,smoothstep(1.20,1.205,ay),step(.5,aArm));pp+=normal*ca*.019;
 pp+=normal*.012*(1.-step(.085,ay));
 vA=aArm;`;
const COLOR=`float y=vR.y;vec3 c=vec3(.085,.09,.105);float sm=.006;
 float brz=smoothstep(.45,.55,vA);
 c=mix(c,vec3(.82,.83,.86),(1.-brz)*step(y,.375));c=mix(c,vec3(.95,.20,.12),(1.-brz)*step(y,.375)*step(.352,y));
 c=mix(c,vec3(.02,.021,.024),(1.-brz)*step(y,.062+.02*step(vR.z,-.02)));
 float s1=(1.-brz)*step(.580,y)*step(y,1.0);c=mix(c,vec3(.028,.030,.036),s1);c=mix(c,vec3(.95,.20,.12),s1*step(y,.598));
 float s2=step(.957,y)*step(y,1.436)*mix(1.,step(1.203,y),brz);c=mix(c,vec3(.70,.71,.75),s2);c=mix(c,vec3(.95,.20,.12),s2*brz*step(y,1.222));
 diffuseColor.rgb=c;`;
export async function figura(){
 const L=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),g=new T.Group();
 const an=await L.loadAsync('lib/anatomy-male.glb'),mu=await L.loadAsync('lib/muscles-male.glb'),cat=await(await fetch('lib/muscles-catalog.json')).json();
 an.scene.updateMatrixWorld(true);mu.scene.updateMatrixWorld(true);
 let sk;an.scene.getObjectByName('skin').traverse(o=>{if(o.isMesh)sk=sk||o});const sg=clean(sk.geometry).applyMatrix4(sk.matrixWorld);brazos(sg);sg.computeVertexNormals();
 const fres='float fr=pow(1.-abs(dot(normalize(normal),normalize(vViewPosition))),2.6);';
 const skin=new T.Mesh(sg,mat({color:'#ffffff',roughness:.62,metalness:.0,transparent:true,side:T.FrontSide},fres+'outgoingLight+=rim*fr*.55;diffuseColor.a=mix(1.,.10+fr*.75,ghost);',ROPA));skin.renderOrder=3;
 let M;mu.scene.traverse(o=>{if(o.isMesh)M=o});const mg=clean(M.geometry).applyMatrix4(M.matrixWorld),part=M.geometry.attributes._part,ix=mg.index.array;
 const bf=new Set(),leg=new Set();cat.forEach((c,i)=>{if(/head of right biceps femoris/.test(c.label))bf.add(i);else if(c.center[1]<.98&&Math.abs(c.center[0])<.2)leg.add(i)});
 const pick=S=>{const o=[];for(let i=0;i<ix.length;i+=3)if(S.has(part.getX(ix[i])))o.push(ix[i],ix[i+1],ix[i+2]);const q=mg.clone();q.setIndex(o);return q};
 const legs=new T.Mesh(pick(leg),mat({color:'#8d8f96',roughness:.6,metalness:.05,transparent:true},fres+'diffuseColor.a=ghost;outgoingLight*=.75;outgoingLight+=rim*fr*.25;'));legs.renderOrder=1;
 const ham=new T.Mesh(pick(bf),mat({color:'#ff3a26',roughness:.35,emissive:'#ff2a14',emissiveIntensity:0,transparent:true},fres+'outgoingLight=mix(vec3(.55,.16,.12),vec3(1.,.17,.08),glow)*(.55+.45*dot(normalize(normal),vec3(.3,.5,.8)))*(1.+glow*.9+pulse*1.2)+vec3(1.,.45,.25)*fr*glow;diffuseColor.a=max(ghost,glow);'));ham.renderOrder=2;
 // el músculo se ve aunque la piel sea opaca: se pinta encima con «glow»
 const over=new T.Mesh(ham.geometry,mat({transparent:true,depthTest:false,depthWrite:false,blending:T.AdditiveBlending},fres+'outgoingLight=vec3(1.,.16,.07)*(.35+pulse*.6);diffuseColor.a=glow*(1.-ghost);'));over.renderOrder=5;
 g.add(legs,ham,skin,over);g.traverse(o=>o.frustumCulled=false);Object.assign(g.userData,{legs,ham,skin,over});return g}
const D=Math.PI/180;
// ciclo de carrera; f=fase en vueltas, a=amplitud 0..1
export function correr(f,a=1){const p=f*2*Math.PI,h=s=>(16+44*Math.sin(p+s))*a*D,k=s=>(14*a+8+50*a*Math.pow(.5+.5*Math.cos(p+s),1.4)*2)*D;
 U.hip.value.set(h(0),h(Math.PI));U.kne.value.set(k(0),k(Math.PI));U.ank.value.set((-12*Math.sin(p))*a*D,(12*Math.sin(p))*a*D);
 U.sho.value.set((-6-46*Math.sin(p))*a*D,(-6+46*Math.sin(p))*a*D);U.elb.value.set((20+70*a)*D,(20+70*a)*D);U.abd.value.set(-8*D*a,-8*D*a);U.lean.value=(3+9*a)*D;U.head.value=-6*D*a;
 return .035*a*Math.abs(Math.sin(p+.6))}
export function postura(o){for(const k in o){const v=o[k];if(Array.isArray(v))U[k].value.set(v[0]*D,v[1]*D);else U[k].value=v*D}}
