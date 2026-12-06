"""Trasforma un disegno a tratto (linea scura su fondo chiaro) in un tracciato SVG da colorare via CSS.

Uso (dalla cartella del progetto):
    python tools/traccia-logo.py <immagine> <file .svg di uscita> [--togli x0,y0,x1,y1 ...]

--togli cancella un rettangolo dell'immagine prima di tracciare (es. un residuo di screenshot).
Il tracciato ha fill="currentColor" e fill-rule="evenodd": prende il colore del testo intorno.
"""
import sys
from pathlib import Path

import numpy as np
from contourpy import contour_generator
from PIL import Image
from scipy import ndimage


def rdp(points, eps):
    """Semplifica una linea (Ramer-Douglas-Peucker) togliendo i punti superflui."""
    if len(points) < 3:
        return points
    a, b = points[0], points[-1]
    ab = b - a
    n = np.hypot(*ab)
    if n == 0:
        d = np.hypot(*(points - a).T)
    else:
        d = np.abs(ab[0] * (points[:, 1] - a[1]) - ab[1] * (points[:, 0] - a[0])) / n
    i = int(np.argmax(d))
    if d[i] > eps:
        return np.vstack([rdp(points[: i + 1], eps)[:-1], rdp(points[i:], eps)])
    return np.array([a, b])


def main():
    args = sys.argv[1:]
    if len(args) < 2:
        sys.exit(__doc__)
    src, out = Path(args[0]), Path(args[1])
    boxes = [tuple(int(v) for v in a.split(",")) for a in args[args.index("--togli") + 1:]] if "--togli" in args else []

    img = Image.open(src).convert("L")
    ink = 1 - np.asarray(img, dtype=float) / 255          # 1 = tratto, 0 = fondo
    for x0, y0, x1, y1 in boxes:
        ink[y0:y1, x0:x1] = 0
    ink = ndimage.gaussian_filter(ink, 0.8)               # bordi morbidi, contorni senza scalini

    lines = contour_generator(z=ink).lines(0.5)
    paths, xs, ys = [], [], []
    for line in lines:
        if len(line) < 8:
            continue                                      # granelli
        pts = rdp(np.asarray(line), 0.35)
        paths.append(pts)
        xs += [pts[:, 0].min(), pts[:, 0].max()]
        ys += [pts[:, 1].min(), pts[:, 1].max()]

    x0, y0 = np.floor(min(xs)) - 2, np.floor(min(ys)) - 2
    w, h = np.ceil(max(xs)) + 2 - x0, np.ceil(max(ys)) + 2 - y0
    d = "".join("M" + "L".join(f"{p[0] - x0:.1f} {p[1] - y0:.1f}" for p in pts) + "Z" for pts in paths)
    out.write_text(
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.0f} {h:.0f}">'
        f'<path fill="currentColor" fill-rule="evenodd" d="{d}"/></svg>\n',
        encoding="utf-8",
    )
    print(f"{out}: {len(paths)} contorni, {w:.0f}x{h:.0f}, {out.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
