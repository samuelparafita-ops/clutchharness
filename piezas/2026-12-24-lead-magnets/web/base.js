// ---- Ajuste fácil de cambiar: días de prueba que anuncian los botones de todas las herramientas ----
const DIAS_PRUEBA=30;
const $=i=>document.getElementById(i);
// Número escrito a la española (12,5) o con punto. Vacío o mal escrito: null.
const num=x=>{const s=String(x??'').trim();return/^\d+([.,]\d+)?$/.test(s)?+s.replace(',','.'):null};
const es=(v,d=1)=>v.toLocaleString('es-ES',{maximumFractionDigits:d,useGrouping:'always'});
const eur=v=>es(v,0)+'\u202f€';
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const hoy=()=>new Date().toLocaleDateString('es-ES');
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
// Marca en rojo lo que está escrito pero no es un número válido.
const revisa=(el,ok=v=>v!==null)=>el.setAttribute('aria-invalid',!!el.value.trim()&&!ok(num(el.value)));
function copiar(boton,texto,aviso){$(boton).onclick=async()=>{const a=$(aviso);
 try{await navigator.clipboard.writeText(texto());a.textContent='Copiado'}
 catch{const t=document.createElement('textarea');t.value=texto();document.body.append(t);t.select();a.textContent=document.execCommand('copy')?'Copiado':'No se ha podido copiar: selecciona el texto';t.remove()}
 setTimeout(()=>a.textContent='',3000)}}
// S es el estado de la herramienta. «Vaciar» y «Poner el ejemplo» se turnan en el mismo botón.
let S;
function ini(ejemplo,vacio,draw){S=ejemplo();const b=$('vaciar');let ej=true;
 const pinta=()=>{b.textContent=ej?'Vaciar y meter lo mío':'Poner el ejemplo';if($('aviso'))$('aviso').hidden=!ej;draw()};
 b.onclick=()=>{if(!ej&&!confirmaVaciar())return;ej=!ej;S=ej?ejemplo():vacio();pinta()};pinta();
 let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;draw()}})}
// Pide un segundo toque antes de tapar con el ejemplo lo que la persona ha escrito.
let seguro=0;const confirmaVaciar=()=>{if(Date.now()-seguro<4000)return seguro=0,true;seguro=Date.now();$('vaciar').textContent='Se borra lo tuyo. Toca otra vez';setTimeout(()=>{if(seguro){seguro=0;$('vaciar').textContent='Poner el ejemplo'}},4000);return false};
document.querySelectorAll('.prueba').forEach(a=>a.textContent=`Pide tus ${DIAS_PRUEBA} días de prueba gratis`);
