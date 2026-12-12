'''Orchestral underscoring and sound design.
Needs original 299.4s rhythm/melody stem in ../work/music.wav.
All new voices and environments are generated acoustically, no sample libraries.'''
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt, oaconvolve, iirpeak, lfilter
from scipy.io.wavfile import read,write
from functools import lru_cache
import os, math
os.chdir(Path(__file__).resolve().parent)
sr,old=read('../work/music.wav'); old=old.astype('f')/32768
N=len(old)
assert sr==48000 and N==14371200
music=np.zeros((N,2),'f'); sfx=np.zeros_like(music)
B=.6
st=[0]+[round(14.4+j*9.6,2) for j in range(28)]+[288,299.4]
R=np.random.default_rng(234512)
u=R.uniform
pi=np.pi; T=pi*2
s=np.sin; exp=np.exp
hz=lambda n:293.66477*2**(n/12)
def filt(x,cut,mode='lowpass',degree=2):
 return sosfilt(butter(degree,cut,mode,fs=sr,output='sos'),x,axis=0).astype('f')
def rms(z): return np.sqrt(np.mean(z*z)+1e-14)
def db(z):return np.round(20*np.log10(rms(z)),2)
def norm(z):return z/(rms(z)+1e-10)
def time(d):return np.arange(round(d*sr),dtype='f')/sr
def noise(t,lo,hi):
 return norm(filt(R.standard_normal(len(t),dtype='f'),[lo,hi],'bandpass'))
def edge(t,a=.01,b=.04):
 return np.minimum(1,np.maximum(0,t/a))*np.minimum(1,np.maximum(0,(t[-1]-t)/b))
def put(tm,z,vol,pan=0,track=music):
 a=int(round(tm*sr)); l=min(N-a,len(z))
 if a>=N or a<0 or l<2:return
 y=z[:l]*vol
 if np.ndim(pan):pan=pan[:l]
 track[a:a+l,0]+=y*np.sqrt(1-pan)
 track[a:a+l,1]+=y*np.sqrt(1+pan)
def fx(tm,z,vol,pan=0):put(tm,z,vol,pan,sfx)
def gentle(t,a,b):
 return .5-.5*np.cos(pi*np.clip((t-a)/(b-a),0,1))
def smooth(t,scale=1):
 length=t[-1]+1/sr
 return np.interp(t,np.linspace(0,length,int(length/scale+2)),R.standard_normal(int(length/scale+2))).astype('f')

# Seated string sections, with body resonances, independent bow transients and pitch vibrato.
# Broad ensemble sound through the different delays and amplitudes of each stand.
@lru_cache(600)
def bow(note,duration,kind,seed):
 f=hz(note);t=time(duration);L=t[-1]
 vibr=.15*(f/220)**.64
 if kind=='horn':
  phase=f*T*t-.63*exp(-18*t)+vibr*s(t*27)*gentle(t,.18,.61)
  wind=.61+.38*gentle(t,0,L*.6)-.24*gentle(t,L*.68,L)
  w=np.tanh(1.1*(s(phase)+.56*s(phase*2+.47)+.237*s(phase*3+.51)+.12*s(phase*4+1)))+.13*wind*s(phase*5)
  return norm(w)*wind*edge(t,.16,.25)
 if kind=='bass':
  p=f*T*t-.75*exp(-24*t)
  return (s(p)+.26*s(2*p)+.175*s(3*p)+.09*s(4*p))*edge(t,.099,.23)*(.86+.14*s(4*t))
 shorts=kind=='spic'
 nf=2 if shorts else 3
 sound=0
 for j in range(nf):
  # Variable pitch and increasing vibrato
  p=f*T*t*(1+.0018*(j-1)+u(-.0016,.0016))+u(0,T)
  p+=vibr*s(t*u(29,38)+u(0,T))*gentle(t,.07,.4)
  p+=.18*s(t*3.+u(0,T))
  p-=.6*exp(-t*27)
  # Anti-buzzing bowed wave, softened with body resonators
  y=(np.mod(p,T)-pi)/pi
  sound+=y*edge(t,u(.02,.058),.05)
 base=filt(sound,2800 if not shorts else 2400)
 for peak,vol in ((290,.3),(485,.32),(740,.26),(1050,.19),(1710,.10)):
  a,b=iirpeak(peak,3.6,fs=sr)
  base+=vol*lfilter(a,b,sound)
 base=norm(filt(base,[75,4100],'bandpass'))
 base+=.035*noise(t,1050,5800)
 if shorts:
  return base*exp(-9*t)*edge(t,.026,.04)*1.38
 else:
  return base*edge(t,min(.27,L*.25),min(.43,L*.31))*(.68+.32*gentle(t,0,L*.64))
def part(tm,n,d,kind,vol,pan):
 put(tm+u(0,.016),bow(n,d,kind,int(0 if pan<0 else 1)),vol,pan)
@lru_cache(128)
def mallet(n):
 t=time(2.3);p=t*T*hz(n)
 z=sum(w*s(r*p+u(0,T))*exp(-t*(1.82+.45*r)) for r,w in ((1,.85),(1.002,.31),(2.003,.14),(2.71,.081),(5.21,.026)))
 return z*edge(t,.004,.18)
def shimmer(tm,ns,vol,skew=.087,pan=-.43):
 for j,n in enumerate(ns):put(tm+skew*j,mallet(n),vol*u(.82,1.04),pan*(1-2*j/len(ns)))
def deep(tm,v,f=55,pan=0):
 t=time(1.87)
 w=T*f*t-3.5*exp(-t*38)-.24*exp(-t*174)
 y=sum(amp*s(w*k)*exp(-t*k*3.4) for k,amp in ((1,1),(1.51,.5),(2.16,.39),(2.75,.174),(3.93,.083)))
 y+=.4*noise(t,130,1950)*exp(-t*72)+.18*noise(t,64,435)*exp(-t*12)
 put(tm,y*edge(t,.002,.26),v,pan)
def cymbal(tm,vol,reverse=False):
 for k,pan in enumerate([-.58,.58]):
  t=time(2.52)
  z=noise(t,3800,12800)*.64+.36*noise(t,1350,4200)
  for f in [4133,5781,6103,7825,8453]:
   z+=.074*s(t*T*(f+u(-8,8))+.32*s(27*t))
  z=z*edge(t,.009,.36)*exp(-2.1*t)
  put(tm-t[-1] if reverse else tm,z[::-1] if reverse else z,vol,pan)
def swell(tm,vo,short=False):
 if short:
  t=time(.85);dd=.52
 else:
  t=time(2.6);dd=1.56
 a=t/dd
 ev=gentle(t,0,dd)**2*(1-gentle(t,dd,t[-1]))
 for j in [-1,1]:
  y=noise(t,48,280)*.88+noise(t,255,1430)*.45+noise(t,2200,6200)*(.12+ev*.08)
  fx(tm-dd,y*ev,vo*.55,j*.74*s(a*pi*.78))
 t=time(2.41)
 y=s(t*T*42 - 5.3*exp(-11*t)-5.7*exp(-33*t))+.265*s(t*T*84 -10*exp(-12*t))+.32*noise(t,42,125)
 fx(tm,y*exp(-3*t)*edge(t,.004,.11),vo*3.7,0)
def gong(tm,f,vol):
 t=time(4.1)
 phase=T*f*t+.85*s(t*7.1)
 w=sum(a*s(r*phase)*exp(-t**1.2*(.67+.24*r)) for r,a in [(1,1.),(1.02,.29),(2.5,.31),(3.18,.27),(4.77,.19),(6.61,.072),(8.24,.053)])
 put(tm,w*edge(t,.05,.43),vol,-.19)
def horse(tm,vol,pan):
 t=time(.27)
 for j in range(4):
  z=(s(t*T*u(215,375))+.79*noise(t,290,1810))*exp(-36*t)*edge(t,.004,.03)
  fx(tm+[0,.111,.172,.272][j],z,vol*u(.6,1),pan)

scales=[[0,2,4,7,9],[0,2,3,7,10],[0,1,4,7,8],[0,2,4,7,10],[0,1,5,7,10],[0,2,5,7,9]]
vibes=[.7,1.05,1.14,.94,1.22,1.28,.94,.76,1.22,.65,1.11,.87,.86,.91,.68,.94,1.24,.85,1.21,.82,.97,.76,.77,.73,.88,.9,.38,.67,1.08,1.27]
for i,start in enumerate(st[:-1]):
 print(i,flush=True)
 scale=scales[2 if i in (2,13) else 4 if i==16 else 1 if i in (0,1,4,10,14,21,22) else 3 if i in (3,17,20,24) else 5 if i in (9,15,25) else 0]
 nt=lambda k:scale[k%5]+12*(k//5)
 epic=i in [0,2,4,5,8,10,16,18,25,28,29]
 action=i in [1,2,3,4,5,6,8,10,11,12,13,15,16,17,18,19,20,24,29]
 color=vibes[i]
 if i and i!=29:
  swell(start,.043 if epic else .021,not epic)
  if epic:cymbal(start,.022)
  if i in [2,5,8,10,16,18,25,28]:cymbal(start,.017,True)
 for b in range(6 if i==0 else 4):
  tm=start+2.4*b
  root=[0,-2,-3,-2,0,0][b] if scale[2]==4 else [0,-2,-1,0,0,0][b]
  chord=[nt(root+j) for j in [0,2,3,5]]
  if i==0 and b<3:
   part(tm,-24,2.87,'bass',.031,0)
   part(tm,-5,2.9,'bow',.014,-.73)
   continue
  if i==29:
   if b<2:continue
   if b==3:chord=[0,4,7,12]
  v=color*[.96,.85,1.03,.94,1.15,.98][b]
  if i==0:v=1.4
  if i==26:continue
  low=chord[0]-24
  part(tm,low,2.55,'bass',.035*v,.02)
  for k,(n,p) in enumerate(zip(chord,[-.73,.68,.21,-.37])):
   part(tm,n-12,2.94,'bow',(.023 if k!=3 else .014)*v,p)
  if epic or i in [1,6,13,19]:
   for k,p in [(1,-.43),(2,.67)]:
    part(tm+.19,chord[k],2.54,'bow',.014*v,p)
   if b in (0,2,3) or i==0:
    part(tm+.09,chord[0]-12,1.97,'horn',.024*v,-.14)
    part(tm+.16,chord[2]-12,1.73,'horn',.019*v,.16)
   if b in [0,2,3]:
    deep(tm,.098*v,hz(low) if low>=-29 else hz(low+12),.04)
    if b==2 and action:
     deep(tm+1.38,.049*v,84,-.39)
     deep(tm+1.78,.067*v,68,.28)
  if action:
   for j,k in enumerate([0,2,1,3,0,1,3,2]):
    if j in [1,5] and not epic:continue
    if b==3 and j>4:continue
    part(tm+.3*j,chord[k]-12,.39,'spic',.038*v*u(.8,1.18),-.54 if j%2 else .54)
   if b==3:shimmer(tm+1.41,[chord[k]+12 for k in (0,1,2,3)],.022*v,.142,.46)
 if i==0:
  gong(.14,110,.047);swell(7.2,.053);cymbal(7.2,.039);gong(7.2,146.83,.042)
  shimmer(7.19,[-12,-5,0,3,7,12,19,24],.045,.099)
 if i in (1,2,5,10,13,15,16):
  gong(start+.042,146.83,.029*color)
 if i in [5,8,11,18,25]:
  shimmer(start+.1,[0,7,12,14,19,21,24],.035,.184)
  shimmer(start+4.2,[26,24,19,14,12,7],.033,.121)
 if i==28:
  for j in range(4):shimmer(start+8.4+j*.6,[k+12 for k in ([0,7],[4,12],[7,16],[12,19,24])[j]],.039,.093)
  part(start+9.6,-12,3.95,'bow',.038,-.51);part(start+9.6,-5,3.74,'bow',.033,.52)
 if i==29:
  swell(start+4.2,.066);cymbal(start+4.2,.045)
  deep(start+4.2,.138,55)
  for j in [0,4,7,12]:
   part(start+7.32,j,2.98,'bow',.019,(j-6)*.1)
  shimmer(start+7.32,[-12,-5,0,4,7,12,16,19,24],.05,.071)
  gong(start+7.29,146.83,.036)
print('music dry',db(music),flush=True)
# reverberant stage
for k in [0,1]:
 t=time(2.98 if k==0 else 3.03)
 ir=(noise(t,105,5200)+.37*noise(t,550,9400))*exp(-t*2.72)*edge(t,.04,.4)
 ir[:1400]=0
 ir/=np.linalg.norm(ir)
 music[:,k]+=.375*oaconvolve(music[:,1-k]*.45+music[:,k]*.55,ir,'full')[:N]
music=filt(music,32,'highpass')
print('music wet',db(music),flush=True)
np.save('audio_orchestra.npy',music)
np.save('audio_swells.npy',sfx)
