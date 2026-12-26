// La clave es pública: sin haber entrado con una cuenta autorizada, la base de datos no devuelve nada.
const BASE='https://llotagulidktwfajvruc.supabase.co',CLAVE='sb_publishable_gxrORTDmZb7UwIb0roiJRA_jBRsjvPu',GUARDADA='clutch-panel';
const $=i=>document.getElementById(i),tabla=document.querySelector('table');
let token='',filas=[];

async function sesion(tipo,datos){
 const r=await fetch(`${BASE}/auth/v1/token?grant_type=${tipo}`,{method:'POST',headers:{apikey:CLAVE,'Content-Type':'application/json'},body:JSON.stringify(datos)});
 if(!r.ok)throw Object.assign(new Error('sesion'),{estado:r.status});
 const s=await r.json();token=s.access_token;localStorage.setItem(GUARDADA,s.refresh_token);
}
async function pedir(ruta,opciones={},reintento=true){
 const r=await fetch(`${BASE}/rest/v1/${ruta}`,{...opciones,headers:{apikey:CLAVE,Authorization:`Bearer ${token}`,'Content-Type':'application/json',...opciones.headers}});
 if(r.status===401&&reintento){await sesion('refresh_token',{refresh_token:localStorage.getItem(GUARDADA)});return pedir(ruta,opciones,false)}
 if(!r.ok)throw Object.assign(new Error('datos'),{estado:r.status});
 return r;
}
const avisa=(id,t)=>{$(id).textContent=t;$(id).hidden=!t};
function pideEntrar(){token='';filas=[];localStorage.removeItem(GUARDADA);tabla.tBodies[0].replaceChildren();$('panel').hidden=true;$('entrar').hidden=false}

const fecha=c=>new Date(c).toLocaleString('es-ES',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'});
const COLUMNAS=[['Fecha',f=>fecha(f.creada)],['Nombre y apellidos',f=>f.nombre],['Teléfono',f=>f.telefono],['Correo',f=>f.correo],['Se dedica a',f=>f.dedicacion],['Atletas',f=>f.atletas],['Qué le quita más tiempo',f=>f.quita_tiempo||''],['Acepta contacto',f=>f.acepta?'Sí':'No'],['Contactado',f=>f.contactada?'Sí':'No']];

function pinta(){
 const n=filas.length;
 $('total').textContent=n===1?'1 solicitud':`${n} solicitudes`;
 $('vacio').hidden=n>0;tabla.hidden=!n;$('csv').disabled=!n;
 tabla.tBodies[0].replaceChildren(...filas.map(f=>{
  const tr=document.createElement('tr');
  COLUMNAS.forEach(([t,v])=>{
   const td=tr.insertCell();td.dataset.t=t;
   if(t==='Teléfono'||t==='Correo'){const a=document.createElement('a');a.textContent=v(f);a.href=t==='Correo'?`mailto:${encodeURIComponent(f.correo)}`:`tel:${f.telefono.replace(/[^+\d]/g,'')}`;td.append(a)}
   else if(t==='Contactado'){
    const c=document.createElement('input');c.type='checkbox';c.checked=f.contactada;c.setAttribute('aria-label',`Contactado: ${f.nombre}`);
    c.onchange=async()=>{c.disabled=true;avisa('e-panel','');
     try{await pedir(`solicitudes?id=eq.${f.id}`,{method:'PATCH',body:JSON.stringify({contactada:c.checked}),headers:{Prefer:'return=minimal'}});f.contactada=c.checked}
     catch{c.checked=f.contactada;avisa('e-panel','No se ha podido guardar el cambio. Vuelve a intentarlo.')}
     c.disabled=false};
    td.append(c)}
   else td.textContent=v(f)||'—';
  });
  const b=document.createElement('button');b.className='eliminar';b.textContent='Eliminar';b.setAttribute('aria-label',`Eliminar la solicitud de ${f.nombre}`);b.onclick=()=>preguntaBorrar(f);tr.insertCell().append(b);
  return tr}));
}
let porBorrar=null;
function preguntaBorrar(f){porBorrar=f;$('b-quien').textContent=`${f.nombre} · ${f.correo}`;avisa('e-borrar','');$('borrar').showModal()}
$('b-no').onclick=()=>$('borrar').close();
$('b-si').onclick=async()=>{
 const f=porBorrar;$('b-si').disabled=$('b-no').disabled=true;avisa('e-borrar','');
 try{await pedir(`solicitudes?id=eq.${f.id}`,{method:'DELETE',headers:{Prefer:'return=minimal'}});filas=filas.filter(x=>x!==f);pinta();$('borrar').close()}
 catch{avisa('e-borrar','No se ha podido eliminar. Comprueba tu conexión y vuelve a intentarlo.')}
 $('b-si').disabled=$('b-no').disabled=false;
};
async function carga(){
 avisa('e-panel','');
 try{
  const todas=[];let tramo;
  // La base de datos entrega como mucho 1.000 filas por petición.
  do{tramo=await(await pedir(`solicitudes?select=*&order=id.desc&limit=1000&offset=${todas.length}`)).json();todas.push(...tramo)}while(tramo.length===1000);
  filas=todas;$('entrar').hidden=true;$('panel').hidden=false;pinta();
 }catch(e){
  if(e.message==='sesion'&&e.estado)return pideEntrar();
  $('panel').hidden=false;avisa('e-panel','No se han podido cargar las solicitudes. Comprueba tu conexión y dale a «Actualizar».');
 }
}
$('entrar').onsubmit=async ev=>{
 ev.preventDefault();const b=ev.target.querySelector('button');b.disabled=true;avisa('e-entrar','');
 try{await sesion('password',{email:$('correo').value.trim(),password:$('clave').value});$('clave').value='';await carga()}
 catch(e){avisa('e-entrar',e.estado===400?'El correo o la contraseña no son correctos.':'No se ha podido entrar. Espera un momento y vuelve a intentarlo.')}
 b.disabled=false;
};
$('recargar').onclick=carga;
$('salir').onclick=()=>{fetch(`${BASE}/auth/v1/logout?scope=local`,{method:'POST',headers:{apikey:CLAVE,Authorization:`Bearer ${token}`}}).catch(()=>{});pideEntrar()};
$('csv').onclick=()=>{
 // Un texto que empieza por = + - @ se ejecutaría como fórmula en Excel: se le pone un apóstrofo delante. El teléfono ya viene validado.
 const celda=(v,t)=>`"${(t!=='Teléfono'&&/^[=+\-@\t\r]/.test(v)?"'":'')+v.replace(/"/g,'""')}"`;
 const lineas=[COLUMNAS.map(([t])=>celda(t)),...filas.map(f=>COLUMNAS.map(([t,v])=>celda(v(f),t)))].map(l=>l.join(';'));
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeff'+lineas.join('\r\n')],{type:'text/csv'}));
 a.download=`solicitudes-clutch-${new Date().toLocaleDateString('sv')}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
};
if(localStorage.getItem(GUARDADA))sesion('refresh_token',{refresh_token:localStorage.getItem(GUARDADA)}).then(carga,e=>{
 if(e.estado)return pideEntrar();
 $('panel').hidden=false;avisa('e-panel','No hay conexión. Recarga la página cuando vuelva.')});
else pideEntrar();
