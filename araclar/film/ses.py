"""Filmin müziği: tamamı burada üretilir, hazır ses kullanılmaz. python3 ses.py <çıktı.wav>"""
import sys, wave
import numpy as np
SR=44100; SURE=[5.2,10,12.4,9.6,8.6,7.2,7,5.4]; GEC=.6
BAS=[sum(SURE[:i])-GEC*i for i in range(8)]; S=sum(SURE)-GEC*7; N=int(SR*S)
x=np.zeros((N,2)); r=np.random.default_rng(4); bpm=88; v=60/bpm
def ek(t,s,g=1,pan=0):
    i=int(t*SR); s=s[:max(0,N-i)]; x[i:i+len(s),0]+=s*g*np.cos((pan+1)*np.pi/4); x[i:i+len(s),1]+=s*g*np.sin((pan+1)*np.pi/4)
T=lambda d: np.arange(int(d*SR))/SR
def alcak(s,k): # yumuşak alçak geçiren
    f=np.fft.rfft(s); fr=np.fft.rfftfreq(len(s),1/SR); return np.fft.irfft(f/(1+(fr/k)**4),len(s))
hz=lambda n: 440*2**((n-69)/12)
def ped(n,d):
    t=T(d+1.2); s=sum(np.sin(2*np.pi*hz(n)*(1+e)*t+p)/(1+k) for k,(e,p) in enumerate(((0,0),(.0025,1),(-.0025,2)))); s+=.25*np.sin(4*np.pi*hz(n)*t)
    return s*np.minimum(1,t/.7)*np.minimum(1,(d+1.2-t)/1.2)
def tel(n,d=1.3): t=T(d); f=hz(n); return (np.sin(2*np.pi*f*t+1.2*np.exp(-t*9)*np.sin(4*np.pi*f*t))+.2*np.sin(6*np.pi*f*t)*np.exp(-t*8))*np.exp(-t*3.6)*np.minimum(1,t*300)
t=T(.35); davul=np.sin(2*np.pi*(46*t+60*(1-np.exp(-t*30))/30))*np.exp(-t*10)
t=T(.07); cing=np.diff(r.normal(size=len(t)),prepend=0)*np.exp(-t*70)
akor=[(50,57,61,64,66),(47,54,57,62,66),(43,50,54,59,66),(45,52,57,59,64)]
b=0
while b*v<S-3:
    z=b*v; a=akor[(b//4)%4]
    if b%4==0:
        for k,n in enumerate(a): ek(z,ped(n,4*v),.055,(-.6,.6,-.3,.3,0)[k])
        ek(z,ped(a[0]-12,4*v),.10)
    if z>BAS[1]-.2:
        for k,o in enumerate((0,.5,1/4*3)):
            n=a[(b*3+k*2)%4+1]+12; ek(z+o*v,tel(n),.085,.5*(-1)**(b+k)); ek(z+o*v+.75*v,tel(n),.03,-.5*(-1)**(b+k))
    if z>BAS[2]-.2 and z<BAS[7]-.2:
        if b%2==0: ek(z,davul,.42)
        ek(z+v/2,cing,.035,.3); ek(z+v/4,cing,.014,-.3); ek(z+3*v/4,cing,.014,-.3)
    b+=1
# geçişler, dokunuşlar ve perdenin motoru
for z in BAS[1:]:
    t=T(1.1); s=alcak(r.normal(size=len(t)),1500)*np.sin(np.pi*t/1.1)**2; ek(z-.25,s/abs(s).max(),.10)
dok={2:(1.4,3.3,4.9,6.5,8.6),3:(2.9,5.2,8.2),4:(3,4.6,5.7),5:(2.1,5.9)}
for k,l in dok.items():
    for z in l: t=T(.09); ek(BAS[k]+z,np.sin(2*np.pi*1250*t)*np.exp(-t*70),.16); ek(BAS[k]+z+.03,tel(86,.6),.05)
for z in (BAS[1]+1,BAS[1]+5.4,BAS[2]+8.7):
    t=T(2.4); s=(np.sin(2*np.pi*96*t+2*np.sin(2*np.pi*7*t))+.4*alcak(r.normal(size=len(t)),500)*6)*np.minimum(1,t/.3)*np.minimum(1,(2.4-t)/.4); ek(z,alcak(s,420),.045)
for z in (BAS[0]+.7,BAS[0]+1.5,BAS[1]+6.6,BAS[7]+.6):
    for k,n in enumerate((74,78,81,86)): ek(z+k*.11,tel(n,1.8),.06,-.5+k*.33)
for n in akor[0]: ek(S-3,tel(n+12,3),.06)
# küçük oda yankısı
for d,g in ((.031,.22),(.047,.18),(.083,.13),(.127,.09),(.211,.06)): k=int(d*SR); x[k:]+=x[:-k][:, ::-1]*g
z=np.arange(N)/SR; x*=(np.minimum(1,z/1.2)*np.minimum(1,(S-z)/1.8))[:,None]; x=np.tanh(x*1.4); x*=.7/abs(x).max()
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x*32767).astype('<i2').tobytes())
print('sahne başlangıçları',[round(b,2) for b in BAS],'toplam',round(S,2))
