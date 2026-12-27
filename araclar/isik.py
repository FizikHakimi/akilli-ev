# Gündüz çekilmiş salon fotoğrafından gece katmanları üretir (toplanarak birleşir).
import numpy as np, cv2
from PIL import Image
A='src/assets/'
im=np.asarray(Image.open('araclar/salon-mavi.jpg').convert('RGB')).astype(np.float32)/255
H,W=im.shape[:2]; Y,X=np.mgrid[0:H,0:W].astype(np.float32)
lin=np.where(im<=.04045,im/12.92,((im+.055)/1.055)**2.4)
def yum(m,s): return cv2.GaussianBlur(m.astype(np.float32),(0,0),s)
def poly(p,s=6): m=np.zeros((H,W),np.float32); cv2.fillPoly(m,[np.array(p,np.int32)],1); return yum(m,s)
# 1) Güneş lekelerini söndür: yerel ortancaya indir
L=lin.mean(2); med=cv2.medianBlur((np.clip(L,0,1)*255).astype(np.uint8),91).astype(np.float32)/255
gunes=np.clip(poly([(360,590),(470,500),(520,505),(520,540),(440,625),(400,625)],10)+poly([(585,480),(735,480),(745,535),(585,535)],8),0,1)
leke=((gunes>.3)&(L>med*1.18+.004)).astype(np.uint8); leke=cv2.dilate(leke,np.ones((7,7),np.uint8))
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
def isi(px,py,r,g=1.0,ax=1,ay=1): return g/(1+(((X-px)*ax)**2+((Y-py)*ay)**2)/r**2)
def srgb(x): x=np.clip(x,0,None); return np.where(x<=.0031308,12.92*x,1.055*np.minimum(x,4)**(1/2.4)-.055)
def film(x): return 1-np.exp(-x*1.25)
sic=np.array([1,.70,.43],np.float32); not_=np.array([1,.80,.60],np.float32)
# 2) Gece ortamı: soğuk, düşük
ort=R*np.array([.030,.046,.085],np.float32)*(1+1.6*isi(640,330,260))[...,None]
ort+=pen[...,None]*np.array([.010,.020,.045],np.float32)
# 3) Lambader
abaj=poly([(1015,322),(1080,313),(1131,314),(1132,360),(1080,364),(1017,368)],1.2)
asg=np.exp(-np.maximum(Y-355,0)/340)*np.clip((Y-350)/16,0,1)*np.exp(-((X-1073)/(120+.75*np.maximum(Y-360,0)))**2)
yuk=np.exp(-np.maximum(322-Y,0)/210)*np.clip((330-Y)/14,0,1)*np.exp(-((X-1073)/(70+.55*np.maximum(322-Y,0)))**2)
lam=R*sic*(1.9*asg+1.9*yuk+.42*isi(1073,345,130)+.05*isi(1000,420,380))[...,None]
lam+=abaj[...,None]*np.array([1.35,.78,.36],np.float32)*(.62+.38*np.exp(-((X-1073)/42)**2)*np.exp(-((Y-342)/22)**2))[...,None]
kase=poly([(1050,585),(1090,570),(1150,585),(1157,645),(1100,652),(1048,625)],2)
lam+=(kase*(L>.10)*1.0)[...,None]*sic*.55
# 4) Tavan spotları + avize + halka
sp=np.zeros((H,W),np.float32)
for x0,y0,g in((580,103,.8),(748,93,1.15),(931,83,1.15)):
    d=np.maximum(Y-y0-22,0); gen=26+.36*d
    sp+=g*np.exp(-((X-x0)/gen)**2)*np.clip(d/40,0,1)*np.exp(-d/230)*1.25
spo=R*not_*(sp*.8+.035*isi(760,430,300)+.42*isi(568,262,80)+.55*isi(194,95,150,1,1,.8)+.03*isi(400,560,260))[...,None]
par=np.zeros((H,W),np.float32)
for x,y,r in((573,103,5),(587,103,5),(741,93,5),(756,93,5),(923,83,5),(939,82,5),(530,247,5),(528,280,5),(591,239,5),(600,252,4),(592,273,5),(514,262,4),(587,287,4)):
    par+=1.6*np.exp(-(((X-x)**2+(Y-y)**2)/r**2))+.10*np.exp(-(((X-x)**2+(Y-y)**2)/(r*7)**2))
halka=np.abs(np.hypot((X-194)/16,(Y-78)/17)-1)<.22; par+=yum(halka,1)*1.6+yum(halka,14)*.6
spo+=par[...,None]*not_
# 5) Koltuk arkası renkli şerit: yalnız şiddet (rengi CSS verir)
ser=np.exp(-np.maximum(440-Y,0)/95)*np.clip((452-Y)/10,0,1)*np.clip((X-545)/50,0,1)*np.clip((985-X)/50,0,1)*np.clip(R.mean(2)*2.2,0,1)*(1-pen*.4)
ser+=.40*np.exp(-np.maximum(Y-600,0)/34)*np.clip((Y-597)/6,0,1)*np.clip((X-510)/60,0,1)*np.clip((1085-X)/60,0,1)*np.clip(R.mean(2)*4,0,1)
if __name__=='__main__':
    from PIL import ImageFilter
    o=srgb(film(ort)); l=srgb(film(ort+lam))-o; s=srgb(film(ort+spo))-o
    B=(1600,round(1600*H/W))
    def kay(a,n,q=90,kes=True):
        i=Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8)).resize(B,Image.LANCZOS)
        if kes: i=i.filter(ImageFilter.UnsharpMask(1.4,70,2))
        i.save(A+n+'.jpg',quality=q,subsampling=0)
    kay(o,'gece'); kay(l,'gece-lamba'); kay(s,'gece-spot'); kay(im,'salon-mavi')
    al=(np.clip(ser*1.25,0,1)**.8*255).astype(np.uint8); Image.fromarray(np.dstack([al*0+255]*3+[al])).resize((1000,round(1000*H/W))).save(A+'gece-serit.webp',quality=70,alpha_quality=80)
    ak=o+l+s*.75+(al/255.)[...,None]*np.array((.36,.80,.42))*.26
    kay(ak,'salon-aksam')
    def bul(n,c,r,ac): 
        i=Image.open(A+n+'.jpg').convert('RGB'); i.thumbnail((640,640)); i=i.filter(ImageFilter.GaussianBlur(r)); a=np.asarray(i).astype(float); a=a*(1-ac)+255*ac if ac>0 else a*(1+ac); Image.fromarray(a.clip(0,255).astype(np.uint8)).save(A+c+'.jpg',quality=88)
    bul('salon-perde','zemin-acik',13,.30); bul('mutfak-panel','zemin-mutfak',13,.25)
