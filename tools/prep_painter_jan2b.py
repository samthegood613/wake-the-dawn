"""Painter's second set of 2 January 2027: things for Friday, the doors at the back of our shul, the date and its worm, and the dad who got free parking."""
import json, sys
sys.path.insert(0, 'tools')
import numpy as np
from PIL import Image
from prep_meal import parts, at, save, M

P = parts('friday-things.png', 1)
save('sh_ga', at(P, 578 * 1.622, 140 * 1.622), 440); save('sh_gb', at(P, 781 * 1.622, 140 * 1.622), 440); save('sh_gw', at(P, 984 * 1.622, 140 * 1.622), 440)
save('sh_po0', at(P, 120 * 1.622, 415 * 1.622), 420); save('sh_po1', at(P, 350 * 1.622, 415 * 1.622), 420)
# the hot plate without the pot that was painted on it: our own pot stands there
i = np.array(at(P, 150 * 1.622, 160 * 1.622)).astype(float); t = i[99:170, 322:364].copy(); t = np.tile(np.concatenate([t, t[:, ::-1]], 1), (1, 4, 1)); i[99:170, 122:320] = t[:, :198]; i[170:, 0] *= 1
j = Image.fromarray(i.clip(0, 255).astype('uint8')).crop((0, 99, i.shape[1], i.shape[0])); save('sh_hot', j)
save('dt_whole', at(Q := parts('tu-bishvat-date.png', 1), 319, 314), 170); save('dt_open', at(Q, 945, 314), 170); save('dt_worm', at(Q, 319, 942), 170); save('dt_pit', at(Q, 945, 942), 70)
T = sorted(parts('tefillin-pair.png', 1), key=lambda t: t[0][0]); print([t[1].size for t in T]); save('tf_pa', T[0][1], 420); save('tf_ph', T[1][1], 420); save('tf_bk', max(parts('tefillin-guide.png', 1), key=lambda t: t[1].width)[1], 360)
for n, f, w in (('dad_park', 'dad-free-parking', 760), ('shul_ds', 'shul-doors-shut', 1024)):
    j = Image.open(f'originals/{f}.png').convert('RGB'); j = j.resize((w, round(j.height * w / j.width)), Image.LANCZOS); j.save(f'art/{n}.webp', quality=80, method=6); M[n] = list(j.size)
json.dump(M, open('art/meta.json', 'w'))
