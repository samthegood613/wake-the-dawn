from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright
# the calendar on the wall: today is ringed, I tap a day, and turn the months. Plain Adar, Adar I and II, and the fasts that move. python3 tests/play_luach.py
errors=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=which('google-chrome') or which('chromium'))
    for who,day,width,height,instant,civil,hebrew in [
        ('m',1,390,780,'2026-12-29T22:05:00Z','30 December 2026','20 Tevet 5787'),
        ('w',2,320,568,'2024-02-23T12:00:00Z','23 February 2024','14 Adar I 5784'),
        ('m',2,1280,800,'2024-03-24T19:00:00Z','24 March 2024','14 Adar II 5784')]:
        page=b.new_page(viewport=dict(width=width,height=height),timezone_id='America/Los_Angeles');page.set_default_timeout(6500)
        page.on('pageerror',lambda e:errors.append(str(e)));page.route('**/fonts.*/**',lambda r:r.abort());page.clock.set_fixed_time(instant)
        page.goto(Path('index.html').resolve().as_uri())
        page.evaluate("""([who,day])=>localStorage.setItem('dawn_save5',JSON.stringify({who,day,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{}},x:2000,pose:'up',log:{},help:[],got:[],L:1,t:480}))""",[who,day])
        page.reload();page.click('#who [data-go]');page.wait_for_timeout(1200);n=[0]
        def shot(step):n[0]+=1;page.wait_for_timeout(400);page.screenshot(path=f'luach_{width}_{n[0]}_{step}.png')
        def ok(t,w):
            if not t:errors.append(f'{width}: {w}')
        leaf=lambda:page.inner_text('.leaf')
        shot('room');page.click('#hot [data-h=luach]');shot('month')
        ok(page.inner_text('.leaf b')==hebrew,'the Hebrew date '+leaf());ok(civil in leaf() and 'today' in leaf(),'the date outside '+leaf())
        q=page.locator('[data-return]').bounding_box();ok(q['y']+q['height']<=height-80,f'the button is too low {q}')
        q=page.locator('.luach [data-d]').first.bounding_box();print(width,'a day is',round(q['width']),'by',round(q['height']))
        if width==390:
            ok(page.inner_text('.leaf h3')=='כ׳ טבת תשפ״ז','in Hebrew '+page.inner_text('.leaf h3'))
            page.locator('.luach [data-d]').nth(9).click();ok('The Tenth of Tevet' in leaf() and 'today' not in leaf(),'10 Tevet '+leaf());shot('tevet')
            page.click('[data-turn="1"]');page.locator('.luach [data-d]').nth(14).click();ok('Tu Bishvat' in leaf(),'15 Shevat '+leaf());shot('shevat')
            page.click('[data-turn="1"]');page.click('[data-turn="1"]');ok('Adar II' in leaf(),'5787 is a leap year '+leaf());page.locator('.luach [data-d]').nth(13).click();ok('Purim' in leaf(),'Purim '+leaf())
            for i in range(3):page.click('[data-turn="-1"]')
            ok(page.inner_text('.leaf b')==hebrew,'back at today '+leaf())
        if width==320:page.locator('.luach [data-d]').nth(13).click();ok('Purim' not in leaf(),'Purim in the first Adar')
        if width==1280:page.locator('.luach [data-d]').nth(10).click();ok('Fast of Esther' in leaf(),'the fast was on Thursday the 11th '+leaf());page.locator('.luach [data-d]').nth(12).click();ok('Fast' not in leaf(),'a fast on Shabbat '+leaf())
        page.click('[data-return]');ok(not page.is_visible('#panel'),'it closes');page.click('#hot [data-h=luach]');page.keyboard.press('Escape');ok(not page.is_visible('#panel'),'Escape closes it');page.close()
    b.close()
print('ERRORS',errors)
