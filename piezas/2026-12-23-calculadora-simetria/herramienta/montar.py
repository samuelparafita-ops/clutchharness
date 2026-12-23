"""Mete el logo y la captura en plantilla.html y escribe index.html. Uso: python3 montar.py"""
import base64, pathlib
d = pathlib.Path(__file__).parent
b = lambda f, t: f"data:image/{t};base64," + base64.b64encode((d / f).read_bytes()).decode()
h = (d / "plantilla.html").read_text()
(d / "index.html").write_text(h.replace("__LOGO__", b("logo.png", "png")).replace("__CRIT__", b("criterios-app.jpg", "jpeg")))
