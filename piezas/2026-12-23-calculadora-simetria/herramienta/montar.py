"""Mete el logo y la captura en plantilla.html. Escribe index.html (un solo archivo) y ../web/index.html (para Vercel).
Uso: python3 montar.py"""
import base64, pathlib
URL = "https://calculadora-asimetria.vercel.app"  # cambiar si Vercel asigna otra
d = pathlib.Path(__file__).parent
b = lambda f, t: f"data:image/{t};base64," + base64.b64encode((d / f).read_bytes()).decode()
h = (d / "plantilla.html").read_text().replace("__LOGO__", b("logo.webp", "webp")).replace("__CRIT__", b("criterios-app.webp", "webp"))
(d / "index.html").write_text(h)
txt = "Mete la fuerza y el CMJ de cada pierna y mira la diferencia en un radar. Gratis y sin registro."
cab = f"""<meta name="description" content="{txt}">
<link rel="icon" href="icono.png"><link rel="apple-touch-icon" href="icono.png"><link rel="canonical" href="{URL}/">
<meta property="og:type" content="website"><meta property="og:locale" content="es_ES"><meta property="og:site_name" content="Clutch">
<meta property="og:title" content="Calculadora de asimetría"><meta property="og:description" content="{txt}">
<meta property="og:url" content="{URL}/"><meta property="og:image" content="{URL}/previa.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
"""
m = '<meta name="viewport"'
assert h.count(m) == 1
(d / "../web/index.html").write_text(h.replace(m, cab + m))
