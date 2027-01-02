"""Painter's pictures of 2 January 2027: the hospital, three family cars, the eggs and the lettuce, lunch at Ezra's, food for the year,
four tables, the ketubah and the yichud room, the night of Shavuot and Ruth's field. Run from the project folder."""
import json, sys
sys.path.insert(0, 'tools')
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd
from prep_meal import parts, at, save, M


def closed(f):
    """As parts(), but only the green that runs to the edge of the sheet is taken away: parsley, beans and glass keep their own green."""
    a = np.asarray(Image.open('originals/' + f).convert('RGB')).astype(int); bg = (a[..., 1] > 150) & (a[..., 0] < 110) & (a[..., 2] < 110)
    l, _ = nd.label(bg); e = set(np.unique(np.r_[l[0], l[-1], l[:, 0], l[:, -1]])) - {0}; s = nd.binary_opening(~np.isin(l, list(e))); L, _ = nd.label(nd.binary_dilation(s, iterations=4)); out = []
    for k, q in enumerate(nd.find_objects(L), 1):
        if (q[0].stop - q[0].start) * (q[1].stop - q[1].start) < 4000: continue
        m = nd.binary_erosion((L == k) & s); c = a.copy(); r = nd.binary_dilation(~m, iterations=3); c[..., 1] = np.where(r, np.minimum(c[..., 1], np.maximum(c[..., 0], c[..., 2]) + 10), c[..., 1])
        i = Image.fromarray(c.astype('uint8')).convert('RGBA'); i.putalpha(Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(.8))); out.append(((q[1].start, q[0].start), i.crop((q[1].start, q[0].start, q[1].stop, q[0].stop))))
    return out


def clear(i):
    """Clear glass was painted over the green: its green becomes the pale blue-grey of glass, and what is behind it shows."""
    a = np.array(i).astype(float); g = np.clip((a[..., 1] - np.maximum(a[..., 0], a[..., 2])) / 45, 0, 1); v = a[..., :3].max(2); t = np.dstack([v * .93, v * .98, v])
    a[..., :3] = a[..., :3] * (1 - g[..., None]) + np.minimum(t * 1.08, 250) * g[..., None]; a[..., 3] *= 1 - g * .55
    return Image.fromarray(a.clip(0, 255).astype('uint8'))


def whole(n, f, w=None, q=80):
    i = Image.open(f'originals/{f}.png').convert('RGB')
    if w: i = i.resize((w, round(i.height * w / i.width)), Image.LANCZOS)
    i.save(f'art/{n}.webp', quality=q, method=6); M[n] = list(i.size)


# the twins: two rooms and three cars
whole('hs_wait', 'hospital-waiting-room'); whole('hs_nurs', 'hospital-nursery')
P = sorted(parts('family-cars.png', 1), key=lambda t: t[0][1])
for n, (_, i) in zip(('cr_est', 'cr_van', 'cr_bak'), [p for p in P if p[1].width > 300]): save(n, i, round(i.height * 520 / i.width))
# the kitchen: eggs, an omelette, the dog's bowl, and the lettuce
P = closed('kitchen-eggs.png')
for n, x, y, h in (('ke_tray', 250, 260, 200), ('ke_ok', 680, 260, 240), ('ke_red', 1090, 260, 240), ('ke_plate', 1530, 240, 250), ('ke_pan', 180, 700, 300), ('ke_pan2', 640, 700, 300), ('ke_dog0', 1100, 680, 170), ('ke_dog1', 1540, 680, 170)): save(n, clear(at(P, x, y)) if n in ('ke_ok', 'ke_red') else at(P, x, y), h)
P = parts('kitchen-eggs.png', 1); save('ke_pan', at(P, 180, 700), 300); save('ke_pan2', at(P, 640, 700), 300)  # the hole in the handle
# one egg by itself, and the tray with its places empty from the left
g = np.array(at(closed('kitchen-eggs.png'), 250, 260)); k2 = len(g) / 200; Y, X = np.mgrid[0:len(g), 0:g.shape[1]] / k2
eg = [((X - x) / 50) ** 2 + ((Y - y) / 57) ** 2 < 1 for x, y in ((81, 87), (181, 87), (283, 84))]
soft = lambda m, r: np.array(Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(r)))
e = g.copy(); e[..., 3] = soft(eg[1], 1); i = Image.fromarray(e); save('ke_egg', i.crop(i.getbbox()), 150)
t = g.astype(float); yy = np.arange(len(g))[:, None]; no = nd.gaussian_filter(np.random.default_rng(3).normal(0, 1, g.shape[:2]), 2)
for k in range(3):
    m = nd.binary_dilation(eg[k], iterations=round(4 * k2)); y0, y1 = np.nonzero(m.any(1))[0][[0, -1]]; u = np.clip((yy - y0) / (y1 - y0), 0, 1)
    c = np.array([92, 68, 44]) + u[..., None] * np.array([78, 66, 50]) + no[..., None] * 30; w = soft(m, 2)[..., None] / 255
    t[..., :3] = t[..., :3] * (1 - w) + c * w; save(f'ke_tray{2 - k}', Image.fromarray(t.clip(0, 255).astype('uint8')), 200)
# the same glass, empty: the clear part of it, near the rim, is carried on down
g = np.array(Image.open('art/ke_ok.webp').convert('RGBA')).astype(float); o = g.copy()
def side(y): x = np.nonzero(g[y, :, 3] > 60)[0]; return x[0], x[-1]
for y in range(84, 203):
    s0 = int(79 + (y - 84) * 16 / 119); a0, a1 = side(s0); b0, b1 = side(y); X = a0 + (np.arange(b0, b1 + 1) - b0) * (a1 - a0) / max(1, b1 - b0); o[y, b0:b1 + 1] = g[s0, X.astype(int)]
lo = o[203:]; v = lo[..., :3].max(2); lo[..., :3] = lo[..., :3] * .35 + np.dstack([v * .93, v * .97, v]) * .65
md = o[84:203]; v = md[..., :3].max(2); md[..., :3] = md[..., :3] * .3 + np.dstack([v * .94, v * .97, v]) * .7
save('ke_gl', Image.fromarray(o.clip(0, 255).astype('uint8')))
P = closed('kitchen-lettuce.png')
for n, x, y, h in (('kl_head', 230, 200, 330), ('kl_a', 670, 210, 260), ('kl_b', 1110, 210, 260), ('kl_c', 1540, 200, 260), ('kl_hand', 210, 650, 400), ('kl_vin', 630, 680, 300), ('kl_bas', 1080, 670, 210), ('kl_d', 1540, 670, 260)): save(n, at(P, x, y), h)
whole('ez_lunch', 'ezra-shabbat-lunch', 900)
# food for the year
P = closed('food-year.png')
for n, x, y, h in (('fy_fal', 320, 240, 220), ('fy_ches', 880, 240, 230), ('fy_pud', 320, 660, 250), ('fy_fish', 870, 660, 220)): save(n, at(P, x, y), h)
P = closed('foil-meal.png'); save('fy_foil', max(P, key=lambda t: t[1].width)[1], 420); save('fy_fork', at(P, 1340, 700), 300); save('fy_knife', at(P, 1462, 700), 300)
for n, f in (('egg_floor', 'egg-roll-floor'), ('ez_sup', 'ezra-supper'), ('ntab_n', 'noa-table-night'), ('yich', 'yichud-room')): whole(n, f)
# the night of Shavuot, and Ruth
whole('sv_side', 'shavuot-side-wall'); whole('stp_n', 'shul-steps-night'); whole('stp_d', 'shul-steps-dawn'); whole('ruth', 'ruth-field')
P = parts('ruth-harvest.png', 1)
for n, x, y, h in (('ru_cart0', 200, 270, 230), ('ru_cart1', 660, 250, 300), ('ru_stand', 1140, 250, 300), ('ru_sheaf', 1530, 250, 320), ('ru_bas0', 650, 680, 200), ('ru_bas1', 1090, 680, 200), ('ru_bas2', 1550, 660, 250)): save(n, at(P, x, y), h)
E = [p for p in P if p[0][0] < 420 and p[0][1] > 480]  # the fallen ears lie apart
x0, y0 = min(a for (a, _), _ in E), min(b for (_, b), _ in E); o = Image.new('RGBA', (max(a + i.width for (a, _), i in E) - x0, max(b + i.height for (_, b), i in E) - y0))
for (a, b), i in E: o.alpha_composite(i, (a - x0, b - y0))
save('ru_ears', o, 150); save('ru_ear', min(E, key=lambda t: t[1].width)[1])
P = parts('shavuot-objects.png', 1)
for n, x, y, h in (('so_lu', 180, 250, 240), ('so_tor', 645, 250, 300), ('so_sin', 1020, 250, 280), ('so_tent', 1510, 250, 240), ('so_gate', 300, 720, 300), ('so_sho', 860, 700, 220), ('so_hall', 1440, 720, 300)): save(n, at(P, x, y), h)
json.dump(M, open('art/meta.json', 'w'))
# the yichud room: each plate and my glass once I've eaten some of it, and all of it. Patches, laid over the painting at the place they were cut from (x, y in MORE)
import cv2
I0 = np.array(Image.open('originals/yichud-room.png').convert('RGB')); K = 4; X0, Y0 = 220, 685; C = cv2.resize(I0[Y0:Y0 + 211, X0:X0 + 457], None, fx=K, fy=K, interpolation=cv2.INTER_CUBIC); H, W = C.shape[:2]; q = K / 3.413; rng = np.random.default_rng(5)
grain = cv2.GaussianBlur(rng.normal(0, 1, (H, W)).astype('float32'), (0, 0), 4); grain /= grain.std()
def mask(*polys):
    m = np.zeros((H, W), 'uint8')
    for p in polys:
        if len(p) == 3: cv2.circle(m, (int(p[0] * q), int(p[1] * q)), int(p[2] * q), 255, -1)
        elif len(p) == 4: cv2.ellipse(m, (int(p[0] * q), int(p[1] * q)), (int(p[2] * q), int(p[3] * q)), 0, 0, 360, 255, -1)
        else: cv2.fillPoly(m, [(np.array(p).reshape(-1, 2) * q).astype(int)], 255)
    return m
def colour(x, y, r=9): return np.median(C[int((y - r) * q):int((y + r) * q), int((x - r) * q):int((x + r) * q)].reshape(-1, 3), 0)
def plate(cx, cy, rx, ry, food, keep=()):
    """takes the food off a plate. Behind it the wall and the cloth are carried on. The far rim of the plate is its near rim, turned over"""
    m = cv2.dilate(mask(*food), np.ones((9, 9), 'uint8')) > 0; o = C.astype(float).copy(); y, x = np.mgrid[0:H, 0:W] / q
    top = 315 + ((x - 790) / 73.1) ** 2; wall = C[np.clip(np.arange(H) - int(95 * q), 0, H - 1)].astype(float); b = np.where((y < top)[..., None], wall, colour(770, 372) + grain[..., None] * 2); b[np.abs(y - top) < 1.3] = [120, 72, 44]; o[m] = b[m]
    r = np.sqrt(((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2); ys = np.clip(np.round((2 * cy - y) * q), 0, H - 1).astype(int); xs = np.arange(W)[None].repeat(H, 0); u = (y < cy) & (r < 1.02) & m; o[u] = C[ys[u], xs[u]]
    f = r < .8; near = C[int((cy + ry * .9) * q), int(cx * q)]; o[f] = (colour(cx - rx * .84, cy, 3) * .5 + near * .5 + grain[..., None] * 2 - 7 * ((y - cy) / ry)[..., None])[f]; o[np.abs(r - .8) < .009] = [214, 178, 140]
    o = cv2.GaussianBlur(o.astype('float32'), (0, 0), .8); z = cv2.GaussianBlur(((m | (r < .81)) & ~((mask(*keep) if keep else np.zeros((H, W))) > 0)).astype('float32'), (0, 0), 1.3)[..., None]; return o * z + C * (1 - z)
def patch7(n, o, box):
    a, b, c, d = [int(v * q) for v in box]; save(n, Image.fromarray(o.clip(0, 255).astype('uint8')).crop((a, b, c, d)).resize(((c - a) // 2, (d - b) // 2), Image.LANCZOS)); print(n, 'x', round(X0 + a / K, 1), 'y', round(Y0 + b / K, 1), 'w', round((c - a) / K, 1), 'h', round((d - b) / K, 1))
B = [(382, 384, 66), (292, 450, 58), (383, 475, 58), (470, 451, 58), (375, 300, 420, 284, 505, 318, 538, 376, 538, 440, 440, 420)]; bx = (180, 280, 592, 560)
patch7('yc_bal1', plate(385, 484, 200, 68, B, [B[1], B[2]]), bx); patch7('yc_bal2', plate(385, 484, 200, 68, B), bx)
U = [(620, 470, 676, 440, 682, 428, 890, 424, 902, 470, 955, 480, 958, 585, 900, 600, 850, 590, 846, 615, 730, 618, 724, 595, 625, 592)]; bx = (555, 420, 1018, 655)
patch7('yc_su1', plate(787, 572, 222, 72, U, [(678, 496, 59, 27), (620, 496, 736, 496, 730, 572, 624, 572), (677, 570, 53, 24), (788, 524, 60, 28), (729, 524, 847, 524, 845, 590, 732, 590), (788, 588, 57, 27)]), bx); patch7('yc_su2', plate(787, 572, 222, 72, U), bx)
P7 = [(1106, 350, 1185, 328, 1264, 352, 1268, 384, 1330, 386, 1364, 420, 1352, 512, 1270, 522, 1205, 512, 1190, 520, 1120, 530, 1046, 516, 1022, 436, 1034, 400, 1106, 388)]; bx = (980, 322, 1402, 562)
patch7('yc_pie1', plate(1190, 482, 202, 70, P7, [(1113, 432, 86, 41), (1036, 440, 1190, 440, 1180, 506, 1048, 506), (1114, 504, 65, 18)]), bx); patch7('yc_pie2', plate(1190, 482, 202, 70, P7), bx)
def juice(level):
    o = C.astype(float).copy(); y, x = np.mgrid[0:H, 0:W] / q; m = mask((533, 196, 699, 196, 687, 392, 616, 404, 546, 392)) > 0; g = (m & (y < level)); wall = C[int(180 * q):int(189 * q), :].astype(float); t = np.arange(H) % (2 * len(wall)); t = np.where(t < len(wall), t, 2 * len(wall) - 1 - t); gl = wall[t]; gl = gl * .82 + 255 * .18
    o[g] = gl[g]
    if level < 390: e = np.abs(((x - 616) / 68) ** 2 + ((y - level) / 13) ** 2 - 1) < .09; f = ((x - 616) / 68) ** 2 + ((y - level) / 13) ** 2 < 1; o[f & m] = [250, 176, 40]; o[e & m] = [255, 222, 130]
    s = cv2.GaussianBlur(m.astype('float32'), (0, 0), 1.5)[..., None]; return o * s + C * (1 - s)
bx = (525, 120, 708, 425); patch7('yc_ju1', juice(310), bx); patch7('yc_ju2', juice(430), bx)
json.dump(M, open('art/meta.json', 'w'))


# the lunch at Ezra's, after the challot are off the table: the cloth goes on where their cover was
L0 = cv2.imread('art/ez_lunch.webp'); m = np.zeros(L0.shape[:2], 'uint8'); k9 = 900 / 1024
cv2.fillPoly(m, [np.int32([((287 + x) * k9, (471 + y) * k9) for x, y in ((120, 150), (150, 105), (180, 82), (215, 82), (235, 94), (262, 80), (290, 86), (312, 112), (325, 140), (336, 160), (336, 182), (126, 182))])], 255)
m2 = m.copy(); m2[int((471 + 172) * k9):int((471 + 300) * k9), int((287 + 160) * k9):int((287 + 308) * k9)] = 255  # the flowers in front of it aren't cloth
L1 = cv2.inpaint(L0, m2, 5, cv2.INPAINT_TELEA); L1 = np.where((m > 0)[..., None], cv2.GaussianBlur(L1, (0, 0), 5), L1).astype(float); L1 += (np.random.RandomState(3).randn(*m.shape) * 1.6)[..., None]
x, y, w, h = 350, 472, 212, 112; a = cv2.GaussianBlur(m, (0, 0), 1.2); i = np.dstack([np.clip(L1, 0, 255).astype('uint8')[..., ::-1], a])[y:y + h, x:x + w]
Image.fromarray(i, 'RGBA').save('art/ez_bare.webp', quality=86, method=6); M['ez_bare'] = [w, h]

# Noa's table at night with Leah and Josh: they are what differs between her two day pictures
d, g, n = (np.asarray(Image.open(f'art/{k}.webp').convert('RGB')).astype(float) for k in ('ntab', 'ntab_g', 'ntab_n'))
m = np.zeros((1350, 900), 'uint8')
for P0 in (((0, 560), (18, 470), (26, 390), (60, 355), (110, 352), (165, 362), (206, 400), (222, 470), (212, 540), (200, 580), (214, 620), (216, 680), (262, 752), (240, 800), (196, 806), (120, 790), (110, 860), (40, 960), (0, 1010)), ((900, 1020), (800, 962), (796, 880), (740, 850), (640, 842), (575, 820), (572, 780), (610, 742), (650, 730), (668, 690), (720, 610), (742, 540), (748, 480), (722, 420), (716, 350), (742, 312), (800, 306), (850, 322), (872, 360), (866, 440), (848, 490), (900, 530))): cv2.fillPoly(m, [np.int32(P0)], 1)
z = cv2.GaussianBlur(m.astype('float32'), (0, 0), 1.5)[..., None]
Image.fromarray(np.clip(g * z + n * (1 - z), 0, 255).astype('uint8')).save('art/ntab_gn.webp', quality=80, method=6); M['ntab_gn'] = [900, 1350]

# the foil meal, as it is eaten: the empty tray, cut to the shape of each thing
F = np.asarray(Image.open('art/fy_foil.webp').convert('RGBA')).astype(float); h, w = F.shape[:2]; y, x = np.mgrid[0:h, 0:w]; r = np.random.RandomState(2)
n = cv2.GaussianBlur(r.randn(h, w).astype('float32'), (0, 0), 2.5) * 30; rib = np.sin(x * .62 + (x - 315) * y * .0006) * 9
E = np.array([150, 144, 134.]) + (rib + n * .5 + (y - 100) * .12)[..., None]; b = ((np.abs(x - 314) / 158.) ** 6 + (np.abs(y - 236) / 54.) ** 6) < 1
E[b] = (np.array([176, 142, 104.]) + (n * .9 + (y - 236) * .14)[..., None])[b]; E = cv2.GaussianBlur(E.astype('float32'), (0, 0), 1.1)
C9 = np.zeros((h, w), 'uint8'); IN9 = C9.copy(); cv2.fillPoly(IN9, [np.int32(((150, 122), (168, 100), (192, 95), (300, 93), (315, 92), (440, 93), (476, 97), (494, 112), (505, 150), (513, 230), (512, 262), (494, 288), (480, 298), (140, 298), (128, 280), (126, 250), (136, 190)))], 255)
for k, P0 in (('fy_es', ((184, 126), (222, 162), (262, 180), (301, 204), (303, 222), (286, 250), (292, 290), (288, 300), (188, 300), (136, 288), (134, 244), (148, 218), (140, 200))), ('fy_ec', ((462, 128), (486, 126), (504, 154), (498, 178), (466, 192), (458, 250), (434, 292), (400, 300), (292, 300), (284, 262), (294, 226), (338, 188), (414, 170), (450, 146))), ('fy_ev', ((190, 90), (505, 90), (505, 240), (190, 240))), ('fy_e0', ((100, 80), (540, 80), (540, 310), (100, 310)))):
    m = np.zeros((h, w), 'uint8'); cv2.fillPoly(m, [np.int32(P0)], 255); m = cv2.dilate(m, np.ones((5, 5), 'uint8')) if k in ('fy_es', 'fy_ec') else m; m = m & IN9 & (~C9 if k == 'fy_ev' else 255); C9 |= m
    i = np.dstack([np.clip(E, 0, 255), cv2.GaussianBlur(m, (0, 0), 1)]).astype('uint8'); Image.fromarray(i, 'RGBA').save(f'art/{k}.webp', quality=86, method=6); M[k] = [w, h]

for k in ('ket_tab', 'fy_lit', 'fy_stew', 'fy_dried'): M.pop(k, None)
json.dump(M, open('art/meta.json', 'w'))

# Ezra's supper begins before dark: the same window by day. The city's lights go out, and the sky is the sky before sunset
a = cv2.imread('art/ez_sup.webp')[370:610, 205:635]; h, w = a.shape[:2]; m = np.zeros((h * 2, w * 2), 'uint8')
for P0 in (((16, 32), (122, 32), (122, 450), (16, 450)), ((148, 36), (758, 36), (758, 450), (148, 450)), ((778, 32), (858, 32), (858, 450), (778, 450))): cv2.fillPoly(m, [np.int32(P0)], 255)
for P0 in (((0, 0), (74, 0), (40, 60), (14, 130), (8, 240), (0, 480)), ((812, 0), (860, 0), (860, 130), (846, 75)), ((0, 420), (116, 420), (116, 480), (0, 480)), ((782, 420), (860, 420), (860, 480), (782, 480)), ((338, 180), (350, 128), (390, 88), (445, 72), (500, 80), (545, 104), (572, 128), (596, 150), (608, 190), (606, 222), (598, 240), (604, 290), (592, 372), (640, 396), (760, 440), (780, 480), (146, 480), (160, 462), (212, 456), (240, 430), (330, 396), (414, 356), (396, 352), (370, 320), (360, 284), (338, 262), (330, 220))): cv2.fillPoly(m, [np.int32(P0)], 0)
m = cv2.erode(cv2.resize(m, (w, h), interpolation=cv2.INTER_AREA), np.ones((3, 3), 'uint8')); lit = ((a[..., 2] > 105) & (np.mgrid[0:h, 0:w][0] > 118)).astype('uint8'); lit = cv2.dilate(lit, np.ones((7, 7), 'uint8'))
b = cv2.inpaint(a, lit & (m > 0).astype('uint8'), 4, cv2.INPAINT_TELEA).astype(float) / 255; y = np.mgrid[0:h, 0:w][0] / h; v = b.max(2)
xs = np.float32([8, 60, 74, 110, 125, 190, 200, 290, 330, 350, 372, 395, 430]); ys = np.float32([104, 88, 84, 72, 67, 68, 66, 66, 65, 72, 86, 92, 106]); ridge = np.interp(np.arange(w), xs, ys)[None]; sky = np.clip((ridge - np.mgrid[0:h, 0:w][0]) / 1.5 + .5, 0, 1)[..., None]
S0 = np.array([226, 196, 150.]) * (1 - y * 3)[..., None].clip(0, 1) + np.array([176, 208, 240.]) * (y * 3)[..., None].clip(0, 1); S0 = S0 + ((v - cv2.GaussianBlur(v, (0, 0), 6)) * 200)[..., None]
g = np.clip((y - .42) * 6, 0, 1)[..., None]; L0 = (b.mean(2) ** .55)[..., None] * 255; G0 = L0 * (np.array([1.12, .98, .96]) * (1 - g) + np.array([.66, .98, .84]) * g) + b * 40
o = np.clip(S0 * sky + G0 * (1 - sky), 0, 255).astype('uint8'); Image.fromarray(np.dstack([o[..., ::-1], cv2.GaussianBlur(m, (0, 0), .8)]), 'RGBA').save('art/ez_eve.webp', quality=86, method=6); M['ez_eve'] = [w, h]
json.dump(M, open('art/meta.json', 'w'))

# the plate on the floor, emptied: the plate's own clay from its clear right side, turned round it
a = np.asarray(Image.open('art/egg_floor.webp').convert('RGB')).astype(float)[665 - 292:665 + 292, 442 - 292:442 + 292]; y, x = np.mgrid[-292:292, -292:292]; r = np.hypot(x, y); o = a.copy()
t = a[355:430, 408:492]; t = np.tile(np.concatenate([np.concatenate([t, t[:, ::-1]], 1), np.concatenate([t, t[:, ::-1]], 1)[::-1]]), (4, 4, 1))[:584, :584]; f = np.median(t.reshape(-1, 3), 0) + (t - cv2.GaussianBlur(t, (0, 0), 5)) * .5 + (cv2.GaussianBlur(np.random.RandomState(5).randn(584, 584).astype("float32"), (0, 0), 3) * 22)[..., None] + (x * .02 + y * .02)[..., None]
k = np.clip((259 - r) / 5, 0, 1)[..., None]; o = f * k + a * (1 - k); al = (np.clip((262 - r) / 4, 0, 1) * 255)
Image.fromarray(np.dstack([np.clip(o, 0, 255), al]).astype('uint8'), 'RGBA').save('art/egg_bare.webp', quality=86, method=6); M['egg_bare'] = [584, 584]
json.dump(M, open('art/meta.json', 'w'))
