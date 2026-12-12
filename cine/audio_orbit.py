"""Compose the 16.2 s Mars finale after reactions.py has finished.

Use the first 288 s of the existing score unchanged. Retain the original
two-note order sound and the final D-major cadence with the bicycle bell.
Run from cine/ with python3 audio_orbit.py music.wav.
"""
from pathlib import Path
import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import oaconvolve, sosfilt, butter
import reactions as f

source = Path(sys.argv[1] if len(sys.argv)>1 else 'music.wav')
target = Path(sys.argv[2]) if len(sys.argv)>2 else source
sr, stems = wavfile.read(source)
assert sr == 48000 and stems.shape == (round(sr*299.4),2) and stems.dtype == np.int16
sig = stems[sr*288:].astype(np.float64) / 32768.
n = round(16.2*sr)
bed, score, foley = (np.zeros((n,2)) for _ in range(3))
f.track = foley
f.rand = np.random.default_rng(60262126)
r = np.random.default_rng(679313)
S,E,T = np.sin,np.exp,2*np.pi
hz = lambda k:293.66476792*2**(k/12)
time,noise,edge = f.time,f.noise,f.window
def ramp(t,a,b): return S(.25*T*np.clip((t-a)/(b-a),0,1))**2
def put(at,z,amp,p=0):
    a=round(at*sr)
    score[a:a+len(z),0]+=z*amp*np.sqrt(1-p)
    score[a:a+len(z),1]+=z*amp*np.sqrt(1+p)
def cue(at,start,end,attack,release,amp):
    a=round(at*sr)
    piece=sig[round(start*sr):round(end*sr)].copy()
    t=time(len(piece)/sr)
    if attack:piece*=ramp(t,0,attack)[:,None]
    if release:piece*=(1-ramp(t,t[-1]-release,t[-1]))[:,None]
    bed[a:a+len(piece)]+=amp*piece

# Warm solo horn against strings in thirds and unisons. The short notes
# double the rotations of the bicycle, while held notes carry the ascent.
def note(at,k,d,level,p=0,instrument='string'):
    t=time(d)
    frequency=hz(k)
    if instrument=='low':
        z=T*frequency*t-1.2*E(-47*t)
        y=S(z)+.39*S(2*z)+.22*S(3*z)
    elif instrument=='celesta':
        z=T*frequency*t
        y=sum(a*S(z*h+r.random())*E(-t*(1.41+.57*h)) for a,h in ((1,1),(.24,1.002),(.29,2.01),(.15,3.68),(.025,6.14)))
        put(at,y*edge(t,.004,min(.2,d*.36)),level,p)
        return
    elif instrument=='horn':
        z=T*frequency*t-.36*E(-17*t)+.15*S(t*32)*ramp(t,.08,.28)
        y=np.tanh(S(z)+.53*S(z*2+.1)+.31*S(z*3)+.1*S(z*5+.32))
        y*=.7+.32*ramp(t,0,d*.43)
    else:
        y=0
        for seat in [-1,0,1]:
            z=T*frequency*(1+.00167*seat+r.uniform(-.0006,.0006))*t+r.uniform(0,T)
            z+=.17*S(t*r.uniform(29,37))*ramp(t,.09,.38)-.45*E(-34*t)
            y+=sum(S(h*z)/h**1.14 for h in range(1,min(12,int(4750/frequency))))
        y=sosfilt(butter(2,2970,fs=sr,output='sos'),y)
        y+=.037*noise(t,860,4400)
    y/=f.power(y)
    if instrument=='spiccato':
        y*=edge(t,.026,.09)*E(-t*8)*1.9
    else:
        y*=edge(t,min(d*.23,.23 if instrument=='string' else .1),min(.35,d*.41))
    put(at,y,level,p)
def chord(at,d,ns,level):
    for j,k in enumerate(ns):
        note(at+j*.011,k,d,level*(.84 if j==3 else 1),[-.59,.47,-.29,.68][j])
    note(at,ns[0]-12,d-.11,level*2.18,.03,'low')
def echo(sound,decay,length,amp,lo,hi):
    t=time(length)
    src=sound.mean(axis=1)
    for j in range(2):
        ir=noise(t,lo,hi)*edge(t,.037,.082)*E(-decay*t)
        ir[:round(.022*sr)]=0.
        ir*=amp/np.linalg.norm(ir)
        sound[:,j]+=oaconvolve(src,ir)[:len(sound)]

# Gallery. Only a short harmonic tail carries over the cut.
cue(0,0,.492,0,.201,1)
cue(1.771,.471,2.01,.042,.46,1.27)
note(.043,-12,1.88,.019,-.62)
note(.254,-5,1.69,.016,.58)
for j,k in enumerate([0,7,4,2,0]):
    note(.07+.3*j,k,1.1,.032-j*.002,.28-.09*j,'celesta')
t=time(8.62)
for side in (-.73,.73):
    f.emit(.01,(noise(t,85,297)+.26*noise(t,255,1160))*edge(t,.36,.75),.0046,side)
# Freewheel click rate falls as the rider brakes.
for j,at in enumerate(np.linspace(.03,2.46,51)**1.19/2.46**.19):
    f.tap(at,862+r.uniform(-50,50),.042,.0068*(1+.4*(j%5==0)),'wood',-.2+.16*at)
t=time(.346)
z=T*np.cumsum(654+188*ramp(t,0,.142)-407*ramp(t,.13,.298)+6*S(t*115))/sr
f.emit(2.134,(S(z)+.43*S(2*z)+.16*S(z*4)+.55*noise(t,745,2990))*edge(t,.093,.148),.025,-.05)
f.friction(2.35,.362,.029,(122,1569),.25,-.14)
f.tap(2.452,159,.263,.039,'skin',-.1)
f.pluck(2.54,146.83,.52,.041,-.24)
# Reaction. A dry, falling bassoon-like breath with a vanishing pitched
# core, followed by a beat of quiet before the tap on the order card.
f.friction(3.234,.212,.011,(465,2963),-.12,-.3)
t=time(.853)
phase=T*np.cumsum(118+94*(1-ramp(t,.063,.678))+9*S(19*t)*E(-5*t))/sr
body=(S(phase)+.37*S(2*phase+.23)+.31*S(3*phase)+.12*S(5*phase+.21))
breath=noise(t,294,675)+.36*noise(t,840,1920)+.123*noise(t,2200,4450)
f.emit(3.94,(body*(1-ramp(t,.302,.74))+.58*breath)*edge(t,.124,.495),.023,-.156+.179*t)
f.friction(4.31,.32,.0095,(257,1530),-.35,-.45)

# Beak contact. Moving servos, dry metal latches, and visor pressure seal.
f.friction(5.553,.225,.018,(300,1776),-.08,.11)
f.tap(5.67,665,.122,.056,'wood',.11)
f.tap(5.726,1174.66,.68,.038,'glass',.21)
f.tap(5.84,1760,.459,.021,'glass',.18)
for j,at in enumerate([6.34,6.73,7.12,7.58,8.18]):
    p=[-.31,.22,-.25,.17,-.17][j]
    t=time(.259+j*.023)
    z=T*np.cumsum(410+55*j+236*S(np.pi*t/t[-1]))/sr
    y=.6*S(z)+.24*S(2*z)+.25*S(z*2.12)+noise(t,366,3530)
    f.emit(at-t[-1],y*edge(t,.13,.071),.02,p)
    f.tap(at,161+26*j,.213,.05,'skin',p)
    f.tap(at+.022,984+139*j,.14,.036,'shell',p)
    f.cascade(at+.045,.071,4,.014,(1150,4670),p,p-.05)
    note(at,[0,7,12,16,19][j],.9,.038,p*.93,'celesta')
f.friction(8.31,.39,.033,(1247,7080),-.3,.04)
f.tap(8.385,106,.24,.064,'skin',-.08)
for j,k in enumerate([-12,-5,-8,0,-5,0,4,7,4,7]):
    note(6.05+j*.3,k,.48,.021+j*.0025,.36*(-1)**j,'spiccato')
chord(6.03,1.41,[-12,-8,-5,0],.011)
chord(7.28,1.89,[-17,-10,-5,2],.018)
# Keep the original D-major cadence, retaining the bicycle bell in the
# distance. The takeoff and the last title cue remain on the same beat.
cue(8.44,3.49,11.25,.49,0,.819)
bed *= (1+(.181/.819)*ramp(time(16.2),11.08,12.15))[:,None]
t=time(1.042)
f.emit(8.483,(S(99*T*t+1661*t*t)+.33*noise(t,150,2454))*edge(t,.56,.51),.032,-.28)
for at in [8.65,9.15]:
    f.tap(at,67,.651,.076 if at<9 else .105,'skin',-.18)
for j,k in enumerate([0,4,7,12,16,19,24]):
    note(10.96+j*.136,k,1.54,.036,-.65+j*.217,'celesta')
# Stereo flight past the camera as Mars comes into view. The music
# is left alone to resolve for the closing title.
t=time(3.38)
f.emit(11.18,(noise(t,2170,7000)+.38*noise(t,113,918))*edge(t,.48,2.83),.013,-.7+1.45*t/t[-1])
echo(foley,11,.58,.16,180,4930)
echo(score,2.89,2.18,.31,124,5900)
w=(bed+foley+score)*(1-ramp(time(16.2),15.5,16.2))[:,None]
# Link channels through quiet peak softening to preserve the stereo field.
peak=np.max(abs(w),axis=1)
hot=peak>.655
w[hot]*=((.655+.177*np.tanh((peak[hot]-.655)/.177))/peak[hot])[:,None]
y=np.concatenate((stems[:sr*288],np.rint(32768*w).astype('int16')))
assert len(y)==round(sr*304.2) and np.allclose(w[0],sig[0]) and np.allclose(w[-1],0,atol=.0001)
wavfile.write(target,sr,y)
print('Mars', len(y)/sr,'seconds, peak',round(20*np.log10(abs(w).max()),2),'dBFS')
