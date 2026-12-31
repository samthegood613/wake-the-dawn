"""A copy of the built game that's under 10 MB, for sending to a phone. The big paintings are saved a little more roughly.
   python3 tools/small_copy.py index.html wake-the-dawn-small.html [megabytes]"""
import sys, re, json, io, base64
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

src, out = sys.argv[1:3]
limit = float(sys.argv[3]) * 1e6 if len(sys.argv) > 3 else 9.5e6
html = open(src).read()
a = html.index('window.PAINT=') + len('window.PAINT=')
paint, n = json.JSONDecoder().raw_decode(html[a:])
rest = len(html.encode()) - n


def smaller(item, q, scale):
    k, b = item
    raw = base64.b64decode(b)
    # the colour maps must stay exact, and small pictures aren't worth touching
    if k.startswith(('cm_', 'mk_')) or len(raw) < 15000:
        return k, b
    i = Image.open(io.BytesIO(raw))
    if scale < 1:
        i = i.resize((round(i.width * scale), round(i.height * scale)), Image.LANCZOS)
    f = io.BytesIO()
    i.save(f, 'WEBP', quality=q, alpha_quality=80, method=4)
    return k, (base64.b64encode(f.getvalue()).decode() if len(f.getvalue()) < len(raw) else b)


for q, scale in ((70, 1), (60, 1), (50, 1), (50, .85), (45, .75), (40, .65)):
    with ThreadPoolExecutor(4) as x:
        new = dict(x.map(lambda t: smaller(t, q, scale), paint.items()))
    size = rest + len(json.dumps(new))
    print(f'quality {q}, size x{scale}: {size / 1e6:.2f} MB')
    if size < limit:
        break
open(out, 'w').write(html[:a] + json.dumps(new) + html[a + n:])
