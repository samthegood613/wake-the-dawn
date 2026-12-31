#!/usr/bin/env python3
"""Candidate Hebrew and Yiddish words in the game's English text, for src/items/glossary.js.

    python3 tools/glossary_words.py          counts for every word in the hand list, and where it appears
    python3 tools/glossary_words.py -x       also one line of context for each
    python3 tools/glossary_words.py --new    capitalised or in italics, and not in the hand list or in EN below

Reads every string in src/content.js, src/game.js and src/items/*.js (not glossary.js itself).
Strings that are Hebrew, and the transliteration that follows a Hebrew string, are prayer text and left out.
--new is a list to read through by eye: it leaves out English words only if the wordfreq package is installed."""
import re,sys,glob,os,collections
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def built():
    """the words already in the glossary, with their other spellings"""
    s=open(ROOT+'/src/items/glossary.js',encoding='utf8').read() if os.path.exists(ROOT+'/src/items/glossary.js') else ''
    out=[]
    for w,also in re.findall(r"^\['([^']+)','(?:[^'\\]|\\.)*'(?:,'[^']*','([^']+)')?",s,re.M):out+=[w]+(also.split(', ') if also else [])
    return out
# words to look for that are not in the glossary: Sam may want them, or the game may come to use them
HAND=['Abba','Beit Din','Boker tov','drasha','kallah','chatan','lechayim','marit ayin','muktzeh','parashah','sefer','Sefirat','shiva','simchah','toivelled']+built()
EN=set('the and daniel rachel noa sam ari tali lior dina shira yoni dovi thandi riaan lerato nomsa sipho zanele bernice ayesha'.split())

def strings(s):
    i,prev,n=0,'',len(s)
    while i<n:
        c=s[i]
        if s[i:i+2]=='//':
            j=s.find('\n',i);i=n if j<0 else j;continue
        if s[i:i+2]=='/*':i=s.find('*/',i+2)+2;continue
        if c=='/' and prev in ('','(',',','=',':','[','!','&','|','?','{','}',';'):
            i+=1;cl=False
            while i<n and (s[i]!='/' or cl):
                if s[i]=='\\':i+=1
                elif s[i]=='[':cl=True
                elif s[i]==']':cl=False
                i+=1
            i+=1;prev='x';continue
        if c in '\'"`':
            t='';i+=1
            while i<n and s[i]!=c:
                if s[i]=='\\':t+=s[i+1];i+=2;continue
                t+=s[i];i+=1
            i+=1;yield t;prev='x';continue
        if not c.isspace():prev=c
        i+=1

def english():
    files=['src/content.js','src/game.js']+sorted(os.path.relpath(p,ROOT) for p in glob.glob(ROOT+'/src/items/*.js'))
    for f in files:
        if f.endswith('glossary.js'):continue
        last=''
        for t in strings(open(os.path.join(ROOT,f),encoding='utf8').read()):
            heb=bool(re.search('[א-ת]',t));after=bool(re.search('[א-ת]',last));last=t
            # Hebrew, or the line of transliteration under it
            if heb and not re.search('[A-Za-z]{4} [A-Za-z]{3}',t):continue
            if after and len(t.split())>2 and re.match(r'^[A-Z]?[a-z]',t) and re.search(r'[’]|ch|tz',t) and not re.search(r'\b(the|and|I|a|is|to|my|of)\b',t):continue
            yield f,re.sub(r'<(?!/?i>)[^>]*>',' ',t)

def pat(w):return re.compile(r'(?<![\w’\-])'+re.escape(w).replace('\\ ',r'[ \-]')+r'(?![\w\-])',re.I)

if __name__=='__main__':
    text=list(english())
    if '--new' in sys.argv:
        try:
            from wordfreq import zipf_frequency
        except ImportError:zipf_frequency=None
        known={p.lower() for w in HAND for p in w.split()}
        c=collections.Counter()
        for f,t in text:
            for a,b in re.findall(r'<i>([^<]+)</i>|\b([A-ZḤ][a-zḥ]+(?:’[a-z]+)?)',t):
                for w in (a or b).split():
                    w=re.sub(r'’s$','',w.strip('.,:;!?“”()'))
                    if len(w)>1 and w.lower() not in known|EN and not (zipf_frequency and zipf_frequency(w,'en')>=3.3):c[w]+=1
        for w,n in sorted(c.items()):print(n,w)
        sys.exit()
    for w in sorted(HAND,key=str.lower):
        r=pat(w);where=collections.Counter();ex=''
        for f,t in text:
            m=list(r.finditer(t))
            if not m:continue
            where[f.split('/')[-1]]+=len(m)
            if len(t)>len(ex) or not ex:ex=t[max(0,m[0].start()-60):m[0].end()+60] if len(t)>len(w)+8 or not ex else ex
        print(f'{sum(where.values()):4} {w:24}',', '.join(f'{k} {v}' for k,v in where.most_common(4)))
        if '-x' in sys.argv and ex:print('       …',ex.replace('\n',' '))
