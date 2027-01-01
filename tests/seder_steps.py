"""The seder, played with the hands. hands(): what both nights need. seder(): the first night, as a guest at Ezra's, used by play_seder.py and play_chagim.py. play_second_seder.py has the second night"""
from types import SimpleNamespace
from taps import make
def hands(pg,E,sh,who,at=None):# at(m): play_resume.py leaves and comes back at the step called m
    K=make(pg,E,sh);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def ok(x,m):
        if not x:E.append(m);print('  WRONG',m)
    def v(k):pg.wait_for_selector(f'#panel [data-v={k}]',timeout=25000);pg.wait_for_timeout(150);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(150)
    def bar():pg.wait_for_selector('#panel [data-hb]');pg.wait_for_timeout(200);pg.click('#panel [data-hb]');pg.wait_for_timeout(200)
    def am(*t):
        pg.wait_for_selector('#panel [data-am]',timeout=25000);pg.wait_for_timeout(200)
        for x in t:ok(x in pan(),f'{x}: '+pan())
        pg.click('#panel [data-am]')
    def has(t,m):
        try:pg.wait_for_function("t=>document.querySelector('#cap').innerText.includes(t)",arg=t,timeout=12000)
        except Exception:ok(0,f'{m}: {cap()} {pan()}')
        if at:at(m)
    def put(*k):
        for x in k:K.tap(x)
    def no(t,*k):# a mistake: a reason with a red outline, and another try
        put(*k);has(t,'-'.join(k));ok(pg.evaluate("document.querySelector('#cap').classList.contains('no')"),f'no red outline: {k}')
    def drag(g,x,y,shot=''):# x,y: a point of the painting, 1024 wide
        pg.wait_for_selector(f'#shul .tp[data-g="{g}"]',state='attached',timeout=25000);pg.wait_for_timeout(400)
        a=pg.evaluate("g=>{const r=document.querySelector(`#shul .tp[data-g=\"${g}\"]`).getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]}",g)
        b=pg.evaluate("([x,y])=>{const s=document.querySelector('#shul svg'),p=new DOMPoint(x,y).matrixTransform(s.getScreenCTM());return[p.x,p.y]}",[x,y])
        pg.mouse.move(*a);pg.mouse.down();pg.mouse.move((a[0]+b[0])/2,(a[1]+b[1])/2,steps=6)
        if shot:pg.screenshot(path=shot)
        pg.mouse.move(*b,steps=6);pg.mouse.up();pg.wait_for_timeout(300)
    def wash():
        pg.wait_for_selector('#panel #pour');pg.click('#panel [data-h=L]');pg.wait_for_timeout(200);ok('right hand' in pg.inner_text('#wt'),'washing: '+pg.inner_text('#wt'))
        for x in 'RRLL':pg.click(f'#panel [data-h={x}]');pg.wait_for_timeout(2750)
    def drink(shot='',wrong=0):
        if wrong:no('like a free person','cup')
        put('cush');has('I lean to the left','lean');sh(shot+'_leaning') if shot else 0;put('cup')
        if shot:pg.wait_for_timeout(300);sh(shot+'_drink')
    # a message: what I shouldn't send is never sent
    def say1(i,wrong=None):
        pg.wait_for_selector('#panel [data-r]');pg.wait_for_timeout(1700)
        if wrong is not None:
            k=pg.locator('#panel .bub').count();pg.click(f'#panel [data-r="{wrong}"]');pg.wait_for_timeout(250);ok(pg.locator('#panel .bub').count()==k and len(pg.inner_text('#why'))>20,'invitation')
        pg.click(f'#panel [data-r="{i}"]')
    def drops():
        for i in range(16):
            pg.wait_for_selector('#panel .page');ok(f'{i+1} of 16' in pan(),f'drop {i+1}: '+pan())
            if i==9:sh('plagues')
            put('w')
    return SimpleNamespace(K=K,cap=cap,pan=pan,ok=ok,v=v,bar=bar,am=am,has=has,put=put,no=no,drag=drag,wash=wash,drink=drink,say1=say1,drops=drops)
def seder(pg,E,sh,who,at=None):
    h=hands(pg,E,sh,who,at);K,cap,pan,ok,v,bar,am,has,put,no,drag,drink,say1=h.K,h.cap,h.pan,h.ok,h.v,h.bar,h.am,h.has,h.put,h.no,h.drag,h.drink,h.say1
    # Ezra's message, and mine to Noa, who asks me back for the second night
    has('three weeks','start');sh('invited');put('phone');say1(0);say1(1,0);say1(1,0);pg.wait_for_timeout(1700);pg.click('#panel [data-r=x]');say1(1,0);pg.wait_for_timeout(1700);ok('on the second' in pan(),'the second night: '+pan());sh('invite');say1(0);pg.wait_for_timeout(1700);pg.click('#panel [data-r=x]')
    has('at Ezra’s home','arrived');sh('door_welcome');put('mum');has('flowers','mother');put('ezra');bar()
    has('this is','introduced');sh('introduced');v('ok')
    has('my place','my place')
    for k,t in(('egg','festival'),('karpas','celery'),('zeroa','Pesach offering'),('maror','horseradish'),('charoset','mortar'),('chaz','Lettuce')):put(k);has(t,'plate '+k)
    put('matz');has('under their cover','matzot');sh('plate_names');put('book')
    # 1. Kadesh
    has('says Kiddush','kadesh');put('cup');has('Savri maranan','savri');sh('savri');v('ok');ok('hagefen' in K.say('Kiddush'),'kiddush says hagafen');has('cushion on my left','cushion');drink('cup1',1)
    # 2 and 3. Urchatz and Karpas
    has('leave out the bracha','urchatz');sh('urchatz');put('jug')
    has('dip the potato','karpas');no('maror, later on','held','c');sh('karpas');drag('held',752,1030);K.say('Ha’adamah');has('small piece','eat');put('dish')
    # 4. Yachatz: I watch
    has('takes the one in the middle','yachatz');put('dad');has('breaks it in two','breaks');sh('yachatz');v('ok')
    # 5. Maggid
    has('Now the story','maggid');sh('maggid');put('dad');am('Ha lachma');has('second cup','second');put('wine');has('starts with questions','questions');no('youngest here','gran');sh('sister');put('sis');K.say('Mah Nishtanah');has('who answers','answer');put('dad');am('Avadim')
    has('sixteen in all','drops');ok(pg.locator('#shul #drops ellipse').count()==16,'sixteen drops');sh('plagues');v('ok');am('In every generation')
    has('cover the matzot','hallel1');sh('hallel1');put('cup');K.say('Ga’al');has('covers the second','second');sh('their_way');v('ok');has('first and the third','their custom');v('ok');has('I lean again','cup 2');put('cup')
    # 6 to 8
    has('this time I say','rachtzah');put('jug');K.say('Netilat');pg.wait_for_selector('#panel [data-t]');pg.click('#panel [data-t]')
    has('says Hamotzi','motzi');put('dad');v('ok');K.say('Achilat Matzah');has('eat the matzah','matzah');sh('matzah');put('dish')
    # 9 and 10. Maror and Korech
    has('Now the maror','maror');put('hr');has('maror too','horseradish');no('for the karpas','leaf','salt');sh('maror');put('leaf','c');K.say('Achilat Maror');has('sitting up','eat');put('dish')
    has('makes me a korech','korech');sh('korech');v('ok');ok('yechudash' in K.say('Hillel'),'korech words');has('all together','korech eat');put('dish')
    # 11. the meal
    has('offers me her rice','meal');no('Ashkenazi custom','rice');sh('rice');bar();has('always eaten rice','ask');v('ok');v('ok');has('What shall I have','meal2');no('Beans are kitniyot','beans');sh('meal');drag('chick',430,1310);put('salad');has('What else','salad');bar()
    # 12 and 13. Tzafun and Barech
    has('Who hid it','tzafun');no('Somebody else','dad');put('sis');has('last thing I eat','afikoman');sh('afikoman');put('dish')
    has('third cup is filled','third');put('wine');has('Hav lan venivrich','zimun');sh('zimun');v('ok');has('Birshut malka','zimun 2');v('ok');ok('hagadol chayinu' in K.say('I answer'),'the answer');has('Ya’aleh veYavo','bentshing');put('book')
    has('Hagafen over the third','hagafen');put('cup');K.say('Hagafen')
    # 14 and 15. Hallel and Nirtzah
    has('second part of Hallel','hallel');put('book');has('third covers it','fourth');sh('cup4');put('cup');K.say('Al Hagefen')
    sh('nirtzah');K.say('Next year');sh('songs');v('gadya');pg.wait_for_selector('#panel [data-am]');sh('song');am();pg.wait_for_selector('#panel [data-v=adir]');ok(pg.locator('#panel [data-v=gadya]').count()==0,'the song came back');v('x')
