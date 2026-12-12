"""Build only the glyphs used in the film from the installed Noto CJK fonts."""
import hashlib
import os
from pathlib import Path
from tempfile import TemporaryDirectory

from fontTools import subset
from fontTools.ttLib import TTFont

HERE = Path(__file__).resolve().parent
CINE = HERE.parent / "cine"
SOURCE = Path(os.environ.get("NOTO_CJK_DIR", "/usr/share/fonts/opentype/noto"))
FACES = (("Sans", "Bold"), ("Sans", "Regular"), ("Serif", "Bold"))


def make_font(source, output, family, style, text):
    # Noto CJK's third face is Simplified Chinese.
    with TTFont(source, fontNumber=2, lazy=True) as original:
        if original["name"].getDebugName(6) != f"Noto{family}CJKsc-{style}":
            raise SystemExit(f"{source} 的第三个字体不是预期的简体中文版本。")
    subset.main([str(source), "--font-number=2", "--text=" + text,
                 "--output-file=" + str(output), "--name-IDs=*", "--name-languages=*"])
    name = "Ride " + family + " SC"
    full = name + " " + style
    ps = name.replace(" ", "") + "-" + style
    names = {1: name, 2: style, 3: "1.0;RIDE;" + ps, 4: full, 6: ps, 16: name, 17: style}
    with TTFont(output, recalcTimestamp=False) as font:
        for rec in font["name"].names:
            if rec.nameID in names:
                rec.string = names[rec.nameID].encode(rec.getEncoding())
        cff = font["CFF "].cff
        cff.fontNames[0] = ps
        cff[0].FamilyName = name
        cff[0].FullName = full
        font.save(output)


if __name__ == "__main__":
    scripts = [CINE / f for f in ("full.js", "folio", "mini")]
    text = "".join(sorted(set("".join(map(chr, range(32, 127))) +
                              "".join(p.read_text(encoding="utf-8") for p in scripts))))
    key = hashlib.sha256(Path(__file__).read_bytes() + text.encode())
    files = []
    for family, style in FACES:
        source = SOURCE / f"Noto{family}CJK-{style}.ttc"
        if not source.is_file():
            raise SystemExit(f"缺少 {source}。请安装 fonts-noto-cjk，或设置 NOTO_CJK_DIR。")
        key.update(f"{source.resolve()}:{source.stat().st_mtime_ns}".encode())
        files.append((source, HERE / f"{family}{style}.otf", family, style))
    cache = HERE / ".subset-key"
    if (cache.exists() and cache.read_text() == key.hexdigest()
            and all(dest.is_file() for _, dest, _, _ in files)):
        raise SystemExit(0)
    with TemporaryDirectory(dir=HERE) as temp:
        for source, dest, family, style in files:
            output = Path(temp) / dest.name
            make_font(source, output, family, style, text)
            output.replace(dest)
    cache.write_text(key.hexdigest())
