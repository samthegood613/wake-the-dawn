import sys,os,json,urllib.parse
from playwright.sync_api import sync_playwright
# the testers' feedback button: who sees it, that it covers nothing, that the game underneath is untouched, and what is kept and sent.
# python3 tests/play_feedback.py m,390,780 w,320,568
DUMMY='https://forms.example.invalid/formResponse'
with sync_playwright() as p:
    for a in sys.argv[1:] or['m,390,780','w,320,568']:
        who,W,H=a.split(',');W,H=int(W),int(H);b=p.chromium.launch(executable_path='/usr/bin/google-chrome');cx=b.new_context(viewport={'width':W,'height':H},device_scale_factor=2);cx.grant_permissions(['clipboard-read','clipboard-write']);pg=cx.new_page();E=[];pg.set_default_timeout(9000);pg.on('pageerror',lambda e:E.append(str(e)[:300]));pg.route('**/fonts.*/**',lambda r:r.abort())
        sent=[];down=[False]
        def form(r):
            if down[0]:return r.abort()
            sent.append((r.request.method,r.request.post_data,r.request.headers));r.fulfill(status=200,body='ok')
        pg.route(DUMMY+'*',form)
        # a test must never write to Sam's real form
        real=[];pg.route('**://docs.google.com/**',lambda q:(real.append(q.request.url),q.abort()))
        url='file://'+os.path.abspath('index.html')
        ok=lambda x,k:None if x else E.append(k)
        sh=lambda k:(pg.wait_for_timeout(450),pg.screenshot(path=f'fb_{who}{W}_{k}.png'))
        def clear(at):
            ok(pg.is_visible('#fbb'),at+': no button')
            bad=pg.evaluate("""()=>{const f=document.querySelector('#fbb'),r=f.getBoundingClientRect(),out=[];
              if(r.left<0||r.top<0||r.right>innerWidth||r.bottom>innerHeight-80)out.push('off screen '+JSON.stringify(r));
              for(const e of document.querySelectorAll('button,#clk,#sunm,#cap,#nxt,#panel,#say,#hintb,#go,#title h1,#whoq,#shul .tp')){if(e===f||e.matches('.hs'))continue;let q=e.getBoundingClientRect();const s=getComputedStyle(e);if(e.id==='whoq'){const g=document.createRange();g.selectNodeContents(e);q=g.getBoundingClientRect()} /* its box is the whole width, so its words are measured */
                if(!q.width||!q.height||s.visibility==='hidden'||!e.checkVisibility())continue;
                if(q.left<r.right&&q.right>r.left&&q.top<r.bottom&&q.bottom>r.top)out.push(e.id||e.getAttribute('aria-label')||e.textContent.trim().slice(0,30)||e.tagName)}return out}""")
            ok(not bad,f'{at}: covers {bad}')
        def begin(day=1,beta=True,**f):
            F={**{k:1 for k in'modeh washed netilat wc rinsed asher dressed shoes boker torah davened tz corners made'.split()},'kippah':1,**f}
            pg.evaluate("([w,d,f,beta])=>{localStorage.clear();if(beta)localStorage.setItem('dawn_beta','true');localStorage.setItem('dawn_all','true');localStorage.setItem('dawn_save5',JSON.stringify({who:w,day:d,cup:false,f,x:1900,pose:'up',log:{},help:[],got:[],L:1,t:480}))}",[who,day,F,beta]);pg.reload();pg.click('#who [data-go]');pg.wait_for_timeout(1200)
        kept=lambda:pg.evaluate('feedbackList()')
        # someone who isn't a tester sees nothing at all
        pg.goto(url);pg.wait_for_selector('#tosettings');pg.wait_for_timeout(700);ok(not pg.is_visible('#fbb'),'button without beta');pg.click('#tosettings');ok(not pg.query_selector('#who [data-fb]'),'settings row without beta')
        begin(beta=False);ok(not pg.is_visible('#fbb'),'button at home without beta')
        # the testers' link: the button is on the opening page, and it stays on later visits without the link
        pg.evaluate('localStorage.clear()');pg.goto(url+'?beta=1');pg.wait_for_selector('#tosettings');pg.wait_for_timeout(700);clear('opening page');sh('title')
        pg.goto(url);pg.wait_for_selector('#tosettings');pg.wait_for_timeout(700);ok(pg.is_visible('#fbb'),'not remembered')
        pg.click('#tosettings');pg.wait_for_selector('#who [data-fb]');clear('settings');sh('settings');pg.click('[data-fb="0"]');pg.wait_for_timeout(200);ok(not pg.is_visible('#fbb'),'off does not hide it');pg.click('[data-fb="1"]');ok(pg.is_visible('#fbb'),'on does not bring it back')
        pg.click('[data-re]');pg.click('[data-yes]');pg.wait_for_timeout(1500);pg.wait_for_selector('#tosettings');pg.wait_for_timeout(600);ok(pg.is_visible('#fbb'),'start again lost the button')
        pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('[data-yr]');pg.click('[data-yr]');clear('chapter page');sh('chapters');pg.click(f'[data-pw={who}]');pg.wait_for_timeout(400);clear('chapter list');sh('chapterlist')
        # at home, in a panel, and at shul
        begin();clear('at home');sh('home')
        begin(1,davened=0,boker=0,torah=0,dressed=0,shoes=0);clear('before dressing');sh('early')
        pg.evaluate("panel('<h2>A panel</h2><p>'+'Words. '.repeat(400)+'</p>')");pg.wait_for_timeout(600);clear('tall panel');sh('panel');pg.evaluate('shut()')
        begin();pg.locator('.hs[data-h=door]').dispatch_event('click');pg.wait_for_selector('#panel [data-vs]');pg.click('#panel [data-vs]');pg.wait_for_selector('#shul',state='visible',timeout=30000);pg.wait_for_timeout(2500);clear('at shul');sh('shul')
        # in the middle of a chapter step: open, type, close, and nothing underneath has moved
        pg.evaluate("w=>openYear(w,'shav')",who);pg.wait_for_timeout(2000);clear('in a chapter');sh('chapter')
        state=lambda:pg.evaluate("()=>[document.querySelector('#panel').innerHTML,document.querySelector('#cap').innerHTML,document.body.className,document.querySelector('#stage').style.transform,document.querySelector('#shul').style.display]")
        was=state();ok(len(was[0])>0,'no chapter panel to test against');pg.click('#fbb');pg.wait_for_selector('#fbk');sh('sheet')
        r=pg.eval_on_selector('#fbk .fbs','e=>{const r=e.getBoundingClientRect();return[r.top,r.bottom,e.scrollHeight-e.clientHeight]}');ok(r[0]>=0 and r[1]<=H-80 and r[2]<=1,f'sheet does not fit {r}')
        pg.keyboard.press('Escape');ok(not pg.query_selector('#fbk'),'escape');ok(state()==was,'escape changed the game')
        pg.click('#fbb');pg.click('#fbk [data-x]');pg.wait_for_timeout(200);ok(not pg.query_selector('#fbk') and state()==was,'open and close changed the game')
        # the game has the real address, and a name for each of the five fields
        ok(pg.evaluate("FB_URL.startsWith('https://docs.google.com/forms/d/e/')&&FB_URL.endsWith('/formResponse')&&Object.values(FB_FIELDS).every(v=>/^entry\\.\\d+$/.test(v))&&new Set(Object.values(FB_FIELDS)).size===5"),'the form address')
        # with no address: kept, said honestly, and can be copied
        pg.evaluate("()=>{FB_URL=''}")
        pg.click('#fbb');pg.click('#fbk [data-send]');ok('Write something' in pg.inner_text('#fbk [role=status]') and not kept(),'empty message')
        pg.fill('#fbk textarea','The cup is hard to see.');pg.click('#fbk [data-k="An idea"]');pg.click('#fbk [data-send]');pg.wait_for_selector('#fbk [data-cp]',state='visible');sh('unsent')
        r=pg.eval_on_selector('#fbk .fbs','e=>[e.getBoundingClientRect().bottom,e.scrollHeight-e.clientHeight]');ok(r[0]<=H-80 and r[1]<=1,f'sheet with the copy button does not fit {r}')
        pg.click('#fbk [data-send]');pg.wait_for_timeout(300);k=kept();ok(len(k)==1 and k[0]['text']=='The cup is hard to see.' and k[0]['kind']=='An idea' and k[0]['sent'] is False,f'kept {k}')
        ok(k[0]['where'].startswith(('Daniel' if who=='m' else 'Rachel')+' | ') and 'chapter shav' in k[0]['where'] and k[0]['screen']==f'{W}x{H}',f'where {k}')
        pg.click('#fbk [data-cp]');pg.wait_for_timeout(300);ok('The cup is hard to see.' in pg.evaluate('navigator.clipboard.readText()'),'not copied')
        pg.click('#fbk [data-x]');ok(state()==was,'sending changed the game');ok(not sent,'sent with no address')
        # with an address: the one waiting goes when the sheet is next opened, and a new one carries only the five fields
        pg.evaluate("u=>{FB_URL=u;FB_FIELDS={text:'entry.1',kind:'entry.2',where:'entry.3',screen:'entry.4',build:'entry.5'}}",DUMMY)
        pg.click('#fbb');pg.wait_for_timeout(800);ok(len(sent)==1 and kept()[0]['sent'] is True,f'not retried {len(sent)}')
        pg.fill('#fbk textarea','Lovely & clear = yes');pg.click('#fbk [data-send]');pg.wait_for_function("document.querySelector('#fbk [role=status]')?.textContent.startsWith('Thank you')");sh('thanks');pg.wait_for_selector('#fbk',state='detached')
        ok(len(sent)==2,f'posts {len(sent)}')
        for m,body,hd in sent:
            q=urllib.parse.parse_qs(body,keep_blank_values=True);ok(m=='POST' and sorted(q)==['entry.1','entry.2','entry.3','entry.4','entry.5'],f'body {m} {body}');ok('cookie' not in hd and 'referer' not in hd,f'headers {hd}')
        ok(urllib.parse.parse_qs(sent[-1][1])['entry.1']==['Lovely & clear = yes'],'text garbled')
        # offline: nothing typed is lost, and it goes next time
        down[0]=True;pg.click('#fbb');pg.fill('#fbk textarea','Written offline');pg.click('#fbk [data-send]');pg.wait_for_selector('#fbk [data-cp]',state='visible');ok('didn’t send' in pg.inner_text('#fbk [role=status]') and kept()[-1]['sent'] is False,'offline');pg.click('#fbk [data-x]')
        down[0]=False;pg.click('#fbb');pg.wait_for_timeout(800);ok(len(sent)==3 and all(x['sent'] for x in kept()),'offline one not retried');pg.click('#fbk [data-x]')
        # never more than fifty
        pg.evaluate("()=>{FB_URL='';localStorage.setItem('dawn_fb',JSON.stringify(Array.from({length:50},(_,i)=>({n:i+1,text:'t'+i,sent:true}))))}");pg.click('#fbb');pg.fill('#fbk textarea','newest');pg.click('#fbk [data-send]');pg.wait_for_timeout(300);k=kept();ok(len(k)==50 and k[-1]['text']=='newest' and k[0]['text']=='t1','fifty')
        ok(not real,f'wrote to the real form {real}')
        print(f'fb_{who}{W}','ERRORS',E);b.close()
