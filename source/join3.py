# adds scene three to j/ (218 frames): tunnel light opens, clears onto the line, box light fills, clears to a soft dark backdrop
import math,glob
from PIL import Image,ImageChops,ImageFilter,ImageEnhance
O='j'; W,H=1916,1080; n=218
S=lambda i:Image.open(f's4/{min(145,max(1,i)):03d}.png').convert('RGB')
def save(im):
    global n; n+=1; im.save(f'{O}/{n:03d}.png',compress_level=1)
def field(fn):
    w,h=192,108; m=Image.new('L',(w,h)); p=m.load()
    for y in range(h):
        for x in range(w):
            v=min(1,max(0,fn((x-w/2)/(w/2),(y-h/2)/(h/2)))); p[x,y]=int(255*v*v*(3-2*v))
    return m.resize((W,H),Image.BICUBIC)
def lit(im,m,c,ex,amt=1):
    L=Image.merge('RGB',[m.point([int(c[q]*(v/255)**ex[q]*amt) for v in range(256)]) for q in range(3)]); return ImageChops.screen(im,L)
BLUE=(178,222,246); AMB=(255,205,128); eb=(3.2,2,1.15); ea=(1.1,1.9,3.2)
# light at the end of the tunnel swells over its last 12 frames
for k in range(12):
    t=(k+1)/12; i=207+k; r=.04+1.55*t**2.2
    im=Image.open(f'{O}/{i:03d}.png').convert('RGB')
    im=lit(im,field(lambda x,y:(r-math.hypot(x,y*.62))/(.10+.55*t)+.35*t),BLUE,eb); im.save(f'{O}/{i:03d}.png',compress_level=1)
save(Image.new('RGB',(W,H),BLUE))
for k in range(10):
    t=(k+1)/11; r=t*2-.25
    save(lit(S(1+k//2),field(lambda x,y:(math.hypot(x,(y+.1)*.8)-r+.75)/1.25),BLUE,eb,1-t*.35))
for i in range(6,121): save(S(i))
for i in range(121,146):      # box light grows from the glow at the bottom
    t=(i-120)/25; r=2.6*t**1.5
    save(lit(S(i),field(lambda x,y:(r-math.hypot(x*.7,(y-1)*.8))/(.25+.9*t)+t*t*.6),AMB,ea,min(1,.45+t*.7)))
amber=Image.new('RGB',(W,H),AMB)
amber=Image.new('RGB',(W,H),(255,226,158))
lastb=Image.open(f'{O}/{n:03d}.png').convert('RGB')
for q in (.45,.8,1,1): save(Image.blend(lastb,amber,q))
back=S(1).resize((192,108)).filter(ImageFilter.GaussianBlur(9)).resize((W,H),Image.BICUBIC); back=ImageEnhance.Brightness(ImageEnhance.Color(back).enhance(1.7)).enhance(.5)
for k in range(14):
    t=(k+1)/14; r=t*2.3-.3
    save(lit(back,field(lambda x,y:(math.hypot(x,y*.8)-r+.8)/1.3 if t<1 else 0),(255,226,158),ea,1-t*.5))
print(n)
