"""Monta web/ (lo que se publica en Vercel) con base/ y herramientas/*.html.
Cada herramienta lleva arriba una ficha JSON y tres partes: datos, <!--RESULTADO--> y <!--PIE-->, con su <script> al final.
Uso: python3 montar.py"""
import html, json, pathlib, re, shutil
URL = "https://clutch-herramientas.vercel.app"
WA = "https://wa.link/xaqfqd"
ASIM = "https://calculadora-asimetria.vercel.app"
d = pathlib.Path(__file__).parent
web = d / "web"
ORDEN = ["cuadrante", "vuelta", "informe", "sesion", "dolor", "papeleo", "test", "adherencia", "rm", "abandono"]
e = lambda s: html.escape(s, quote=True)

def cabeza(t, desc, ruta):
    img = f"{URL}/previas/{ruta or 'inicio'}.jpg"
    u = f"{URL}/{ruta}"
    return f"""<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><title>{e(t)} · Clutch</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="description" content="{e(desc)}">
<link rel="icon" href="/icono.png"><link rel="apple-touch-icon" href="/icono.png"><link rel="canonical" href="{u}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="Clutch">
<meta property="og:title" content="{e(t)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{u}">
<meta property="og:image" content="{img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:opsz,wght@14..32,400;14..32,600;14..32,800&family=JetBrains+Mono:wght@700&display=swap">
<link rel="stylesheet" href="/base.css"></head><body>
"""

def cta(f):
    foto = f"""
<figure><img src="/{f['img']}.webp" alt="{e(f['alt'])}" loading="lazy"><figcaption>{f['pie_img']}</figcaption></figure>""" if f.get("img") else ""
    return f"""<section class="c cta"><div><h2>{f['cta']}</h2><p>{f['cta_p']}</p>
<a class="b prueba" href="{WA}" target="_blank" rel="noopener">Pide tu prueba gratis</a>
<p class="s" style="margin:12px 0 0">Lanzamiento esperado: 21 de enero de 2027. Te contestamos por WhatsApp.</p></div>{foto}</section>"""

web.mkdir(exist_ok=True)
F = {}
for s in ORDEN:
    p = d / "herramientas" / f"{s}.html"
    if p.exists():
        F[s] = p.read_text()
fichas = {s: json.loads(re.match(r"<!--(\{.*?\})-->", t, re.S).group(1)) for s, t in F.items()}
for s, t in F.items():
    f = fichas[s]
    cuerpo = re.sub(r"^<!--\{.*?\}-->", "", t, count=1, flags=re.S)
    cuerpo, script = cuerpo.split("<script>")
    datos, resto = cuerpo.split("<!--RESULTADO-->")
    res, pie = resto.split("<!--PIE-->")
    papel = ""
    if "<!--PAPEL-->" in pie:
        pie, papel = pie.split("<!--PAPEL-->")
    out = cabeza(f["nombre"], f["desc"], s) + f"""<header><a href="/" aria-label="Todas las herramientas de Clutch"><img src="/logo.webp" alt="Clutch"></a>
<h1>{f['h1']}</h1><p class="m">{f['intro']}</p></header>
<main><div class="g"><div>{datos}</div><div class="r" id="resultado">{res}</div></div>
{cta(f)}</main>
<footer><h2>Cómo leer el resultado</h2><div class="e3">{pie}</div>
<div class="mas"><a class="b" href="/">Ver otras herramientas</a></div></footer>{papel}
<script src="/base.js"></script><script>{{{script.replace('</script>', '}</script>')}</body></html>
"""
    (web / s).mkdir(exist_ok=True)
    (web / s / "index.html").write_text(out)
tar = "".join(f'<a class="c tarj" href="/{s}"><h2>{e(f["nombre"])}</h2><p class="m">{e(f["desc"].replace(" Gratis y sin registro.", ""))}</p></a>' for s, f in fichas.items())
tar += f'<a class="c tarj" href="{ASIM}"><h2>Calculadora de asimetría</h2><p class="m">Mete la fuerza y el CMJ de cada pierna y mira la diferencia en un radar.</p></a>'
(web / "index.html").write_text(cabeza("Herramientas gratis para fisios y preparadores", "Calculadoras y plantillas para tu consulta. Gratis y sin registro.", "") + f"""<style>.tj{{display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr))}}.tarj.c{{margin:0;color:#fff;text-decoration:none;border:1px solid transparent}}.tarj:hover{{border-color:#6b6b6b}}.tarj p{{margin:0}}.cta.c{{margin:0 0 32px}}@media(min-width:800px){{.cta{{grid-template-columns:1fr auto}}}}</style>
<header><img src="/logo.webp" alt="Clutch">
<section class="c cta"><div><h2>Cada herramienta hace una cosa. Clutch las junta.</h2><p style="margin:0">Los tests, el dolor, la carga y la programación de cada paciente, en su ficha y con su historial.</p></div>
<div><a class="b prueba" href="{WA}" target="_blank" rel="noopener">Pide tu prueba gratis</a>
<p class="s" style="margin:12px 0 0">Lanzamiento esperado: 21 de enero de 2027.<br>Te contestamos por WhatsApp.</p></div></section>
<h1>Herramientas gratis para tu consulta</h1><p class="m">Para fisios, readaptadores y preparadores físicos. Sin registro, y los datos no salen de tu navegador.</p></header>
<main><div class="tj">{tar}</div></main><script src="/base.js"></script></body></html>
""")
for f in (d / "base").iterdir():
    shutil.copy(f, web / f.name)
print(len(F), "herramientas montadas")
