from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

errors = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=which('google-chrome') or which('chromium'))
    for who, day, width, height, instant, civil, hebrew in [
        ('m', 1, 390, 780, '2026-12-29T22:05:00Z', '30 December 2026', '20 Tevet 5787'),
        ('w', 2, 360, 640, '2024-02-23T12:00:00Z', '23 February 2024', '14 Adar I 5784'),
        ('m', 2, 1280, 800, '2024-03-24T19:00:00Z', '24 March 2024', '14 Adar II 5784')]:
        page = b.new_page(viewport=dict(width=width,height=height),timezone_id='America/Los_Angeles')
        page.set_default_timeout(6500)
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.route('**/fonts.*/**',lambda r:r.abort())
        page.clock.set_fixed_time(instant)
        page.goto(Path('index.html').resolve().as_uri())
        page.evaluate("""([who,day])=>localStorage.setItem('dawn_save5',JSON.stringify({
          who,day,cup:false,f:{modeh:1,washed:1,netilat:1,wc:1,rinsed:1,asher:1,kippah:1,
          corners:1,tz:1,dressed:1,shoes:1,boker:1,torah:1,davened:1,made:1,chat:{}},
          x:2000,pose:'up',log:{},help:[],got:[],L:1,t:480}))""",[who,day])
        page.reload()
        page.click('#who [data-go]')
        page.wait_for_timeout(1200)
        def shot(step):
            page.wait_for_timeout(400)
            page.screenshot(path=f'luach-{width}-{step}.png')
        shot('room')
        page.click('#hot [data-h=luach]')
        assert page.inner_text('.leaf b') == hebrew
        assert civil in page.inner_text('.leaf')
        assert page.locator('.luach li').count()==3
        if width==390:
            assert page.inner_text('.leaf h3') == 'כ׳ טבת תשפ״ז'
            assert 'Tu Bishvat' in page.inner_text('.luach ul')
        shot('hebrew')
        assert page.locator('[data-return]').bounding_box()['y']+50 <= height-80
        page.click('[data-return]')
        assert not page.is_visible('#panel')
        page.click('#hot [data-h=luach]')
        page.keyboard.press('Escape')
        assert not page.is_visible('#panel')
        page.close()
    b.close()
print('Luach ERRORS',errors)
assert not errors
