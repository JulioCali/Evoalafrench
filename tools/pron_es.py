"""Prononciation écrite de l'espagnol (Espagne) pour francophones.

Règles de lecture :
- syllabes séparées par des tirets, syllabe accentuée en MAJUSCULES (mots d'une syllabe : en minuscules)
- th = « z » et « c » devant e/i (comme le « th » anglais de « think »)
- kh = « j » et « g » devant e/i (son raclé, comme un « r » du fond de la gorge)
- rr = r roulé ; gn = ñ ; tch = ch ; ou = u
- nn / mm après une voyelle : la voyelle ne devient pas nasale (« konn » et non « con »)
- ss en fin de mot : le « s » se prononce

Utilisation : pron("¿Dónde está el baño?") -> "DONN-dé ès-TA èl BA-gno"
"""
import re
import unicodedata

# mots étrangers ou à lecture particulière
SPECIAL = {
    "baguette": "ba-GUÈT", "croissant": "krwa-SANN", "éclair": "é-KLÈR", "brioche": "bri-OTCH",
    "wifi": "OUI-fi", "cd": "thé-DÉ", "matcha": "MA-tcha", "sándwich": "SANN-gouitch",
    "beige": "béïss", "s": "É-sé", "m": "É-mé", "l": "É-lé", "xl": "É-kiss É-lé", "y": "i", "ok": "o-KÉÏ",
}

STRONG = set("aeoáéóíú")          # í et ú accentués forment un hiatus (comme des voyelles fortes)
WEAK = set("iuü")
VOWELS = STRONG | WEAK
INSEP = {"pr", "br", "tr", "dr", "cr", "kr", "gr", "fr", "pl", "bl", "cl", "kl", "gl", "fl", "tl", "Gr", "Gl"}
ACC = {"á": "a", "é": "e", "í": "i", "ó": "o", "ú": "u", "ü": "u"}


def units(word):
    """Mot -> suite d'unités (une lettre = un son), digraphes remplacés par un seul caractère."""
    w = word.lower()
    out = []
    i = 0
    while i < len(w):
        c, nx = w[i], w[i + 1] if i + 1 < len(w) else ""
        nx2 = w[i + 2] if i + 2 < len(w) else ""
        if c == "c" and nx == "h": out.append("Ç"); i += 2; continue
        if c == "l" and nx == "l": out.append("Y"); i += 2; continue
        if c == "r" and nx == "r": out.append("R"); i += 2; continue
        if c == "q" and nx == "u": out.append("k"); i += 2; continue
        if c == "g" and nx == "u" and nx2 in "eéií" and nx2: out.append("G"); i += 2; continue
        if c == "g" and nx == "ü": out.append("G"); out.append("u"); i += 2; continue
        if c == "c": out.append("θ" if nx in "eéií" and nx else "k"); i += 1; continue
        if c == "z": out.append("θ"); i += 1; continue
        if c == "g": out.append("J" if nx in "eéií" and nx else "G"); i += 1; continue
        if c == "j": out.append("J"); i += 1; continue
        if c == "ñ": out.append("Ñ"); i += 1; continue
        if c == "h": i += 1; continue
        if c == "v": out.append("b"); i += 1; continue
        if c == "x": out += ["k", "s"]; i += 1; continue
        if c == "y":
            out.append("Y" if nx and nx in VOWELS else "i"); i += 1; continue
        if c == "r" and i == 0: out.append("R"); i += 1; continue
        out.append(c); i += 1
    # r après n, l, s : roulé aussi
    for k in range(1, len(out)):
        if out[k] == "r" and out[k - 1] in ("n", "l", "s"): out[k] = "R"
    return out


def is_v(u): return u in VOWELS


def syllables(us):
    """Découpe une suite d'unités en syllabes (règles de l'espagnol)."""
    # noyaux vocaliques : diphtongues (faible + forte, forte + faible, faible + faible) restent ensemble
    nuclei = []  # [start, end) indices des groupes de voyelles d'une même syllabe
    i = 0
    while i < len(us):
        if is_v(us[i]):
            j = i + 1
            while j < len(us) and is_v(us[j]):
                a, b = us[j - 1], us[j]
                if a in STRONG and b in STRONG:  # hiatus : nouvelle syllabe
                    break
                j += 1
            nuclei.append([i, j])
            i = j
        else:
            i += 1
    if len(nuclei) <= 1:
        return ["".join(us)]
    cuts = []
    for k in range(len(nuclei) - 1):
        a, b = nuclei[k][1], nuclei[k + 1][0]
        cons = us[a:b]
        n = len(cons)
        if n == 0: cut = a
        elif n == 1: cut = a
        elif n == 2: cut = a if "".join(cons) in INSEP else a + 1
        elif n == 3: cut = a + 1 if "".join(cons[1:]) in INSEP else a + 2
        else: cut = a + 2
        cuts.append(cut)
    out, p = [], 0
    for c in cuts:
        out.append("".join(us[p:c])); p = c
    out.append("".join(us[p:]))
    return out


def stress_index(word, sylls):
    for k, s in enumerate(sylls):
        if any(ch in "áéíóú" for ch in s):
            return k
    if len(sylls) == 1:
        return 0
    last = word.lower()[-1]
    return len(sylls) - 2 if last in "aeiouns" else len(sylls) - 1


CONS = {"b": "b", "d": "d", "f": "f", "G": "g", "J": "kh", "k": "k", "l": "l", "m": "m", "n": "n", "Ñ": "gn",
        "p": "p", "r": "r", "R": "rr", "s": "s", "t": "t", "θ": "th", "Ç": "tch", "Y": "y", "w": "w"}


def render(syl, word_end):
    """Une syllabe (en unités) -> écriture française."""
    us = list(syl)
    vi = [k for k, u in enumerate(us) if is_v(u)]
    closed = bool(vi) and vi[-1] < len(us) - 1          # la syllabe se termine par une consonne
    out = ""
    for k, u in enumerate(us):
        if is_v(u):
            base = ACC.get(u, u)
            prev_v = k > 0 and is_v(us[k - 1])
            next_v = k + 1 < len(us) and is_v(us[k + 1])
            if base == "a": out += "a"
            elif base == "o": out += "o"
            elif base == "e": out += "è" if closed and not next_v else "é"
            elif base == "u": out += "ou"
            elif base == "i":
                # i après une voyelle (ai, ei, oi) : tréma, sinon le français lit « ai » = è, « oi » = wa
                out += "ï" if prev_v and ACC.get(us[k - 1], us[k - 1]) in "aeo" else "i"
        else:
            c = CONS.get(u, u)
            after_v = k > 0 and is_v(us[k - 1])
            last = k == len(us) - 1
            if u == "G" and k + 1 < len(us) and ACC.get(us[k + 1], us[k + 1]) in "ei":
                c = "gu"                                      # « gué », « gui » : g dur en français
            elif u in ("n", "m") and after_v and (last or not is_v(us[k + 1])):
                c = c * 2                                     # pas de voyelle nasale
            elif u == "s" and last and word_end:
                c = "ss"
            out += c
    return out


def pron_word(word):
    key = word.lower()
    if key in SPECIAL:
        return SPECIAL[key]
    if not re.search(r"[a-zA-ZáéíóúüñÁÉÍÓÚÜÑ]", word):
        return word
    if word.isupper() and len(word) <= 3 and key not in ("no", "si", "sí", "un", "el", "la", "y", "a"):
        return word                                          # sigles : laissés tels quels
    sy = syllables(units(word))
    st = stress_index(word, sy)
    parts = [render(s, k == len(sy) - 1) for k, s in enumerate(sy)]
    if len(parts) > 1:
        parts[st] = parts[st].upper()
    return "-".join(parts)


def pron(text):
    text = unicodedata.normalize("NFC", text)
    toks = re.findall(r"…|\.\.\.|[0-9:]+|[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+", text)
    out = []
    for t in toks:
        out.append("…" if t in ("…", "...") else pron_word(t))
    s = " ".join(out)
    return re.sub(r"\s+…", " …", s).strip()


if __name__ == "__main__":
    import sys
    for line in sys.argv[1:] or ["¿Dónde está el baño?", "Buenos días", "Gracias", "¿Me puede ayudar?", "Quisiera un café",
                                  "Hasta luego", "Lo siento", "Me he perdido", "Veintiuno", "Hay atasco", "Muy bien",
                                  "¿Qué tal?", "Una barra de pan, por favor", "Un zumo de naranja", "Llámeme si necesita algo",
                                  "Me lo voy a probar en la S, M, L, XL…", "Póngame …", "¡Qué vistas tan bonitas!", "pingüino",
                                  "Guantes", "Cerveza", "Ayuntamiento", "Hace 35 grados", "Seis", "Hoy", "Autobús", "Rojo", "Ciudad"]:
        print(f"{line:45} {pron(line)}")
