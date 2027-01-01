"""The seder, played with the hands, a mistake first wherever there is one. Used by play_seder.py and play_chagim.py"""
from taps import make
def seder(pg,E,sh,who):
    K=make(pg,E,sh);cap=lambda:pg.inner_text('#cap');pan=lambda:pg.inner_text('#panel')
    def ok(x,m):
        if not x:E.append(m)
    def v(k):pg.wait_for_selector(f'#panel [data-v={k}]',timeout=25000);pg.wait_for_timeout(150);pg.click(f'#panel [data-v={k}]');pg.wait_for_timeout(150)
    def bar():pg.wait_for_selector('#panel [data-hb]');pg.wait_for_timeout(200);pg.click('#panel [data-hb]');pg.wait_for_timeout(200)
    def am(*t):
        pg.wait_for_selector('#panel [data-am]',timeout=25000);pg.wait_for_timeout(200)
        for x in t:ok(x in pan(),f'{x}: '+pan())
        pg.click('#panel [data-am]')
    def has(t,m):
        try:pg.wait_for_function("t=>document.querySelector('#cap').innerText.includes(t)",arg=t,timeout=12000)
        except Exception:E.append(f'{m}: {cap()} {pan()}')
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
    # Ezra's message, and mine to Noa: what I shouldn't send is never sent
    def say1(i,wrong=None):
        pg.wait_for_selector('#panel [data-r]');pg.wait_for_timeout(1700)
        if wrong is not None:
            k=pg.locator('#panel .bub').count();pg.click(f'#panel [data-r="{wrong}"]');pg.wait_for_timeout(250);ok(pg.locator('#panel .bub').count()==k and len(pg.inner_text('#why'))>20,'invitation')
        pg.click(f'#panel [data-r="{i}"]')
    has('three weeks','start');sh('invited');put('phone');say1(0);say1(1,0);say1(1,0);pg.wait_for_timeout(1700);sh('invite');pg.click('#panel [data-r=x]');say1(1,0);say1(0);pg.wait_for_timeout(1700);pg.click('#panel [data-r=x]')
    has('at Ezra’s home','arrived');sh('door_welcome');put('mum');has('flowers','mother');put('ezra');sh('door_ezra');bar()
    has('this is','introduced');sh('introduced');v('ok')
    has('my place','my place');sh('plate')
    for k,t in(('egg','festival'),('karpas','celery'),('zeroa','Pesach offering'),('maror','horseradish'),('charoset','mortar'),('chaz','Lettuce')):put(k);has(t,k)
    put('matz');has('under their cover','matzot');sh('plate_names');put('book')
    # 1. Kadesh
    has('says Kiddush','kadesh');sh('kadesh');put('cup');has('Savri maranan','savri');sh('savri');v('ok');ok('hagefen' in K.say('Kiddush'),'kiddush says hagafen')
    has('Where does my cushion go','cushion');no('like a free person','cup');no('lean to the left','cush','r');sh('cushion_no');drag("cush",150,1440);drink('cup1',1)
    # 2. Urchatz
    has('twice on each hand','urchatz');sh('urchatz');no('Not this time','book');put('jug');wash()
    # 3. Karpas
    has('dip the potato','karpas');no('maror, later on','held','c');no('four cups','held','cup');sh('karpas');drag('held',752,1030,f'sd_{who}_dragging.png');ok('ha’adamah' in K.say().lower() or 1,'karpas');has('small piece','eat');sh('karpas_eat');put('cush');has('no need to lean','karpas lean');put('dish')
    # 4. Yachatz
    has('cover comes off','yachatz');put('cover');has('Which matzah','which');sh('yachatz');no('stay whole','1');no('stay whole','3');put('2')
    has('break it in two','snap');sh('snap');drag('snap',740,1310);has('One piece goes','pieces');sh('pieces');no('smaller piece stays','small','nap');no('bigger piece is the one','big','two');put('big','nap','small','two')
    has('hide it','hide');sh('afikoman');drag('af',160,1440)
    # 5. Maggid
    has('Now the story','maggid');sh('maggid');put('dad');am('Ha lachma');has('second cup','second');sh('pour');put('wine');has('starts with questions','questions');no('youngest here','gran');no('youngest here','dad');sh('sister');put('sis');K.say('Mah Nishtanah');has('who answers','answer');put('dad');am('Avadim')
    for i in range(16):
        pg.wait_for_selector('#panel .page');ok(f'{i+1} of 16' in pan(),f'drop {i+1}: '+pan())
        if i==9:sh('plagues')
        put('w')
    has('Rabban Gamliel','gamliel');ok(pg.locator('#shul #drops ellipse').count()==16,'sixteen drops');no('isn’t one of','egg');sh('gamliel')
    for k,x in(('p','Nobody lifts'),('m','holds up the matzah'),('r','holds up the maror')):
        put(k);pg.wait_for_selector('#panel [data-am]')
        if k=='m':sh('holds_matzah')
        am(x)
    am('In every generation');has('lift our cups','hallel1');no('covered first','cup');sh('cover');put('cover','cup');K.say('Ga’al');has('covers the second','second');sh('their_way');v('ok');has('first and the third','their custom');v('ok');drink()
    # 6 to 8
    has('this time I say','rachtzah');sh('rachtzah');put('jug');wash();K.say('Netilat');pg.wait_for_selector('#panel [data-t]');pg.click('#panel [data-t]')
    has('says Hamotzi','motzi');put('dad');sh('hamotzi');v('ok');K.say('Achilat Matzah');has('eat the matzah','matzah');no('food of freedom','dish');sh('matzah');put('cush');sh('matzah_lean');put('dish')
    # 9. Maror
    has('Now the maror','maror');put('hr');has('maror too','horseradish');no('for the karpas','leaf','salt');no('four cups','leaf','cup');sh('maror');put('leaf','c');has('covered in charoset','charoset');no('bitterness','c');sh('maror_dip');put('leaf','leaf');K.say('Achilat Maror');has('now I eat it','eat');no('slavery','cush');sh('maror_eat');put('dish')
    # 10. Korech
    has('sandwich','korech');no('underneath','leaf');put('m1');no('in the middle','m2');put('leaf');sh('korech');put('m2');has('Hillel used','dip');no('for the karpas','held','salt');sh('korech_dip');put('held','c');ok('yechudash' in K.say('Hillel'),'korech words');has('all together','korech eat');no('leaning','dish');put('cush','dish')
    # 11. the meal
    has('offers me her rice','meal');no('Ashkenazi custom','rice');sh('rice');bar();has('always eaten rice','ask');sh('ask');v('ok');v('ok');has('What shall I have','meal2');no('Beans are kitniyot','beans');sh('meal');drag('chick',430,1310);put('salad');has('What else','salad');put('spud');has('plenty','plenty');sh('meal_plate');bar()
    # 12. Tzafun
    has('Where did I put it','tzafun');sh('tzafun');put('plate');has('isn’t here','not there');put('cush');has('unwrap','found');sh('found');put('af');has('last thing I eat','afikoman');no('lean for the afikoman','dish');put('cush','dish');has('offers me a sweet','sweet');no('taste of the matzah','sweet');sh('sweet');bar()
    # 13. Barech
    has('third cup is filled','third');put('wine');has('Hav lan venivrich','zimun');sh('zimun');v('ok');has('Birshut malka','zimun 2');v('ok');ok('hagadol chayinu' in K.say('I answer'),'the answer');has('Ya’aleh veYavo','bentshing');put('book');ok('veYavo' in K.say('Birkat'),'yaaleh');has('Hagafen over the third','hagafen');put('cup');K.say('Hagafen');drink('cup3')
    # 14. Hallel
    has('cup of Eliyahu','eliyahu');put('wine');K.tap('cup');sh('eliyahu');put('wine');has('front door','door');sh('door0');put('door');am('Shefoch');has('close it','close');put('door');has('second part of Hallel','hallel');put('book');has('third covers it','fourth');sh('cup4');drink();K.say()
    # 15. Nirtzah
    sh('nirtzah');K.say('Next year');sh('songs');v('gadya');pg.wait_for_selector('#panel [data-am]');sh('song');am();pg.wait_for_selector('#panel [data-v=adir]');ok(pg.locator('#panel [data-v=gadya]').count()==0,'the song came back');v('x')
