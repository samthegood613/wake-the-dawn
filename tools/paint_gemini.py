"""paint.py out.png model prompt ref1 ref2 ...   Paints with Gemini. The key is read from GEMINI_API_KEY and never printed."""
import sys,os,json,base64,subprocess,io
from PIL import Image
out,model,prompt,*refs=sys.argv[1:]
def enc(f):
    im=Image.open(f).convert('RGBA');bg=Image.new('RGBA',im.size,(0,255,0,255));bg.alpha_composite(im);im=bg.convert('RGB');im.thumbnail((1536,1536));b=io.BytesIO();im.save(b,'PNG');return base64.b64encode(b.getvalue()).decode()
parts=[{"text":prompt}]+[{"inlineData":{"mimeType":"image/png","data":enc(r)}} for r in refs]
req=out+'.req.json';open(req,'w').write(json.dumps({"contents":[{"role":"user","parts":parts}],"generationConfig":{"responseModalities":["TEXT","IMAGE"]}}))
cfg=out+'.curl';open(cfg,'w').write('header = "x-goog-api-key: %s"\n'%os.environ['GEMINI_API_KEY']);os.chmod(cfg,0o600)
r=subprocess.run(['curl','-sS','-m','300','-K',cfg,'-H','Content-Type: application/json',f'https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent','-d','@'+req],capture_output=True,text=True)
os.remove(cfg);os.remove(req)
try:d=json.loads(r.stdout)
except Exception:print('BAD',r.stdout[:300],r.stderr[:300]);sys.exit(1)
if 'error' in d:print('ERR',d['error'].get('code'),d['error'].get('message','')[:400]);sys.exit(1)
n=0
for c in d.get('candidates',[]):
    for p in (c.get('content') or {}).get('parts',[]):
        if 'inlineData' in p:
            open(out,'wb').write(base64.b64decode(p['inlineData']['data']));n+=1
        elif 'text' in p:print('said:',p['text'][:200])
if not n:print('NO IMAGE',json.dumps(d)[:500]);sys.exit(1)
im=Image.open(out);print('saved',out,im.size,d.get('usageMetadata',{}).get('totalTokenCount'))
