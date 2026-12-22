#!/usr/bin/env python3
"""Monta un vídeo de Clutch: planos + voz + subtítulos + rótulos + efectos + música + cierre con logo.

Uso:
    python3 -I _tools/montar.py piezas/<pieza>/montaje.json             # comprueba y monta
    python3 -I _tools/montar.py piezas/<pieza>/montaje.json --comprobar # comprueba manifiesto y archivos, sin montar

Existe para que ningún vídeo salga sin voz ni texto, ni con un acabado que no toca. Dos modos:
- Final (por defecto): no monta con imágenes fijas, clips que haya que congelar o sin música.
- Animatic (`"animatic": true`): vale todo eso, para validar ritmo y voz antes de gastar en animar.
  Sale como `<pieza>-animatic.mp4`, para que no se confunda con el vídeo.

Deja tres archivos en render/: el vídeo, una hoja de revisión (inicio, mitad y final de cada plano)
y la portada. Necesita ffmpeg con libass (macOS: `brew install ffmpeg`).
Formato del manifiesto: _shared/video/montaje.md. Plantilla: _templates/montaje.json.
"""
import hashlib
import itertools
import json
import os
import re
import shutil
import subprocess
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
FUENTES = RAIZ / "_shared/marca/fuentes"
LOGO = RAIZ / "_shared/marca/logos/vertical-eslogan/clutch-vertical-eslogan-color.png"
FONDO_CIERRE = "#000000"  # el negro del logo oficial (decisión del 2026-12-22)
W, H = 1080, 1920
IMAGENES = (".png", ".jpg", ".jpeg", ".webp")

# Colores ASS: &HAABBGGRR (AA = transparencia, 00 opaco)
BLANCO = "&H00FFFFFF"
ACENTO = "&H004960FF"  # #FF6049
GRIS_PISTA = "&H00222222"
GRIS_CAJA = "&H33222222"  # gris pista al 80 %

# Zonas seguras de Reels a 1080x1920: arriba 270 px (14 %), abajo 670 px (35 %),
# columna de botones a la derecha en el 40 % inferior. Ver _shared/video/estandar.md.
SEGURA_ARRIBA, SEGURA_ABAJO = 270, 670
MARGEN_SUB_ABAJO = 790
MARGEN_ROTULO_ARRIBA = 370
MARGEN_LADO = 90

LUFS_VOZ, LUFS_FINAL = -16.0, -14.0
ESTIRAR_MAX = 1.15      # un clip algo corto se ralentiza hasta un 15 %; más, se nota
PLANO_LARGO = 4.5       # segundos: por encima, el ritmo se cae
DURACION_ETAPA = {"alcance": (20, 30), "valor": (35, 50), "conversion": (30, 40)}

# El vídeo HD se lee como bt709. Sin convertir y etiquetar, el rojo-naranja de marca sale desviado.
BT709 = "setparams=colorspace=bt709:color_primaries=bt709:color_trc=bt709:range=tv"
ETIQUETAS = ["-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv"]
INTERMEDIO = ["-c:v", "libx264", "-preset", "ultrafast", "-crf", "10", *ETIQUETAS]

# Palabras que no pueden cerrar un bloque de subtítulo («cada uno en | un sitio»).
ENGANCHE = set("a al ante con cada como cuando de del desde e el en entre es esta este esto la las le les lo los me "
               "mi muy ni no nos o otra otro otras otros para pero por que se si sin sobre su sus te tu tus u un una unos unas y ya".split())


def fallo(msg):
    sys.exit(f"✗ {msg}")


def ejecutar(args):
    r = subprocess.run([str(a) for a in args], capture_output=True, text=True)
    if r.returncode != 0:
        # RuntimeError y no sys.exit: también se llama desde hilos
        raise RuntimeError(f"falló {args[0]}:\n{' '.join(map(str, args))}\n{r.stderr[-2000:]}")
    return r


def ffmpeg(*args):
    return ejecutar(["ffmpeg", "-y", "-v", "error", *args])


def duracion(ruta):
    r = ejecutar(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", ruta])
    return float(r.stdout.strip())


def flujo(ruta, tipo):
    """Datos del primer flujo de vídeo («v») o audio («a»), o None."""
    r = ejecutar(["ffprobe", "-v", "error", "-select_streams", f"{tipo}:0", "-show_streams", "-of", "json", ruta])
    s = json.loads(r.stdout).get("streams") or [None]
    return s[0]


def fps_de(info):
    n, d = info["avg_frame_rate"].split("/")
    return float(n) / float(d) if float(d) else 0.0


def sonoridad(ruta, desde=0.0, dur=None):
    """Sonoridad integrada (LUFS) y pico (dBFS) de un audio."""
    corte = ["-ss", desde] + (["-t", dur] if dur else [])
    r = ejecutar(["ffmpeg", "-hide_banner", *corte, "-i", ruta, "-vn", "-af", "ebur128=peak=true", "-f", "null", "-"])
    fin = r.stderr[r.stderr.rfind("Summary:"):]
    i = re.search(r"I:\s+(-?[\d.]+|-inf) LUFS", fin)
    p = re.search(r"Peak:\s+(-?[\d.]+|-inf) dBFS", fin)
    return (float(i.group(1)) if i else -70.0), (float(p.group(1)) if p else -99.0)


def resolver(ref, base, cache):
    """Ruta local de un medio: URL (se descarga una vez), absoluta, o relativa a `medios`."""
    if re.match(r"https?://", ref):
        destino = cache / (hashlib.sha1(ref.encode()).hexdigest()[:16] + Path(ref.split("?")[0]).suffix)
        if not destino.exists():
            print(f"  ↓ {ref[:80]}")
            cache.mkdir(parents=True, exist_ok=True)
            parcial = destino.with_name(destino.name + ".parcial")
            with urllib.request.urlopen(ref, timeout=120) as resp, open(parcial, "wb") as f:
                shutil.copyfileobj(resp, f)
            parcial.replace(destino)  # una descarga cortada no se queda como buena
        return destino
    p = Path(ref).expanduser()
    p = p if p.is_absolute() else base / p
    if not p.exists():
        fallo(f"no existe el medio: {p}")
    return p


# ---------- comprobación ----------

def palabras(txt):
    return re.findall(r"\w+", (txt or "").replace("*", "").lower())


def comprobar(m):
    """Lo que tiene que estar escrito en el manifiesto. Devuelve (errores, avisos)."""
    errores, avisos = [], []
    planos = m.get("planos") or []
    if not planos:
        errores.append("no hay planos")
    for i, p in enumerate(planos, 1):
        for campo in ("clip", "voz", "subtitulo"):
            if not str(p.get(campo, "")).strip():
                errores.append(f"plano {i}: falta «{campo}» (ningún plano sale sin imagen, voz y subtítulo)")
        rot, sub = palabras(p.get("rotulo")), palabras(p.get("subtitulo"))
        if len(rot) > 6:
            avisos.append(f"plano {i}: rótulo de {len(rot)} palabras; no da tiempo a leer más de 6")
        if i > 1 and len(rot) > 1 and rot != sub and set(rot) <= set(sub):
            avisos.append(f"plano {i}: el rótulo repite lo que ya dice el subtítulo; que añada algo o que no esté")
    c = m.get("cierre") or {}
    for campo in ("cta", "voz", "subtitulo"):
        if not str(c.get(campo, "")).strip():
            errores.append(f"cierre: falta «{campo}» (todo vídeo termina con CTA dicha y escrita)")
    if not planos or not str(planos[0].get("rotulo", "")).strip():
        errores.append("plano 1: falta «rotulo» (el gancho va escrito en pantalla desde el primer fotograma)")
    if m.get("aviso_ia") is None:
        errores.append("falta «aviso_ia» (texto o \"\" si el vídeo no lleva nada realista generado con IA)")
    mus = m.get("musica") or {}
    if not mus.get("archivo") and not mus.get("sin") and not m.get("animatic"):
        errores.append("falta la música: pon «musica.archivo», o el motivo en «musica.sin» si va sin ella a propósito")
    if "volumen" in mus:
        avisos.append("«musica.volumen» ya no se usa: el nivel se mide solo («musica.bajo_voz», en dB, para ajustarlo)")
    return errores, avisos


def revisar_clip(n, seg, final):
    """Lo que solo se ve abriendo el archivo. Devuelve (errores, avisos)."""
    errores, avisos = [], []
    p, dur = seg["plano"], seg["dur"]
    if dur > PLANO_LARGO:
        avisos.append(f"plano {n}: {dur:.1f} s con la misma imagen; parte la frase en dos planos")
    if seg["imagen"]:
        if final and not p.get("fijo"):
            errores.append(f"plano {n}: es una imagen fija. Anímala, o pon «fijo»: true si es a propósito")
        return errores, avisos
    lado = min(seg["ancho"], seg["alto"])
    if lado < 720:
        (errores if final else avisos).append(f"plano {n}: clip de {seg['ancho']}x{seg['alto']}; mínimo 720 px de ancho")
    elif lado < W:
        avisos.append(f"plano {n}: clip a {seg['ancho']}x{seg['alto']}, se amplía a 1080 y pierde nitidez")
    if seg["disponible"] <= 0:
        errores.append(f"plano {n}: «desde» cae fuera del clip")
    elif dur / seg["disponible"] > ESTIRAR_MAX and not p.get("fijo"):
        (errores if final else avisos).append(
            f"plano {n}: hacen falta {dur:.1f} s y el clip da {seg['disponible']:.1f} s; se quedaría congelado")
    return errores, avisos


# ---------- subtítulos: bloques y sincronía ----------

def trocear(frase, max_palabras, max_letras=24):
    """Parte una frase en bloques que se leen de un golpe: sin dejar artículos ni preposiciones
    colgando al final y sin romper una expresión entre asteriscos."""
    pals = frase.split()
    n = len(pals)
    abierto, dentro = [False] * (n + 1), False   # abierto[i]: el corte antes de la palabra i cae dentro de *...*
    for i, w in enumerate(pals):
        abierto[i] = dentro
        if w.count("*") % 2:
            dentro = not dentro
    mejor = [(0.0, 0)] + [(float("inf"), 0)] * n
    for j in range(1, n + 1):
        for i in range(max(0, j - max_palabras - 1), j):
            k = j - i
            letras = len(" ".join(pals[i:j]).replace("*", ""))
            coste = mejor[i][0] + 1.0
            coste += 6.0 * max(0, k - max_palabras) + 0.8 * max(0, letras - max_letras)
            coste += 1.5 if k == 1 and n > 1 else 0
            if j < n:
                coste += 4.0 if re.sub(r"\W", "", pals[j - 1].lower()) in ENGANCHE else 0
                coste += 5.0 if abierto[j] else 0
            if coste < mejor[j][0]:
                mejor[j] = (coste, i)
    cortes, j = [], n
    while j > 0:
        cortes.append((mejor[j][1], j))
        j = mejor[j][1]
    bloques, dentro = [], False
    for i, j in reversed(cortes):
        b = " ".join(pals[i:j])
        if dentro:
            b = "*" + b
        dentro = b.count("*") % 2 == 1
        bloques.append(b + "*" if dentro else b)
    return bloques


def frases(texto):
    """Corta donde la voz respira: tras la puntuación."""
    salida, actual = [], []
    for w in texto.split():
        actual.append(w)
        if w.rstrip("*»\")")[-1:] in tuple(".,;:?!…"):
            salida.append(" ".join(actual))
            actual = []
    if actual:
        salida.append(" ".join(actual))
    return salida


def peso(txt):
    """Cuánto se tarda en decirlo, a ojo: letras, y las cifras valen por la palabra que son."""
    t = txt.replace("*", "")
    return max(3, sum(5 if ch.isdigit() else 1 for ch in t if not ch.isspace()))


def tramos_de_voz(voz, dur):
    """Trozos [inicio, fin] en los que se oye hablar, medidos en el audio."""
    _, pico = sonoridad(voz)
    r = ejecutar(["ffmpeg", "-hide_banner", "-i", voz, "-af", f"silencedetect=noise={pico - 32:.1f}dB:d=0.14",
                  "-f", "null", "-"])
    ini = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", r.stderr)]
    fin = [float(x) for x in re.findall(r"silence_end: (-?[\d.]+)", r.stderr)]
    fin += [dur] * (len(ini) - len(fin))
    tramos, t = [], 0.0
    for a, b in zip(ini, fin):
        if a - t > 0.08:
            tramos.append((t, a))
        t = b
    if dur - t > 0.08:
        tramos.append((t, dur))
    return tramos or [(0.0, dur)]


def alinear(fr, tramos):
    """Empareja las pausas del texto con los silencios del audio.

    Devuelve [(frases, inicio, fin)]. Si hay las mismas pausas que silencios es uno a uno; si no,
    se queda con las parejas que mejor cuadran con lo que se tarda en decir cada frase."""
    total_p, total_t = sum(map(peso, fr)), sum(b - a for a, b in tramos)
    acum = lambda xs: list(itertools.accumulate(xs))[:-1]
    texto = [x / total_p for x in acum(peso(f) for f in fr)]          # dónde cae cada pausa escrita (0-1)
    audio = [x / total_t for x in acum(b - a for a, b in tramos)]     # dónde cae cada silencio (0-1)
    k = min(len(texto), len(audio))
    largo, corto = (texto, audio) if len(texto) > len(audio) else (audio, texto)
    if len(largo) > 14:  # demasiadas combinaciones: reparto proporcional
        return [(fr, tramos[0][0], tramos[-1][1])]
    idx = min(itertools.combinations(range(len(largo)), k),
              key=lambda c: sum(abs(largo[i] - x) for i, x in zip(c, corto)))
    ct, ca = (idx, range(k)) if largo is texto else (range(k), idx)
    parejas = [(a, b) for a, b in zip(ct, ca) if abs(texto[a] - audio[b]) < 0.22]
    grupos, f0, t0 = [], 0, 0
    for a, b in parejas + [(len(fr) - 1, len(tramos) - 1)]:
        grupos.append((fr[f0:a + 1], tramos[t0][0], tramos[b][1]))
        f0, t0 = a + 1, b + 1
    return grupos


def eventos_subtitulo(texto, voz, t0, dur, max_palabras):
    """[(inicio, fin, bloque)] con cada bloque en pantalla mientras se dice."""
    ev = []
    for fr, a, b in alinear(frases(texto), tramos_de_voz(voz, dur)):
        bloques = [x for f in fr for x in trocear(f, max_palabras)]
        total, t = sum(map(peso, bloques)), a
        for x in bloques:
            d = (b - a) * peso(x) / total
            ev.append([t0 + t, t0 + t + d, x])
            t += d
    for x, sig in zip(ev, ev[1:]):   # sin parpadeos: el bloque aguanta hasta el siguiente si la pausa es corta
        x[1] = sig[0] if sig[0] - x[1] < 0.6 else x[1] + 0.25
    return [tuple(x) for x in ev]


# ---------- textos (ASS) ----------

def ass_tiempo(t):
    # Hacia abajo: redondeando, el texto de un plano asomaba un fotograma en el siguiente.
    t = int(max(0.0, t) * 100 + 1e-6) / 100
    h, r = divmod(t, 3600)
    mi, s = divmod(r, 60)
    return f"{int(h)}:{int(mi):02d}:{s:05.2f}"


def ass_texto(txt):
    """*palabra* → acento rojo-naranja. Escapa llaves."""
    txt = txt.replace("{", "(").replace("}", ")").replace("\n", "\\N")
    return re.sub(r"\*(.+?)\*", lambda mt: "{\\c" + ACENTO + "&}" + mt.group(1) + "{\\c" + BLANCO + "&}", txt)


def cabecera_ass(est):
    t_sub, t_rot = est.get("tam_subtitulo", 66), est.get("tam_rotulo", 92)
    return f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,Inter Display ExtraBold,{t_sub},{BLANCO},{BLANCO},{GRIS_CAJA},{GRIS_CAJA},0,0,0,0,100,100,0,0,3,14,0,2,{MARGEN_LADO},{MARGEN_LADO},{MARGEN_SUB_ABAJO},1
Style: Rotulo,Inter Display ExtraBold,{t_rot},{BLANCO},{BLANCO},{GRIS_PISTA},&H80000000,0,0,0,0,100,100,-1,0,1,0,4,8,{MARGEN_LADO},{MARGEN_LADO},{MARGEN_ROTULO_ARRIBA},1
Style: Mono,JetBrains Mono,{int(t_rot * 1.25)},{BLANCO},{BLANCO},{GRIS_PISTA},&H80000000,1,0,0,0,100,100,2,0,1,0,4,8,{MARGEN_LADO},{MARGEN_LADO},{MARGEN_ROTULO_ARRIBA},1
Style: Portada,Inter Display ExtraBold,132,{BLANCO},{BLANCO},{GRIS_PISTA},&H80000000,0,0,0,0,100,100,-2,0,1,0,4,8,{MARGEN_LADO},{MARGEN_LADO},400,1
Style: Aviso,Inter SemiBold,34,&H40FFFFFF,&H40FFFFFF,&H00000000,&H80000000,0,0,0,0,100,100,0,0,1,0,2,7,{MARGEN_LADO - 20},{MARGEN_LADO},290,1
Style: CTA,Inter Display ExtraBold,104,{BLANCO},{BLANCO},{GRIS_PISTA},&H00000000,0,0,0,0,100,100,-1,0,1,0,0,5,{MARGEN_LADO},{MARGEN_LADO},0,1
Style: CTALinea,Inter SemiBold,48,&H20FFFFFF,&H20FFFFFF,{GRIS_PISTA},&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,{MARGEN_LADO},{MARGEN_LADO},0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""


def linea_ass(capa, a, b, estilo, txt, margen_v=0):
    return f"Dialogue: {capa},{ass_tiempo(a)},{ass_tiempo(b)},{estilo},,0,0,{int(margen_v)},,{txt}"


def lineas_rotulo(p, t0, t1):
    rot, y = p["rotulo"], p.get("rotulo_y", 0)
    reloj = re.fullmatch(r"(\d\d):(\d\d)", rot.strip())
    if reloj and p.get("mono"):   # el reloj corre: un marcador parado parece un error
        s = int(reloj.group(1)) * 60 + int(reloj.group(2))
        cortes = [t0 + k for k in range(int(t1 - t0) + 1)] + [t1]
        return [linea_ass(2, a, b, "Mono", "{:02d}:{:02d}".format(*divmod(max(s - k, 0), 60)), y)
                for k, (a, b) in enumerate(zip(cortes, cortes[1:])) if b - a > 0.01]
    # En el primer fotograma del vídeo el gancho ya está entero: sin fundido ni animación.
    anim = "" if t0 == 0 else r"{\fad(80,0)\fscx94\fscy94\t(0,140,\fscx100\fscy100)}"
    return [linea_ass(2, t0, t1, "Mono" if p.get("mono") else "Rotulo", anim + ass_texto(rot), y)]


def escribir_ass(ruta, segmentos, m):
    est = m.get("estilo", {})
    max_p = est.get("palabras_por_bloque", 4)
    pop = r"{\fscx95\fscy95\t(0,90,\fscx100\fscy100)}"
    lineas = []
    for s in segmentos:
        t0, t1 = s["t0"], s["t1"]
        if s["tipo"] == "plano":
            p = s["plano"]
            if p.get("rotulo"):
                lineas += lineas_rotulo(p, t0, t1)
            if palabras(p.get("rotulo")) != palabras(p["subtitulo"]):  # iguales: ya está escrito, y más grande
                for a, b, txt in eventos_subtitulo(p["subtitulo"], s["voz"], t0 + s["retardo"], s["dur_voz"], max_p):
                    lineas.append(linea_ass(1, a, min(b, t1), "Sub", pop + ass_texto(txt)))
        else:  # cierre: CTA centrada bajo el logo
            c = s["cierre"]
            lineas.append(linea_ass(2, t0, t1, "CTA", f"{{\\pos({W // 2},940)\\fad(150,0)}}{ass_texto(c['cta'])}"))
            if c.get("linea"):
                lineas.append(linea_ass(2, t0 + 0.25, t1, "CTALinea",
                                        f"{{\\pos({W // 2},1050)\\fad(200,0)}}{ass_texto(c['linea'])}"))
            else:  # con línea, la CTA ya está escrita entera
                lineas.append(linea_ass(1, t0 + s["retardo"], t1, "Sub", ass_texto(c["subtitulo"])))
    aviso = m.get("aviso_ia", "")
    if aviso:
        fin, c0 = segmentos[-1]["t1"], segmentos[-1]["t0"]
        lineas.append(linea_ass(3, 0, min(4.0, c0), "Aviso", ass_texto(aviso)))
        lineas.append(linea_ass(3, c0, fin, "Aviso", ass_texto(aviso)))
    ruta.write_text(cabecera_ass(est) + "\n".join(lineas) + "\n", encoding="utf-8")


def filtro_textos(ass):
    """Pinta los textos en RGB y convierte a bt709: así el color de marca es exacto."""
    esc = lambda p: str(p).replace("\\", "/").replace(":", "\\:").replace("'", "\\'")
    return f"format=gbrp,subtitles=filename='{esc(ass)}':fontsdir='{esc(FUENTES)}'"


# ---------- audio ----------

def recortar_silencios(voz, salida):
    """Quita el silencio del principio y del final de una locución (las voces generadas
    traen ~0,5 s delante y hasta 1,5 s detrás). Las pausas de dentro se respetan."""
    corte = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04"
    ffmpeg("-i", voz, "-af", f"{corte},areverse,{corte},areverse", "-c:a", "pcm_s16le", salida)
    return salida if duracion(salida) > 0.2 else voz


def mezclar(salida, segmentos, m, base, cache, total):
    """Voz a nivel constante, efectos en su sitio y música que baja cuando se habla. A -14 LUFS."""
    entradas, filtros, voces, otros = [], [], [], []

    def entrada(*args):
        entradas.extend(args)
        return sum(1 for a in entradas if a == "-i") - 1

    fmt = "aformat=sample_rates=48000:channel_layouts=stereo"
    for s in segmentos:
        ganancia = max(-12.0, min(12.0, LUFS_VOZ - sonoridad(s["voz"])[0]))
        n, ms = entrada("-i", s["voz"]), int((s["t0"] + s["retardo"]) * 1000)
        filtros.append(f"[{n}:a]{fmt},volume={ganancia:.2f}dB,adelay={ms}|{ms}[v{n}]")
        voces.append(f"[v{n}]")
        for fx in (s.get("plano") or s.get("cierre")).get("sfx", []):
            ruta = resolver(fx["archivo"], base, cache)
            g = float(fx.get("nivel_db", -14)) - sonoridad(ruta)[1]
            n, ms = entrada("-i", ruta), int((s["t0"] + float(fx.get("en", 0))) * 1000)
            corte = f"atrim=duration={float(fx['dura'])},afade=t=out:st={max(float(fx['dura']) - 0.3, 0)}:d=0.3," \
                if fx.get("dura") else ""
            filtros.append(f"[{n}:a]{fmt},{corte}volume={g:.2f}dB,adelay={ms}|{ms}[f{n}]")
            otros.append(f"[f{n}]")
    filtros.append(f"{''.join(voces)}amix=inputs={len(voces)}:normalize=0,apad,atrim=duration={total:.3f},asplit=2[voz][llave]")
    mus = m.get("musica") or {}
    if mus.get("archivo"):
        ruta, desde = resolver(mus["archivo"], base, cache), float(mus.get("desde", 0))
        nivel = LUFS_VOZ - float(mus.get("bajo_voz", 13)) - sonoridad(ruta, desde, total)[0]
        n = entrada("-stream_loop", "-1", "-ss", str(desde), "-i", ruta)
        filtros.append(f"[{n}:a]{fmt},volume={nivel:.2f}dB,atrim=duration={total:.3f},asetpts=PTS-STARTPTS,"
                       f"afade=t=in:d=0.3,afade=t=out:st={max(total - 1.2, 0):.3f}:d=1.2[mus]")
        filtros.append("[mus][llave]sidechaincompress=threshold=0.03:ratio=3:attack=20:release=400[bajada]")
        otros.append("[bajada]")
    else:
        filtros.append("[llave]anullsink")
    filtros.append(f"[voz]{''.join(otros)}amix=inputs={1 + len(otros)}:duration=first:normalize=0[mez]")
    mezcla = salida.with_name("mezcla.wav")
    ffmpeg(*entradas, "-filter_complex", ";".join(filtros), "-map", "[mez]", "-t", f"{total:.3f}",
           "-c:a", "pcm_f32le", mezcla)
    # Dos vueltas: el limitador se come algo de nivel y la segunda lo recupera.
    g = LUFS_FINAL - sonoridad(mezcla)[0]
    for _ in range(2):
        ffmpeg("-i", mezcla, "-af", f"volume={g:.2f}dB,alimiter=limit=0.8:level=false:attack=3:release=80",
               "-ar", "48000", "-c:a", "pcm_s16le", salida)
        g += LUFS_FINAL - sonoridad(salida)[0]


# ---------- imagen ----------

def crear_velo(ruta):
    """Degradado oscuro bajo el rótulo, para que se lea también sobre un plano claro o recargado."""
    ffmpeg("-f", "lavfi", "-i", f"color=black:s=16x{H}:d=0.04,format=rgba,"
           "geq=r=0:g=0:b=0:a='115*(0.5+0.5*cos(PI*clip((Y-380)/380\\,0\\,1)))'",
           "-frames:v", "1", "-vf", f"scale={W}:{H}", ruta)


def render_plano(s, fps, velo):
    """Un plano a 1080x1920, sin audio, con la duración exacta."""
    dur, n = s["dur"], max(1, round(s["dur"] * fps))
    llenar = "force_original_aspect_ratio=increase:flags=lanczos:out_color_matrix=bt709:out_range=tv"
    if s["imagen"]:   # acercamiento o alejamiento lento: una foto parada mata el ritmo
        z = f"1+0.07*on/{n}" if s["n"] % 2 else f"1.07-0.07*on/{n}"
        entrada = ["-i", s["clip"]]
        vf = (f"scale={W * 2}:{H * 2}:{llenar},crop={W * 2}:{H * 2},"
              f"zoompan=z='{z}':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={n}:s={W}x{H}:fps={fps:g}")
    else:
        entrada = ["-ss", s["desde"], "-i", s["clip"]]
        matriz = "" if s["matriz"] else ":in_color_matrix=bt709"
        nitidez = ",unsharp=5:5:0.5:5:5:0" if min(s["ancho"], s["alto"]) < W else ""
        estirar = min(ESTIRAR_MAX, max(1.0, dur / s["disponible"]))
        vf = (f"setpts={estirar:.4f}*(PTS-STARTPTS),scale={W}:{H}:{llenar}{matriz},crop={W}:{H}{nitidez},"
              f"fps={fps:g},tpad=stop_mode=clone:stop_duration={dur + 1:.3f}")
    vf = f"[0:v]{vf},setsar=1,trim=duration={dur:.3f},setpts=PTS-STARTPTS,format=yuv420p"
    if s["plano"].get("rotulo"):
        entrada += ["-i", velo]
        vf += "[b];[b][1:v]overlay=0:0:format=yuv420"
    ffmpeg(*entrada, "-filter_complex", f"{vf},{BT709}[v]", "-map", "[v]", "-an", "-frames:v", n, *INTERMEDIO, s["archivo"])


def render_cierre(s, fps, logo):
    c = s["cierre"]
    fondo = c.get("fondo", FONDO_CIERRE).lstrip("#")
    ancho = int(c.get("logo_ancho", 500))
    # el logo entra subiendo un poco y se posa; su centro queda a 590 px
    vf = (f"color=c=0x{fondo}:s={W}x{H}:r={fps:g}:d={s['dur']:.3f},format=gbrp[f];"
          f"[0:v]format=rgba,scale={ancho}:-1:flags=lanczos,fade=t=in:d=0.25:alpha=1[l];"
          f"[f][l]overlay=x=(W-w)/2:y='590-h/2+36*pow(1-min(t/0.4\\,1)\\,3)':format=gbrp,"
          f"scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,{BT709}[v]")
    ffmpeg("-loop", "1", "-framerate", f"{fps:g}", "-i", logo, "-filter_complex", vf, "-map", "[v]", "-an",
           "-frames:v", max(1, round(s["dur"] * fps)), *INTERMEDIO, s["archivo"])


def render_portada(ruta, segmentos, m, trabajo, velo):
    """Portada con el titular dentro del recorte 3:4 de la cuadrícula del perfil."""
    po = m.get("portada") or {}
    n = int(po.get("plano", 1))
    planos = [s for s in segmentos if s["tipo"] == "plano"]
    if not 1 <= n <= len(planos):
        fallo(f"portada: no hay plano {n}")
    s = planos[n - 1]
    ass = trabajo / "portada.ass"
    titular = po.get("titular") or m["planos"][0]["rotulo"]
    ass.write_text(cabecera_ass({}) + linea_ass(1, 0, 10, "Portada", ass_texto(titular)) + "\n", encoding="utf-8")
    en = min(float(po.get("segundo", s["dur"] / 2)), s["dur"] - 0.1)
    # el velo solo si el plano no lo trae ya puesto
    capa = "" if s["plano"].get("rotulo") else "[b];[b][1:v]overlay=0:0"
    ffmpeg("-ss", f"{en:.2f}", "-i", s["archivo"], "-i", velo, "-filter_complex",
           f"[0:v]setpts=PTS-STARTPTS{capa},{filtro_textos(ass)}[v]", "-map", "[v]", "-frames:v", "1", "-q:v", "2", ruta)


# ---------- montaje ----------

def preparar(m, base, cache, trabajo):
    """Abre cada medio y calcula tiempos. No renderiza."""
    est = m.get("estilo", {})
    pausa, retardo = float(est.get("pausa_tras_voz", 0.25)), float(est.get("retardo_voz", 0.08))
    segmentos, t = [], 0.0
    bloques = [("plano", p) for p in m["planos"]] + [("cierre", m["cierre"])]
    for n, (tipo, b) in enumerate(bloques, 1):
        nombre = f"plano {n}" if tipo == "plano" else "cierre"
        voz = resolver(b["voz"], base, cache)
        if not flujo(voz, "a"):
            fallo(f"{nombre}: el archivo de voz no tiene audio ({voz})")
        if est.get("recortar_silencios", True):
            voz = recortar_silencios(voz, trabajo / f"voz{n:02d}.wav")
        dv = duracion(voz)
        s = {"tipo": tipo, tipo: b, "n": n, "voz": voz, "dur_voz": dv, "retardo": retardo,
             "archivo": trabajo / f"{n:02d}.mkv"}
        if tipo == "plano":
            minimo = retardo + dv + 0.05
            s["dur"] = max(float(b.get("duracion") or minimo + pausa - 0.05), minimo)  # nunca corta la voz
            clip = resolver(b["clip"], base, cache)
            s.update(clip=clip, imagen=clip.suffix.lower() in IMAGENES, desde=float(b.get("desde", 0)))
            info = flujo(clip, "v")
            if not info:
                fallo(f"{nombre}: el clip no tiene imagen ({clip})")
            s.update(ancho=info["width"], alto=info["height"])
            if not s["imagen"]:
                matriz = info.get("color_space")
                s.update(disponible=duracion(clip) - s["desde"], fps=fps_de(info),
                         matriz=matriz if matriz not in (None, "unknown") else None)
        else:
            s["dur"] = max(float(b.get("duracion_min", 2.5)), retardo + dv + 0.6)
        segmentos.append(s)
    # Fotogramas por segundo: los de la mayoría de los clips. Pasar 24 a 30 repite uno de cada
    # cinco fotogramas y el movimiento va a tirones. Instagram admite de 23 a 60.
    vistos = [min((24, 25, 30), key=lambda f: abs(f - s["fps"])) for s in segmentos if s.get("fps")]
    fps = float(est.get("fps") or (max(set(vistos), key=vistos.count) if vistos else 24))
    for s in segmentos:   # a fotogramas enteros, para que imagen, voz y texto no se separen
        s["dur"] = max(1, round(s["dur"] * fps)) / fps
        s["t0"], s["t1"] = t, t + s["dur"]
        t += s["dur"]
    return segmentos, fps


def montar(ruta_manifiesto, solo_comprobar=False):
    ruta_manifiesto = Path(ruta_manifiesto).resolve()
    m = json.loads(ruta_manifiesto.read_text(encoding="utf-8"))
    final = not m.get("animatic")
    errores, avisos = comprobar(m)
    if errores:
        fallo("el manifiesto no pasa:\n  - " + "\n  - ".join(errores))
    for prog in ("ffmpeg", "ffprobe"):
        if not shutil.which(prog):
            fallo(f"no encuentro {prog} (macOS: brew install ffmpeg)")

    base = Path(m.get("medios", ruta_manifiesto.parent)).expanduser()
    base = base if base.is_absolute() else ruta_manifiesto.parent / base
    slug = ruta_manifiesto.parent.name
    salida = Path(m.get("salida", RAIZ / "render" / f"{slug}.mp4")).expanduser()
    if not final:
        salida = salida.with_name(f"{salida.stem}-animatic.mp4")
    trabajo, cache = RAIZ / ".cache/montaje" / slug, RAIZ / ".cache/medios"
    trabajo.mkdir(parents=True, exist_ok=True)
    salida.parent.mkdir(parents=True, exist_ok=True)

    print("· comprobando archivos")
    segmentos, fps = preparar(m, base, cache, trabajo)
    total = segmentos[-1]["t1"]
    for s in segmentos[:-1]:
        e, a = revisar_clip(s["n"], s, final)
        errores, avisos = errores + e, avisos + a
        print(f"  plano {s['n']}: {s['dur']:.2f} s (voz {s['dur_voz']:.2f} s)")
    logo = resolver(m["cierre"]["logo"], base, cache) if m["cierre"].get("logo") else LOGO
    if "a" not in flujo(logo, "v")["pix_fmt"]:
        errores.append("cierre: el logo tiene que ser un PNG transparente (si no, se ve el recuadro)")
    ficha = ruta_manifiesto.parent / "CONTEXT.md"
    etapa = re.search(r"^etapa: *(\w+)", ficha.read_text(encoding="utf-8"), re.M) if ficha.exists() else None
    lo, hi = DURACION_ETAPA.get(etapa.group(1).replace("ó", "o") if etapa else "", (0, 60))
    if not lo <= total <= hi + 2:
        avisos.append(f"dura {total:.0f} s y lo previsto{' en ' + etapa.group(1) if etapa else ''} es {lo}-{hi} s")
    for a in avisos:
        print(f"  ⚠ {a}")
    if errores:
        fallo("no se puede montar como vídeo final:\n  - " + "\n  - ".join(errores)
              + "\n  (para validar ritmo y voz antes de animar: «animatic»: true)")
    print(f"✓ todo listo: {len(segmentos) - 1} planos + cierre, {total:.1f} s a {fps:g} fps"
          + ("" if final else " · ANIMATIC, no es el vídeo final"))
    if solo_comprobar:
        return

    print("· planos")
    velo = trabajo / "velo.png"
    crear_velo(velo)
    with ThreadPoolExecutor(max(1, (os.cpu_count() or 2) // 2)) as ex:
        list(ex.map(lambda s: render_plano(s, fps, velo) if s["tipo"] == "plano" else render_cierre(s, fps, logo),
                    segmentos))
    lista = trabajo / "lista.txt"
    lista.write_text("".join("file '{}'\n".format(str(s["archivo"]).replace("'", "'\\''")) for s in segmentos))

    print("· voz, efectos y música")
    audio = trabajo / "audio.wav"
    mezclar(audio, segmentos, m, base, cache, total)

    print("· textos y codificación")
    ass = trabajo / "textos.ass"
    escribir_ass(ass, segmentos, m)
    ffmpeg("-f", "concat", "-safe", "0", "-i", lista, "-i", audio, "-filter_complex",
           f"[0:v]{filtro_textos(ass)},scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,{BT709}[v]",
           "-map", "[v]", "-map", "1:a", "-t", f"{total:.3f}", "-c:v", "libx264", "-preset", "medium", "-crf", "16",
           "-maxrate", "20M", "-bufsize", "30M", *ETIQUETAS, "-c:a", "aac", "-b:a", "256k", "-ar", "48000",
           "-movflags", "+faststart", salida)
    portada = salida.with_name(salida.stem + "-portada.jpg")
    render_portada(portada, segmentos, m, trabajo, velo)
    revisar(salida, segmentos, total, final)
    print(f"  portada: {portada}")


def revisar(salida, segmentos, total, final):
    print("· revisión del vídeo montado")
    probs = []
    v, a = flujo(salida, "v"), flujo(salida, "a")
    if not a:
        probs.append("no tiene audio")
    if (v["width"], v["height"]) != (W, H):
        probs.append(f"tamaño {v['width']}x{v['height']} en vez de {W}x{H}")
    if abs(duracion(salida) - total) > 0.15:
        probs.append(f"dura {duracion(salida):.2f} s y debería durar {total:.2f} s")
    lufs, pico = sonoridad(salida)
    if abs(lufs - LUFS_FINAL) > 1.0:
        probs.append(f"sonoridad {lufs} LUFS en vez de {LUFS_FINAL:g}")
    if pico > -0.8:
        probs.append(f"el audio satura (pico {pico} dBFS)")
    # imagen parada dentro de un plano: clip mal generado o congelado
    r = ejecutar(["ffmpeg", "-hide_banner", "-i", salida, "-an", "-vf", "crop=iw:ih*0.3:0:ih*0.68,freezedetect=n=0.0005:d=0.8",
                  "-f", "null", "-"])
    for x in re.findall(r"freeze_start: ([\d.]+)", r.stderr):
        s = next(s for s in segmentos if float(x) < s["t1"] - 0.05 or s is segmentos[-1])
        if s["tipo"] == "plano" and not s["plano"].get("fijo"):
            print(f"  ⚠ plano {s['n']}: imagen parada desde {float(x):.1f} s; míralo")
    # hoja de revisión: inicio, mitad y final de cada plano, con la zona segura marcada
    hoja = salida.with_name(salida.stem + "-revision.jpg")
    tmp = salida.parent / (salida.stem + "-fotogramas")
    shutil.rmtree(tmp, ignore_errors=True)
    tmp.mkdir()
    marcas = [t for s in segmentos for t in (s["t0"], (s["t0"] + s["t1"]) / 2, s["t1"] - 0.12)]
    guia = f"drawbox=0:{SEGURA_ARRIBA}:iw:{H - SEGURA_ARRIBA - SEGURA_ABAJO}:color=white@0.35:t=3,scale=270:480"
    with ThreadPoolExecutor(max(1, (os.cpu_count() or 2) // 2)) as ex:
        list(ex.map(lambda x: ffmpeg("-ss", f"{x[1]:.3f}", "-i", salida, "-frames:v", "1", "-vf", guia,
                                     tmp / f"{x[0]:02d}.jpg"), enumerate(marcas)))
    filas = (len(marcas) + 5) // 6
    ffmpeg("-framerate", "1", "-i", tmp / "%02d.jpg", "-vf", f"tile=6x{filas}:padding=6:color=0x555555",
           "-frames:v", "1", hoja)
    shutil.rmtree(tmp)
    print(f"  {total:.1f} s · {lufs} LUFS · pico {pico} dBFS · {W}x{H}")
    print(f"  hoja de revisión: {hoja}")
    if probs:
        fallo("el vídeo NO pasa la revisión: " + "; ".join(probs))
    print(f"✓ {'montado' if final else 'animatic'}: {salida}")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        fallo(__doc__)
    try:
        montar(sys.argv[1], "--comprobar" in sys.argv[2:])
    except RuntimeError as e:
        fallo(str(e))
