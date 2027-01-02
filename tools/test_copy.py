"""The test version for the children's link: a folder with two files.
   python3 tools/test_copy.py index.html <folder>
   index.html  the game with its paintings as AVIF, at their full size (about a third smaller than WebP, and quicker to open)
   older.html  the game with rougher WebP paintings, for a phone that can't show AVIF (an iPhone before iOS 16, Android before 2020).
               index.html sends such a phone there by itself, before the rest has loaded."""
import sys, io, os, json, base64, subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

src, out = sys.argv[1:3]
html = open(src).read()
a = html.index('window.PAINT=') + len('window.PAINT=')
paint, n = json.JSONDecoder().raw_decode(html[a:])


def avif(item):
    k, b = item
    if k.startswith(('cm_', 'mk_')):  # the colour maps must stay exact
        return k, b
    raw = base64.b64decode(b)
    f = io.BytesIO()
    i = Image.open(io.BytesIO(raw))
    # a person or a thing that was cut out is small, and is shown larger than it is: a face needs more
    i.save(f, 'AVIF', quality=40 if i.width * i.height > 300000 else 50, speed=5, max_threads=1)
    new = f.getvalue()
    return k, (base64.b64encode(new).decode() if len(new) < len(raw) * .92 else b)


with ThreadPoolExecutor(4) as x:
    new = dict(x.map(avif, paint.items()))
f = io.BytesIO()
Image.new('RGB', (8, 8), '#888').save(f, 'AVIF', quality=40)
tiny = base64.b64encode(f.getvalue()).decode()
TITLE = '<title>Wake the Dawn</title>'
assert html.count(TITLE) == 1
HEAD = '<title>Wake the Dawn (test version)</title><meta name="robots" content="noindex">'
CHECK = ("<script>{const i=new Image();i.onerror=()=>location.replace('older.html'+location.search+location.hash);"
         f"i.src='data:image/avif;base64,{tiny}'}}</script>")
s = html[:a] + json.dumps(new) + html[a + n:]
os.makedirs(out, exist_ok=True)
open(os.path.join(out, 'index.html'), 'w').write(s.replace(TITLE, HEAD + CHECK, 1))
old = os.path.join(out, 'older.html')
subprocess.run([sys.executable, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'small_copy.py'), src, old, '32'], check=True)
s = open(old).read()
open(old, 'w').write(s.replace(TITLE, HEAD, 1))
for k in ('index.html', 'older.html'):
    print(k, round(os.path.getsize(os.path.join(out, k)) / 1e6, 2), 'MB')
