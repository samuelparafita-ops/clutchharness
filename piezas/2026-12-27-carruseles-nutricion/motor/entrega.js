// Escribe texto-y-pie.md de cada carrusel (y pie-de-foto.txt) en la carpeta de entrega. node motor/entrega.js <carpeta> [id…]
const fs=require('fs'),path=require('path'),C=require('../contenido.js'),[,,out,...ids]=process.argv,l=s=>(s||'').replace(/\|/g,' ');
const tx=(k,v)=>({barras:()=>v.map(b=>`${l(b[0])}: ${b[1]}`),pasos:()=>v.map((p,i)=>`${i+1}. ${l(p[0])}: ${l(p[1])}`),dato:()=>[`${v.n}: ${l(v.t)}`],dos:()=>v.map(d=>`${l(d[0])}: ${l(d[1])}`),tarjeta:()=>[`${l(v.h)} ${l(v.p)}`],lista:()=>[...(v.h?[l(v.h)]:[]),...v.f.map(l)],chat:()=>v.map(q=>`«${l(q[1])}»`),cap:()=>[`(captura: ${v.f})`],foto:()=>[`(foto: ${v.f})`,...v.l.map(l)],banda:()=>[`(foto: ${v.f})`],escena:()=>v.map(e=>`(dibujo) ${l(e.p)}: ${e.h}`),html:()=>{const t=v.replace(/<[^>]+>/g,'\n').split('\n').map(x=>x.trim()).filter(Boolean);return[t.join(' · ')]}})[k]();
for(const c of C.filter(c=>c.pie&&(!ids.length||ids.includes(c.id)))){const d=path.join(out,c.carpeta);fs.mkdirSync(d,{recursive:true});const pt=global.P=fs.readFileSync(path.join(__dirname,'../portadas',c.id+'.js'),'utf8'),P=eval(pt.match(/tit:(\[[^\]]*\])/)[1]),cj=(pt.match(/caja:'([^']*)'/)||[])[1]||'';
fs.writeFileSync(path.join(d,'pie-de-foto.txt'),'PIE DE FOTO\n\n'+c.pie+(c.resp?`\n\n\n----------\nRESPUESTA A QUIEN COMENTE ${c.fin.pal}\n\n${c.resp}`:'')+'\n');
fs.writeFileSync(path.join(d,'texto.md'),`# ${c.titulo}

- **Fecha:** ${c.carpeta.slice(0,10)}
- **Canal:** Instagram, carrusel 4:5 de ${c.n||c.dias.length+2} diapositivas (la 1 es un vídeo sin sonido)
- **Estado:** borrador → para revisión de Samu
- **Herramienta y créditos:** foto y dibujo animados por código. 0 créditos.
- **Objetivo:** nutrir a quien ya nos sigue

## Diapositivas

1. **${P.join(' ')} ${cj}** (vídeo)
${c.dias.map((s,i)=>`${i+2}. **${l(s.h).replace(/\*/g,'')}** ${l(s.p)}\n${s.v.flatMap(([k,v])=>tx(k,v)).map(x=>'   - '+x).join('\n')}${s.n?`\n   - Nota: ${l(s.n)}`:''}`).join('\n')}
${c.n?`2 a ${c.n-1}. Las del original, sin cambios.
`:''}${c.n||c.dias.length+2}. **${c.fin.h||'Síguenos y comenta'} ${c.fin.pal}.** ${l(c.fin.p)}

## Pie de foto

${c.pie}
${c.resp?`\n## Respuesta a quien comente ${c.fin.pal}\n\n> ${c.resp}\n`:''}
## Fuentes

${(c.fuentes||['Sin estudios: es propuesta nuestra.']).map(f=>'- '+f).join('\n')}

## Para Samu

${[...(c.notas||[]),'Vídeo sin sonido: se puede añadir música al subirlo. Activar la etiqueta de IA.'].map(f=>'- '+f).join('\n')}
`)}
