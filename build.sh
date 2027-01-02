python3 - <<'P'
import json,base64,os,re
m=json.load(open('art/meta.json'))
old={'t_arm','t_head','t_hand','shul','shul_w','shul2','rb_read','k_bowl_s','k_pot_s','k_mug_s','k_spoon_s'}  # paintings not shown in the game, still in art/ (the k_*_s ones are what tools/price_tags.py and earlier scripts read)
im={f[:-5]:base64.b64encode(open('art/'+f,'rb').read()).decode() for f in sorted(os.listdir('art')) if f.endswith('.webp') and f[:-5] not in old and (f=='ntab_g.webp' or not f.endswith(('_g.webp','_p.webp')))}  # the game colours the clothes itself (src/items/clothes.js)
vo={f[:-4]:base64.b64encode(open('audio/'+f,'rb').read()).decode() for f in sorted(os.listdir('audio')) if f.endswith('.mp3')}  # recordings, credited in audio/README.md
js=''.join(open('src/'+f).read()+'\n' for f in ['art.js','rig.js','content.js','game.js']+['items/'+f for f in sorted(os.listdir('src/items')) if f.endswith('.js')])
import collections
d=[k for k,n in collections.Counter(re.findall(r'^(?:async )?function (\w+)',js,re.M)).items() if n>1]
if d:raise SystemExit('Two functions share a name: '+', '.join(d))
pre="const META="+json.dumps(m)+";\nconst EDGE="+json.dumps(json.load(open("art/edges.json")))+";\n/* the paintings, turned into picture links once so each is decoded only once */\nconst IMG={};for(const [k,b] of Object.entries(window.PAINT)){const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);IMG[k]=URL.createObjectURL(new Blob([u],{type:u[0]===82?'image/webp':'image/avif'}))}window.PAINT=null;\nconst VOX={};for(const [k,b] of Object.entries(window.VOX64)){const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);VOX[k]=URL.createObjectURL(new Blob([u],{type:'audio/mpeg'}))}window.VOX64=null;\n"
open('/tmp/chk.js','w').write('{\n'+pre+js+'}\n')
open('index.html','w').write(open('src/head.html').read().replace('/*FONTS*/',open('src/fonts.css').read(),1)+'<script>window.PAINT='+json.dumps(im)+';window.VOX64='+json.dumps(vo)+'</script>\n<script>\n{\n'+pre+js+'}\n</script>\n</body>\n</html>\n')
P
[ $? = 0 ] && node --check /tmp/chk.js && ls -la index.html
