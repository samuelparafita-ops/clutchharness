#!/usr/bin/env python3
"""Pruebas de _tools/montar.py: python3 _tools/test_montar.py (sin ffmpeg, sin créditos)."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import montar as mo


def manifiesto(**cambios):
    plano = {"clip": "a.mp4", "voz": "a.mp3", "subtitulo": "Una frase.", "rotulo": "Gancho"}
    m = {"aviso_ia": "", "musica": {"archivo": "m.mp3"}, "planos": [plano],
         "cierre": {"cta": "Síguenos", "voz": "c.mp3", "subtitulo": "Síguenos."}}
    return {**m, **cambios}


class Trocear(unittest.TestCase):
    def test_no_deja_preposiciones_colgando(self):
        self.assertEqual(mo.trocear("Pero cada uno *en un sitio.*", 4), ["Pero cada uno", "*en un sitio.*"])

    def test_expresion_larga_partida_conserva_el_color(self):
        for b in mo.trocear("*uno dos tres cuatro cinco seis siete*", 3):
            self.assertEqual(b.count("*"), 2, b)

    def test_no_pierde_texto(self):
        t = "Los últimos cinco minutos de una readaptación también se ganan con *datos.*"
        self.assertEqual(" ".join(mo.trocear(t, 4)), t)

    def test_decimales_y_cifras_no_parten_frase(self):
        self.assertEqual(mo.frases("Entre 0,8 y 1,3 vas bien. Fuera, no."), ["Entre 0,8 y 1,3 vas bien.", "Fuera,", "no."])


class Alinear(unittest.TestCase):
    def test_uno_a_uno(self):
        g = mo.alinear(["Hola,", "qué tal."], [(0, 1), (1.5, 3)])
        self.assertEqual(g, [(["Hola,"], 0, 1), (["qué tal."], 1.5, 3)])

    def test_mas_silencios_que_pausas(self):
        g = mo.alinear(["Una frase bastante larga aquí.", "Fin."], [(0, 1), (1.2, 2.4), (3, 3.4)])
        self.assertEqual([x[1:] for x in g], [(0, 2.4), (3, 3.4)])

    def test_sin_silencios(self):
        self.assertEqual(mo.alinear(["Uno,", "dos."], [(0, 2)]), [(["Uno,", "dos."], 0, 2)])


class Textos(unittest.TestCase):
    def test_gancho_entero_en_el_primer_fotograma(self):
        self.assertNotIn("fad", mo.lineas_rotulo({"rotulo": "Hola"}, 0, 2)[0])
        self.assertIn("fad", mo.lineas_rotulo({"rotulo": "Hola"}, 2, 4)[0])

    def test_reloj_corre(self):
        ls = mo.lineas_rotulo({"rotulo": "05:00", "mono": True}, 0, 2.5)
        self.assertEqual([x.split(",")[-1] for x in ls], ["05:00", "04:59", "04:58"])

    def test_tiempo_no_invade_el_fotograma_siguiente(self):
        self.assertEqual(mo.ass_tiempo(47 / 24), "0:00:01.95")


class Comprobar(unittest.TestCase):
    def test_completo(self):
        self.assertEqual(mo.comprobar(manifiesto()), ([], []))

    def test_final_sin_musica_no_pasa_y_animatic_si(self):
        self.assertTrue(mo.comprobar(manifiesto(musica={}))[0])
        self.assertFalse(mo.comprobar(manifiesto(musica={}, animatic=True))[0])
        self.assertFalse(mo.comprobar(manifiesto(musica={"sin": "solo voz a propósito"}))[0])

    def test_sin_voz_subtitulo_gancho_o_cta(self):
        self.assertEqual(len(mo.comprobar(manifiesto(planos=[{"clip": "a.mp4"}], cierre={}))[0]), 6)

    def clip(self, **c):
        return {"plano": {}, "dur": 3.0, "imagen": False, "ancho": 1080, "alto": 1920, "disponible": 5.0, **c}

    def test_clip_corto_o_foto_no_pasan_en_final(self):
        self.assertEqual(mo.revisar_clip(1, self.clip(), True), ([], []))
        for malo in ({"disponible": 2.0}, {"imagen": True}, {"ancho": 480, "alto": 854}):
            self.assertTrue(mo.revisar_clip(1, self.clip(**malo), True)[0], malo)
            self.assertFalse(mo.revisar_clip(1, self.clip(**malo), False)[0], malo)


if __name__ == "__main__":
    unittest.main()
