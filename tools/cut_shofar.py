"""The shofar, cut from a real recording into the sounds the game needs: audio/v_shofar_*.mp3.
"4 sjofar tonen", blown by Tom A. Fuerstenberg, chazzan and ba'al tokea, on Wikimedia Commons, CC BY-SA 3.0. The cut and lengthened sounds are shared on the same terms.
The recording has a 3.3 second tekiah. Where a longer one is needed, the held note is carried on.   python3 tools/cut_shofar.py recording.ogg"""
import sys,subprocess,os,numpy as np
SR=44100;x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',sys.argv[1],'-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True,check=True).stdout,'<f4').astype(float)
def cut(a,b,fi=.004,fo=.06):
    y=x[int(a*SR):int(b*SR)].copy();n=int(fi*SR);m=int(fo*SR);y[:n]*=np.linspace(0,1,n);y[-m:]*=np.linspace(1,0,m);return y
def hold(y,T,a,b):
    """carry on the steady part of y, from a to b seconds, until the whole is T seconds long"""
    head=y[:int(b*SR)];tail=y[int(b*SR):];n=int(.18*SR)
    while(len(head)+len(tail))/SR<T:
        need=int(T*SR)-len(head)-len(tail);best=None;ref=head[-n:]
        L=min(int((b-a)*SR),need+n+400);lo=int(b*SR)-L
        for s in range(max(lo-300,int(a*SR)-300),lo+300):
            q=y[s:s+n]
            if len(q)<n:continue
            c=np.dot(q,ref)/(np.linalg.norm(q)*np.linalg.norm(ref)+1e-9)
            if best is None or c>best[0]:best=(c,s)
        c,s=best;w=np.linspace(0,1,n);head=np.concatenate([head[:-n],ref*(1-w)+y[s:s+n]*w,y[s+n:int(b*SR)]])
        if L<2*n:break
    return np.concatenate([head,tail])
tek=cut(4.03,7.5);shev=cut(12.08,14.78);ter=cut(21.62,24.02,.03);last=cut(28.68,31.62)
OUT={'tek':last,'shev':shev,'ter':ter,'both':np.concatenate([shev[:int(2.62*SR)],ter]),'tekl':hold(tek,5.1,1.2,2.9),'ged':hold(tek,9.2,1.2,2.9)}
os.makedirs('audio',exist_ok=True);pk=max(abs(v).max() for v in OUT.values())
for k,v in OUT.items():
    v=(v/pk*.89).astype('<f4');subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','1','-i','-','-af','highpass=f=180','-b:a','64k','-map_metadata','-1',f'audio/v_shofar_{k}.mp3'],input=v.tobytes(),check=True);print(k,round(len(v)/SR,2),os.path.getsize(f'audio/v_shofar_{k}.mp3'))
