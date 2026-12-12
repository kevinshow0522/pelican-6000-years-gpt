from pathlib import Path
exec(Path('audio_master.py').read_text().split('for i,start in enumerate(st[:-1]):')[0])
R=np.random.default_rng(6551)
def breeze(tm,d,amp,band=400):
 t=time(d)
 for ch in [-1,+1]:
  a=np.clip(.74+smooth(t,1.3)*.23,.17,1.2)
  w=.65*noise(t,52,band)+.37*noise(t,band,1530)+.11*noise(t,1735,5130)
  fx(tm,w*a*edge(t,.94,1.4),amp,.77*ch)
def bird(t0,pan,key):
 f=key*u(.94,1.1)
 for j in range(3):
  t=time(u(.11,.26))
  curve=1+.19*s(T*t*u(3.5,5)+u(.1,.5))+.053*s(T*t*26)
  p=T*f*np.cumsum(curve)/sr
  y=(s(p)+.16*s(2*p))*edge(t,.029,.101)**1.5
  fx(t0+j*.32,y,.018*(1-j*.18),pan)
def fire(tm,d,amp):
 t=time(d)
 for ch in [-1,+1]:
  y=noise(t,75,445)*.81+noise(t,150,2520)*.25
  fx(tm,y*edge(t,1.,1.3)*np.clip(.7+.3*smooth(t,.16),0,1.27),amp,.63*ch)
 for j in range(int(d*9)):
  t=time(.034)
  fx(tm+u(.5,d-.55),noise(t,627,u(2010,6915))*exp(-t*194)*edge(t,.0007,.01),amp*u(.8,3.23),u(-.78,.78))
def crash(tm,d,vol):
 t=time(d)
 for ch in [-1,+1]:
  roar=.58*noise(t,57,319)+.21*noise(t,315,1790)+.16*noise(t,730,6100)
  fx(tm,roar*edge(t,d*.36,d*.64)**1.41,vol,ch*.74)
 for j in range(86):
  t=time(.16);p=t*T*u(665,3253)*(.76+5.85*t)
  y=(s(p)+noise(t,600,3900))*edge(t,.007,.1)*exp(-23*t)
  fx(tm+d*u(.27,.79),y,vol*u(.024,.13),u(-.87,.87))
def foot(tm,x):
 t=time(.21)
 y=s(T*t*92-1.2*exp(-t*94))+.51*noise(t,66,370)+.19*noise(t,622,2594)
 fx(tm,y*edge(t,.003,.045)*exp(-t*24),.076,x)
def chain(tm,d,amp):
 # ball bearings, chain, tread, crank freewheel ratchet
 t=time(d)
 period=1.2
 f=1+.04*s(.43*t)
 tex=(1+.206*s(T*t/period*2)+.1*s(T*t/period*4))
 tex*=edge(t,.86,1.12)
 tex*=np.clip(.86+smooth(t,.54)*.14,.41,1.09)
 y=tex*(.83*noise(t,126,490)+.22*noise(t,540,4300)+.29*noise(t,599,803)*np.maximum(s(T*31*t+.41*s(t*8)),0))
 fx(tm,y,amp,-.1)
 clk=0;counter=0
 while clk<d-.14:
  t=time(.058)
  strength=amp*u(.5,1.8)*tex[int(clk*sr)]*(1.94 if counter%6==0 else 1.)
  y=.54*noise(t,2180,5900)+.7*s(t*T*u(1256,1360))+.61*s(t*T*u(446,469))+.38*s(t*T*u(2364,2618))
  fx(tm+clk,y*edge(t,.0006,.008)*exp(-t*149),strength,-.15+.28*s(clk*T/period))
  clk+=1/30+u(-.001,.0009)
  counter+=1
 for j in range(int(d/.6)-1):
  t=time(.21)
  y=norm(noise(t,260,610))+.18*s(t*T*735+1.31*s(68*t))
  fx(tm+.6+j*.6,y*exp(-25*t)*edge(t,.013,.06),amp*1.82,(-1)**j*.25)
def cart(tm,vol,pan):
 t=time(.42)
 y=.61*noise(t,150,1420)+.25*noise(t,1430,7062)+s(T*t*349)+.26*s(T*t*2207)
 fx(tm,y*exp(-26*t)*edge(t,.003,.04),vol,pan)
def whizz(tm,d,vol):
 t=time(d)
 z=(noise(t,280,1500)*.59+noise(t,1200,3700)*.42+noise(t,190,326)*.33)
 fx(tm,z*edge(t,d*.4,d*.61)**1.85,vol,.86*np.cos(t*pi/d))
def pulse(tm,f,vol):
 t=time(.18)
 fx(tm,(s(t*T*f)+s(t*T*1.008*f))*.5*edge(t,.007,.071),vol,0)
for i,start in enumerate(st[:-1]):
 print(i,flush=True)
 duration=st[i+1]-start
 if i==0:
  breeze(0,14,.027,620)
  fire(0,5.8,.015)
  chain(3.34,10.99,.016)
  for tm in [.92,1.25,1.46]:whizz(tm,.22,.013)
  crash(4.75,2.82,.06)
 if i not in (0,25,28,29):chain(start-.41,10.41,.013 if i in (1,2,3,6,7,10,11,13,14,15,17,19,20,21,24,27) else .008)
 if i in (1,2,3,4,5,6,7,8,9,12,13,15,16,17,18,19,22,23,24,27):
  breeze(start-.94,duration+1.88,.023 if i in (2,5,8,9,12,16,22,23) else .013)
 if i in [1,3,6,7]:
  for k in range(6):horse(start+k*.53+.53,.051 if i!=7 else .036,.7-.22*k)
 if i in [1,3,6,10,15,17,19,24]:
  for k in range(37):
   t=time(u(.24,.93))
   # diffuse spectral formants, like milling crowd
   f=u(90,260)
   y=noise(t,176,1330)+.34*noise(t,910,2200)+.3*s(T*t*f+1.4*s(t*19))+.25*s(T*t*f*2+1.77*s(t*19))
   fx(start+u(.5,8.34),y*edge(t,.097,.21),u(.002,.006),u(-.86,.86))
 if i in [5,7,8,9,11,13,17,19,23]:
  bird(start+u(.41,1.48),u(-.8,-.26),u(1750,2660))
  bird(start+u(5.18,6.05),u(.38,.78),u(1760,2260))
 if i==4:
  fire(start-.9,10.55,.021)
  for j in range(3):
   t=time(3.17)
   y=.67*noise(t,34,98)+.44*noise(t,82,234)+noise(t,282,530)*.12+s(T*t*42-6.1*exp(-8*t))
   fx(start+1.52+1.45*j,y*exp(-t*.81)*edge(t,.054,.63),.096-j*.014,.41-.43*j)
 if i in (5,6,11,12,15):
  for j in range(4):whizz(start+2.94+j*.7,u(.46,.85),.022)
 if i==9:crash(start+.21,5.68,.024)
 if i==12:
  for k in range(5):whizz(start+3.57+.55*k,.46,.037)
 if i==14:
  for j in range(4):cart(start+4.38+[0,.13,.24,.43][j],.044-j*.008,.55)
 if i==16:
  crash(start-.75,5.31,.084)
  crash(start+2.25,6.93,.11)
  crash(start+6.32,4.17,.053)
 if i in (17,20,21):
  for k in range(9):cart(start+2.64+k*.49,.017 if i==17 else .034,u(-.38,.38))
 if i==21:
  for j in range(152):
   t=time(.046)
   fx(start+j*.0625,(noise(t,410,1590)+.16*noise(t,1560,4890))*exp(-t*86)*edge(t,.002,.006),.015*u(.49,1.46),-.52)
 if i==22:
  for j in range(16):
   t=time(.13)
   y=s(T*t*(840 if j%2 else 1140))+.28*noise(t,1400,4200)
   fx(start+j*.6,y*exp(-t*79)*edge(t,.0012,.054),.044,(-1)**j*.6)
 if i==25:
  for j in [1.,5.96]:
   pulse(start+j-.12,2525,.014)
   t=time(1.6)
   fx(start+j,noise(t,345,3280)*edge(t,.072,.37),.011,.13)
 if i==27:
  for k in range(2):
   t=time(3.)
   y=noise(t,60,490)*.46+noise(t,525,2025)*.33+.63*s(T*t*132*(1.1-.025*t))
   fx(start+1.18+k*4.1,y*edge(t,1.5,1.5)**1.7,.041,.74*np.cos(pi*t/3))
 if i==28:
  chain(start-.73,4.1,.014)
  for j in range(5):foot(start+2.92+.39*j,.6-.094*j)
  for j in range(5):foot(start+6.06+.39*j,.23+.058*j)
  for j in range(4):whizz(start+8.27+j*.6,.23,.029)
 if i==29:
  t=time(4.27)
  for ch in [-1,1]:
   y=noise(t,44,165)*.64+noise(t,166,764)*.42+noise(t,825,4300)*.145
   fx(start+3.37,y*edge(t,.95,3.18)**1.4,.125,ch*.76)
  for j in range(3):whizz(start+4.42+j*.68,.87,.055)
np.save('audio_fx.npy',sfx)
print('FX',db(sfx))
