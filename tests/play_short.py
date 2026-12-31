"""Run from the project root after bash build.sh."""
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

rows = ['Birchot HaTorah', 'Birchot HaShachar',
        'Pesukei Dezimra (at least Baruch She’amar, Ashrei and Yishtabach)',
        'Brachot before Shema', 'Shema, all three paragraphs',
        'Shema, first verse', 'Emet Veyatziv', 'Amidah']
columns = ['0123467', '013467', '01567', '1567', '567', '57']
errors = []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=which('google-chrome') or which('chromium'))
    for who, width, height in [('m',390,780), ('w',360,640), ('m',1280,800)]:
        pg = b.new_page(viewport=dict(width=width, height=height))
        pg.set_default_timeout(5000)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.route('**/fonts.*/**', lambda r: r.abort())
        pg.goto(Path('index.html').resolve().as_uri());pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload()
        pg.click('[data-yr]')
        pg.click(f'[data-pw={who}]')
        pg.evaluate("localStorage.setItem('dawn_save5','untouched')")
        def shot(name):
            if width < 500:
                pg.screenshot(path=f'short-{width}-{name}.png')
        shot('menu')
        pg.click('[data-late]')
        pg.wait_for_timeout(400)
        shot('start')
        for i in (4,5,0,1,2,3):
            pg.click('[data-start]')
            pg.click('[data-row="7"]')
            if i == 4:
                shot('choose')
            pg.click('[data-check]')
            assert 'look again' in pg.inner_text('#late [role=status]')
            if i == 4:
                shot('retry')
            expected = [rows[int(j)] for j in columns[i]]
            assert pg.locator('#late li').all_text_contents() == expected
            pg.click('[data-edit]')
            assert pg.get_attribute('[data-row="7"]','aria-pressed') == 'true'
            for j in columns[i][:-1]:
                pg.click(f'[data-row="{j}"]')
            pg.click('[data-check]')
            assert pg.locator('#late li').all_text_contents() == expected
            content = pg.inner_text('#late')
            assert ('within its time' in content) == (i >= 2)
            assert ('ask my Rabbi' in content) == (i > 0)
            assert pg.eval_on_selector('#late','e=>e.scrollWidth<=e.clientWidth && e.getBoundingClientRect().bottom<=innerHeight-80')
            if i == 4:
                shot('plan')
            pg.click('[data-replay]')
        pg.click('.lateExit')
        pg.click('[data-late]')
        pg.click('[data-last]')
        assert '12–14 minutes' in pg.inner_text('#late')
        pg.click('.lateExit')
        assert pg.evaluate("localStorage.getItem('dawn_save5')") == 'untouched'
        pg.close()
    b.close()
print('Short on time ERRORS', errors)
assert not errors
