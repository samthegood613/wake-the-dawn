"""The Rabbi's shiur after the kiddush: originals/rabbi-shiur.png, whole, at the size of the other tall rooms (900 by 1350).
elul_shore and sid_open were cut for Elul (the same files), and their sizes are put in meta.json here. Run once, from the repository root."""
import json
from PIL import Image
M=json.load(open('art/meta.json'))
im=Image.open('originals/rabbi-shiur.png').convert('RGB').resize((900,1350),Image.LANCZOS);im.save('art/shiur_sh.webp',quality=84,method=6);M['shiur_sh']=[900,1350]
for k in('elul_shore','sid_open'):M[k]=list(Image.open(f'art/{k}.webp').size)
json.dump(M,open('art/meta.json','w'))
