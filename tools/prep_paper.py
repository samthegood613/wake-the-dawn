# python3 tools/prep_paper.py   after tools/prep_painter_jan2c.py
# Bank notes lying flat (nt_10 to nt_100), an envelope seen from straight in front (nt_env) and the bedside lamp when it is off (hw_lamp0),
# all from Painter's originals/props-house-2.png and art/hw_lamp.webp. Rerunning is safe.
import json, numpy as np, cv2
from PIL import Image
M = json.load(open('art/meta.json'))
S = np.array(Image.open('originals/props-house-2.png').convert('RGB'))
K = 1448 / 1000 / 5          # the points below were read off an enlargement: 5 to 1 from (500, 30) on a 1000-wide copy
def save(n, a, q=86):
    i = Image.fromarray(a); i.save(f'art/{n}.webp', quality=q, method=6); M[n] = list(i.size)
def flat(top, bot, W, H, k=K, ox=500 * 1.448, oy=30 * 1.448):
    "a curved sheet made flat: top and bot are its two long edges"
    def line(P):
        P = np.array(P, float) * k + (ox, oy); d = np.r_[0, np.cumsum(np.hypot(*np.diff(P, axis=0).T))]; u = np.linspace(0, d[-1], W)
        return np.stack([np.interp(u, d, P[:, 0]), np.interp(u, d, P[:, 1])], 1)
    t, b = line(top), line(bot); v = np.linspace(0, 1, H)[:, None, None]; g = (t[None] * (1 - v) + b[None] * v).astype('float32')
    return cv2.remap(S, g[..., 0], g[..., 1], cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)
def edge(a, r, w=3):
    "round its corners and ink its outline"
    H, W = a.shape[:2]; m = np.zeros((H * 4, W * 4), 'uint8')
    def rr(c, d, v):
        R = r * 4; cv2.rectangle(c, (d + R, d), (W * 4 - d - R, H * 4 - d), v, -1); cv2.rectangle(c, (d, d + R), (W * 4 - d, H * 4 - d - R), v, -1)
        for x in (d + R, W * 4 - d - R):
            for y in (d + R, H * 4 - d - R): cv2.circle(c, (x, y), R, v, -1)
    rr(m, 2, 255); i = np.zeros_like(m); rr(i, 2 + w * 4, 255); m = cv2.resize(m, (W, H), interpolation=cv2.INTER_AREA); i = cv2.resize(i, (W, H), interpolation=cv2.INTER_AREA)[..., None] / 255
    return np.dstack([(a * i + np.array((74, 54, 34)) * (1 - i)).astype('uint8'), m])
n = flat([(156, 298), (290, 292), (430, 262), (545, 226), (660, 182), (790, 122), (918, 78)], [(296, 672), (430, 655), (570, 608), (690, 556), (800, 510), (950, 462), (1112, 424)], 300, 168)
hsv = cv2.cvtColor(n, cv2.COLOR_RGB2HSV).astype(float)
for v, h, s, l in ((10, 48, 1.15, 1), (20, 14, 1.3, .97), (50, 174, 1.05, .98), (100, 106, 1.25, .97)):
    a = hsv.copy(); ink = np.clip((hsv[..., 1] - 30) / 30, 0, 1); a[..., 0] = h; a[..., 1] = np.clip(18 + hsv[..., 1] * s, 0, 255); a[..., 2] *= l
    save(f'nt_{v}', edge(cv2.cvtColor(a.astype('uint8'), cv2.COLOR_HSV2RGB), 7))
# the envelope: its four corners on the 1000-wide copy
e = flat([(274, 86), (468, 69)], [(287, 208), (484, 189)], 560, 340, 1.448, 0, 0); save('nt_env', edge(e, 8))
a = np.array(Image.open('art/hw_lamp.webp').convert('RGBA')); H = cv2.cvtColor(a[..., :3], cv2.COLOR_RGB2HSV)
m = ((H[..., 0] > 12) & (H[..., 0] < 34) & (H[..., 2] > 205)).astype('uint8'); h, w = m.shape; m[h // 2:] = 0; m[:, int(w * .52):] = 0
m = cv2.GaussianBlur(cv2.dilate(m, np.ones((3, 3), 'uint8')) * 255, (0, 0), 1)[..., None] / 255; g = cv2.cvtColor(a[..., :3], cv2.COLOR_RGB2GRAY)[..., None] * np.array((.80, .76, .70))
a[..., :3] = (a[..., :3] * (1 - m) + g * m).astype('uint8'); save('hw_lamp0', a)
json.dump(M, open('art/meta.json', 'w'))
# the shopping bag in red for meat and in blue for milk
M = json.load(open('art/meta.json')); a = np.array(Image.open('art/hw_bag.webp').convert('RGBA')).astype(float)
for n, k in (('hw_bagr', (.86, .36, .34)), ('hw_bagb', (.36, .56, .80))):
    b = a.copy(); b[..., :3] = np.clip(a[..., :3] * np.array(k) * 1.02, 0, 255); save(n, b.astype('uint8'))
json.dump(M, open('art/meta.json', 'w'))
