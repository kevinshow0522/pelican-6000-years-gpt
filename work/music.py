import numpy as np
from scipy.signal import butter,sosfilt,oaconvolve
from scipy.io.wavfile import write
from functools import lru_cache
sr=48000
starts=[0]+[round(14.4+j*9.6,2) for j in range(28)]+[288,299.4]
rng=np.random.default_rng(422)
N=round(299.4*sr)
mix=np.zeros((N,2),np.float32)
tau=np.pi*2
s=np.sin
def add(start,z,vol=1,pan=0):
 p=round(sr*start)
 if p>=N:return
 n=min(len(z),N-p)
 z=z[:n].astype('f')*vol
 mix[p:p+n,0]+=z*np.sqrt(1-pan)
 mix[p:p+n,1]+=z*np.sqrt(1+pan)
def clock(d):return np.arange(round(d*sr))/sr
def filt(z,fr,k='lowpass'):return sosfilt(butter(2,fr,fs=sr,btype=k,output='sos'),z)
def noise(t,lo,hi):return filt(rng.normal(size=len(t)),[lo,hi],'bandpass')
def edge(t,a,r):return np.minimum(1,t/a)*np.minimum(1,(t[-1]-t)/r)
@lru_cache(550)
def voice(note,d,inst):
 f=293.66477*2**(note/12)
 t=clock(d+.12)
 p=t*f*tau
 env=edge(t,.006,.13)
 if inst in ('flute','reed','wind','theremin','organ'):
  p+=.32*s(t*33)*np.minimum(t*3,1)+.32*np.exp(-39*t)
  z=s(p)+.16*s(2*p)+.045*s(3*p)
  if inst=='reed':z+=.33*s(2*p)+.28*s(3*p)+.2*s(4*p)+.085*s(5*p)
  if inst=='wind':z+=.16*noise(t,550,3300)*(.4+np.exp(-10*t))
  if inst=='theremin':z=s(p+.7*s(31*t)+8*np.exp(-24*t))
  if inst=='organ':z+=.23*s(p/2)+.26*s(3*p)+.14*s(4*p)
  env=edge(t,.046,.13)*(.82+.08*s(t*29))*np.exp(-.63*t)
 elif inst in ('strings','choir'):
  env=edge(t,.26,.28)*(.85+.07*s(t*27))
  z=sum((s(j*p*1.0021+.42*s(34*t))+s(j*p*.997+.3*s(35*t)))*.44/j**1.22 for j in range(1,6 if inst=='strings' else 4))
 elif inst=='chip':
  z=sum(s(j*p)/j for j in (1,3,5,7,9) if j*f<12900)
  env=edge(t,.002,.103)*np.round(12*np.exp(-2*t))/12
 elif inst=='celesta' or inst=='chime':
  z=s(p+1.4*np.exp(-9*t)*s(3.011*p))+.24*s(2.007*p)*np.exp(-5*t)+.19*s(4.11*p)*np.exp(-9*t)
  if inst=='chime':z+=.25*s(2.76*p)*np.exp(-4*t)
  env*=np.exp(-2.6*t)
 elif inst=='bass':
  z=s(p)+.38*s(2*p)*np.exp(-3*t)+.11*s(3*p)+.07*s(5*p)*np.exp(-5*t)
  env*=np.exp(-2.9*t)
 elif inst in ('piano','rag','keys'):
  dt={'piano':1.0016,'rag':1.006,'keys':1.0005}[inst]
  z=.48*s(p)+.52*s(p*dt)+.37*s(2.0004*p)*np.exp(-1.42*t)+.18*s(p*3.001)*np.exp(-2*t)+.13*s(p*4.003)*np.exp(-5*t)
  if inst=='keys':z=s(p+.91*np.exp(-4.1*t)*s(p))+.13*s(3.001*p)
  env*=np.exp(-2.3*t)
 else:
  bright={'lute':.76,'harp':.54,'qin':.61,'sitar':.87,'koto':.82,'pluck':.68}.get(inst,.76)
  if inst in ('qin','koto','sitar'):p+=.21*s(t*29)+.87*np.exp(-21*t)
  z=sum(s(p*j*(1+.000105*j*j))*bright**(j-1)/j**.41*np.exp(-t*j*1.65) for j in range(1,9) if j*f<15000)
  z+=noise(t,800,5700)*np.exp(-88*t)*.24
  env*=np.exp(-1.56*t)
 return (z*env).astype('f')
def play(tm,n,d,inst,vol=.18,pan=0):add(tm,voice(n,d,inst),vol,pan)
def hit(tm,what,vol=.12,pan=0):
 t=clock(.53)
 if what=='drum':z=(s(62*t*tau-4.3*np.exp(-62*t))+.17*rng.normal(size=len(t))*np.exp(-74*t))*np.exp(-12*t)
 if what=='wood':z=(s(1192*t*tau)+.42*s(830*t*tau)+.47*noise(t,1500,5500))*np.exp(-55*t)
 if what=='hat':z=noise(t,4900,12200)*np.exp(-32*t)
 if what=='clap':z=(noise(t,800,6800)+.11*s(219*t*tau))*np.exp(-18*t)
 if what=='tom':z=(s(121*t*tau-7.8*np.exp(-35*t))+.17*s(197*t*tau)+.17*noise(t,260,3700))*np.exp(-9*t)
 add(tm,z*edge(t,.001,.14),vol,pan)
def bell(tm):
 for n in range(2):
  t=clock(1.4);p=2*np.pi*t*(1568 if not n else 1975.5)
  z=(.69*s(p)+.25*s(1.006*p)+.23*s(p*2.709)*np.exp(-4*t)+.09*s(p*4.24)*np.exp(-10*t))*np.exp(-4.6*t)
  add(tm+n*.132,z*edge(t,.001,.081),.107,.1+.16*n)
def whoosh(tm,d=.5,vol=.16,lo=180,hi=2380,pan=0):
 t=clock(d);add(tm,noise(t,lo,hi)*s(t*np.pi/d)**2,vol,pan)
def slide(tm,f1,f2,d=.24,vol=.11):
 t=clock(d);add(tm,s(tau*(f1*t+.5*(f2-f1)*t*t/d))*edge(t,.023,.055)*np.exp(-1.8*t),vol,.19)
def splash(tm):
 whoosh(tm,.96,.17,50,6800)
 for j in range(13):
  f=rng.integers(580,1900)
  slide(tm+.06*j,f,f*1.51,.061,.035)
instruments='wind lute reed harp flute qin reed flute koto wind choir harp lute sitar piano koto wind celesta strings organ lute rag chime qin organ theremin chip keys piano celesta'.split()
scales=[[0,2,4,7,9],[0,2,3,7,10],[0,1,4,7,8],[0,2,4,7,10],[0,1,5,7,10],[0,2,5,7,9]]
A=[(0,0,1), (1,2,1),(2,3,1.5),(3.5,4,.5),(4,3,1),(5,2,1),(6,1,1.5),(7.5,2,.5),(8,1,.75),(9,0,1),(10,-1,1.4),(11.5,1,.5),(12,3,1),(13,2,1),(14,1,.5),(14.5,0,1.48)]
B=[(0,3,1.45),(1.5,4,.5),(2,3,.5),(2.5,2,.5),(3,0,1),(4,1,.67),(5,2,.67),(6,3,1),(7,2,.6),(8,4,1),(9,5,1.4),(10.5,4,.5),(11,3,.5),(11.5,2,.5),(12,3,1),(13,2,.5),(13.5,1,.5),(14,0,2)]
C=[(0,0,2.4),(2.5,3,.5),(3,4,1),(4,5,2.5),(7,4,1),(8,3,2),(10,1,.55),(11,2,.65),(12,3,1.45),(13.5,1,.5),(14,0,1.9)]
for i,start in enumerate(starts[:-1]):
 inst=instruments[i]
 scale=scales[2 if i in (2,13) else 4 if i==16 else 1 if i in (0,1,4,10,14,21,22) else 3 if i in (3,17,20,24) else 5 if i in (9,15,25) else 0]
 def nt(k):return scale[k%5]+12*(k//5)
 def bt(j):return round(start+.6*j,5)
 airy=i in (7,9,10,14,18,22,23,25,28)
 dance=i in (6,13,15,17,19,20,21,24,26,27)
 aux='harp' if i<5 else 'qin' if i in (5,7,8,9,11,15,16,23) else 'chip' if i==26 else 'lute' if i<17 else 'keys' if i in (22,24,25,27) else 'piano'
 melody=C if airy else B if i%2==0 else A
 if i==0:melody=[(0,0,1.8),(2,3,1.5),(5,2,1.2),(8,0,2.1)]+[(12+t,n,d) for t,n,d in A[:11]]
 if i==29:melody=[(0,-5,1.4)]+[(7+t,n,d) for t,n,d in A[:7]]+[(14,0,1.8)]
 for j,(beat,n,ln) in enumerate(melody):
  offset=12 if i in (5,7,9,11,16,19,23,25) or i==0 and beat<12 else 0
  if i==26 and j%4==1:offset=12
  d=round(ln*.57,2)
  if inst in ('lute','harp','sitar','qin','koto','celesta','piano','chime'):d+=.25
  play(bt(beat),nt(n)+offset,d,inst,.176 if inst not in ('strings','choir') else .24,-.09)
  if inst in ('sitar','qin','koto') and ln>1:
   for m in range(1,5):play(bt(beat+m*.16),nt(n)+offset,.23,inst,.074,.13)
  if i in (0,8,18,28,29) and beat>= (12 if i==0 else 6 if i==29 else 0):play(bt(beat),nt(n)-12,d,'strings',.104,.21)
 for bar in range(6 if i==0 else 4):
  b=bar*4
  if i==29 and b<7:continue
  root=[0,-2,-3,-2,0,0][bar] if scale[2]==4 else [0,-2,-1,0,0,0][bar]
  chord=[nt(root)-12,nt(root+2)-12,nt(root+3)-12,nt(root+5)-12]
  if not i==26:
   for n,f in enumerate(chord[:3]):play(bt(b),f,2.28,'strings' if i!=10 else 'choir',.053 if airy else .036,[-.6,.45,.21][n])
  if i==0 and bar<3:
   hit(bt(b),'tom',.13);hit(bt(b+.5),'drum',.105);continue
  for k in range(2):play(bt(b+k*2),chord[0 if k==0 else 2]-12,.95,'bass',.158 if not airy else .115,.01)
  for k in range(8):
   if airy and k%2==1:continue
   if i%3==1 and k in (0,3,6):continue
   if i%3==0 and k in (1,5):continue
   f=chord[[0,2,1,3,2,1,3,2][k]]
   play(bt(b+.5*k)+(.046 if dance and k%2 else 0),f+12*(k in (3,6)),.46,aux,.084 if i!=26 else .059,.39 if k%2 else -.38)
   if dance and k%4==2:play(bt(b+k*.5),chord[1]+12,.28,aux,.071,-.25)
  if not airy or i in (18,28):
   for k in [0,2]:hit(bt(b+k),'drum' if i>16 else 'tom',.18 if k==0 else .122)
   for k in [1,3]:
    hit(bt(b+k),'clap' if dance else 'wood',.105 if dance else .042,-.23)
    hit(bt(b+k+.5),'hat',.072,.49)
   if dance:
    for k in range(4):hit(bt(b+k+.5),'hat',.081,.48)
  if (bar==3 or bar==1) and i not in (0,26,29):
   for n in range(3):play(bt(b+2.5+n*.47),nt([5,4,3][n])+(12 if i%2==0 else 0),.36,'celesta' if i%2 else aux,.073,.51)
 if i>0 and i<29:whoosh(start-.36,.72,.061,140,2400)
 bell(start+(7.2 if i<29 else 10.12))
 if i==0:
  whoosh(.36,1.1,.07,320,7200)
  for j in [0,1]:play(1.45+.14*j,12+7*j,.66,'chime',.142)
  splash(5.16);slide(5.32,540,1390,.33,.057);hit(6.85,'wood')
  for j in range(6):hit(6.56+j*.106,'tom',.045+j*.03)
 if i in [1,3,7,8,10,12,15,20,21]:
  for b in ([3.5,3.8,4.15] if i==1 else [4.27,4.41] if i!=12 else [6.19,6.31]):hit(start+b,'wood',.127)
  hit(start+(6.2 if i==12 else 4.32),'drum',.225)
 if i in [2,5,6,11,12,13,18,19,23]:
  for n in range(8):play(start+3.66+n*.091,nt(n),.46,'harp',.072,-.55+.14*n)
 if i==4:whoosh(start+1.4,5,.49,42,460);hit(start+3.89,'clap')
 if i==6:
  for n in range(8):whoosh(start+1.05+n*.44,.37,.113,400,5100,np.sin(n))
 if i in [9,16]:splash(start+3.22);splash(start+5.13)
 if i==14:
  z=clock(2.46);add(start+2,s(1311*z+6*s(31*z))*edge(z,.3,.5)*.035,.78,.49)
  play(start+4.6,17,.8,'chime',.141)
 if i in [11,12,17,20,21,22]:
  slide(start+4.27,1054,225,.42,.074)
 if i==20:
  for n in range(10):hit(start+3.1+n*.4,'tom',.124)
 if i==22:
  for n in range(12):hit(start+n*.6,'wood',.059)
 if i==25:
  for n in [1,6]:slide(start+n,2410,2410,.12,.041)
 if i==26:
  for n in range(3):play(start+3.95+.092*n,[12,19,24][n],.26,'chip',.121)
 if i==27 or i==29:
  for n in [0,1]:play(start+(1.72 if i==27 else .52)+n*.16,[12,19][n],1.2,'celesta',.177)
 if i==28:
  play(start+5.41,7,1.61,'chime',.133)
  for n in range(4):play(start+8.4+n*.6,[12,16,19,24][n],1.32,'celesta',.159,.16)
  for n,a in enumerate('lute harp reed koto qin piano sitar organ pluck rag chip'.split()):play(start+10.8+.3*n,nt([0,2,3,4,3,2,1,3,2,1,0][n]),.38,a,.125)
 if i==29:
  for n in range(19):hit(start+2.04+n*.121,'tom',.015+n*.006)
  whoosh(start+3.68,3.7,.41,38,860);whoosh(start+4.01,2.78,.153,400,4900)
  for n in range(14):play(start+4.27+n*.14,nt(n)-12,.58,'harp',.108)
  for n in [0,4,7,12]:play(start+7.41,n,2.78,'piano',.126)
 print(i,flush=True)
dry=mix.mean(axis=1)
for k in range(2):
 t=clock(1.65)
 ir=noise(t,135,5450)*np.exp(-4.1*t)*np.minimum(1,t*140)
 ir/=np.linalg.norm(ir)
 mix[:,k]+=.207*oaconvolve(dry,ir.astype('f'))[:N]
 mix[:,k]=filt(mix[:,k],39,'highpass')
lev=lambda a:20*np.log10(np.sqrt((a**2).mean())+1e-9)
gains=[]
for i,(t0,t1) in enumerate(zip(starts,starts[1:])):
 db=lev(mix[round(t0*sr):round(t1*sr)])
 gains.append(10**(((-20 if i==29 else -18.6 if i==0 else -17.35)-db)/20))
points=[0];vals=[gains[0]]
for i,t0 in enumerate(starts[1:-1]):
 points.extend([t0-.55,t0+.55]);vals.extend([gains[i],gains[i+1]])
mix*=np.interp(np.arange(N)/sr,points,vals).astype('f')[:,None]
mix=.893*np.tanh(mix*1.19)
mix[-sr//2:]*=np.linspace(1,0,sr//2)[:,None]
print('peak, rms',np.max(abs(mix)),lev(mix),[round(float(lev(mix[round(t0*sr):round(t1*sr)])),1) for t0,t1 in zip(starts,starts[1:])])
write('music.wav',sr,(mix*32766).astype('int16'))
