"""Builds the homepage hero time-lapse from Ben's 10 second build-up video (Heritage_Hero_No_Workers.mp4).

The source holds on eight build stages with short dissolves between them. This takes one clean still per stage and
rebuilds the clip as a time-lapse: each stage goes up piece by piece while light and clouds pass, then it settles on
the finished building. Signs of the other Heritage companies are painted out.

  pip install opencv-python-headless numpy
  python3 scripts/hero-timelapse.py source.mp4 out/     (add "preview" for a contact sheet only)

It writes out/master.mp4. Encode that for the site with:
  ffmpeg -i out/master.mp4 -c:v libx264 -preset slow -crf 28 -maxrate 3M -bufsize 6M -pix_fmt yuv420p -an \\
    -movflags +faststart public/video/hero-timelapse.mp4
  ffmpeg -i out/master.mp4 -vf "crop=1080:1080:260:0,scale=900:900" -c:v libx264 -preset slow -crf 29 \\
    -maxrate 1600k -bufsize 3200k -pix_fmt yuv420p -an -movflags +faststart public/video/hero-timelapse-phone.mp4
The first and last frames are public/images/hero-timelapse-start.webp and hdc-building-finished.webp.
"""
import cv2,numpy as np,subprocess,sys
SRC,S=sys.argv[1:3]; preview=len(sys.argv)>3
ids=[5,25,48,70,95,116,140,230]  # source frame numbers, one per build stage
cap=cv2.VideoCapture(SRC); frames=[]
while (r:=cap.read())[0]: frames.append(r[1])
im=[frames[i] for i in ids]
# paint out other companies' signs: wall signs from the building, lawn sign from the lot
def wall(a,poly,top,bot,xmin):
    """Fill a sign with the wall around it: blend each column from the wall above to the wall below."""
    m=np.zeros(a.shape[:2],np.uint8); cv2.fillPoly(m,[np.array(poly)],255)
    m=cv2.GaussianBlur(m.astype(np.float32)/255,(0,0),.7)
    xs=np.arange(min(p[0] for p in poly)-3,max(p[0] for p in poly)+4); b=a.astype(np.float32); f=b.copy()
    rows=lambda y:np.stack([b[y+k,np.maximum(xs,xmin)] for k in (-1,0,1)]).mean(0)
    t,l=cv2.GaussianBlur(rows(top)[None],(0,0),2)[0],cv2.GaussianBlur(rows(bot)[None],(0,0),2)[0]
    for y in range(top,bot+1):
        q=(y-top)/(bot-top); f[y,xs]=t*(1-q)+l*q
    f+=np.random.default_rng(1).normal(0,1.2,f.shape[:2])[...,None]
    return np.clip(b+(f-b)*m[...,None],0,255).astype(np.uint8)
def clean(a,k):
    a=wall(a,[[360,376],[416,366],[417,426],[360,426]],366,428,362)
    if k>5: a=wall(a,[[888,405],[893,399],[935,400],[935,431],[884,431]],398,433,897)
    if k==7:
        x0,y0=1240,636; h,w=720-y0,1280-x0; src=a[y0-86:634,x0:].copy()
        al=np.ones((h,w),np.float32); al[:8]*=np.linspace(0,1,8)[:,None]; al[:,:10]*=np.linspace(0,1,10)[None]
        a[y0:720,x0:]=(src*al[...,None]+a[y0:720,x0:]*(1-al[...,None])).astype(np.uint8)
    return a
for k in (5,6,7): im[k]=clean(im[k],k)
W,H=1920,1080
def up(a):
    b=cv2.resize(a,(W,H),interpolation=cv2.INTER_LANCZOS4).astype(np.float32)
    return np.clip(b+0.45*(b-cv2.GaussianBlur(b,(0,0),1.6)),0,255)
im=[up(a) for a in im]
rng=np.random.default_rng(4)
yy,xx=np.mgrid[0:H,0:W].astype(np.float32); u=xx/W; v=yy/H
def cells(cw,ch):
    g=rng.random((H//ch+2,W//cw+2)).astype(np.float32)
    off=(rng.random(W//cw+2)*ch).astype(int)
    c=(xx//cw).astype(int); r=((yy+off[c])//ch).astype(int)
    return g[np.clip(r,0,g.shape[0]-1),c]
def smooth(sc):
    g=rng.random((int(H/sc)+3,int(W/sc)+3)).astype(np.float32)
    return cv2.resize(g,(W,H),interpolation=cv2.INTER_CUBIC)
# order map per transition (0 first .. 1 last), pieces pop in like a real time lapse
bot=np.clip((0.78-v)/0.62,0,1)
O=[u*.75+.25*smooth(60),
   .55*bot+.2*u+.25*cells(26,300),
   .6*u+.15*bot+.25*cells(110,150),
   .5*bot+.25*u+.25*cells(130,120),
   .75*u+.25*cells(96,400),
   .75*u+.25*cells(96,400),
   .8*u+.2*smooth(14)]
O=[(o-o.min())/(o.max()-o.min()) for o in O]
#        start,length of each build step, seconds
T=[(.35,.75),(1.2,1.05),(2.4,.8),(3.3,.95),(4.35,.75),(5.05,.6),(5.75,1.15)]
END=8.4; FPS=30
sky=[]
for a in im:
    b,g,r=a[...,0],a[...,1],a[...,2]
    m=((b>150)&(b>=r-12)&(v<.55)&(b>g-6)).astype(np.uint8)
    n,l,st,_=cv2.connectedComponentsWithStats(m); keep=np.zeros_like(m)
    for i in range(1,n):
        if st[i,1]<60 and st[i,4]>9000: keep[l==i]=1
    sky.append(cv2.GaussianBlur(keep.astype(np.float32),(0,0),2.2))
def fbm(w,h):
    o=np.zeros((h,w),np.float32); amp=1
    for s in (300,150,75,38):
        g=rng.random((h//(s//2)+4,w//s+4)).astype(np.float32); o+=amp*cv2.resize(g,(w,h),interpolation=cv2.INTER_CUBIC); amp*=.55
    return (o-o.min())/(o.max()-o.min())
cl=fbm(W*3,H); sh=cv2.GaussianBlur(fbm(W*3,H),(0,0),40)
def ease(x): x=min(max(x,0),1); return x*x*(3-2*x)
def frame(t):
    a=im[0]; s=sky[0]
    for k,(t0,d) in enumerate(T):
        p=(t-t0)/d
        if p<=0: break
        if p>=1: a=im[k+1]; s=sky[k+1]; continue
        e=.05; m=np.clip((p*(1+2*e)-e-O[k])/e+.5,0,1)
        a=a+(im[k+1]-a)*m[...,None]; s=s+(sky[k+1]-s)*m
    live=1-ease((t-6.2)/1.5)          # weather and light settle on the finished building
    ph=2*np.pi*t/1.75
    day=1+live*(.10*np.sin(ph)-.02)
    warm=live*.07*np.sin(ph+1.9)
    out=a*day
    off=int(t*330)
    c=np.clip((cl[:,off:off+W]-.45)*2.6,0,1)*s*live*.6
    out=out+(np.array([246,243,240],np.float32)*day-out)*c[...,None]
    g=sh[:,int(t*400):int(t*400)+W]; out=out*(1-live*.55*np.clip((g-.5)*2.2,0,.6)*(1-s))[...,None]
    out=out*np.array([1-warm,1,1+warm],np.float32)
    z=1+.05*ease(t/END)
    M=np.float32([[z,0,(1-z)*W*.5],[0,z,(1-z)*H*.45]])
    return np.clip(cv2.warpAffine(out,M,(W,H),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE),0,255).astype(np.uint8)
if preview:
    ts=np.linspace(0,END,20); fr=[cv2.resize(frame(t),(480,270),interpolation=cv2.INTER_AREA) for t in ts]
    cv2.imwrite(f"{S}/preview.jpg",np.vstack([np.hstack(fr[i:i+4]) for i in range(0,20,4)]))
else:
    from concurrent.futures import ThreadPoolExecutor
    p=subprocess.Popen(f"ffmpeg -v error -y -f rawvideo -pix_fmt bgr24 -s {W}x{H} -r {FPS} -i - -c:v libx264 -preset veryfast -qp 8 -pix_fmt yuv420p {S}/master.mp4".split(),stdin=subprocess.PIPE)
    n=int(END*FPS); cv2.setNumThreads(1)
    with ThreadPoolExecutor(4) as ex:
        for i in range(0,n,8):
            for f in ex.map(lambda j:frame(j/FPS),range(i,min(n,i+8))): p.stdin.write(f.tobytes())
    p.stdin.close(); p.wait()
