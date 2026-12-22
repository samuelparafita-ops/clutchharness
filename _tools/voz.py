#!/usr/bin/env python3
"""Locución con voces nativas de España (Google Cloud Text-to-Speech, Chirp 3 HD).

Uso:
    python3 -I _tools/voz.py voces                                  # lista las voces es-ES disponibles
    python3 -I _tools/voz.py casting "Frase de prueba." [--voces Charon,Orus,...]
    python3 -I _tools/voz.py locucion piezas/<pieza>/montaje.json [--voz Charon] [--ritmo 0.95]

`locucion` genera un mp3 por plano y otro para el cierre en `piezas/<pieza>/voz/` y escribe esas
rutas en el campo `voz` del manifiesto, listo para `_tools/montar.py`. El texto que se dice es el
campo `locucion` del plano (o del cierre) si existe; si no, el `subtitulo` sin asteriscos. En
`locucion` se pueden poner pausas: `[pause short]`, `[pause]`, `[pause long]`.

La clave de la API: en las sesiones en la nube la pone el entorno (Network secret para
texttospeech.googleapis.com, cabecera X-Goog-Api-Key). En local, en la variable GOOGLE_TTS_API_KEY.
Nunca en el repo. Cuota gratis: 1 millón de caracteres al mes (un vídeo gasta ~500).
Formato y voz de marca: _shared/video/voz.md.
"""
import base64
import json
import os
import re
import sys
import urllib.error
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
API = "https://texttospeech.googleapis.com/v1"
IDIOMA = "es-ES"
MODELO = "Chirp3-HD"
VOZ_MARCA = "Charon"   # cambia cuando se elija la voz de marca (video/voz.md)
RITMO_MARCA = 1.0
CASTING = ["Charon", "Orus", "Algieba", "Alnilam", "Iapetus", "Schedar"]


def fallo(msg):
    sys.exit(f"✗ {msg}")


def peticion(ruta, cuerpo=None):
    # Sin GOOGLE_TTS_API_KEY se manda un valor de relleno: el proxy de la nube lo sustituye por
    # la clave guardada como Network secret. Fuera de la nube, sin la variable, Google lo rechaza.
    clave = os.environ.get("GOOGLE_TTS_API_KEY", "clave-en-el-entorno")
    datos = json.dumps(cuerpo).encode() if cuerpo is not None else None
    req = urllib.request.Request(f"{API}/{ruta}", data=datos, method="POST" if datos else "GET",
                                 headers={"X-Goog-Api-Key": clave, "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return json.load(r)
    except urllib.error.HTTPError as e:
        detalle = e.read().decode(errors="replace")[:600]
        if e.code in (400, 401, 403) and ("API key" in detalle or "PERMISSION" in detalle):
            fallo(f"Google rechaza la clave ({e.code}). ¿Está guardada la clave y activada la API "
                  f"Cloud Text-to-Speech en el proyecto?\n{detalle}")
        fallo(f"Google respondió {e.code}:\n{detalle}")


def nombre_voz(voz):
    return voz if voz.startswith(IDIOMA) else f"{IDIOMA}-{MODELO}-{voz}"


def sintetizar(texto, voz, ritmo, destino):
    entrada = {"markup": texto} if "[pause" in texto else {"text": texto}
    r = peticion("text:synthesize", {
        "input": entrada,
        "voice": {"languageCode": IDIOMA, "name": nombre_voz(voz)},
        "audioConfig": {"audioEncoding": "MP3", "speakingRate": ritmo, "sampleRateHertz": 48000},
    })
    destino.parent.mkdir(parents=True, exist_ok=True)
    destino.write_bytes(base64.b64decode(r["audioContent"]))
    return destino


def opcion(args, nombre, defecto=None):
    if nombre in args:
        i = args.index(nombre)
        if i + 1 >= len(args):
            fallo(f"falta el valor de {nombre}")
        return args[i + 1]
    return defecto


def texto_de(bloque):
    t = bloque.get("locucion") or bloque.get("subtitulo", "")
    return re.sub(r"\*", "", t).strip()


def cmd_voces(_args):
    r = peticion(f"voices?languageCode={IDIOMA}")
    for v in sorted(r.get("voices", []), key=lambda v: v["name"]):
        if MODELO in v["name"]:
            print(f"  {v['name']:<36} {v.get('ssmlGender', '').lower()}")


def cmd_casting(args):
    if not args or args[0].startswith("--"):
        fallo('falta la frase: voz.py casting "Frase de prueba."')
    frase = args[0]
    voces = opcion(args, "--voces", ",".join(CASTING)).split(",")
    ritmo = float(opcion(args, "--ritmo", RITMO_MARCA))
    salida = RAIZ / "render" / "casting"
    for v in voces:
        f = sintetizar(frase, v.strip(), ritmo, salida / f"{v.strip()}.mp3")
        print(f"  ✓ {f.relative_to(RAIZ)}")


def cmd_locucion(args):
    if not args:
        fallo("falta el manifiesto: voz.py locucion piezas/<pieza>/montaje.json")
    ruta = Path(args[0]).resolve()
    m = json.loads(ruta.read_text(encoding="utf-8"))
    voz = opcion(args, "--voz", m.get("locucion", {}).get("voz", VOZ_MARCA))
    ritmo = float(opcion(args, "--ritmo", m.get("locucion", {}).get("ritmo", RITMO_MARCA)))
    carpeta = ruta.parent / "voz"
    base = Path(m.get("medios", ".")).expanduser()
    base = base if base.is_absolute() else ruta.parent / base
    caracteres = 0
    bloques = [(f"{i:02d}", p) for i, p in enumerate(m.get("planos", []), 1)] + [("cierre", m.get("cierre", {}))]
    for nombre, b in bloques:
        texto = texto_de(b)
        if not texto:
            fallo(f"{nombre}: no hay ni `locucion` ni `subtitulo` que decir")
        destino = sintetizar(texto, voz, ritmo, carpeta / f"{nombre}.mp3")
        b["voz"] = os.path.relpath(destino, base)
        caracteres += len(texto)
        print(f"  ✓ {nombre}: {texto}")
    m["locucion"] = {"motor": f"google {MODELO}", "voz": nombre_voz(voz), "ritmo": ritmo}
    ruta.write_text(json.dumps(m, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"✓ locución en {os.path.relpath(carpeta, RAIZ)} · {caracteres} caracteres · voz {nombre_voz(voz)} · ritmo {ritmo}")


if __name__ == "__main__":
    ordenes = {"voces": cmd_voces, "casting": cmd_casting, "locucion": cmd_locucion}
    if len(sys.argv) < 2 or sys.argv[1] not in ordenes:
        fallo("uso: voz.py voces | casting \"frase\" | locucion piezas/<pieza>/montaje.json")
    ordenes[sys.argv[1]](sys.argv[2:])
