import cv2,numpy as np,os,glob
from PIL import Image,ImageDraw,ImageFont
TXT='Build with XPRS Network'; S=8
F=ImageFont.truetype('label.ttf',140); l,t,r,b=F.getbbox(TXT); cap=F.getbbox('B'); P=40
T=Image.new('L',(r-l+2*P,cap[3]-cap[1]+2*P+30)); ImageDraw.Draw(T).text((P-l,P-cap[1]),TXT,255,font=F); T=np.array(T)
w=r-l; h=cap[3]-cap[1]; c=np.array([981.,764.]); L=246; ux=np.array([.952,-.306])*L/2; dl=np.array([4.7,6.2]); dr=np.array([4.2,5.3])
src=np.float32([[P,P],[P+w,P],[P+w,P+h],[P,P+h]]); dst=np.float32([c-ux-dl,c+ux-dr,c+ux+dr,c-ux+dl])
X0,Y0,X1,Y1=800,680,1170,850; A=np.array([[1,0,-X0],[0,1,-Y0],[0,0,1.]]); SS=np.diag([4,4,1.])
M=cv2.warpPerspective(T,SS@A@cv2.getPerspectiveTransform(src,dst),((X1-X0)*4,(Y1-Y0)*4),flags=cv2.INTER_AREA)
M=cv2.resize(M,(X1-X0,Y1-Y0),interpolation=cv2.INTER_AREA).astype(np.float32)/255; M=cv2.GaussianBlur(M,(0,0),.55)
f1=cv2.imread('g/001.png')[Y0:Y1,X0:X1]; K=cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(11,11))
cl=cv2.morphologyEx(f1,cv2.MORPH_CLOSE,K); inside=cv2.erode((cl[...,1]>205).astype(np.uint8),cv2.getStructuringElement(cv2.MORPH_ELLIPSE,(15,15)))
old=((cl[...,1].astype(int)-f1[...,1])>14).astype(np.uint8)&inside; old=cv2.GaussianBlur(cv2.dilate(old,np.ones((5,5),np.uint8)).astype(np.float32),(0,0),1)[...,None]
fade={29:.8,30:.55,31:.32,32:.14}; os.makedirs('g2',exist_ok=True); ink=np.array([92,46,10],np.float32)
for i in range(1,122):
    im=cv2.imread(f'g/{i:03d}.png')
    if i<=33:
        q=im[Y0:Y1,X0:X1].astype(np.float32); clean=cv2.GaussianBlur(cv2.morphologyEx(im[Y0:Y1,X0:X1],cv2.MORPH_CLOSE,K),(0,0),1.2).astype(np.float32)
        q=q*(1-old)+clean*old
        vis=np.clip((clean[...,1]-150)/50,0,1)*np.clip((clean[...,1]-clean[...,2]-26)/18,0,1); a=(M*vis*.92*fade.get(i,1. if i<29 else 0.))[...,None]; q=q*(1-a)+ink*a
        im[Y0:Y1,X0:X1]=np.clip(q,0,255)
    cv2.imwrite(f'g2/{i:03d}.png',im,[cv2.IMWRITE_PNG_COMPRESSION,1])
