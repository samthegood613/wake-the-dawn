"""Run from the project root after bash build.sh."""
from pathlib import Path
from shutil import which
import sys
from playwright.sync_api import sync_playwright

rows = ['Birchot HaTorah', 'Birchot HaShachar',
        'Pesukei Dezimra (at least Baruch She’amar, Ashrei and Yishtabach)',
        'Brachot before Shema', 'Shema, all three paragraphs',
        'Shema, first verse', 'Emet Veyatziv', 'Amidah']
columns = ['0123467', '013467', '01567', '1567', '567', '57']
mins = [2, 2, 8, 5, 3, 1, 2, 6]
lift = [30, 24, 16, 12, 10, 7]
errors = []
def args():
    out = []
    for a in sys.argv[1:]:
        who, width, height = a.split(',')[:3]
        out.append((who, int(width), int(height)))
    return out or [('m',390,780), ('w',320,568), ('m',1280,800)]

with sync_playwright() as p:
    b = p.chromium.launch(executable_path=which('google-chrome') or which('chromium'))
    for who, width, height in args():
        tef = who == 'm'
        pg = b.new_page(viewport=dict(width=width, height=height))
        pg.set_default_timeout(5000)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        pg.route('**/fonts.*/**', lambda r: r.abort())
        pg.goto(Path('index.html').resolve().as_uri()+'#parts');pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload()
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
        def total():
            return pg.inner_text('#late [data-total]')
        def status():
            return pg.inner_text('#late [role=status]')
        def bar_in_view():
            return pg.eval_on_selector('#late .tally','e=>{const r=e.getBoundingClientRect(),b=document.querySelector("#late").getBoundingClientRect();return r.top>=b.top-1&&r.bottom<=b.bottom}')
        def plan(i):
            out = [f'{rows[int(j)]} · {mins[int(j)]} min' for j in columns[i]]
            if tef:
                out.insert(0, 'Tefillin, on and off · 5 min')
            return out
        reasons = set()
        for i in (4,5,0,1,2,3):
            have = lift[i] + (5 if tef else 0)
            opening = pg.inner_text('#late .lift h2')
            assert opening.endswith(f'I have {have} minutes.')
            reasons.add(opening.split(' I have ')[0])
            if i == 0:
                assert 'flight' in opening
                shot('flight')
            pg.click('[data-start]')
            assert f'I have: {have} minutes' in pg.inner_text('#late h2')
            assert total() == ('My plan: 5 minutes' if tef else 'My plan: 0 minutes')
            assert pg.locator('#late [data-tef]').count() == (1 if tef else 0)
            assert pg.locator('#late .tefNote').count() == (1 if tef else 0)
            if tef:
                pg.click('[data-tef]')
                assert pg.get_attribute('[data-tef]','aria-pressed') == 'true'
                assert 'weekdays' in status()
                assert total() == 'My plan: 5 minutes'
                if i == 4:
                    shot('tefillin')
            # Too long: everything, with the whole Shema
            for j in (0,1,2,3,5,4,6,7):
                pg.click(f'[data-row="{j}"]')
            assert pg.get_attribute('[data-row="5"]','aria-pressed') == 'false'
            long = 28 + (5 if tef else 0)
            assert total() == f'My plan: {long} minutes'
            pg.click('[data-row="5"]')
            assert pg.get_attribute('[data-row="4"]','aria-pressed') == 'false'
            assert total() == f'My plan: {long-2} minutes'
            pg.click('[data-row="4"]')
            if i == 0:
                # The longest band fits everything; leave one row out instead
                pg.click('[data-row="0"]')
            pg.click('[data-check]')
            over = long - have
            if over > 0:
                assert f'{over} minute' in status() and 'longer than I have' in status()
                pg.eval_on_selector('#late','e=>e.scrollTop=e.scrollHeight')
                assert bar_in_view()
                if i == 4:
                    shot('toolong')
                pg.eval_on_selector('#late','e=>e.scrollTop=0')
            else:
                assert 'look again' in status()
                pg.click('[data-edit]')
            for j in ((1,2,3,4,6) if i == 0 else (0,1,2,3,4,6)):
                pg.click(f'[data-row="{j}"]')
            assert status() == ''
            if i == 4:
                shot('choose')
            pg.click('[data-check]')
            assert 'look again' in status()
            if i == 4:
                shot('retry')
            expected = plan(i)
            assert pg.locator('#late li').all_text_contents() == expected
            pg.click('[data-edit]')
            assert pg.get_attribute('[data-row="7"]','aria-pressed') == 'true'
            for j in columns[i][:-1]:
                pg.click(f'[data-row="{j}"]')
            sum_ = sum(mins[int(j)] for j in columns[i]) + (5 if tef else 0)
            assert total() == f'My plan: {sum_} minutes' and sum_ <= have
            if i == 1:
                shot('checklist')
                pg.eval_on_selector('#late','e=>e.scrollTop=e.scrollHeight')
                assert bar_in_view()
                shot('checklist-scrolled')
            pg.click('[data-check]')
            assert pg.locator('#late li').all_text_contents() == expected
            content = pg.inner_text('#late')
            assert ('within its time' in content) == (i >= 2)
            assert ('ask my Rabbi' in content) == (i > 0)
            assert ('plus 5 for tefillin' in content) == tef
            assert ('efillin' in content) == tef
            assert f'My plan: {sum_} minutes' in content
            assert pg.eval_on_selector('#late','e=>e.scrollWidth<=e.clientWidth && e.getBoundingClientRect().bottom<=innerHeight-80')
            if i == 4:
                shot('plan')
            pg.click('[data-replay]')
        assert len(reasons) == 6
        # My times: slower by a multiple, then one line by hand. The plan that fits is worked out from them
        pg.click('.lateExit')
        pg.click('[data-late]')
        pg.click('[data-times]')
        shot('times')
        assert pg.locator('#late [data-m]').all_text_contents() == (['5'] if tef else []) + [str(m) for m in mins]
        assert pg.eval_on_selector_all('#late .own button','e=>e.every(b=>b.getBoundingClientRect().width>=44&&b.getBoundingClientRect().height>=44)')
        pg.click('[data-x="1.5"]')
        slow = [max(1, int(m*1.5+.5)) for m in mins]
        assert pg.locator('#late [data-m]').all_text_contents() == (['5'] if tef else []) + [str(m) for m in slow]
        pg.click('[data-up="7"]'); pg.click('[data-up="7"]'); pg.click('[data-dn="6"]')
        slow[7] += 2; slow[6] -= 1
        assert pg.inner_text('[data-m="7"]') == str(slow[7])
        shot('times-slower')
        pg.click('[data-use]')
        sums = [sum(slow[int(j)] for j in c) for c in columns]
        have = max(lift[4], sums[5]); i = next((k for k in range(6) if sums[k] <= have), 5); t = 5 if tef else 0
        assert pg.inner_text('#late .lift h2').endswith(f'I have {have+t} minutes.'), (pg.inner_text('#late .lift h2'), have)
        pg.click('[data-start]')
        for j in columns[i]:
            pg.click(f'[data-row="{j}"]')
        pg.click('[data-check]')
        x = pg.inner_text('#late')
        assert f'My plan: {sums[i]+t} minutes' in x and f'{sums[i]} minutes' in x, x
        shot('plan-slower')
        # the times are kept, and "As given" puts them back
        pg.click('.lateExit')
        pg.click('[data-late]')
        pg.click('[data-times]')
        assert pg.get_attribute('[data-x="1.5"]','aria-pressed') == 'true' and pg.inner_text('[data-m="7"]') == str(slow[7])
        pg.click('[data-x="0.75"]'); pg.click('[data-use]'); pg.click('[data-times]'); pg.click('[data-x="1"]')
        assert pg.locator('#late [data-m]').all_text_contents()[-8:] == [str(m) for m in mins]
        pg.click('[data-use]')
        pg.click('.lateExit')
        pg.click('[data-late]')
        pg.click('[data-last]')
        assert '9–11 minutes' in pg.inner_text('#late')
        pg.click('.lateExit')
        assert pg.evaluate("localStorage.getItem('dawn_save5')") == 'untouched'
        pg.close()
    b.close()
print('Short on time ERRORS', errors)
assert not errors
