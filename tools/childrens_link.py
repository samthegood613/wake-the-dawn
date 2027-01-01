"""Make the page for the children's link from a built index.html: the same game, its pictures at 65% so that it loads quickly on a phone.
python3 tools/childrens_link.py OUT.html   (run `bash build.sh` first). Then put it on the gh-pages branch as index.html. Never Netlify."""
import base64,io,json,sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image
def small(kv,scale=.65,q=60):
    k,b=kv;i=Image.open(io.BytesIO(base64.b64decode(b)));o=io.BytesIO()
    i.resize((max(1,round(i.width*scale)),max(1,round(i.height*scale))),Image.LANCZOS).save(o,'WEBP',quality=q,method=4)
    v=base64.b64encode(o.getvalue()).decode();return k,v if len(v)<len(b) else b
if __name__=='__main__':
    s=open('index.html',encoding='utf8').read();a=s.index('window.PAINT=')+13;P,e=json.JSONDecoder().raw_decode(s,a)
    with ProcessPoolExecutor() as x:P=dict(x.map(small,P.items(),chunksize=16))
    s=s[:a]+json.dumps(P)+s[e:]
    t='<title>Wake the Dawn</title>';assert s.count(t)==1
    s=s.replace(t,'<title>Wake the Dawn (test version)</title><meta name="robots" content="noindex">')
    open(sys.argv[1],'w',encoding='utf8').write(s);print(sys.argv[1],len(s)//1000,'KB')
