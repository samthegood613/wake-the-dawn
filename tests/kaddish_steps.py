"""Kaddish before Aleinu in shul, used by every test that davens there. Too early once (early=1), and then an answer each time the chazan stops."""
def kaddish(pg,E,sh=lambda k:None,early=0):
    pg.wait_for_selector('#panel .kdh',timeout=20000);n=0
    while pg.query_selector('#panel .kdh') and n<20:
        pg.wait_for_selector('#shul .tp[data-g=all]',state='attached',timeout=9000)
        if early and n==1:
            early=0;pg.dispatch_event('#shul .tp[data-g=all]','click');pg.wait_for_timeout(200)
            if 'hasn’t finished' not in pg.inner_text('#cap'):E.append('Kaddish: no reason for an early answer: '+pg.inner_text('#cap'))
            sh('kaddish_early')
        pg.wait_for_function("()=>{const s=[...document.querySelectorAll('#panel .kdh span')];return s.length&&s.every(e=>e.style.opacity=='1')}",timeout=20000)
        if n in(0,1,5):sh(f'kaddish{n+1}')
        was=pg.inner_text('#panel .kdh')
        k=3 if 'Yehei shmei rabba' in pg.inner_text('#panel') else 1
        for i in range(k):
            r=pg.evaluate("()=>{const r=document.querySelector('#shul .tp[data-g=all]').getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2,r.width,r.height]}")
            if min(r[2:])<40:E.append(f'Kaddish: the shul is too small to tap {r}')
            pg.mouse.click(r[0],r[1]);pg.wait_for_timeout(250)
        if n==1:sh('kaddish_all')
        n+=1;pg.wait_for_function("w=>{const k=document.querySelector('#panel .kdh');return !k||k.innerText!==w||!document.querySelector('#shul .tp[data-g=all]')}",arg=was,timeout=9000);pg.wait_for_timeout(1150)
    if n!=7:E.append(f'Kaddish: {n} answers, not seven')
