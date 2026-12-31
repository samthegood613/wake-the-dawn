"""paint.py out.png model prompt ref1 ref2 ...  (Gemini through its OpenAI-style door; the key is added by the session's proxy)"""
import sys,json,base64,subprocess,io,re
from PIL import Image
out,model,prompt,*refs=sys.argv[1:]
def enc(f):
    im=Image.open(f).convert('RGBA');bg=Image.new('RGBA',im.size,(0,255,0,255));bg.alpha_composite(im);im=bg.convert('RGB');im.thumbnail((1024,1024));b=io.BytesIO();im.save(b,'PNG');return 'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()
content=[{"type":"text","text":prompt}]+[{"type":"image_url","image_url":{"url":enc(r)}} for r in refs]
open('req.json','w').write(json.dumps({"model":model,"messages":[{"role":"user","content":content}]}))
r=subprocess.run(['curl','-sS','-m','300','-H','Authorization: Bearer dummy','-H','Content-Type: application/json','https://generativelanguage.googleapis.com/v1beta/openai/chat/completions','-d','@req.json'],capture_output=True,text=True)
t=r.stdout;open('resp.json','w').write(t)
m=re.search(r'data:image/(png|jpeg|webp);base64,([A-Za-z0-9+/=]+)',t)
if not m:
    d=json.loads(t);d=d[0] if isinstance(d,list) else d
    print('NO IMAGE',json.dumps(d)[:700]);sys.exit(1)
open(out,'wb').write(base64.b64decode(m.group(2)));im=Image.open(out);print('saved',out,im.size)
try: print('usage',json.loads(t).get('usage'))
except Exception as e: pass
