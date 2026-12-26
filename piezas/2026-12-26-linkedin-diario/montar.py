#!/usr/bin/env python3
"""Monta los posts diarios de LinkedIn a partir de posts/*.txt (la única fuente; se edita ahí).

    python3 montar.py                 escribe posts.json, calendario.md y comprueba todo
    python3 montar.py --entrega DIR   además escribe en DIR el HTML y el Excel (antes: las imágenes, en DIR/imagenes)

Formato de cada post: ver CONTEXT.md.
"""
import argparse, datetime as dt, html, json, re, sys, unicodedata
from pathlib import Path

AQUI = Path(__file__).resolve().parent
H = "https://clutch-herramientas.vercel.app/"
CLAVES = {  # clave: (enlace, qué recibe, línea de la imagen, pregunta del mensaje privado, panel)
    "VUELTA": (H + "vuelta", "la lista de criterios", "la lista para decidir si puede volver", "¿Con qué lesión la vas a probar primero?", "vuelta"),
    "DOLOR": (H + "dolor", "la herramienta del dolor", "la gráfica para seguir su dolor", "¿A quién se la vas a enseñar primero?", "dolor"),
    "INFORME": (H + "informe", "la plantilla de informe", "la plantilla de informe para el médico", "¿A quién le mandas tú los informes?", "informe"),
    "SESION": (H + "sesion", "la herramienta para montar sesiones", "la herramienta para mandar tus sesiones", "¿Cómo se las mandas ahora?", "sesion"),
    "CASA": (H + "adherencia", "la calculadora de adherencia", "la calculadora de adherencia", "¿Con qué paciente la vas a probar?", "adherencia"),
    "AVISO": (H + "abandono", "la calculadora de abandonos", "la calculadora de pacientes que se van", "¿Te ha salido más o menos de lo que pensabas?", "abandono"),
    "PAPELEO": (H + "papeleo", "la calculadora de papeleo", "la calculadora de horas de papeleo", "¿Cuántas horas te han salido?", "papeleo"),
    "FUERZA": (H + "rm", "la calculadora de cargas", "la calculadora de cargas", "¿Con qué ejercicio la vas a probar?", "rm"),
    "PERFIL": (H + "cuadrante", "el cuadrante de fuerza y velocidad", "el cuadrante de fuerza y velocidad", "¿Con cuántos deportistas lo vas a usar?", "cuadrante"),
    "TEST": (H + "test", "el test", "el test de 10 preguntas para tu consulta", "¿Qué nota te ha salido?", "test"),
    "ASIMETRIA": ("https://calculadora-asimetria.vercel.app", "la calculadora de asimetría", "la calculadora de asimetría", "¿Con qué test la vas a usar primero?", None),
    "ACCESO": ("https://clutch-acceso.vercel.app", "el acceso", None, "¿Con cuántos pacientes o deportistas trabajas?", None),
    "NADA": (None, None, None, None, None),
}
FEM = {"VUELTA", "DOLOR", "INFORME", "SESION", "CASA", "AVISO", "PAPELEO", "FUERZA", "ASIMETRIA"}
DIAS = "lunes martes miércoles jueves viernes sábado domingo".split()
MESES = {12: "Diciembre", 1: "Enero", 2: "Febrero", 3: "Marzo"}
CAZORLA = AQUI.parent / "2026-12-26-cazorla-balon-linkedin"


def slug(t):
    t = unicodedata.normalize("NFD", t).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")[:40].strip("-")


def fuentes_ig():
    """Fuente y «A tener en cuenta» de la historia de Instagram de ese día."""
    f = Path("/mnt/project-files/calendario/reels-diarios/guiones.md")
    cache = AQUI / "fuentes-instagram.json"
    if not f.exists():
        return json.loads(cache.read_text())
    r = {}
    for s in re.split(r"\n(?=## )", f.read_text()):
        m = re.match(r"## \S+ (\d+)/(\d+) · ", s)
        if not m:
            continue
        d, me = int(m[1]), int(m[2])
        fu = re.search(r"- \*\*Fuente:\*\* (.+)", s)
        no = re.search(r"- \*\*A tener en cuenta:\*\* (.+)", s)
        nota = re.sub(r"\w+, día fijo de Samu\.\s*", "", no[1]) if no else ""
        r[f"{2026 if me == 12 else 2027}-{me:02}-{d:02}"] = [fu[1] if fu else "", nota]
    cache.write_text(json.dumps(r, ensure_ascii=False, indent=1) + "\n")
    return r


def leer():
    ig, posts, fallos = fuentes_ig(), [], []
    for f in sorted((AQUI / "posts").glob("*.txt")):
        for b in re.split(r"(?m)^### ", f.read_text())[1:]:
            cab, resto = b.split("\n", 1)
            fecha, tipo, tema, titulo, clave = [x.strip() for x in cab.split("|")]
            campos = {k: "" for k in "ICFN"}
            cuerpo = []
            for l in resto.strip().split("\n"):
                m = re.match(r"([ICFN]): (.*)", l)
                if m:
                    campos[m[1]] = m[2].strip()
                else:
                    cuerpo.append(l)
            texto = "\n".join(cuerpo).strip()
            if clave not in CLAVES:
                fallos.append(f"{fecha}: clave desconocida {clave}"); continue
            if (clave == "NADA") != (not campos["C"]):
                fallos.append(f"{fecha}: la línea C no cuadra con la clave {clave}")
            if campos["C"]:
                pron = "la" if clave in FEM else "lo"
                fin = f"Comenta «{clave}» y te envío el enlace 👇" if clave == "ACCESO" else f"Comenta «{clave}» y te {pron} envío por privado 👇"
                c = campos["C"].replace("¿La quieres", "¿Lo quieres") if pron == "lo" and "Recurso" in tema and clave == "TEST" else campos["C"]
                texto += f"\n\n{c}\n\n{fin}"
            fuente, nota = campos["F"], campos["N"]
            if fuente == "IG":
                if not ig.get(fecha, [""])[0]:
                    fallos.append(f"{fecha}: sin fuente en Instagram")
                fuente, n2 = ig.get(fecha, ["", ""])
                nota = " ".join(x for x in (nota, n2) if x)
            partes = [x.strip() for x in campos["I"].split("|")]
            if len(partes) != 3:
                fallos.append(f"{fecha}: línea I incompleta"); continue
            enlace, que, linea, preg, panel = CLAVES[clave]
            banda = None
            if clave == "ACCESO":
                banda = "Comenta «ACCESO» y prueba Clutch<br>30 días gratis"
            elif clave != "NADA":
                banda = f"Comenta «{clave}» y te envío gratis<br>{linea}"
            formato = "Recurso" if tema.startswith("Recurso") else "Estudio" if tema.startswith("Estudio") else "Lanzamiento" if tipo == "Marca" else "Historia"
            n = len(posts)
            motivo = ["circulo", "area", "corner", "porteria"][n % 4] if tipo != "Otro" else "calles"
            posts.append(dict(
                fecha=fecha, dia=DIAS[dt.date.fromisoformat(fecha).weekday()], tipo=tipo, tema=tema, titulo=titulo, clave=clave,
                formato=formato, texto=texto, fuente=fuente, nota=nota, archivo=f"{fecha}-{slug(tema.split(':')[-1])}.png",
                privado="" if clave == "NADA" else (
                    f"Aquí tienes el acceso: {enlace}\nSon 30 días gratis.\n{preg}" if clave == "ACCESO"
                    else f"Aquí la tienes: {enlace}\nEs gratis y sin registro.\n{preg}" if clave in FEM
                    else f"Aquí lo tienes: {enlace}\nEs gratis y sin registro.\n{preg}"),
                imagen=dict(titular=re.sub(r"\*(.+?)\*", r'<span class="g">\1</span>', html.escape(partes[0], quote=False)).replace(' %', '\u00a0%'),
                            numero=partes[1], pie=partes[2], banda=banda, motivo=motivo, panel=panel if formato == "Recurso" else None)))
    return posts, fallos


def comprobar(posts, fallos):
    avisos = []
    f = [dt.date.fromisoformat(p["fecha"]) for p in posts]
    esperado = [dt.date(2026, 12, 27) + dt.timedelta(i) for i in range(95)]
    if f != esperado:
        fallos.append(f"fechas: faltan {[str(x) for x in esperado if x not in f]} o hay repetidas o desordenadas")
    for p in posts:
        t, palabras = p["texto"], len(p["texto"].split())
        if not 110 <= palabras <= 280: avisos.append(f"{p['fecha']}: {palabras} palabras")
        if len(t) > 3000: fallos.append(f"{p['fecha']}: pasa de 3.000 caracteres")
        if re.search(r"(?<!\w)#\w|—|ÚLTIMA HORA", t): fallos.append(f"{p['fecha']}: hashtag, raya o «última hora»")
        if re.search(r"(?<!no )evita(r|n)? (las )?lesion|tu staff|el míster", t, re.I): fallos.append(f"{p['fecha']}: frase prohibida")
        if re.search(r"\b(su|sus|un|unos|el|los|otros?) (fisio|fisios|readaptador|preparador)\b", t, re.I): fallos.append(f"{p['fecha']}: habla de otros fisios (Fabián pidió que no)")
        if re.search(r"\bapp\b", t): avisos.append(f"{p['fecha']}: dice «app»")
        if not p["fuente"]: fallos.append(f"{p['fecha']}: sin fuente")
    futbol = 1 + sum(p["tipo"] == "Fútbol" for p in posts)
    pct = futbol / (len(posts) + 1) * 100
    if pct < 80: fallos.append(f"fútbol: {pct:.0f} %")
    for a, b in zip(posts, posts[1:]):
        if a["clave"] == b["clave"] and a["clave"] != "ACCESO": avisos.append(f"{a['fecha']} y {b['fecha']}: misma clave {a['clave']}")
    return avisos, futbol, pct


def calendario(posts, futbol, pct):
    r = ["# Calendario de LinkedIn · del 26-12-2026 al 31-03-2027", "",
         f"96 posts, uno al día. {futbol} de fútbol ({pct:.0f} %). Se genera con `montar.py`: no editar a mano.", ""]
    mes = 0
    filas = [dict(fecha="2026-12-26", dia="sábado", tipo="Fútbol", tema="Santi Cazorla", titulo="El balón", clave="VUELTA", formato="Historia")] + posts
    for p in filas:
        d = dt.date.fromisoformat(p["fecha"])
        if d.month != mes:
            mes = d.month
            r += ["", f"## {MESES[mes]}", "", "| Día | Tema | Título | Formato | Deporte | Palabra |", "|---|---|---|---|---|---|"]
        r.append(f"| {p['dia'][:3]} {d.day} | {p['tema']} | {p['titulo']} | {p['formato']} | {p['tipo']} | {'(sin palabra)' if p['clave'] == 'NADA' else p['clave']} |")
    return "\n".join(r) + "\n"


def cazorla():
    t = (CAZORLA / "texto.md").read_text()
    post = t.split("## Post\n", 1)[1].split("## Cómo se entrega", 1)[0].strip()
    return dict(fecha="2026-12-26", dia="sábado", tipo="Fútbol", tema="Santi Cazorla", titulo="El balón", clave="VUELTA", formato="Historia", texto=post,
                fuente="https://bleacherreport.com/articles/2808281-miracle-man-the-story-of-santi-cazorlas-extraordinary-comeback · https://www.marca.com/futbol/villarreal/2018/08/18/5b78600a46163f64888b4585.html",
                nota="668 días hasta el partido oficial. La foto es de prensa (Marca).", archivo="2026-12-26-santi-cazorla.png",
                privado=f"Aquí la tienes: {H}vuelta\nEs gratis y sin registro.\n¿Con qué lesión la vas a probar primero?")


def entrega(posts, d, futbol, pct):
    from openpyxl import Workbook
    from openpyxl.styles import Alignment, Font, PatternFill
    todos = [cazorla()] + posts
    d.mkdir(parents=True, exist_ok=True)
    wb = Workbook(); ws = wb.active; ws.title = "Calendario"
    cab = ["Fecha", "Día", "Tema", "Título", "Formato", "Deporte", "Palabra", "Texto del post", "Mensaje privado", "Imagen", "Fuente", "A tener en cuenta", "Publicado (enlace)", "Impresiones", "Comentarios"]
    ws.append(cab)
    for p in todos:
        ws.append([dt.date.fromisoformat(p["fecha"]), p["dia"], p["tema"], p["titulo"], p["formato"], p["tipo"], "" if p["clave"] == "NADA" else p["clave"], p["texto"], p["privado"], p["archivo"], p["fuente"], p["nota"]])
    for c, w in zip("ABCDEFGHIJKLMNO", [12, 11, 30, 28, 12, 10, 12, 70, 40, 34, 40, 50, 24, 13, 13]):
        ws.column_dimensions[c].width = w
    for c in ws[1]:
        c.font = Font(bold=True, color="FFFFFF"); c.fill = PatternFill("solid", fgColor="222222")
    for fila in ws.iter_rows(min_row=2):
        fila[0].number_format = "dd/mm/yyyy"; ws.row_dimensions[fila[0].row].height = 60
        for c in fila: c.alignment = Alignment(vertical="top", wrap_text=True)
    ws.freeze_panes = "E2"; ws.auto_filter.ref = ws.dimensions
    wb.save(d / "linkedin-diario.xlsx")
    pl = (AQUI / "visor.html").read_text()
    from PIL import Image
    import base64, io
    for p in todos:  # la imagen va dentro del HTML, para que funcione como un solo archivo
        f = d / "imagenes" / p["archivo"]
        p["img"] = ""
        if f.exists():
            b = io.BytesIO(); Image.open(f).convert("RGB").resize((1080, 1350), Image.LANCZOS).save(b, "JPEG", quality=88)
            p["img"] = "data:image/jpeg;base64," + base64.b64encode(b.getvalue()).decode()
        else:
            print("aviso · falta la imagen", p["archivo"])
    datos = json.dumps([{k: p[k] for k in ("img", "fecha", "dia", "tipo", "tema", "titulo", "clave", "formato", "texto", "privado", "archivo", "fuente", "nota")} for p in todos], ensure_ascii=False).replace("</", "<\\/")
    (d / "linkedin-diario.html").write_text(pl.replace("/*DATOS*/[]", datos))


def main():
    a = argparse.ArgumentParser(); a.add_argument("--entrega", type=Path); a = a.parse_args()
    posts, fallos = leer()
    avisos, futbol, pct = comprobar(posts, fallos)
    for x in avisos: print("aviso ·", x)
    for x in fallos: print("FALLO ·", x)
    if fallos: sys.exit(1)
    (AQUI / "posts.json").write_text(json.dumps(posts, ensure_ascii=False, indent=1) + "\n")
    (AQUI / "calendario.md").write_text(calendario(posts, futbol, pct))
    if a.entrega: entrega(posts, a.entrega, futbol, pct)
    print(f"{len(posts) + 1} posts, {futbol} de fútbol ({pct:.0f} %)")


main()
