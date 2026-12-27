"""Writes content/word-ipa.json: how each word of the word pages sounds, in American English like the recordings.
Sounds come from the CMU Pronouncing Dictionary; BY_HAND has the words it lacks. Needs: pip install cmudict"""
import json
import pathlib

import cmudict

content = pathlib.Path(__file__).parent.parent / "content"
VOWELS = {"AA": "ɑː", "AE": "æ", "AH": "ʌ", "AO": "ɔː", "AW": "aʊ", "AY": "aɪ", "EH": "e", "ER": "ɝː", "EY": "eɪ", "IH": "ɪ", "IY": "iː", "OW": "oʊ", "OY": "ɔɪ", "UH": "ʊ", "UW": "uː"}
WEAK = {"AH": "ə", "ER": "ɚ", "IY": "i"}
OTHERS = {"B": "b", "CH": "tʃ", "D": "d", "DH": "ð", "F": "f", "G": "ɡ", "HH": "h", "JH": "dʒ", "K": "k", "L": "l", "M": "m", "N": "n", "NG": "ŋ", "P": "p", "R": "r", "S": "s", "SH": "ʃ", "T": "t", "TH": "θ", "V": "v", "W": "w", "Y": "j", "Z": "z", "ZH": "ʒ"}
STARTS = {tuple(x.split()) for x in "P R,P L,B R,B L,T R,D R,K R,K L,G R,G L,F R,F L,TH R,SH R,S P,S T,S K,S M,S N,S L,S W,K W,T W,D W,S P R,S P L,S T R,S K R,S K W,HH Y,M Y,K Y,P Y,B Y,F Y".split(",")}
BY_HAND = json.loads((pathlib.Path(__file__).parent / "word-ipa-by-hand.json").read_text("utf-8"))
sounds = cmudict.dict()


def ipa(phones):
    # A weak "er" before a vowel gives its r to the next syllable: gi-raffe, cam-era.
    phones = [q for i, p in enumerate(phones) for q in (["AH0", "R"] if p == "ER0" and i + 1 < len(phones) and phones[i + 1][-1].isdigit() else [p])]
    vowels = [i for i, p in enumerate(phones) if p[-1].isdigit()]
    marks = {}
    for n, i in enumerate(vowels):
        if len(vowels) == 1 or phones[i][-1] == "0":
            continue
        start = i
        last = vowels[n - 1] if n else -1
        while start - 1 > last and (start == i or tuple(phones[start - 1:i]) in STARTS) and phones[start - 1] != "NG":
            start -= 1
        marks[0 if n == 0 else start] = "ˈ" if phones[i][-1] == "1" else "ˌ"
    out = ""
    for i, p in enumerate(phones):
        out += marks.get(i, "")
        name = p.rstrip("012")
        out += (WEAK.get(name, VOWELS[name]) if p[-1] == "0" else VOWELS[name]) if p[-1].isdigit() else OTHERS[name]
    return out


def say(word):
    if word in BY_HAND:
        return BY_HAND[word]
    parts = []
    for part in word.lower().split():
        if part in BY_HAND:
            parts.append(BY_HAND[part])
        elif part in sounds:
            parts.append(ipa(sounds[part][0]))
        else:
            return None
    return " ".join(parts)


words = [w["word"] for t in json.loads((content / "word-topics.json").read_text("utf-8")) for w in t["words"]]
out = {w: say(w) for w in dict.fromkeys(words)}
missing = [w for w, s in out.items() if not s]
if missing:
    raise SystemExit("Add to word-ipa-by-hand.json: " + ", ".join(missing))
(content / "word-ipa.json").write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", "utf-8")
print(len(out), "words")
