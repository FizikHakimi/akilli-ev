# Gündüz çekilmiş salon fotoğrafından gece katmanları üretir (toplanarak birleşir).
import sys
import numpy as np, cv2
from PIL import Image
A='src/assets/'
im=np.asarray(Image.open('araclar/salon-mavi.jpg').convert('RGB')).astype(np.float32)/255
H,W=im.shape[:2]; Y,X=np.mgrid[0:H,0:W].astype(np.float32)
lin=np.where(im<=.04045,im/12.92,((im+.055)/1.055)**2.4)
def yum(m,s): return cv2.GaussianBlur(m.astype(np.float32),(0,0),s)
def poly(p,s=6): m=np.zeros((H,W),np.float32); cv2.fillPoly(m,[np.array(p,np.int32)],1); return yum(m,s)
# 0) Duvara pencere ve stor perde: ayrıntı için 3 kat büyük çizilir, sonra küçültülür
PX0,PY0,PX1,PY1=754,152,950,420          # yama kutusu (fotoğraf pikseli)
CX0,CY0,CX1,CY1=770,172,934,402          # cam kasanın içi
def pencere(gece):
    s=4; w,h=(PX1-PX0)*s,(PY1-PY0)*s; y,x=np.mgrid[0:h,0:w].astype(np.float32); x=x/s+PX0; y=y/s+PY0
    t=np.clip((y-CY0)/(CY1-CY0),0,1)[...,None]
    if gece: g=np.array([.012,.020,.055])*(1-t)+np.array([.085,.060,.085])*t
    else: g=np.array([.42,.62,.90])*(1-t)+np.array([1.05,1.0,.92])*t
    g=g.astype(np.float32); r=np.random.default_rng(7)
    # uzak dağlar, deniz ve yakın çatılar (odak dışında)
    for k,(yy,gen,yuk,rk) in enumerate(((330,70,26,(.40,.52,.68)),(352,44,16,(.26,.38,.50)))):
        tepe=yy-yuk*(np.sin((x+k*37)/gen)*.6+np.sin((x+k*11)/(gen*.43))*.4)
        m=np.clip((y-tepe)*.6,0,1)[...,None]; rk=np.array(rk,np.float32)*(.07 if gece else 1); g=g*(1-m)+rk*m
    m=np.clip((y-368)*.5,0,1)[...,None]; dz=np.array([.10,.30,.44],np.float32)*(.10 if gece else 1); g=g*(1-m)+dz*m
    for i in range(9):
        bx=CX0-6+i*21+r.uniform(-5,5); bw=r.uniform(11,19); by=r.uniform(356,384)
        m=((x>bx)&(x<bx+bw)&(y>by)).astype(np.float32)[...,None]; rk=np.array([.60,.60,.62],np.float32)*r.uniform(.72,1.12)*(.05 if gece else 1); g=g*(1-m)+rk*m
    if not gece:
        for i in range(16):
            bx,by=r.uniform(CX0-20,CX1+20),r.uniform(CY0+10,CY0+95); g+=(np.exp(-(((x-bx)/r.uniform(22,46))**2+((y-by)/r.uniform(6,13))**2))*.42)[...,None]*np.array([1,.97,.93])
    g=np.dstack([cv2.GaussianBlur(g[...,c],(0,0),(1.5 if gece else 2.6)*s) for c in range(3)])
    if gece:
        for i in range(46):
            lx,ly=r.uniform(CX0,CX1),370+abs(r.normal(0,13)); rad=r.uniform(1.6,3.6); a=r.uniform(.15,.7)
            rk=np.array([[1,.68,.34],[1,.82,.58],[.6,.8,1]][r.integers(0,3)]); d=np.hypot(x-lx,y-ly); g+=(np.clip((rad-d)*1.6,0,1)*a)[...,None]*rk
        d=np.hypot(x-895,y-205); g+=(np.clip((7-d)*1.2,0,1)*.75+np.exp(-(d/22)**2)*.10)[...,None]*np.array([.92,.95,1])
    # camdaki hafif çapraz yansıma
    if not gece: g+=(np.clip(1-np.abs((x-CX0)+(y-CY0)*.55-88)/16,0,1)*.07+np.clip(1-np.abs((x-CX0)+(y-CY0)*.55-128)/6,0,1)*.05)[...,None]
    return g,x,y
def kasa(x,y):
    # kasa ve ortadaki kayıt: koyu antrasit, ince ışık kenarı
    orta=(CX0+CX1)/2; ic=(x>CX0)&(x<CX1)&(y>CY0)&(y<CY1)
    cam=ic&(np.abs(x-orta)>4.5)&(x>CX0+5)&(x<CX1-5)&(y>CY0+5)&(y<CY1-5)
    dis=(x>CX0-3)&(x<CX1+3)&(y>CY0-3)&(y<CY1+3)
    den=(x>CX0-10)&(x<CX1+10)&(y>CY1+2)&(y<CY1+10)
    return cam,dis&~cam,den
def kucult(a): return cv2.resize(a.astype(np.float32),(PX1-PX0,PY1-PY0),interpolation=cv2.INTER_AREA)
g0,xx,yy=pencere(False); g1,_,_=pencere(True); cam,cer,den=kasa(xx,yy)
cam_,cer_,den_=[kucult(m.astype(np.float32))[...,None] for m in (cam,cer,den)]
govde=(cer|den|cam).astype(np.float32)
golge=kucult(np.clip(cv2.GaussianBlur(np.roll(np.roll(govde,14,0),10,1),(0,0),12)-govde,0,1))[...,None]
def koy(alan,cam_rgb,cer_rgb,den_rgb,g):
    a=alan.copy(); p=a[PY0:PY1,PX0:PX1]; p=p*(1-.42*golge*g)
    p=p*(1-den_)+np.array(den_rgb)*den_; p=p*(1-cer_)+np.array(cer_rgb)*cer_; p=p*(1-cam_)+cam_rgb*cam_
    a[PY0:PY1,PX0:PX1]=p; return a.astype(np.float32)
# stor perde: hafif dokulu kumaş, üstte kaset
kum=((xx>CX0-5)&(xx<CX1+5)&(yy>CY0-9)&(yy<CY1+1)); kas=((xx>CX0-8)&(xx<CX1+8)&(yy>CY0-13)&(yy<CY0-2))
rn=np.random.default_rng(5); dok=1+.05*cv2.GaussianBlur(rn.normal(0,1,xx.shape).astype(np.float32),(0,0),sigmaX=10,sigmaY=.8)*4+.02*np.sin(yy*2.1)
kum_,kas_=[kucult(m.astype(np.float32))[...,None] for m in (kum,kas)]; dok_=kucult(dok)[...,None]
def perde(alan,kum_rgb,kas_rgb,g=1):
    a=alan.copy(); p=a[PY0:PY1,PX0:PX1]; p=p*(1-kum_)+kum_rgb*dok_*kum_; p=p*(1-kas_)+np.array(kas_rgb)*kas_
    a[PY0:PY1,PX0:PX1]=p; return a.astype(np.float32)
def kaset(alan,rgb):
    a=alan.copy(); p=a[PY0:PY1,PX0:PX1]; a[PY0:PY1,PX0:PX1]=p*(1-kas_)+np.array(rgb)*kas_; return a.astype(np.float32)
lin0=lin.copy()

# 1) Güneş lekelerini söndür: yerel ortancaya indir
L=lin.mean(2); med=cv2.medianBlur((np.clip(L,0,1)*255).astype(np.uint8),91).astype(np.float32)/255
gunes=np.clip(poly([(360,590),(470,500),(520,505),(520,540),(440,625),(400,625)],10)+poly([(585,480),(735,480),(745,535),(585,535)],8),0,1)
leke=((gunes>.3)&(L>med*1.18+.004)&((X>535)|(im[...,0]>im[...,2]*1.02))).astype(np.uint8); leke=cv2.dilate(leke,np.ones((7,7),np.uint8))
# koltukta yalnız mavi, yerde yalnız parke pikselleriyle doldur
mavi=(im[...,2]>im[...,0]*1.5)&(L>.02)&(L<.16); ust=X>535
gecer=((np.where(ust,mavi,(im[...,0]>im[...,2])&(L>.12)))&(leke==0)).astype(np.float32)
top_=np.dstack([yum(im[...,c]*gecer,13) for c in range(3)]); dolu=top_/np.maximum(yum(gecer,13),1e-3)[...,None]
kirik=im/np.maximum(np.dstack([yum(im[...,c],5) for c in range(3)]),.02); dolu=dolu*np.clip(kirik,.9,1.1)
ya=yum(leke.astype(np.float32),1.6)[...,None]; im2=im*(1-ya)+dolu*ya
R=np.where(im2<=.04045,im2/12.92,((im2+.055)/1.055)**2.4)
# pencere: gece karanlık
pen=np.clip(poly([(566,215),(735,205),(735,420),(566,415)],5),0,1)
tav=poly([(220,0),(1187,0),(1187,45),(965,125),(740,140),(650,175)],8)
R=R*(1-.75*pen[...,None])*(1-.25*tav[...,None])
duvar=R
yans=lambda c: kucult(np.zeros_like(xx))[...,None]+np.array(c,np.float32)
R_acik=kaset(koy(duvar,yans([.018,.020,.024]),[.035,.038,.043],[.55,.55,.54],1),[.30,.30,.31])
R_kapali=perde(koy(duvar,yans([.018,.020,.024]),[.035,.038,.043],[.55,.55,.54],1),np.array([.60,.57,.52]),[.30,.30,.31])
def isi(px,py,r,g=1.0,ax=1,ay=1): return g/(1+(((X-px)*ax)**2+((Y-py)*ay)**2)/r**2)
def srgb(x): x=np.clip(x,0,None); return np.where(x<=.0031308,12.92*x,1.055*np.minimum(x,4)**(1/2.4)-.055)
def film(x): return 1-np.exp(-x*1.25)
sic=np.array([1,.70,.43],np.float32); not_=np.array([1,.80,.60],np.float32)
# 2) Gece ortamı: soğuk, düşük
def ortam(R,acik):
    o=R*np.array([.030,.046,.085],np.float32)*(1+1.6*isi(640,330,260))[...,None]
    o+=pen[...,None]*np.array([.010,.020,.045],np.float32)
    if acik: o[PY0:PY1,PX0:PX1]+=np.dstack([kucult(g1[...,c]*cam) for c in range(3)])*.9
    return o
# 3) Lambader
abaj=poly([(1015,322),(1080,313),(1131,314),(1132,360),(1080,364),(1017,368)],1.2)
asg=np.exp(-np.maximum(Y-355,0)/340)*np.clip((Y-350)/16,0,1)*np.exp(-((X-1073)/(120+.75*np.maximum(Y-360,0)))**2)
yuk=np.exp(-np.maximum(322-Y,0)/210)*np.clip((330-Y)/14,0,1)*np.exp(-((X-1073)/(70+.55*np.maximum(322-Y,0)))**2)
def lambali(R):
    return R*sic*(1.9*asg+1.9*yuk+.42*isi(1073,345,130)+.05*isi(1000,420,380))[...,None]+lamek
lamek=abaj[...,None]*np.array([1.35,.78,.36],np.float32)*(.62+.38*np.exp(-((X-1073)/42)**2)*np.exp(-((Y-342)/22)**2))[...,None]
kase=poly([(1050,585),(1090,570),(1150,585),(1157,645),(1100,652),(1048,625)],2)
lamek=lamek+(kase*(L>.10)*1.0)[...,None]*sic*.55
# 4) Tavan spotları + avize + halka
sp=np.zeros((H,W),np.float32)
for x0,y0,g in((580,103,.8),(748,93,1.15),(931,83,1.15)):
    d=np.maximum(Y-y0-22,0); gen=26+.36*d
    sp+=g*np.exp(-((X-x0)/gen)**2)*np.clip(d/40,0,1)*np.exp(-d/230)*1.25
def spotlu(R):
    return R*not_*(sp*.8+.035*isi(760,430,300)+.42*isi(568,262,80)+.55*isi(194,95,150,1,1,.8)+.03*isi(400,560,260))[...,None]+par[...,None]*not_
par=np.zeros((H,W),np.float32)
for x,y,r in((573,103,5),(587,103,5),(741,93,5),(756,93,5),(923,83,5),(939,82,5),(530,247,5),(528,280,5),(591,239,5),(600,252,4),(592,273,5),(514,262,4),(587,287,4)):
    par+=1.6*np.exp(-(((X-x)**2+(Y-y)**2)/r**2))+.10*np.exp(-(((X-x)**2+(Y-y)**2)/(r*7)**2))
halka=np.abs(np.hypot((X-194)/16,(Y-78)/17)-1)<.22; par+=yum(halka,1)*1.6+yum(halka,14)*.6
# 5) Renkli LED şeritleri: üç bölge, yalnız şiddet (rengi ve parlaklığı CSS verir)
def cizgi_uz(p,q):
    p,q=np.array(p,np.float32),np.array(q,np.float32); v=q-p; n=np.hypot(*v); u=v/n
    boy=(X-p[0])*u[0]+(Y-p[1])*u[1]; dik=(X-p[0])*u[1]-(Y-p[1])*u[0]   # dik>0: çizginin üstü
    bc=np.clip(boy,0,n); uz=np.hypot(X-(p[0]+u[0]*bc),Y-(p[1]+u[1]*bc))  # parçaya uzaklık: uçlarda ışık yumuşak biter
    ust=np.clip(dik/5+.5,0,1); ust=ust*ust*(3-2*ust); return np.exp(-(uz/1.7)**2),uz,ust
y0=np.clip(R_kapali.mean(2)*2.2,0,1)
koltuk=np.exp(-np.maximum(440-Y,0)/95)*np.clip((452-Y)/10,0,1)*np.clip((X-545)/50,0,1)*np.clip((985-X)/50,0,1)*y0*(1-pen*.4)
koltuk+=.40*np.exp(-np.maximum(Y-600,0)/34)*np.clip((Y-597)/6,0,1)*np.clip((X-510)/60,0,1)*np.clip((1085-X)/60,0,1)*np.clip(R.mean(2)*4,0,1)
bt,dt,ut=cizgi_uz((224,1),(649,173)); bt2,dt2,ut2=cizgi_uz((741,139),(966,126)); tt=np.clip(im.mean(2)*1.5,0,1)
tavan=np.exp(-dt/62)*ut*.8*tt+np.exp(-dt/11)*(1-ut)*.35+bt
tavan=np.maximum(tavan,np.exp(-dt2/58)*ut2*.8*tt+np.exp(-dt2/60)*(1-ut2)*.38*y0*np.clip((X-738)/5,0,1)+bt2)
bp,dp,up=cizgi_uz((968,125),(1187,45)); kd=np.clip(R.mean(2)*3.4,0,1)
perdel=np.exp(-dp/135)*(1-up)*kd*np.clip((X-960)/12,0,1)+np.exp(-dp/26)*up*.7*tt+bp*.9
if __name__=='__main__':
    from PIL import ImageFilter
    B=(1600,round(1600*H/W)); k=1600/W; YK=[round(v*k) for v in (PX0,PY0,PX1,PY1)]
    def buyut(a):
        i=Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).resize(B,Image.LANCZOS); return i.filter(ImageFilter.UnsharpMask(1.4,70,2))
    def kay(acik,kapali,n):
        if acik is not None: buyut(acik).save(A+n+'.jpg',quality=90,subsampling=0)
        if kapali is not None: buyut(kapali).crop(YK).save(A+n+'-perde.png')
    ort_a=ortam(R_acik,True); ort_k=ortam(R_kapali,False)
    o,ok=srgb(film(ort_a)),srgb(film(ort_k))
    fark=lambda R,ort,f,o: srgb(film(ort+f(R)))-o
    la,lk=fark(R_acik,ort_a,lambali,o),fark(R_kapali,ort_k,lambali,ok); sa,sk=fark(R_acik,ort_a,spotlu,o),fark(R_kapali,ort_k,spotlu,ok)
    kay(o,ok,'gece'); kay(la,lk,'gece-lamba'); kay(sa,sk,'gece-spot')
    # gündüz: camdan manzara, perde inince kumaş arkadan aydınlanır
    man=np.dstack([kucult(g0[...,c]) for c in range(3)])
    ga=kaset(koy(lin0,man,[.050,.054,.060],[.80,.80,.79],1),[.42,.42,.43]); isikli=1+.35*np.exp(-((np.mgrid[PY0:PY1,PX0:PX1][0]-330)/110.)**2)[...,None]
    gk=perde(koy(lin0,man,[.050,.054,.060],[.80,.80,.79],1),np.array([.74,.71,.65])*isikli,[.42,.42,.43])
    kay(np.clip(srgb(ga),0,1),np.clip(srgb(gk),0,1),'salon-mavi')
    for ad,m in (('koltuk',koltuk),('tavan',tavan),('perde',perdel)):
        al=(np.clip(m*1.2,0,1)**.8*255).astype(np.uint8); Image.fromarray(np.dstack([al*0+255]*3+[al])).resize((1000,round(1000*H/W))).save(A+f'led-{ad}.webp',quality=70,alpha_quality=82)
    al=lambda m:(np.clip(m*1.2,0,1)**.8)[...,None]
    led=lambda renk,g: (al(koltuk)*g[0]+al(tavan)*g[1]+al(perdel)*g[2])*np.array(renk)
    print('perde kutusu %:',[round(v,3) for v in (PX0/W*100,PY0/H*100,(PX1-PX0)/W*100,(PY1-PY0)/H*100)],'kumaş:',[round((v-PY0)/(PY1-PY0)*100,2) for v in (CY0-13,CY0-2,CY1+1)],[round((v-PX0)/(PX1-PX0)*100,2) for v in (CX0-5,CX1+5)])
    ak=ok+lk+sk*.75+led((.36,.80,.42),(.29,.42,0)); buyut(ak).save(A+'salon-aksam.jpg',quality=90,subsampling=0)
    if len(sys.argv)>1:
        fi=ok+lk*.2+led((.30,.52,1),(.9,.9,.9)); gz=o+la*0+led((1,.55,.2),(.0,.0,.0)); sb=np.clip(srgb(ga),0,1)
        S=np.vstack([np.hstack([sb,ak]),np.hstack([fi,gz])]); Image.fromarray((np.clip(S,0,1)*255).astype(np.uint8)).resize((1780,1184)).save(sys.argv[1])
    def bul(n,c,r,ac):
        i=Image.open(A+n+'.jpg').convert('RGB'); i.thumbnail((640,640)); i=i.filter(ImageFilter.GaussianBlur(r)); a=np.asarray(i).astype(float); a=a*(1-ac)+255*ac; Image.fromarray(a.clip(0,255).astype(np.uint8)).save(A+c+'.jpg',quality=88)
    bul('salon-perde','zemin-acik',13,.30); bul('mutfak-panel','zemin-mutfak',13,.25)
