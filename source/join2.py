import sys,os,glob,math
from PIL import Image,ImageChops
# take 2 (G) up to the light, take 1 (F) after it; the light clears from the centre outwards
# python3 join.py g h j 89 90 10
G,F,O=sys.argv[1:4]; CUT=int(sys.argv[4]); IN=int(sys.argv[5]); L=int(sys.argv[6])
os.makedirs(O,exist_ok=True)
for p in glob.glob(O+'/*'): os.remove(p)
n=0
def save(im):
    global n; n+=1; im.save(f'{O}/{n:03d}.png',compress_level=1)
g=lambda i:Image.open(f'{G}/{i:03d}.png').convert('RGB')
f=lambda i:Image.open(f'{F}/{i:03d}.png').convert('RGB')
W,H=g(1).size
c=g(CUT).crop((int(W*.35),int(H*.5),int(W*.55),int(H*.7))).resize((1,1),Image.BOX).getpixel((0,0))
def ring(t):
    w,h=192,108; m=Image.new('L',(w,h)); px=m.load(); r=t*2.0-.25
    for y in range(h):
        for x in range(w):
            d=math.hypot((x-w/2)/(w/2),(y-h*.45)/(h/2)*.8)
            v=min(1,max(0,(d-r+.75)/1.25)); px[x,y]=int(255*v*v*(3-2*v))
    return m.resize((W,H),Image.BICUBIC)
for i in range(1,CUT+1): save(g(i))
for z in (1.22,1.55,2.1):
    w,h=W/z,H/z; x,y=(W-w)*.45,(H-h)*.62
    save(g(CUT).crop((int(x),int(y),int(x+w),int(y+h))).resize((W,H),Image.BICUBIC))
for k in range(L):
    t=(k+1)/(L+1); m=ring(t)
    light=Image.merge('RGB',[m.point([int(c[q]*(v/255)**e*(1-t*.35)) for v in range(256)]) for q,e in enumerate((3.6,2.1,1.15))])
    save(ImageChops.screen(f(1+k//2),light))
for i in range(L//2+1,122): save(f(i))
print(n)
