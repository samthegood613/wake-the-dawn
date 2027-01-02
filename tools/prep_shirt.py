# python3 tools/prep_shirt.py   the white shirt on originals/three-weeks-clothes-rail.png, half hidden by a jersey:
# its right half and the same half mirrored make a whole shirt on a hanger. tp_white, tp_blue, tp_sand, tp_rose, tp_green.
import json, numpy as np, cv2
from PIL import Image
M = json.load(open('art/meta.json'))
A = np.array(Image.open('originals/three-weeks-clothes-rail.png').convert('RGB'))[16:, 505:][:560, :430].astype(float)
C, X1, Y0, Y1 = 113, 250, 146, 528
h = A[Y0:Y1, C:X1].copy()
for y in range(h.shape[0]):                      # the jersey's sleeve lies over the buttons: paper from just beside it
    n = 14 if y + Y0 > 300 else 11 if y + Y0 > 222 else 0
    if n: h[y, :n] = h[y, n:n + 10].mean(0) * .5 + np.array((249, 248, 250)) * .5
W = h.shape[1]; a = np.concatenate([h[:, ::-1], h], 1)
S = 3; a = cv2.resize(a, None, fx=S, fy=S, interpolation=cv2.INTER_CUBIC); c = W * S
ink = (70, 62, 66)
def line(p, q, w=3, k=ink): cv2.line(a, (int(p[0]), int(p[1])), (int(q[0]), int(q[1])), k, w, cv2.LINE_AA)
top, bot = (232 - Y0) * S, (Y1 - Y0 - 8) * S
line((c - 15, top), (c - 15, bot - 10)); line((c + 15, top + 6), (c + 15, bot - 10), 1, (150, 146, 156))
for y in (252, 297, 342, 387, 432, 477):
    p = (c, (y - Y0) * S); cv2.circle(a, p, 8, (236, 234, 238), -1, cv2.LINE_AA); cv2.circle(a, p, 8, ink, 2, cv2.LINE_AA)
a = np.clip(a, 0, 255).astype('uint8')
f = a.copy(); H, V = a.shape[:2]; m = np.zeros((H + 2, V + 2), 'uint8')
for s in ((2, 2), (V - 3, 2), (2, H - 3), (V - 3, H - 3), (c, H - 2)): cv2.floodFill(f, m, s, (0, 255, 0), (14,) * 3, (14,) * 3, cv2.FLOODFILL_FIXED_RANGE)
al = 255 - cv2.dilate(m[1:-1, 1:-1] * 255, np.ones((3, 3), 'uint8')); n, L, st, _ = cv2.connectedComponentsWithStats(al); al = np.where(L == 1 + st[1:, 4].argmax(), al, 0).astype('uint8')
pad = 90; im = np.zeros((H + pad, V, 4), 'uint8'); im[pad:, :, :3] = a; im[pad:, :, 3] = al
pts = np.array([(c, pad + 12), (c, pad - 20), (c + 20, pad - 42), (c + 12, pad - 72), (c - 14, pad - 74), (c - 22, pad - 56)], 'int32')
for w, k in ((13, (70, 62, 66, 255)), (7, (176, 178, 184, 255))): cv2.polylines(im, [pts], False, k, w, cv2.LINE_AA)
y, x = np.where(im[..., 3] > 20); im = im[y.min():y.max() + 1, x.min():x.max() + 1]
im = cv2.resize(im, (210, round(210 * im.shape[0] / im.shape[1])), interpolation=cv2.INTER_AREA)
hsv = cv2.cvtColor(im[..., :3], cv2.COLOR_RGB2HSV); wood = (hsv[..., 1] > 70)[..., None]
for n, k in (('white', (1, 1, 1)), ('blue', (.66, .79, .93)), ('sand', (.90, .83, .70)), ('rose', (.91, .74, .72)), ('green', (.80, .86, .69))):
    o = im.copy(); o[..., :3] = np.where(wood, im[..., :3], np.clip(im[..., :3] * np.array(k), 0, 255)); i = Image.fromarray(o); i.save(f'art/tp_{n}.webp', quality=86, method=6); M[f'tp_{n}'] = list(i.size)
# the same shirts lying down, with no hanger: tl_...
b = im.copy(); y, x = np.where(wood[..., 0]); y0 = y.min(); col = 34                 # the collar's top edge is about there
g = cv2.dilate((wood[..., 0] * 255).astype('uint8'), np.ones((5, 5), 'uint8')); g[:, :60] = 0; g[:, 150:] = 0
b[..., :3] = cv2.inpaint(b[..., :3].copy(), g, 3, cv2.INPAINT_TELEA)
inner = (g > 0) & (np.arange(g.shape[0])[:, None] >= col); b[inner, :3] = (226, 224, 232)
b[:col, 62:148, 3] = np.where((im[:col, 62:148, :3].min(2) > 205), im[:col, 62:148, 3], 0); b = b[22:]
k = cv2.morphologyEx(b[..., 3], cv2.MORPH_OPEN, np.ones((3, 3), 'uint8')); b[..., 3] = np.minimum(b[..., 3], cv2.dilate(k, np.ones((3, 3), 'uint8')))
Q = 4; B = cv2.resize(b, None, fx=Q, fy=Q, interpolation=cv2.INTER_CUBIC); mid = b.shape[1] / 2     # the inside of the collar, drawn
def pt(x, y): return [int((mid + x) * Q), int(y * Q)]
neck = np.array([pt(-24, 15), pt(-12, 12), pt(0, 11), pt(12, 12), pt(24, 15), pt(35, 36), pt(13, 67), pt(-13, 67), pt(-35, 36)], 'int32')
cv2.fillPoly(B, [neck], (222, 220, 229, 255), cv2.LINE_AA); I = (70, 62, 66, 255)
cv2.polylines(B, [neck], True, I, 5, cv2.LINE_AA); cv2.polylines(B, [np.array([pt(-31, 33), pt(-14, 40), pt(0, 42), pt(14, 40), pt(31, 33)], 'int32')], False, I, 4, cv2.LINE_AA)
b = cv2.resize(B, (b.shape[1], b.shape[0]), interpolation=cv2.INTER_AREA)
for n, k in (('white', (1, 1, 1)), ('blue', (.66, .79, .93)), ('sand', (.90, .83, .70)), ('rose', (.91, .74, .72)), ('green', (.80, .86, .69))):
    o = b.copy(); o[..., :3] = np.clip(b[..., :3] * np.array(k), 0, 255); i = Image.fromarray(o); i.save(f'art/tl_{n}.webp', quality=86, method=6); M[f'tl_{n}'] = list(i.size)
json.dump(M, open('art/meta.json', 'w'))
