# Line up the words of a chapter with the reading, using the pauses. Every cut still needs Sam's ear.
import json,re,urllib.request as u,subprocess,html,numpy as np,sys
def words(ch):
    f=f'/tmp/claude-0/s/581727351229/scratchpad/aud/t{ch}.json'
    try:d=json.load(open(f))
    except Exception:
        d=json.load(u.urlopen(f'https://www.sefaria.org/api/v3/texts/Esther.{ch}?version=hebrew',timeout=40));json.dump(d,open(f,'w'))
    v=d['versions'][0]['text'];o=[]
    for n,t in enumerate(v,1):
        t=re.sub(r'\{.\}|\[[^\]]*\]','',re.sub('<[^>]+>','',html.unescape(t))).replace('\u05be','\u05be ')
        for w in t.split():
            if re.search('[\u05d0-\u05ea]',w):o.append((n,w))
            elif o and '\u05c3' in w:o[-1]=(n,o[-1][1]+'\u05c3')
    return o
V='[\u05b1-\u05bb\u05c7]'
def syl(w):
    s=len(re.findall(V,w));s=max(s,1)
    if '\u05c3' in w:s+=1.6
    elif '\u0591' in w:s+=1.4
    elif re.search('[\u0592-\u0595\u0597]',w):s+=1
    elif re.search('[\u0596\u0598-\u05a1]',w):s+=.5
    return s
def brk(w):
    if '\u05c3' in w:return 0
    if '\u0591' in w:return .15
    if re.search('[\u0592-\u0595\u0597]',w):return .5
    if re.search('[\u0596\u0598-\u05a1]',w):return 1
    return 3
def align(ch):
    W=words(ch);n=len(W);c=np.concatenate([[0],np.cumsum([syl(w) for _,w in W])])
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'ch0{ch}.mp3','-ac','1','-ar','8000','-f','s16le','-'],capture_output=True).stdout,np.int16)/32768
    e=np.array([np.sqrt((x[i:i+80]**2).mean()) for i in range(0,len(x)-80,80)]);e=np.convolve(e,np.ones(3)/3,'same')
    db=20*np.log10(e+1e-6);q=db<-36;S=[];i=0
    while i<len(q):
        if q[i]:
            j=i
            while j<len(q) and q[j]:j+=1
            if j-i>=22:S.append((i/100,j/100))
            i=j
        else:i+=1
    T=len(q)/100;a=S[0][1] if S and S[0][0]<.3 else 0;b=S[-1][0] if S and S[-1][1]>T-.3 else T
    S=[s for s in S if s[0]>a and s[1]<b];sp=b-a-sum(t-s for s,t in S);r=sp/c[-1]
    P=len(S);INF=1e9;D=np.full((P+1,n+1),INF);B=np.zeros((P+1,n+1),int);D[0,0]=0;st=[a]+[t for _,t in S];en=[s for s,_ in S]+[b]
    bk=[0]+[brk(w) for _,w in W]
    D2=np.full((P+2,n+1),INF);D2[0,0]=0;B2=np.zeros((P+2,n+1),int)
    for k in range(P+1):
        L=en[k]-st[k]
        for m in range(n+1):
            if k==P and m!=n:continue
            lo=max(0,m-70);d=(c[m]-c[lo:m+1])*r;co=D2[k,lo:m+1]+(d-L)**2/(.25+.12*L)+(bk[m]*.8 if k<P else 0)
            z=int(np.argmin(co));D2[k+1,m]=co[z];B2[k+1,m]=lo+z
    m=n;cut=[]
    for k in range(P+1,0,-1):cut.append(m);m=B2[k,m]
    cut=[0]+cut[::-1];tm=[None]*n
    for k in range(P+1):
        i,j=cut[k],cut[k+1]
        if j>i:
            z=(en[k]-st[k])/(c[j]-c[i])
            for w in range(i,j):tm[w]=(st[k]+(c[w]-c[i])*z,st[k]+(c[w+1]-c[i])*z)
    return W,tm,S,e,(D2[P+1,n],r,P)
def bare(w):return re.sub('[^\u05d0-\u05ea]','',w)
if __name__=='__main__':
    J=[(2,17,'וישם','ושתי','crown'),(3,5,'וירא','חמה','angry'),(7,6,'ותאמר','הזה','esther'),(8,16,'ליהודים','ויקר','light')]
    for ch,vs,f,l,k in J:
        W,tm,S,e,inf=align(ch);I=[i for i,(n,w) in enumerate(W) if n==vs];a=next(i for i in I if bare(W[i][1])==f);b=next(i for i in I if i>=a and bare(W[i][1])==l)
        print(k,ch,vs,'cost %.1f rate %.3f pauses %d'%inf);print('   words',[(bare(W[i][1]),round(tm[i][0],1),round(tm[i][1],1)) for i in range(a-2,b+2) if i<len(W)])
        print('   pauses near',[(round(s,2),round(t,2)) for s,t in S if tm[a][0]-6<s<tm[b][1]+6])
