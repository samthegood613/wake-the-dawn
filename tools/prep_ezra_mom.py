"""Ezra's front door from the street, and Mom: in the street, and her face on my phone. Run from the project folder."""
import sys,json
sys.path.insert(0,'tools')
from PIL import Image
from prep_meal import parts,save,M
i=Image.open('originals/ezra-door.png').convert('RGB').resize((900,1350),Image.LANCZOS);i.save('art/ezdoor.webp',quality=82,method=6);M['ezdoor']=[900,1350]
P=sorted((x,q) for (x,y),q in parts('mom-poses.png',1) if q.height>600)
save('mom_f',P[0][1],640);save('mom_s',P[1][1],640)
i=Image.open('originals/mom-poses.png').convert('RGB').crop((1268,100,1606,438));i.resize((190,190),Image.LANCZOS).save('art/av_mom.webp',quality=86,method=6);M['av_mom']=[190,190]
json.dump(M,open('art/meta.json','w'))
