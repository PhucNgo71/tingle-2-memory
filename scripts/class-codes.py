"""Writes content/class-codes.json: for each language and city, the QR code of its link as 37 x 37 bits. Needs: pip install segno"""
import json, pathlib, urllib.parse
import segno

content = pathlib.Path(__file__).parent.parent / "content"
cities = [c["city"] for c in json.loads((content / "class-cities.json").read_text("utf-8"))]


def code(city, lang):
    query = urllib.parse.urlencode({"city": city, "lang": lang}, quote_via=urllib.parse.quote)
    rows = segno.make(f"https://tingle.digital/map?{query}", error="m", micro=False, version=5, boost_error=False).matrix
    assert len(rows) == 37
    # 37 rows of 37 squares, read left to right, as one hexadecimal number.
    return f"{int(''.join(str(int(bool(x))) for row in rows for x in row), 2):0343x}"


out = {lang: {city: code(city, lang) for city in cities} for lang in ("en", "vi", "ko", "ja")}
(content / "class-codes.json").write_text(json.dumps(out, separators=(",", ":")) + "\n", "utf-8")
print(len(cities) * 4, "codes")
