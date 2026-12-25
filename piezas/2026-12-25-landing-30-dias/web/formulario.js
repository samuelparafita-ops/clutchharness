// Clave pública de Supabase: solo permite añadir solicitudes, nunca leerlas.
const URL_SOLICITUDES='https://llotagulidktwfajvruc.supabase.co/rest/v1/solicitudes';
const CLAVE='sb_publishable_gxrORTDmZb7UwIb0roiJRA_jBRsjvPu';
const f=document.getElementById('formulario'),boton=f.querySelector('button');
const limpio=n=>f.elements[n].value.trim();
const REVISAR={
 nombre:()=>limpio('nombre').length>=3||'Escribe tu nombre y apellidos.',
 telefono:()=>/^\+?[0-9 ().-]{9,24}$/.test(limpio('telefono'))&&limpio('telefono').replace(/\D/g,'').length>=9||'Escribe un teléfono de al menos 9 cifras.',
 correo:()=>/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(limpio('correo'))||'Revisa el correo: tiene que ser como nombre@correo.com.',
 dedicacion:()=>!!f.elements.dedicacion.value||'Elige una opción.',
 atletas:()=>!!f.elements.atletas.value||'Elige una opción.',
 acepta:()=>f.elements.acepta.checked||'Marca la casilla para que podamos contactarte.'
};
const controles=n=>{const c=f.elements[n];return c instanceof RadioNodeList?[...c]:[c]};
function revisa(n){
 const r=REVISAR[n](),e=document.getElementById('e-'+n);
 e.hidden=r===true;e.textContent=r===true?'':r;
 controles(n).forEach(c=>r===true?c.removeAttribute('aria-invalid'):c.setAttribute('aria-invalid','true'));
 return r===true;
}
let intentado=false;
for(const n in REVISAR)controles(n).forEach(c=>c.addEventListener('input',()=>intentado&&revisa(n)));
f.addEventListener('submit',async ev=>{
 ev.preventDefault();
 if(boton.disabled)return;
 intentado=true;
 const mal=Object.keys(REVISAR).filter(n=>!revisa(n));
 if(mal.length)return controles(mal[0])[0].focus();
 const fallo=document.getElementById('e-envio');
 fallo.hidden=true;boton.disabled=true;boton.textContent='Enviando…';
 try{
  // El campo «web» está escondido: si llega relleno es un robot y no se guarda.
  if(!f.elements.web.value){
   const r=await fetch(URL_SOLICITUDES,{method:'POST',signal:AbortSignal.timeout(15000),
    headers:{apikey:CLAVE,'Content-Type':'application/json',Prefer:'return=minimal'},
    body:JSON.stringify({nombre:limpio('nombre'),telefono:limpio('telefono'),correo:limpio('correo'),dedicacion:f.elements.dedicacion.value,atletas:f.elements.atletas.value,quita_tiempo:limpio('quita_tiempo')||null,acepta:true})});
   if(!r.ok)throw new Error(r.status);
  }
  f.hidden=true;
  const h=document.getElementById('hecho');h.hidden=false;h.focus({preventScroll:true});
  h.parentElement.scrollIntoView({block:'center'});
 }catch{
  fallo.hidden=false;boton.disabled=false;boton.textContent='Solicitar acceso';
 }
});
