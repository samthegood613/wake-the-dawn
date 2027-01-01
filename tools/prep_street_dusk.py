"""The street in the evening, for Chanukah seen from outside (chanukah.js). ChatGPT's painting, originals/street-dusk.png, made small. Run once, from the repository root."""
import json
from PIL import Image
m=json.load(open('art/meta.json'));i=Image.open('originals/street-dusk.png').convert('RGB').resize((1190,897),Image.LANCZOS)
i.save('art/street_dusk.webp',quality=84,method=6);m['street_dusk']=[1190,897];json.dump(m,open("art/meta.json","w"),separators=(",",":"))
