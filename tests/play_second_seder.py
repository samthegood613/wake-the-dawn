"""The second seder, at an Ashkenazi table: python3 tests/play_second_seder.py m,390,780 w,320,568
It begins on the page where I choose the table, and every step is done by hand, with a mistake first wherever there is one"""
import sys,os
from seder_steps import hands
from yizkor_steps import yizkor
from playwright.sync_api import sync_playwright
def steps(pg,E,sh,who,at=None):
    h=hands(pg,E,sh,who,at);K,cap,pan,ok,v,bar,am,has,put,no,drag,drink=h.K,h.cap,h.pan,h.ok,h.v,h.bar,h.am,h.has,h.put,h.no,h.drag,h.drink
    has('second night','arrived');sh('door');put('aunt');has('chairs match','aunt');put('unc');has('Nothing is laid','uncle');put('nat','maya');has('never been','maya');sh('people');bar()
    # a flame from a flame, and nothing is put out
    has('bring me a light','candles');sh('candles');put('held');v('ok');has('lights the two','light');put('held');has('Where does the thin','down');no('put it out','held','cup');sh('taper');put('held','tin')
    # the first night of the Omer
    has('count the Omer','omer');sh('omer');put('book');K.say('Omer');am('one day of the Omer','Hayom yom echad')
    # laying the plate
    has('lay the plate','plate');sh('tray');no('place for the egg','zeroa','p_egg')
    for k in('egg','zeroa','karpas','maror','charoset'):put(k,'p_'+k)
    sh('plate_five');put('chaz');has('Three matzot','matzot');put('m1','m2','m3');sh('three_matzot');put('cover')
    # 1. Kadesh
    has('Which side','cushion');no('lean to the left','cush','r');put('cush','l');has('first cup','pour');put('wine');has('lifts his cup','kadesh');sh('kadesh');v('ok');t=K.say('Kiddush');ok('hagafen' in t and 'shehecheyanu' in t,'kiddush: '+t[:80]);has('women lean','women');v('ok');has('every woman should try','two customs')
    if who=='w':v('sit');has('I drink most of the cup','sitting up');put('cup') # and for the later cups she leans, as she may
    else:v('ok');drink('cup1',1)
    # 2 and 3. Urchatz and Karpas
    has('before we dip','urchatz');no('without a bracha','book');put('jug');h.wash()
    has('eat first','karpas');no('First comes the karpas','chaz');no('First comes the karpas','egg');put('karpas');has('piece of the potato','dip');no('maror, later on','held','c');no('four cups','held','cup');sh('karpas');drag('held',820,1060);K.say('Ha’adamah');has('sitting up','eat');put('cush');has('no need to lean','karpas lean');put('dish')
    # 4. Yachatz
    has('cover comes off','yachatz');put('cover');has('Which one','which');sh('yachatz');no('stay whole','1');no('stay whole','3');put('2');has('break it in two','snap');drag('snap',740,1310);has('One piece goes','pieces');sh('pieces');no('smaller piece stays','small','nap');no('bigger piece is the one','big','two');put('big','nap','small','two')
    has('behind my cushion','hide');sh('afikoman');drag('af',160,1440)
    # 5. Maggid
    has('I lift the plate','lift');sh('lift');put('lift');pg.wait_for_selector('#panel [data-am]');sh('ha_lachma');am('Ha lachma');has('plate goes away','away');put('plate');has('second cup','second');put('wine')
    has('Who asks','who asks');no('youngest who can','unc');put('nat');pg.wait_for_selector('#panel .lines');t=K.say('Mah Nishtanah');i=[t.find(x) for x in('kulo matzah','maror.','matbilin','kulanu mesubin')];ok(i==sorted(i) and i[0]>=0,f'the Ashkenazi order {i}')
    has('plate comes back','back');sh('plate_back');put('plate');am('Avadim');v('ok');has('Vehi She’amda','vehi');no('covered first','cup');sh('cover');put('cover','cup');am('she’amdah');h.drops()
    has('Dayenu','dayenu');put('noa');has('out of Egypt','line 1');ok('דַּיֵּנוּ' in cap(),'dayenu: '+cap());sh('dayenu');put('aunt','maya','unc');bar()
    has('Rabban Gamliel','gamliel');ok(pg.locator('#shul #drops ellipse').count()==16,'sixteen drops');no('isn’t one of','egg')
    for k,x in(('p','Nobody lifts'),('m','I hold up the matzah'),('r','I hold up the maror')):
        put(k);pg.wait_for_selector('#panel [data-am]')
        if k!='p':sh('hold_'+k)
        am(x)
    am('In every generation');has('must thank Him','hallel1');no('covered first','cup');put('cover','cup');K.say('Ga’al');has('each of the four','hagafen 2');put('cup');K.say('Hagafen');drink()
    # 6 to 8
    has('there’s a bracha','rachtzah');put('jug');h.wash();K.say('Netilat');pg.wait_for_selector('#panel [data-t]');pg.click('#panel [data-t]')
    has('all three matzot','motzi');put('matz');pg.wait_for_selector('#panel .lines');sh('three');K.say('Hamotzi');has('bottom one back','bottom');sh('bottom');put('low');K.say('Achilat Matzah');has('from the top matzah','pieces');sh('kezayit');put('top','mid');has('eat both','eat');(None if who=='w' else (no('food of freedom','dish'),put('cush')));sh('matzah_eat');put('dish') # Rachel sits up, and nobody minds
    # 9 and 10. Maror and Korech
    has('Now the maror','maror');put('hr');no('for the karpas','leaf','salt');no('four cups','leaf','cup');put('leaf','c');has('covered in charoset','charoset');no('bitterness','c');sh('maror_dip');put('leaf','leaf');K.say('Achilat Maror');has('now I eat it','eat');no('slavery','cush');put('dish')
    has('is for the korech','korech');no('underneath','leaf');put('m1');no('in the middle','m2');put('leaf','m2');has('dip the korech','dip');no('for the karpas','held','salt');put('held','c');ok('Ken asah' in K.say('Hillel'),'korech words');has('all together','korech eat');(None if who=='w' else no('leaning','dish'));put('cush','dish')
    # 11. the meal
    has('Egg in salt water','meal');sh('talk');v('ok');has('begin with the egg','meal2');no('starting with the egg','soup');sh('meal');drag('egg',430,1310);put('soup');has('What else','soup');put('fish','salad');has('tried everything','all');sh('meal_plate');bar()
    # 12. Tzafun
    has('behind my cushion','tzafun');put('cush');has('isn’t here','gone');has('Who has my afikoman','who');no('somebody smaller','maya');sh('who_has_it');put('nat');has('for a present','present');no('don’t draw','pens');sh('present');put('ball' if who=='m' else 'book2');has('piece of afikoman','afikoman');(put('dish') if who=='w' else (no('lean for the afikoman','dish'),put('cush','dish')));has('chocolate','chocolate');put('nat');has('only drink water','water');v('ok')
    # 13. Barech
    has('third cup is filled','third');put('wine');has('Rabotai, nevarech','zimun');sh('zimun');v('ok');ok('Yehi shem' in K.say('I answer'),'zimun 1');has('Birshut maranan','zimun 2');v('ok');ok('uvetuvo chayinu' in K.say('I answer'),'zimun 2');has('Ya’aleh veYavo','bentshing');put('book');ok('veYavo' in K.say('Birkat'),'yaaleh');has('Hagafen over the third','hagafen 3');put('cup');K.say('Hagafen');drink()
    # 14. Hallel
    has('cup of Eliyahu','eliyahu');put('wine');K.tap('cup');sh('eliyahu');put('wine');has('front door','door');sh('door0');put('door');am('Shefoch');has('close it','close');put('door');has('rest of Hallel','hallel');put('book');has('Hagafen over the fourth','hagafen 4');put('cup');K.say('Hagafen');drink();K.say('Al Hagefen')
    # 15. Nirtzah
    sh('nirtzah');am('Chasal siddur');K.say('Next year');has('Who starts','songs');sh('songs');put('nat');am('Echad mi yodea');put('unc');am('Chad gadya');bar();has('Next year I’d like','maya');v('ok')
def run(b,who,W,H):
    pg=b.new_page(viewport={'width':W,'height':H},device_scale_factor=2,has_touch=True);E=[];n=[0];pg.set_default_timeout(25000);pg.on('pageerror',lambda e:(E.append(str(e)[:300]),print('PAGE',e)));pg.route('**/fonts.*/**',lambda r:r.abort())
    pg.goto('file://'+os.path.abspath('index.html'));pg.evaluate("localStorage.setItem('dawn_all','true')");pg.reload();pg.wait_for_selector('#who [data-yr]')
    def sh(k):
        pg.wait_for_timeout(600);n[0]+=1;pg.screenshot(path=f's2_{who}{W}_{n[0]:02}_{k}.png')
        r=pg.evaluate("()=>{const c=document.querySelector('#cap').getBoundingClientRect(),d=document.querySelector('#panel'),e=d.getBoundingClientRect();return[e.height&&c.height&&document.querySelector('#cap').innerText?e.top-c.bottom:9,e.height?innerHeight-e.bottom-60:0,document.documentElement.scrollWidth-innerWidth]}")
        if r[0]<-1 or r[1]<-1 or r[2]>0:E.append(f'{k} does not fit {r}')
    try:
        # one row for the seder, and the table is chosen by tapping it: the Ashkenazi one first
        pg.click('[data-yr]');pg.click(f'[data-pw={who}]');pg.click('[data-tb=year]')
        if pg.locator('[data-y=seder2]').count():E.append('two rows for the seder')
        pg.click('[data-y=seder]');pg.wait_for_selector('[data-tbl]');sh('which_table')
        if pg.eval_on_selector_all('[data-tbl]','b=>b.map(q=>q.dataset.tbl)')!=['seder2','seder']:E.append('the Ashkenazi table does not come first')
        pg.click('[data-tbl=seder2]');pg.wait_for_selector('#panel .page');sh('learn')
        while pg.query_selector('#panel [data-n]'):pg.click('#panel [data-n]');pg.wait_for_timeout(200)
        steps(pg,E,sh,who);yizkor(pg,sh,E,'last day of Pesach');pg.wait_for_selector('#panel [data-ch]');sh('end')
    except Exception as x:
        E.append(f'stopped: {str(x)[:500]} | {pg.inner_text("#cap")}');pg.screenshot(path=f's2_stop_{who}{W}.png')
    print(who,W,H,'ERRORS',E);pg.close();return E
if __name__=='__main__':
  with sync_playwright() as p:
      b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);E=[]
      for a in sys.argv[1:] or ['m,390,780','w,320,568']:
          w,x,y=a.split(',');E+=run(b,w,int(x),int(y))
      print('ERRORS',E)
