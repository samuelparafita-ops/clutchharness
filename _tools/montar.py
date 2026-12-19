#!/usr/bin/env python3
"""Monta un vídeo de Clutch: planos + voz + subtítulos + rótulos + cierre con logo + música.

Uso:
    python3 -I _tools/montar.py piezas/<pieza>/montaje.json            # comprueba y monta
    python3 -I _tools/montar.py piezas/<pieza>/montaje.json --comprobar # solo comprueba el manifiesto

Existe para que ningún vídeo salga sin voz ni texto: si un plano no tiene voz o subtítulo,
o si el cierre no tiene CTA y voz, no monta. Al terminar, revisa el vídeo (audio presente,
volumen, tamaño) y deja una hoja de revisión .jpg con un fotograma por plano.

Necesita ffmpeg con libass (macOS: `brew install ffmpeg`). Formato del manifiesto:
_shared/video/montaje.md. Plantilla: _templates/montaje.json.
"""
import hashlib
import json
import re
import shutil
import subprocess
import sys
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
FUENTES = RAIZ / "_shared/marca/fuentes"
LOGO = RAIZ / "_shared/marca/logo/clutch-simbolo-fondo-oscuro.png"
W, H, FPS = 1080, 1920, 30

# Colores ASS: &HAABBGGRR (AA = transparencia, 00 opaco)
BLANCO = "&H00FFFFFF"
ACENTO = "&H004960FF"  # #FF6049
GRIS_PISTA = "&H00222222"
GRIS_CAJA = "&H33222222"  # gris pista al 80 %

# Zonas seguras de Reels a 1080x1920: arriba 270 px (14 %), abajo 670 px (35 %),
# columna de botones a la derecha en el 40 % inferior. Ver _shared/video/estandar.md.
MARGEN_SUB_ABAJO = 790
MARGEN_ROTULO_ARRIBA = 370
MARGEN_LADO = 90


def fallo(msg):
    sys.exit(f"✗ {msg}")


def ejecutar(args):
    r = subprocess.run(args, capture_output=True, text=True)
    if r.returncode != 0:
        fallo(f"ffmpeg falló:\n{' '.join(map(str, args))}\n{r.stderr[-2000:]}")
    return r


def duracion(ruta):
    r = ejecutar(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                  "-of", "default=nw=1:nk=1", str(ruta)])
    return float(r.stdout.strip())


def tiene_stream(ruta, tipo):
    r = ejecutar(["ffprobe", "-v", "error", "-select_streams", tipo, "-show_entries",
                  "stream=codec_type", "-of", "csv=p=0", str(ruta)])
    return bool(r.stdout.strip())


def resolver(ref, base, cache):
    """Ruta local de un medio: URL (se descarga una vez), absoluta, o relativa a `medios`."""
    if re.match(r"https?://", ref):
        destino = cache / (hashlib.sha1(ref.encode()).hexdigest()[:16] + Path(ref.split("?")[0]).suffix)
        if not destino.exists():
            print(f"  ↓ {ref[:80]}")
            cache.mkdir(parents=True, exist_ok=True)
            with urllib.request.urlopen(ref, timeout=120) as resp, open(destino, "wb") as f:
                shutil.copyfileobj(resp, f)
        return destino
    p = Path(ref).expanduser()
    p = p if p.is_absolute() else base / p
    if not p.exists():
        fallo(f"no existe el medio: {p}")
    return p


# ---------- comprobación del manifiesto ----------

def comprobar(m):
    errores = []
    planos = m.get("planos") or []
    if not planos:
        errores.append("no hay planos")
    for i, p in enumerate(planos, 1):
        for campo in ("clip", "voz", "subtitulo"):
            if not str(p.get(campo, "")).strip():
                errores.append(f"plano {i}: falta «{campo}» (ningún plano sale sin imagen, voz y subtítulo)")
    c = m.get("cierre") or {}
    for campo in ("cta", "voz", "subtitulo"):
        if not str(c.get(campo, "")).strip():
            errores.append(f"cierre: falta «{campo}» (todo vídeo termina con CTA dicha y escrita)")
    if not planos or not str(planos[0].get("rotulo", "")).strip():
        errores.append("plano 1: falta «rotulo» (el gancho va escrito en pantalla desde el primer fotograma)")
    if m.get("aviso_ia") is None:
        errores.append("falta «aviso_ia» (texto o \"\" si el vídeo no lleva nada realista generado con IA)")
    return errores


# ---------- subtítulos (ASS) ----------

def ass_tiempo(t):
    t = max(0.0, t)
    h, r = divmod(t, 3600)
    mi, s = divmod(r, 60)
    return f"{int(h)}:{int(mi):02d}:{s:05.2f}"


def ass_texto(txt):
    """*palabra* → acento rojo-naranja. Escapa llaves."""
    txt = txt.replace("{", "(").replace("}", ")").replace("\n", "\\N")
    return re.sub(r"\*(.+?)\*", lambda mt: "{\\c" + ACENTO + "&}" + mt.group(1) + "{\\c" + BLANCO + "&}", txt)


def trocear(texto, max_palabras):
    """Divide la frase en bloques cortos, cortando antes en la puntuación."""
    palabras = texto.split()
    bloques, actual = [], []
    for w in palabras:
        actual.append(w)
        limpia = w.replace("*", "")
        if len(actual) >= max_palabras or (limpia[-1:] in ".,;:?!" and len(actual) >= 2):
            bloques.append(" ".join(actual))
            actual = []
    if actual:
        if bloques and len(actual) == 1 and len(bloques[-1].split()) < max_palabras + 1:
            bloques[-1] += " " + actual[0]
        else:
            bloques.append(" ".join(actual))
    # un * abierto en un bloque y cerrado en el siguiente se reparte
    arreglados = []
    abierto = False
    for b in bloques:
        if abierto:
            b = "*" + b
        abierto = b.count("*") % 2 == 1
        if abierto:
            b = b + "*"
        arreglados.append(b)
    return arreglados


def eventos_subtitulo(texto, t0, dur, max_palabras):
    bloques = trocear(texto, max_palabras)
    pesos = [max(len(b.replace("*", "")), 4) for b in bloques]
    total = sum(pesos)
    ev, t = [], t0
    for b, w in zip(bloques, pesos):
        d = dur * w / total
        ev.append((t, t + d, b))
        t += d
    return ev


def escribir_ass(ruta, segmentos, m):
    est = m.get("estilo", {})
    t_sub = est.get("tam_subtitulo", 66)
    t_rot = est.get("tam_rotulo", 92)
    cab = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Sub,Inter Display ExtraBold,{t_sub},{BLANCO},{BLANCO},{GRIS_CAJA},{GRIS_CAJA},0,0,0,0,100,100,0,0,3,14,0,2,{MARGEN_LADO},{MARGEN_LADO},{MARGEN_SUB_ABAJO},1
Style: Rotulo,Inter Display ExtraBold,{t_rot},{BLANCO},{BLANCO},{GRIS_PISTA},&H80000000,0,0,0,0,100,100,-1,0,1,0,6,8,{MARGEN_LADO},{MARGEN_LADO},{MARGEN_ROTULO_ARRIBA},1
Style: Mono,JetBrains Mono,{int(t_rot * 1.25)},{BLANCO},{BLANCO},{GRIS_PISTA},&H80000000,1,0,0,0,100,100,2,0,1,0,6,8,{MARGEN_LADO},{MARGEN_LADO},{MARGEN_ROTULO_ARRIBA},1
Style: Aviso,Inter SemiBold,34,&H40FFFFFF,&H40FFFFFF,&H00000000,&H80000000,0,0,0,0,100,100,0,0,1,0,2,7,{MARGEN_LADO - 20},{MARGEN_LADO},290,1
Style: CTA,Inter Display ExtraBold,104,{BLANCO},{BLANCO},{GRIS_PISTA},&H00000000,0,0,0,0,100,100,-1,0,1,0,0,5,{MARGEN_LADO},{MARGEN_LADO},0,1
Style: CTALinea,Inter SemiBold,48,&H20FFFFFF,&H20FFFFFF,{GRIS_PISTA},&H00000000,0,0,0,0,100,100,0,0,1,0,0,5,{MARGEN_LADO},{MARGEN_LADO},0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    lineas = []
    max_p = est.get("palabras_por_bloque", 4)
    for s in segmentos:
        t0, dur_voz, t1 = s["t0"], s["dur_voz"], s["t1"]
        if s["tipo"] == "plano":
            p = s["plano"]
            for a, b, txt in eventos_subtitulo(p["subtitulo"], t0 + s["retardo"], dur_voz, max_p):
                lineas.append(f"Dialogue: 1,{ass_tiempo(a)},{ass_tiempo(b)},Sub,,0,0,0,,{ass_texto(txt)}")
            if p.get("rotulo"):
                estilo = "Mono" if p.get("mono") else "Rotulo"
                anim = "{\\fad(120,0)}" if not p.get("mono") else ""
                lineas.append(f"Dialogue: 2,{ass_tiempo(t0)},{ass_tiempo(t1)},{estilo},,0,0,0,,{anim}{ass_texto(p['rotulo'])}")
        else:  # cierre: CTA centrada bajo el logo, sin subtítulos debajo
            c = s["cierre"]
            lineas.append(f"Dialogue: 2,{ass_tiempo(t0)},{ass_tiempo(t1)},CTA,,0,0,0,,{{\\pos({W // 2},850)\\fad(150,0)}}{ass_texto(c['cta'])}")
            if c.get("linea"):
                lineas.append(f"Dialogue: 2,{ass_tiempo(t0 + 0.25)},{ass_tiempo(t1)},CTALinea,,0,0,0,,{{\\pos({W // 2},960)\\fad(200,0)}}{ass_texto(c['linea'])}")
            if c.get("subtitulo") and not c.get("linea"):  # con línea, la CTA ya está escrita
                lineas.append(f"Dialogue: 1,{ass_tiempo(t0 + s['retardo'])},{ass_tiempo(t1)},Sub,,0,0,0,,{ass_texto(c['subtitulo'])}")
    aviso = m.get("aviso_ia", "")
    if aviso:
        fin = segmentos[-1]["t1"]
        lineas.append(f"Dialogue: 3,{ass_tiempo(0)},{ass_tiempo(min(4.0, fin))},Aviso,,0,0,0,,{ass_texto(aviso)}")
        c0 = segmentos[-1]["t0"]
        lineas.append(f"Dialogue: 3,{ass_tiempo(c0)},{ass_tiempo(fin)},Aviso,,0,0,0,,{ass_texto(aviso)}")
    ruta.write_text(cab + "\n".join(lineas) + "\n", encoding="utf-8")


# ---------- render ----------

def render_segmento(salida, clip, voz, dur, retardo, imagen=False):
    """Un plano a 1080x1920/30fps con su voz, con la duración exacta `dur`."""
    vf = (f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS},setsar=1,"
          f"tpad=stop_mode=clone:stop_duration={dur + 1:.3f},trim=duration={dur:.3f},setpts=PTS-STARTPTS,format=yuv420p")
    ms = int(retardo * 1000)
    af = (f"aformat=sample_rates=48000:channel_layouts=stereo,adelay={ms}|{ms},"
          f"apad,atrim=duration={dur:.3f},asetpts=PTS-STARTPTS")
    entrada = (["-loop", "1", "-framerate", str(FPS)] if imagen else []) + ["-i", str(clip)]
    ejecutar(["ffmpeg", "-y", "-v", "error", *entrada, "-i", str(voz),
              "-filter_complex", f"[0:v]{vf}[v];[1:a]{af}[a]", "-map", "[v]", "-map", "[a]",
              "-t", f"{dur:.3f}", "-c:v", "libx264", "-preset", "veryfast", "-crf", "16",
              "-c:a", "pcm_s16le", str(salida)])


def recortar_silencios(voz, salida):
    """Quita el silencio del principio y del final de una locución (las voces generadas
    traen ~0,5 s delante y hasta 1,5 s detrás). Las pausas de dentro se respetan."""
    corte = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.04"
    ejecutar(["ffmpeg", "-y", "-v", "error", "-i", str(voz), "-af",
              f"{corte},areverse,{corte},areverse", "-c:a", "pcm_s16le", str(salida)])
    return salida if duracion(salida) > 0.2 else voz


def render_cierre(salida, logo, voz, dur, retardo):
    lado = 300
    vf = (f"color=c=0x222222:s={W}x{H}:r={FPS}:d={dur:.3f}[f];[0:v]scale={lado}:{lado}[l];"
          f"[f][l]overlay=x=(W-w)/2:y=440,format=yuv420p[v]")
    ms = int(retardo * 1000)
    af = (f"[1:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay={ms}|{ms},"
          f"apad,atrim=duration={dur:.3f},asetpts=PTS-STARTPTS[a]")
    ejecutar(["ffmpeg", "-y", "-v", "error", "-i", str(logo), "-i", str(voz),
              "-filter_complex", f"{vf};{af}", "-map", "[v]", "-map", "[a]", "-t", f"{dur:.3f}",
              "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-c:a", "pcm_s16le", str(salida)])


def montar(ruta_manifiesto, solo_comprobar=False):
    ruta_manifiesto = Path(ruta_manifiesto).resolve()
    m = json.loads(ruta_manifiesto.read_text(encoding="utf-8"))
    errores = comprobar(m)
    if errores:
        fallo("el manifiesto no pasa:\n  - " + "\n  - ".join(errores))
    print("✓ manifiesto completo: cada plano tiene imagen, voz y subtítulo; hay gancho escrito y CTA")
    if solo_comprobar:
        return
    if not shutil.which("ffmpeg"):
        fallo("no encuentro ffmpeg (macOS: brew install ffmpeg)")

    base = Path(m.get("medios", ruta_manifiesto.parent)).expanduser()
    if not base.is_absolute():
        base = ruta_manifiesto.parent / base
    slug = ruta_manifiesto.parent.name
    salida = Path(m.get("salida", RAIZ / "render" / f"{slug}.mp4")).expanduser()
    trabajo = RAIZ / ".cache/montaje" / slug
    cache = RAIZ / ".cache/medios"
    trabajo.mkdir(parents=True, exist_ok=True)
    salida.parent.mkdir(parents=True, exist_ok=True)

    pausa = float(m.get("estilo", {}).get("pausa_tras_voz", 0.25))
    retardo = float(m.get("estilo", {}).get("retardo_voz", 0.08))
    recortar = m.get("estilo", {}).get("recortar_silencios", True)
    segmentos, t = [], 0.0
    print("· preparando planos")
    for i, p in enumerate(m["planos"], 1):
        clip = resolver(p["clip"], base, cache)
        voz = resolver(p["voz"], base, cache)
        if not tiene_stream(voz, "a"):
            fallo(f"plano {i}: el archivo de voz no tiene audio ({voz})")
        if recortar:
            voz = recortar_silencios(voz, trabajo / f"voz{i:02d}.wav")
        dv = duracion(voz)
        dur = float(p.get("duracion") or (retardo + dv + pausa))
        archivo = trabajo / f"{i:02d}.mkv"
        imagen = clip.suffix.lower() in (".png", ".jpg", ".jpeg", ".webp")
        render_segmento(archivo, clip, voz, dur, retardo, imagen)
        segmentos.append({"tipo": "plano", "plano": p, "t0": t, "t1": t + dur, "dur_voz": dv,
                          "retardo": retardo, "archivo": archivo})
        print(f"  plano {i}: {dur:.2f} s (voz {dv:.2f} s)")
        t += dur

    c = m["cierre"]
    voz_c = resolver(c["voz"], base, cache)
    if recortar:
        voz_c = recortar_silencios(voz_c, trabajo / "voz-cierre.wav")
    dv = duracion(voz_c)
    dur_c = max(float(c.get("duracion_min", 2.5)), retardo + dv + 0.6)
    logo = resolver(c["logo"], base, cache) if c.get("logo") else LOGO
    archivo = trabajo / "cierre.mkv"
    render_cierre(archivo, logo, voz_c, dur_c, retardo)
    segmentos.append({"tipo": "cierre", "cierre": c, "t0": t, "t1": t + dur_c, "dur_voz": dv,
                      "retardo": retardo, "archivo": archivo})
    print(f"  cierre: {dur_c:.2f} s")
    total = t + dur_c

    lista = trabajo / "lista.txt"
    lista.write_text("".join(f"file '{s['archivo']}'\n" for s in segmentos))
    unido = trabajo / "unido.mkv"
    ejecutar(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(lista),
              "-c", "copy", str(unido)])

    ass = trabajo / "textos.ass"
    escribir_ass(ass, segmentos, m)

    print("· textos, música y sonoridad")
    fuentes = str(FUENTES).replace("\\", "/").replace(":", "\\:")
    ass_esc = str(ass).replace("\\", "/").replace(":", "\\:")
    vf = f"[0:v]subtitles=filename='{ass_esc}':fontsdir='{fuentes}'[v]"
    musica = m.get("musica") or {}
    entradas = ["-i", str(unido)]
    if musica.get("archivo"):
        pista = resolver(musica["archivo"], base, cache)
        vol = float(musica.get("volumen", 0.18))
        entradas += ["-stream_loop", "-1", "-i", str(pista)]
        af = (f"[0:a]asplit=2[voz][llave];"
              f"[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume={vol},atrim=duration={total:.3f},"
              f"afade=t=in:d=0.5,afade=t=out:st={max(total - 1.2, 0):.3f}:d=1.2[mus];"
              f"[mus][llave]sidechaincompress=threshold=0.03:ratio=6:attack=15:release=350[duck];"
              f"[voz][duck]amix=inputs=2:duration=first:normalize=0,"
              f"loudnorm=I=-14:TP=-1.5:LRA=11[a]")
    else:
        af = "[0:a]loudnorm=I=-14:TP=-1.5:LRA=11[a]"
    ejecutar(["ffmpeg", "-y", "-v", "error", *entradas, "-filter_complex", f"{vf};{af}",
              "-map", "[v]", "-map", "[a]", "-t", f"{total:.3f}",
              "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
              "-r", str(FPS), "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
              "-movflags", "+faststart", str(salida)])

    revisar(salida, segmentos)


def revisar(salida, segmentos):
    print("· revisión del vídeo montado")
    probs = []
    if not tiene_stream(salida, "a"):
        probs.append("no tiene audio")
    r = ejecutar(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries",
                  "stream=width,height", "-of", "csv=p=0", str(salida)])
    if r.stdout.strip() != f"{W},{H}":
        probs.append(f"tamaño {r.stdout.strip()} en vez de {W}x{H}")
    r = subprocess.run(["ffmpeg", "-v", "info", "-i", str(salida), "-af", "volumedetect",
                        "-vn", "-f", "null", "-"], capture_output=True, text=True)
    mv = re.search(r"mean_volume: (-?[\d.]+) dB", r.stderr)
    media = float(mv.group(1)) if mv else -99.0
    if media < -35:
        probs.append(f"el audio está casi en silencio (media {media} dB)")
    # hoja de revisión: un fotograma de mitad de cada plano y del cierre
    hoja = salida.with_name(salida.stem + "-revision.jpg")
    tmp = salida.parent / (salida.stem + "-fotogramas")
    tmp.mkdir(exist_ok=True)
    for i, s in enumerate(segmentos):
        tm = s["t0"] + s["retardo"] + s["dur_voz"] * 0.6
        ejecutar(["ffmpeg", "-y", "-v", "error", "-ss", f"{tm:.2f}", "-i", str(salida),
                  "-frames:v", "1", "-vf", "scale=270:480", str(tmp / f"{i:02d}.jpg")])
    n = len(segmentos)
    cols = min(n, 5)
    filas = (n + cols - 1) // cols
    ejecutar(["ffmpeg", "-y", "-v", "error", "-framerate", "1", "-i", str(tmp / "%02d.jpg"),
              "-vf", f"tile={cols}x{filas}:padding=6:color=0x111111", "-frames:v", "1", str(hoja)])
    shutil.rmtree(tmp)
    dur = duracion(salida)
    print(f"  duración {dur:.1f} s · volumen medio {media} dB · {W}x{H}")
    print(f"  hoja de revisión: {hoja}")
    if probs:
        fallo("el vídeo NO pasa la revisión: " + "; ".join(probs))
    print(f"✓ montado: {salida}")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        fallo(__doc__)
    montar(sys.argv[1], "--comprobar" in sys.argv[2:])
