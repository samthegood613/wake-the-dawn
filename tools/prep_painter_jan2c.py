"""Painter's pictures of 2 January 2027, the third set: the simanim, the fig tree in four seasons, sheva brachot at home, the hospital front,
bunting, and things for the house, the wedding and the year. Run from the project folder, after prep_painter_jan2.py."""
import json, sys
sys.path.insert(0, 'tools')
import numpy as np
from PIL import Image
from prep_meal import parts, at, save, M
import prep_meal


def whole(n, f, w=None, q=80):
    i = Image.open(f'originals/{f}.png').convert('RGB')
    if w: i = i.resize((w, round(i.height * w / i.width)), Image.LANCZOS)
    i.save(f'art/{n}.webp', quality=q, method=6); M[n] = list(i.size)


def clear(i, y1):
    """The glass above y1 was painted over the green: its green becomes pale blue-grey, and what is behind it shows."""
    a = np.array(i).astype(float); g = np.clip((a[..., 1] - np.maximum(a[..., 0], a[..., 2])) / 30, 0, 1); g[y1:] = 0; v = a[..., :3].max(2); t = np.dstack([v * .93, v * .98, v])
    a[..., :3] = a[..., :3] * (1 - g[..., None]) + np.minimum(t * 1.05, 250) * g[..., None]; a[..., 3] *= 1 - g * .5
    return Image.fromarray(a.clip(0, 255).astype('uint8'))


def cut(f, h, **k):
    P = parts(f + '.png', 1)
    for n, v in k.items():
        x, y, *o = v if isinstance(v, tuple) else (v, 0)
        save(n, at(P, x, y), o[0] if o else h)


if __name__ == '__main__':
    # the simanim: the three last plates touch each other, so they are cut from one piece
    cut('simanim', 190, sm_date=(540, 260), sm_leek=(880, 260), sm_beet=(1230, 260), sm_apple=(1570, 260), sm_bean=(190, 260), sm_honey=(190, 640), sm_gourd=(540, 640))
    p = at(parts('simanim.png', 1), 880, 650); w = p.width / 3
    for k, n in enumerate(('sm_pom', 'sm_head', 'sm_none')):
        i = p.crop((round(k * w), 0, round((k + 1) * w), p.height)); save(n, i.crop(i.getbbox()), 190)
    for k, n in enumerate(('bare', 'first', 'full')): whole(f'fy_{k}', 'fig-orchard-' + n, 900)
    whole('rs_room', 'restaurant', 900); whole('sp_room', 'shop-interior', 900)
    save('hs_front', parts('hospital-front.png', 1)[0][1], 560); save('bunting', parts('car-bunting.png', 1)[0][1], 190)
    cut('props-house-1', 240, hw_mach=(1260, 180), hw_trim=(1250, 530), hw_shav=(540, 880), hw_comb=(200, 890), hw_bask=(900, 190), hw_bkt=(190, 530), hw_cloth=(540, 530), hw_lamp=(900, 530), hw_slip=(1250, 890), hw_shoe=(870, 890), hw_white=(190, 190), hw_blue=(540, 190))
    cut('props-house-2', 220, hw_note=(190, 190), hw_cash=(890, 190), hw_coins=(1250, 190), hw_env=(540, 200), hw_tin=(190, 530), hw_wick=(890, 530), hw_bag=(540, 530), hw_spoon=(1250, 530), hw_pan=(190, 880), hw_set=(1240, 880), hw_mug=(880, 880), hw_knife=(540, 880))
    cut('props-food-1', 200, pf_fish=(230, 170), pf_pot=(660, 170), pf_pasta=(1100, 170), pf_eggs=(1540, 170), pf_salad=(230, 450), pf_dough=(660, 450), pf_flour=(1100, 450), pf_cheese=(1540, 450), pf_dnut=(230, 740), pf_beer=(660, 730), pf_sweet=(1100, 740), pf_nap=(1540, 740))
    cut('props-wedding', 240, pw_ring=(250, 190), pw_kettle=(700, 190), pw_sheitel=(1180, 190), pw_hat=(250, 540), pw_scarf=(700, 540), pw_two=(1180, 540), pw_gift=(250, 900), pw_plates=(710, 900))
    save('pw_glass', clear(at(parts('props-wedding.png', 1), 1180, 800), 130), 240)
    # the same box with nothing in it, for whichever ring I choose
    import cv2
    i = Image.open('art/pw_ring.webp').convert('RGBA'); a = np.array(i); m = np.zeros(a.shape[:2], 'uint8'); cv2.ellipse(m, (110, 153), (41, 29), 0, 0, 360, 255, -1)
    a[..., :3] = cv2.inpaint(a[..., :3].copy(), m, 5, cv2.INPAINT_TELEA); save('pw_box', Image.fromarray(a))
    cut('props-year', 250, py_shofar=(180, 200), py_luchot=(540, 190), py_altar=(890, 190), py_shut=(1250, 190), py_open=(180, 520), py_grag=(540, 520), py_cand=(880, 520), py_olive=(1250, 510), py_tree=(180, 860), py_ship=(530, 860), py_fish=(880, 880), py_city=(1240, 860))
    cut('shiur-listeners', 420, **{f'ls_{k}': v for k, v in enumerate(((280, 250), (760, 250), (1260, 250), (280, 760), (740, 760), (1270, 760)))})
    P = parts('shabbat-pockets.png', 1); z = [(xy, i) for xy, i in P if xy[0] > 1200 and 250 < xy[1] < 420]; x0, y0 = min(a[0] for a, _ in z), min(a[1] for a, _ in z)
    i = Image.new('RGBA', (max(a[0] + i.width for a, i in z) - x0, max(a[1] + i.height for a, i in z) - y0))
    for a, k in z: i.alpha_composite(k.convert('RGBA'), (a[0] - x0, a[1] - y0))
    save('sp_coins', i, 130)
    cut('shabbat-pockets', 200, sp_tissue=(160, 590), sp_crown=(1025, 590), sp_bowl=(357, 860))
    # cut, but with no place in the game yet: each comes back by taking its name out of this line
    import os
    for n in 'hw_bag hw_bask hw_bkt hw_blue hw_cash hw_cloth hw_coins hw_comb hw_env hw_knife hw_lamp hw_mug hw_note hw_pan hw_shoe hw_spoon hw_tin hw_white hw_wick ls_1 ls_3 pf_cheese pf_dnut pf_dough pf_eggs pf_flour pf_nap pf_sweet pw_gift pw_glass pw_kettle pw_plates pw_ring pw_two py_altar py_grag py_luchot py_olive py_open py_shofar py_shut'.split(): M.pop(n, None); os.remove(f'art/{n}.webp')
    json.dump(M, open('art/meta.json', 'w'))
