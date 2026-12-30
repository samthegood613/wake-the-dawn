import sys,subprocess,os,numpy as np
from align_megillah import *
J=[('crown',2,17,'וישם','ושתי'),('angry',3,5,'וירא','חמה'),('plan',3,6,'ויבקש','היהודים'),('esther',7,6,'ותאמר','הזה'),('light',8,16,'ליהודים','ויקר')]
C={};os.makedirs('cut',exist_ok=True);out=[]
for k,ch,vs,f,l in J:
    if ch not in C:C[ch]=align(ch)
    W,tm,S,e,_=C[ch];I=[i for i,(n,w) in enumerate(W) if n==vs]
    a=next(i for i in I if bare(W[i][1])==f);b=next(i for i in I if i>=a and bare(W[i][1])==l)
    P=[[a,None]]
    for i in range(a,b+1):
        if bare(W[i][1])=='המן' and i<b:P[-1][1]=i;P.append([i+1,None])
    P[-1][1]=b
    def snap(t,r=.3):
        i0,i1=int((t-r)*100),int((t+r)*100);z=e[i0:i1]+np.abs(np.arange(i0,i1)/100-t)*.01;return (i0+int(np.argmin(z)))/100
    def edge(t,end):
        for s,q in S:
            if s-.35<=t<=q+.35:return min(s+.1,q) if end else max(q-.08,s)
        return snap(t)
    for n,(i,j) in enumerate(P):
        s,t=edge(tm[i][0],0),edge(tm[j][1],1);o=f'cut/v_meg_{k}_{n}.mp3'
        subprocess.run(['ffmpeg','-loglevel','error','-y','-ss',str(s),'-t',str(t-s),'-i',f'ch0{ch}.mp3','-af',f'afade=t=in:d=0.03,afade=t=out:st={t-s-.06:.3f}:d=0.06','-ac','1','-ar','24000','-b:a','40k',o]);out.append(o)
        print(k,n,round(s,2),round(t,2),round(t-s,2),' '.join(bare(w) for _,w in W[i:j+1]))
L=open('list.txt','w')
subprocess.run('ffmpeg -loglevel error -y -f lavfi -i anullsrc=r=24000:cl=mono -t 1.4 -b:a 40k cut/gap.mp3',shell=True)
for o in out:L.write(f"file '{o}'\nfile 'cut/gap.mp3'\n")
L.close();subprocess.run('ffmpeg -loglevel error -y -f concat -safe 0 -i list.txt -ac 1 -b:a 64k megillah-nine-pieces.mp3',shell=True)
