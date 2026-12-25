// Futbolista 3D: muñeco CC0 de Quaternius movido con capturas de movimiento reales (CMU), vestido aquí con una equipación negra y azul (o amarilla)
// hecha por código (sin escudo ni patrocinadores y sin parecido con nadie) y con los músculos y huesos de BodyParts3D (CC BY 4.0) dentro de la pierna.
import * as T from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
export {T};
const L=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder),V=(...a)=>new T.Vector3(...a);
const cl=u=>Math.max(0,Math.min(1,u)),ss=(a,b,x)=>{const u=cl((x-a)/(b-a));return u*u*(3-2*u)};
const RUIDO=`varying vec3 vR,vRN;uniform float ghost,glow,pulse,pac,eq,rot;
float hh(vec3 p){return fract(sin(dot(p,vec3(12.9,78.2,37.7)))*43758.5);}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hh(i),hh(i+vec3(1,0,0)),f.x),mix(hh(i+vec3(0,1,0)),hh(i+vec3(1,1,0)),f.x),f.y),mix(mix(hh(i+vec3(0,0,1)),hh(i+vec3(1,0,1)),f.x),mix(hh(i+vec3(0,1,1)),hh(i+vec3(1,1,1)),f.x),f.y),f.z);}
vec3 bump(vec3 n,float h){vec3 a=dFdx(-vViewPosition),b=dFdy(-vViewPosition);vec3 r1=cross(b,n),r2=cross(n,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);vec3 r=abs(d)*n-g;float l=length(r);return l>1e-12?r/l:n;}
`;
export const U={ghost:{value:0},glow:{value:0},pulse:{value:0},tela:{value:0},pac:{value:0},eq:{value:0},rot:{value:0}};
function mat(o,{color='',luz='',h='',vert='',uni={}}){const m=new T.MeshStandardMaterial(o);m.customProgramCacheKey=()=>color+luz+h+vert;
 m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,uni);const decl=Object.keys(uni).map(k=>`uniform sampler2D ${k};`).join('');
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 aR;attribute vec3 aN;varying vec3 vR,vRN;uniform float tela,rot;').replace('#include <begin_vertex>','#include <begin_vertex>\nvR=aR;vRN=aN;'+vert);
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+decl+RUIDO).replace('#include <color_fragment>','#include <color_fragment>\n'+color).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+(h?`{float h=${h};normal=bump(normal,h);}`:'')).replace('#include <opaque_fragment>','float fr=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),.0001,1.),2.6);'+luz+'\n#include <opaque_fragment>')};return m}
// textura del dorsal, del pantalón y de nada más: es la única tipografía de la ropa
function dorsal(){const c=document.createElement('canvas');c.width=1024;c.height=1024;const x=c.getContext('2d');x.textAlign='center';x.fillStyle='#fff';
 x.font='128px ID';x.fillText('RONALDO',512,215);x.font='560px ID';x.save();x.translate(512,730);x.scale(.92,1);x.fillText('9',0,0);x.restore();const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t}
const HUESOS=['pelvis','spine_01','spine_02','spine_03','neck_01','Head','clavicle_l','clavicle_r','upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r','thigh_l','thigh_r','calf_l','calf_r','foot_l','foot_r','ball_l','ball_r'];
export async function jugador(movs,{dor=true}={}){
 const base=await L.loadAsync('lib/mov/16_55.glb'),raiz=base.scene;raiz.updateMatrixWorld(true);const src={};raiz.traverse(o=>{if(o.isSkinnedMesh)src[o.name]=o});
 const B0=src.SuperHero_Male,hue=B0.skeleton.bones,bi=Object.fromEntries(hue.map((b,i)=>[b.name,i]));
 B0.skeleton.update();
 // malla en reposo, en metros, con vértices soldados
 const saca=m=>{const p=m.geometry.attributes.position,n=p.count,A=new Float32Array(n*3),v=V();for(let i=0;i<n;i++){m.getVertexPosition(i,v);v.applyMatrix4(m.matrixWorld);A.set([v.x,v.y,v.z],i*3)}return A};
 const afina=A=>{for(let i=0;i<A.length;i+=3){let [x,y,z]=[A[i],A[i+1],A[i+2]];const ax=Math.abs(x),s=Math.sign(x);
   if(y>1.25&&ax>.15){const w=ss(.15,.27,ax),k=1-(.24-.12*ss(.66,.74,ax))*w;y=1.462+(y-1.462)*k;z=-.065+(z+.065)*k}
   if(y>.9&&y<1.6){const w=ss(.9,1.05,y)*(1-ss(1.42,1.52,y))*(1-ss(.17,.24,ax));x*=1-.10*w;z=-.02+(z+.02)*(1-.10*w)}
   if(y<.92&&ax<.35){const w=(1-ss(.8,.92,y))*ss(.12,.2,y);x=s*(.11+(ax-.11)*(1-.07*w));z=-.045+(z+.045)*(1-.07*w)}
   A[i]=x;A[i+1]=y;A[i+2]=z}return A};
 const inv=hue.map(b=>b.matrixWorld.clone().invert());
 const P=afina(saca(B0)),g0=B0.geometry,n=g0.attributes.position.count,ix=[...g0.index.array],id=new Int32Array(n),M=new Map(),Q=[];
 for(let i=0;i<n;i++){const k=[0,1,2].map(j=>Math.round(P[3*i+j]*4e3)).join();if(!M.has(k)){M.set(k,Q.length);Q.push([P[3*i],P[3*i+1],P[3*i+2]])}id[i]=M.get(k)}
 const N=Q.map(()=>new Set());for(let i=0;i<ix.length;i+=3)for(let a=0;a<3;a++){const u=id[ix[i+a]],v=id[ix[i+(a+1)%3]];if(u!=v){N[u].add(v);N[v].add(u)}}
 const normales=S=>{const R=S.map(()=>[0,0,0]);for(let i=0;i<ix.length;i+=3){const [a,b,c]=[0,1,2].map(k=>id[ix[i+k]]),A=S[a],e=[0,1,2].map(k=>S[b][k]-A[k]),f=[0,1,2].map(k=>S[c][k]-A[k]),x=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];for(const q of[a,b,c])for(let k=0;k<3;k++)R[q][k]+=x[k]}return R.map(r=>{const l=Math.hypot(...r)||1;return r.map(v=>v/l)})};
 const suaviza=(S,en,it,mu=.63)=>{for(let t=0;t<it;t++){const Z=S.slice();for(let i=0;i<S.length;i++)if(en(Q[i])){const a=[0,0,0];for(const v of N[i])for(let k=0;k<3;k++)a[k]+=S[v][k];const f=t%2?-mu:.60;Z[i]=a.map((v,k)=>S[i][k]*(1-f)+f*v/N[i].size)}S=Z}return S};
 const esq=new T.Skeleton(hue,inv),grupo=new T.Group();grupo.add(raiz);for(const k in src)src[k].visible=false;
 const malla=(S,dentro,m,off=()=>0)=>{const Nn=normales(S),g=new T.BufferGeometry(),p=new Float32Array(n*3),nn=new Float32Array(n*3),r=new Float32Array(n*3);
  for(let i=0;i<n;i++){const q=S[id[i]],w=Nn[id[i]],o=off(q,w);const d=Array.isArray(o)?o:[w[0]*o,w[1]*o,w[2]*o];for(let k=0;k<3;k++){p[3*i+k]=q[k]+d[k];nn[3*i+k]=w[k];r[3*i+k]=q[k]}}
  const I=[];for(let i=0;i<ix.length;i+=3)if([0,1,2].every(k=>dentro(Q[id[ix[i+k]]])))I.push(ix[i],ix[i+1],ix[i+2]);
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('aR',new T.BufferAttribute(r,3));g.setAttribute('aN',new T.BufferAttribute(nn,3));g.setAttribute('uv',g0.attributes.uv);g.setAttribute('skinIndex',g0.attributes.skinIndex);g.setAttribute('skinWeight',g0.attributes.skinWeight);g.setIndex(I);
  // normales de la forma ya desplazada, sin costuras
  const D=S.map(()=>null);for(let i=0;i<n;i++)D[id[i]]=[p[3*i],p[3*i+1],p[3*i+2]];const N2=normales(D);for(let i=0;i<n;i++)nn.set(N2[id[i]],3*i);g.setAttribute('normal',new T.BufferAttribute(nn.slice(),3));
  return piel(g,m)};
 const piel=(g,m)=>{const o=new T.SkinnedMesh(g,m);o.frustumCulled=false;o.castShadow=o.receiveShadow=true;o.bind(esq,new T.Matrix4());grupo.add(o);return o};
 const fan='diffuseColor.a*=mix(1.,.0,ghost);';
 // piel; bajo el pelo se pinta el cuero cabelludo para que no se vea calva cuando agacha la cabeza
 const cor=Math.max(...Q.map(q=>q[1])).toFixed(4),mp=B0.material,skin=malla(Q,()=>true,mat({map:mp.map,normalMap:mp.normalMap,normalScale:new T.Vector2(.55,.55),roughness:.52,transparent:true},{color:`float ax=abs(vR.x);
  if(ghost<.01){float cu=length(vec2(vR.x/.084,(vR.y-1.565)/(vR.z>-.03?.088:.060)));if(vR.y>.72&&vR.y<1.475&&ax<.345&&cu>1.12)discard;if(vR.y>.90&&vR.y<1.0)discard;if(vR.y<(pac>.5?.135:.375))discard;}
  float cue=0.;{float h=vR.y-${cor}+.235,fz=vR.z+.02,l=fz<0.?.060+.052*smoothstep(-.07,0.,fz):.112+.060*smoothstep(0.,.08,fz);if(ax<.12)cue=smoothstep(-.004,.006,h-l)*(1.-ghost);diffuseColor.rgb=mix(diffuseColor.rgb,pac>.5?vec3(.060,.024,.010):diffuseColor.rgb*.45,cue);}
  diffuseColor.rgb*=pac>.5?vec3(1.18,1.12,1.1):vec3(.92,.82,.76);`,luz:'outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.4,cue*pac);{vec3 dk=(vR-vec3(-.108,.545,.015))/vec3(.085,.105,.12);float kg=exp(-dot(dk,dk)*1.3)*glow*(1.-ghost);outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.2,.30,.25)+vec3(.85,.05,.02)*(.35+pulse*.8),kg);}outgoingLight+=vec3(.45,.55,1.)*fr*.9*ghost;diffuseColor.a=mix(1.,.07+fr*.7,ghost);'}));skin.renderOrder=3;
 // camiseta
 const tors=suaviza(Q,q=>q[1]>.80&&q[1]<1.56&&Math.abs(q[0])<.42,40);
 for(let t=0;t<26;t++){const Z=tors.slice();for(let i=0;i<tors.length;i++)if(Q[i][1]>.82&&Q[i][1]<1.32&&Math.abs(Q[i][0])<.19){const a=[0,0,0];for(const v of N[i])for(let k=0;k<3;k++)a[k]+=tors[v][k];const f=.6*(1-ss(1.18,1.32,Q[i][1]));Z[i]=a.map((v,k)=>k==1?tors[i][1]:tors[i][k]*(1-f)+f*v/N[i].size)}for(let i=0;i<Z.length;i++)tors[i]=Z[i]}
 const cam=malla(tors,q=>q[1]>.80&&q[1]<1.60&&Math.abs(q[0])<.46,mat({roughness:.78,side:T.DoubleSide,transparent:true,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-400},{uni:{dor:{value:dorsal()}},h:`(ns(vec3(vR.x*7.+vR.y*5.,vR.y*3.5-vR.x*6.,vR.z*5.))*.020+ns(vec3(vR.x*16.-vR.y*13.,vR.y*9.,vR.z*11.))*.007)*(1.-.5*smoothstep(1.2,1.4,vR.y))`,
  color:`float ax=abs(vR.x);float man=smoothstep(.185,.20,ax+(vR.y-1.42)*.25*step(1.2,vR.y))*step(1.2,vR.y);
  if(vR.y<.875&&ax<.3)discard;if(ax>.375)discard;float cu=length(vec2(vR.x/.084,(vR.y-1.565)/(vR.z>-.03?.088:.060)));if(cu<1.||vR.y>1.555)discard;
  float w=fract(vR.x/.092+.25);vec3 az=vec3(.010,.075,.42),ma=vec3(.006,.007,.010),mr=ma,rb=vec3(.75,.77,.80);if(eq>.5){az=ma=vec3(.92,.62,.02);mr=ma;rb=vec3(.01,.22,.07);}
  vec3 c=mix(ma,az,smoothstep(.47,.49,w));c=mix(c,mr,smoothstep(.455,.47,w)*(1.-smoothstep(.49,.505,w)));c=mix(c,mr,max(smoothstep(.985,1.,w),1.-smoothstep(0.,.015,w)));
  vec3 m2=mix(ma,az,smoothstep(.333,.335,ax));m2=mix(m2,rb,smoothstep(.329,.331,ax)*(1.-smoothstep(.336,.338,ax)));c=mix(c,m2,man);
  if(cu<1.20)c=az;if(cu<1.20&&eq>.5)c=rb;if(cu>1.17&&cu<1.20)c=rb;
  if(vRN.z<0.&&man<.5){vec2 u=vec2(.5-vR.x/.40,(vR.y-1.02)/.45);vec4 d=texture2D(dor,u);if(u.y>0.&&u.y<1.)c=mix(c,eq>.5?vec3(.01,.20,.07):vec3(.86),d.a);}
  if(pac>.5){c=mix(vec3(.60,.63,.66),vec3(.52,.55,.58),man);if(cu<1.20)c=vec3(.16,.18,.21);}if(!gl_FrontFacing)c*=.35;diffuseColor.rgb=c;`,luz:'outgoingLight+=diffuseColor.rgb*fr*.7;'+fan}),
  (q,w)=>{const ax=Math.abs(q[0]);if(ax>.2&&q[1]>1.25){const u=ss(.2,.37,ax);return[0,w[1]*(.012+.020*u)-.006*u,w[2]*(.012+.016*u)]}const u=1-ss(.88,1.30,q[1]);const o=.014+.034*u;return[w[0]*(o+.004),w[1]*o*.3,w[2]*o+(q[2]<0?-1:.4)*.010*Math.sin(Math.PI*cl((q[1]-.95)/.4))]});cam.renderOrder=6;
 // pantalón
 const cad=suaviza(Q,q=>q[1]>.50&&q[1]<1.12&&Math.abs(q[0])<.34,40);
 const pan=malla(cad,q=>q[1]>.50&&q[1]<1.06&&Math.abs(q[0])<.36,mat({roughness:.8,side:T.DoubleSide,transparent:true},{h:'ns(vec3(vR.x*9.+vR.y*6.,vR.y*4.,vR.z*9.))*.020+ns(vec3(vR.x*18.,vR.y*7.,vR.z*18.))*.006',
  color:`if(vR.y<.635||vR.y>.91)discard;vec3 c=eq>.5?vec3(.012,.05,.36):vec3(.008,.009,.012);vec3 ri=eq>.5?vec3(.85):vec3(.010,.075,.42);float la=smoothstep(.0,.004,abs(vR.x)-.176)*step(abs(vR.z+.03),.017);c=mix(c,ri,la);if(vR.y<.648)c=ri;if(pac>.5)c=vec3(.03,.035,.045);if(!gl_FrontFacing)c*=.4;diffuseColor.rgb=c;`,luz:'outgoingLight+=diffuseColor.rgb*fr*.9;'+fan}),
  (q,w)=>{const u=1-ss(.62,.95,q[1]),d=(q[0]*w[0]<0?.45:1);return[w[0]*(.012+.030*u)*d,0,w[2]*(.012+.034*u)]});pan.renderOrder=5;
 // medias y botas
 const cal=suaviza(Q,q=>q[1]<.47&&q[1]>.13,10);
 const med=malla(cal,q=>q[1]<.50,mat({roughness:.9,transparent:true},{h:'sin(vR.y*900.)*.00012+ns(vR*vec3(14.,30.,14.))*.004',color:`if(vR.y>(pac>.5?.165:.405)||vR.y<.096)discard;vec3 c=eq>.5?vec3(.82):vec3(.008,.009,.012);if(vR.y>.355&&vR.y<.385)c=eq>.5?vec3(.01,.22,.07):vec3(.010,.075,.42);if(pac>.5)c=vec3(.75);diffuseColor.rgb=c;`,luz:'outgoingLight+=diffuseColor.rgb*fr*.9;'+fan}),(q)=>.006+.006*ss(.12,.09,q[1]));med.renderOrder=4;
 const pie=suaviza(Q,q=>q[1]<.12,24,.30);
 const bot=malla(pie,q=>q[1]<.17,mat({roughness:.28,metalness:.05,transparent:true,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-300},{color:`float az=vR.z;if(vR.y>.088+.035*smoothstep(.0,-.10,az))discard;vec3 c=vec3(.88,.90,.93);if(pac>.5)c=vec3(.02,.05,.16);if(vR.y<.014)c=pac>.5?vec3(.85):vec3(.95,.16,.05);if(abs(vR.x)>.13&&abs(vR.z+.01-vR.y*.5)<.012)c=vec3(.95,.16,.05);diffuseColor.rgb=c;`,luz:fan}),(q,w)=>[w[0]*.017,Math.max(w[1],0)*.014,w[2]*.020]);bot.renderOrder=7;
 // ojos y cejas
 for(const k of['Eyes','Eyebrows']){const o=src[k],p=saca(o),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setIndex(o.geometry.index);for(const a of['uv','skinWeight'])g.setAttribute(a,o.geometry.attributes[a]);
  const si=o.geometry.attributes.skinIndex,s2=new Uint16Array(si.count*4);for(let i=0;i<s2.length;i++)s2[i]=bi[o.skeleton.bones[si.array[i]].name];g.setAttribute('skinIndex',new T.BufferAttribute(s2,4));g.computeVertexNormals();const m=k=='Eyes'?new T.MeshStandardMaterial({map:o.material.map,roughness:.2}):new T.MeshStandardMaterial({color:'#120b08',roughness:.9});const e=piel(g,m);e.name=k}
 // pelo corto y rizado: rizos sueltos sobre el cuero cabelludo
 const NQ=normales(Q),cab=[];let top=0;Q.forEach(q=>top=Math.max(top,q[1]));
 const tri=[];for(let i=0;i<ix.length;i+=3){const t=[0,1,2].map(k=>id[ix[i+k]]);const c=[0,1,2].map(k=>(Q[t[0]][k]+Q[t[1]][k]+Q[t[2]][k])/3);if(c[1]>top-.21&&Math.abs(c[0])<.12)tri.push([t,c])}
 let sd=5;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;const pelo=(x,y,z)=>{const h=y-(top-.235)-(rnd()-.5)*.005,fz=z+.02;return h>.112+ss(.0,.08,fz)*.060||(fz<0&&h>.060+ss(-.07,.0,fz)*.052)};
 for(const [t,c] of tri){const a=Q[t[0]],b=Q[t[1]],d=Q[t[2]],e=V(b[0]-a[0],b[1]-a[1],b[2]-a[2]),f=V(d[0]-a[0],d[1]-a[1],d[2]-a[2]),ar=e.clone().cross(f).length()/2;let m=ar*150000;while(m>rnd()){m--;let u=rnd(),v=rnd();if(u+v>1){u=1-u;v=1-v}const p=a.map((q,k)=>q+(b[k]-q)*u+(d[k]-q)*v);if(!pelo(...p))continue;const nn=NQ[t[0]];cab.push([p,nn])}}
 const rz=new T.InstancedMesh(new T.TorusGeometry(.0062,.0026,5,9),new T.MeshStandardMaterial({color:'#16100d',roughness:.75}),cab.length),MM=new T.Matrix4(),qq=new T.Quaternion(),hi=inv[bi.Head];
 cab.forEach(([p,nn],i)=>{const al=ss(top-.10,top-.03,p[1]),o=-.001+rnd()*.013*al,s=.42+al*.75+rnd()*.3;qq.setFromEuler(new T.Euler(rnd()*6,rnd()*6,rnd()*6));MM.compose(V(p[0]+nn[0]*o,p[1]+nn[1]*o,p[2]+nn[2]*o),qq,V(s,s,s)).premultiply(hi);rz.setMatrixAt(i,MM)});rz.castShadow=true;rz.frustumCulled=false;hue[bi.Head].add(rz);
 // músculos dentro de la pierna, con el mismo esqueleto
 const mu=await L.loadAsync('lib/muscles-male.glb'),cat=await(await fetch('lib/muscles-catalog.json')).json();mu.scene.updateMatrixWorld(true);let Mm;mu.scene.traverse(o=>{if(o.isMesh)Mm=o});
 const mp2=Mm.geometry.attributes.position,part=Mm.geometry.attributes._part,mix_=Mm.geometry.index.array,v=V();
 const saque=(S,mp2_=mp2,part_=part,mix_2=mix_,mw=Mm.matrixWorld)=>{const I=[],re=new Map(),p=[],si=[],sw=[];for(let i=0;i<mix_2.length;i++){const k=mix_2[i];if(!S.has(part_.getX(mix_2[i-i%3])))continue;if(!re.has(k)){re.set(k,p.length/3);v.fromBufferAttribute(mp2_,k).applyMatrix4(mw);const s=v.x<0?-1:1,y=v.y+.087,ap=.84+.16*ss(.80,1.0,y),x=s*(.11+(Math.abs(v.x)+.025-.11)*ap),z=-.048+(v.z-.025+.048)*ap;p.push(x,y,z);const r=s<0?'r':'l',hp=ss(.93,1.02,y),kn=1-ss(.50,.58,y),an=1-ss(.07,.13,y);
    si.push(bi.pelvis,bi['thigh_'+r],bi['calf_'+r],bi['foot_'+r]);sw.push(hp,(1-hp)*(1-kn),(1-hp)*kn*(1-an),(1-hp)*kn*an)}I.push(re.get(k))}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('aR',g.attributes.position);g.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(sw,4));g.setIndex(I);g.computeVertexNormals();g.setAttribute('aN',g.attributes.normal);return g};
 const leg=new Set();cat.forEach((c,i)=>{if(c.center[1]<.98&&Math.abs(c.center[0])<.2)leg.add(i)});
 const fib='ns(vec3(vR.x*160.,vR.y*7.,vR.z*160.))*.0035';
 const legs=piel(saque(leg),mat({color:'#5b5f69',roughness:.45,transparent:true},{h:fib,color:'if(vR.x<0.&&vR.y>.45&&vR.y<.60&&vR.z>-.045)discard;diffuseColor.rgb*=.75+.5*ns(vec3(vR.x*160.,vR.y*7.,vR.z*160.));',luz:'if(ghost<.01)discard;diffuseColor.a=ghost;outgoingLight*=mix(1.,.5,glow);outgoingLight+=vec3(.5,.6,1.)*fr*.18;'}));legs.renderOrder=1;legs.castShadow=false;const qs=new Set();cat.forEach((c,i)=>{if(/vastus|rectus femoris/i.test(JSON.stringify(c))&&c.center[0]<0)qs.add(i)});const qd=piel(saque(qs),mat({color:'#e8301a',roughness:.45,transparent:true},{h:fib,color:'diffuseColor.rgb*=.75+.5*ns(vec3(vR.x*160.,vR.y*7.,vR.z*160.));',luz:'diffuseColor.a=1.;outgoingLight+=vec3(.9,.12,.03)*(.22+fr*.9);'}));qd.renderOrder=2;qd.castShadow=false;qd.scale.setScalar(1.0);
 // huesos de la rodilla: con «rot» la rótula sube, que es lo que pasa cuando se rompe el tendón rotuliano
 const sk=await L.loadAsync('lib/skeleton-male.glb'),sc=await(await fetch('lib/skeleton-catalog.json')).json();sk.scene.updateMatrixWorld(true);const nom=Object.fromEntries(sc.map(c=>[Object.values(c).find(v=>/^fma\d+$/i.test(v))||'FMA'+c.fma,c.label]));
 const hueso=re=>{const P=[],I=[];sk.scene.traverse(o=>{let n=o.name,l;for(let q=o;q&&!l;q=q.parent)l=nom[q.name];if(!o.isMesh||!l||!re.test(l))return;const p=o.geometry.attributes.position,b=P.length/3;for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld);P.push(v.x,v.y,v.z)}for(const i of o.geometry.index.array)I.push(i+b)});return saque(new Set([0]),new T.Float32BufferAttribute(P,3),{getX:()=>0},I,new T.Matrix4())};
 const sube='transformed.y+=rot*.040;transformed.z+=rot*.004;',mh=(vert='')=>mat({color:'#e9dcc0',roughness:.55,transparent:true},{vert,h:'ns(vR*140.)*.0008',luz:'if(ghost<.01)discard;diffuseColor.a=ghost;outgoingLight+=vec3(.5,.6,1.)*fr*.25;'});
 const ho=piel(hueso(/^(Left|Right) (femur|tibia|fibula)$|Left patella/),mh());ho.renderOrder=1;ho.castShadow=false;const rgeo=hueso(/^Right patella$/),rotula=piel(rgeo,mh(sube));rotula.renderOrder=2;rotula.castShadow=false;
 // tendón rotuliano: cinta de fibras del polo de la rótula a la tibia, partida en dos mitades
 rgeo.computeBoundingBox();const rb=rgeo.boundingBox,rx=(rb.min.x+rb.max.x)/2,y1=rb.min.y+.010,y0=y1-.062,zt=rb.max.z-.006;
 const cinta=(a,b,arriba)=>{const g=new T.CylinderGeometry(1,1,1,28,24,false),p=g.attributes.position,si=[],sw=[];for(let i=0;i<p.count;i++){const u=p.getY(i)+.5,y=a+(b-a)*u,w=(y-y0)/(y1-y0),roto=arriba?1-u:u,de=roto>.55?(roto-.55)*.016*Math.sin(Math.atan2(p.getZ(i),p.getX(i))*9):0;p.setXYZ(i,rx+p.getX(i)*(.0105+.0045*w),y+de,zt-.010*(1-w)+p.getZ(i)*.0042);const kn=1-ss(.50,.58,y);si.push(bi.thigh_r,bi.calf_r,0,0);sw.push(1-kn,kn,0,0)}g.computeVertexNormals();g.setAttribute('aR',p.clone());g.setAttribute('aN',g.attributes.normal);g.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(sw,4));
  const m=piel(g,mat({color:'#ff3a22',roughness:.35,transparent:true},{vert:arriba?sube:'',h:'ns(vec3(vR.x*420.,vR.y*12.,vR.z*420.))*.0014',luz:'if(ghost<.01)discard;diffuseColor.a=ghost;outgoingLight=outgoingLight*(.9+glow*.4)+vec3(1.,.10,.04)*glow*(.35+pulse*1.0)+vec3(1.,.6,.35)*fr*glow;'}));m.renderOrder=2;m.castShadow=false;return m};
 const ym=(y0+y1)/2-.004,ten=[cinta(ym,y1,true),cinta(y0,ym,false)];window.RY=[rx,y0,y1,zt];window.REP=Object.fromEntries(['thigh_r','calf_r','foot_r','ball_r'].map(k=>[k,new T.Vector3().setFromMatrixPosition(inv[bi[k]].clone().invert()).toArray().map(v=>+v.toFixed(3))]));
 // movimiento: cada clip se muestrea a mano para poder mezclar, repetir y ralentizar sin perder un fotograma
 const clip={};for(const k of movs){const c=(await L.loadAsync(`lib/mov/${k}.glb`)).animations[0];clip[k]={d:c.duration,t:c.tracks.map(t=>[t.name,t.createInterpolant()])}}
 const paciente=b=>{U.pac.value=b?1:0;rz.visible=b;rz.material.color.set('#4a2c18')};
 const nodo=k=>hue[bi[k]]||raiz.getObjectByName(k);
 const pose=(k,t)=>{const c=clip[k],o={};t=Math.max(0,Math.min(c.d,t));for(const [nm,i] of c.t)o[nm]=[...i.evaluate(t)];return o};
 const mezcla=(a,b,u)=>{if(u<=0)return a;if(u>=1)return b;const o={},q=new T.Quaternion(),w=new T.Quaternion();for(const k in a){if(!b[k]){o[k]=a[k];continue}o[k]=a[k].length==4?q.fromArray(a[k]).slerp(w.fromArray(b[k]),u).toArray():a[k].map((v,i)=>v+(b[k][i]-v)*u)}return o};
 const RP='root.position',PP='pelvis.position';
 const aplica=p=>{for(const k in p){const [b,q]=k.split('.');const o=nodo(b);if(q=='quaternion')o.quaternion.fromArray(p[k]).normalize();else o[q].fromArray(p[k])}for(const k of['foot_l','foot_r']){const b=hue[bi[k]],a=b.quaternion.angleTo(rep[k]);if(a>.62)b.quaternion.slerp(rep[k],1-(.62+(a-.62)*.15)/a)}hue[bi.upperarm_l].position.copy(oa.l);hue[bi.upperarm_r].position.copy(oa.r)};
 const rep={foot_l:hue[bi.foot_l].quaternion.clone(),foot_r:hue[bi.foot_r].quaternion.clone()};
 const oa={l:hue[bi.upperarm_l].position.clone().multiplyScalar(.90),r:hue[bi.upperarm_r].position.clone().multiplyScalar(.90)};hue[bi.Head].scale.setScalar(1.06);
 for(const h of['l','r'])for(const [d,a] of[['index',.35],['middle',.45],['ring',.5],['pinky',.5]])for(const j of['01','02','03']){const b=raiz.getObjectByName(`${d}_${j}_${h}`);if(b)b.rotateX(a*1)}
 // paso hacia delante de un clip, en espacio del modelo
 const v2=V(),lugar=(p)=>{aplica(p);grupo.updateMatrixWorld(true);return nodo('pelvis').getWorldPosition(v2).clone()};
 const opaco=[skin,cam,pan,med,bot];const fantasma=()=>{const g=U.ghost.value>0;for(const m of opaco){if(m.material.transparent!==g){m.material.transparent=g;m.material.needsUpdate=true}m.renderOrder=g?3:0}};
 Object.assign(grupo,{fantasma,paciente,med,pan,bot,pose,mezcla,aplica,clip,nodo,lugar,skin,cam:cam,legs,ten,rotula});return grupo}
