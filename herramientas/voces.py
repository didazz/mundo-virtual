"""Graba las voces de los personajes y las deja en voces.js, con los tiempos de cada palabra y cada vocal.

Uso:  pip install piper-tts onnx numpy        (y ffmpeg en el sistema)
      node herramientas/frases.mjs > frases.json
      python herramientas/voces.py frases.json CARPETA_DE_MODELOS
Modelos: es_ES-sharvard-medium y es_ES-davefx-medium, de https://huggingface.co/rhasspy/piper-voices,
guardados como sharvard.onnx y davefx.onnx con su .json al lado. Las frases ya grabadas no se repiten.

Con faster-whisper instalado y --revisar, un reconocedor escucha cada frase; si no la entiende, se repite
hasta 6 veces y se queda la mejor toma. También revisa las que ya estaban.
"""
import base64, difflib, json, re, subprocess, sys
from pathlib import Path
import numpy as np
from piper_tts import PiperVoice, SynthesisConfig

# modelo, hablante, ritmo (más es más lento) y tono (1 = tal cual)
QUIEN = {"ella": ("sharvard", 1, 1.0, 1.0), "el": ("sharvard", 0, 1.0, 1.0), "camarero": ("davefx", None, 1.0, 0.95), "heladera": ("sharvard", 1, 1.0, 1.12)}
SAL = Path(__file__).resolve().parent.parent / "voces.js"
CAB = "// Voces grabadas con herramientas/voces.py. No se edita a mano.\nglobalThis.VOCES="


def graba(voz, texto, hablante, ritmo, tono):
    # una lista por palabra: [empieza, (empieza vocal, acaba vocal)…, acaba]
    audio, marcas, t, sr = [], [], 0.0, voz.config.sample_rate
    for c in voz.synthesize(texto, SynthesisConfig(speaker_id=hablante, length_scale=ritmo * tono), include_alignments=True):
        nueva, golpe = True, None
        for a in c.phoneme_alignments:
            t1 = t + a.num_samples / sr
            if a.phoneme == " ":
                nueva = True
            elif a.phoneme in "ˈˌ":
                golpe = t
            elif a.phoneme not in "^$_.,;:!?¡¿…":
                ini = t if golpe is None else golpe
                if nueva:
                    marcas.append([ini, t1])
                    nueva = False
                if a.phoneme in "aeiouɪʊjwɛɔəɐ":
                    marcas[-1][-1:] = [ini, t1, t1]
                marcas[-1][-1], golpe = t1, None
            t = t1
        audio += [c.audio_float_array, np.zeros(int(sr * 0.12), np.float32)]
        t = sum(map(len, audio)) / sr
    x = np.concatenate(audio)
    # fuera los silencios de los extremos y volumen parejo
    fuerte = np.flatnonzero(np.abs(x) > 0.02 * np.abs(x).max())
    a, b = max(0, fuerte[0] - int(sr * 0.02)), min(len(x), fuerte[-1] + int(sr * 0.06))
    x = x[a:b]
    x = x * min(0.12 / np.sqrt(np.mean(x[np.abs(x) > 0.01] ** 2)), 0.97 / np.abs(x).max())
    marcas = [[min(max(0, m - a / sr), len(x) / sr) for m in p] for p in marcas]
    return x, sr, marcas


def mp3(x, sr, tono):
    filtro = [] if tono == 1 else ["-af", f"asetrate={int(sr * tono)},aresample={sr}"]
    return subprocess.run(["ffmpeg", "-v", "error", "-f", "f32le", "-ar", str(sr), "-ac", "1", "-i", "-", *filtro, "-b:a", "40k", "-f", "mp3", "-"], input=x.astype(np.float32).tobytes(), capture_output=True, check=True).stdout


def oido():
    """Devuelve una función que dice, de 0 a 1, cuánto se entiende una grabación."""
    from faster_whisper import WhisperModel
    w = WhisperModel("small", device="cpu", compute_type="int8")
    limpia = lambda t: re.sub(r"[^a-z0-9áéíóúüñ ]", "", t.lower()).strip()

    def nota(clip, texto):
        y = subprocess.run(["ffmpeg", "-v", "error", "-i", "-", "-ar", "16000", "-ac", "1", "-f", "f32le", "-"], input=clip, capture_output=True, check=True).stdout
        oye = " ".join(t.text for t in w.transcribe(np.frombuffer(y, np.float32), language="es", beam_size=1, without_timestamps=True)[0])
        return difflib.SequenceMatcher(None, limpia(texto), limpia(oye)).ratio()

    return nota


def main():
    frases, modelos = json.loads(Path(sys.argv[1]).read_text()), Path(sys.argv[2])
    hechas = json.loads(SAL.read_text()[len(CAB):].rstrip(";\n")) if SAL.exists() else {}
    nota = oido() if "--revisar" in sys.argv else lambda clip, texto: 1
    voces, todo = {}, {}
    for f in frases:
        q, texto = f.split("|", 1)
        m, hablante, ritmo, tono = QUIEN[q]
        mejor = (nota(base64.b64decode(hechas[f]["a"]), texto), hechas[f]) if f in hechas else (-1, None)
        for _ in range(6):
            if mejor[0] >= 0.955:
                break
            if m not in voces:
                voces[m] = PiperVoice.load(modelos / f"{m}.onnx", include_alignments=True)
            x, sr, marcas = graba(voces[m], texto, hablante, ritmo, tono)
            clip, n = mp3(x, sr, tono), len(re.findall(r"[a-záéíóúüñ]+", texto.lower()))
            if len(marcas) != n:
                print(f"aviso: {n} palabras y {len(marcas)} marcas en «{texto}»", file=sys.stderr)
            v = nota(clip, texto)
            if v > mejor[0]:
                mejor = (v, {"a": base64.b64encode(clip).decode(), "ev": [[round(t / tono, 3) for t in p] for p in marcas]})
        if mejor[0] < 0.9:
            print(f"se entiende regular ({mejor[0]:.2f}): {f}", file=sys.stderr)
        todo[f] = mejor[1]
    SAL.write_text(CAB + json.dumps(todo, ensure_ascii=False, separators=(",", ":")).replace('},"', '},\n"') + ";\n")
    print(len(todo), "frases,", SAL.stat().st_size // 1024, "KB")


main()
