from pathlib import Path
exec(Path('audio_master.py').read_text().split('for i,start in enumerate(st[:-1]):')[0])
del music,sfx
orch=np.load('audio_orchestra.npy')
foley=np.load('audio_fx.npy')
trans=np.load('audio_swells.npy')
print('mix',db(old),db(orch),db(foley),db(trans))
# carve space on original score for deeper drums and low strings
old-=.216*filt(old,143.)
old+=.092*filt(old,[1250.,5450.],'bandpass')
# Oiled bicycle, environment, orchestra, wide signature
orch-=.165*filt(orch,[210.,438.],'bandpass')
y=old*.855+orch*1.12+foley*.86+trans*.87
del old,orch,foley,trans
y=filt(y,32,'highpass')
center=y.mean(axis=1)
side=(y[:,1]-y[:,0])*.5
side=filt(side,86,'highpass')
side*=1.24
side+=.024*np.roll(center,1292)-.024*np.roll(center,643)
y[:,0]=center-side; y[:,1]=center+side
del center, side
# trim level to smooth individual scenes and retain orchestral swells
a=[];b=[]
for i,(t0,t1) in enumerate(zip(st,st[1:])):
 seg=y[round(t0*sr):round(t1*sr)]
 target=-17.3 if i in (2,4,5,8,10,16,18,24) else -19.55 if i in (7,9,14,21,22,23,25,28,29) else -18.3
 factor=10**(float(target-db(seg))*.039)
 a.extend([t0+.94,t1-.94]);b.extend([factor,factor])
y*=np.interp(np.arange(N)/sr,a,b).astype('f')[:,None]
# wide dynamics, selectively rein in peaks over -5 dB
# Micro-dynamics for each four-bar cue. Keep cinematic releases and rests.
pts=[0];amps=[.18]
for i,(t0,t1) in enumerate(zip(st,st[1:])):
 if i==0:
  pts.extend([.93,3.4,5.3,7.21,9.6,12.5]);amps.extend([.64,.67,.75,1.15,1.11,.94])
 elif i==29:
  pts.extend([288.26,289.4,290.85,292.2,294.87,296.35,298.2]);amps.extend([.72,.68,.8,1.14,1.04,1.04,.95])
 elif i==28:
  pts.extend([274.13,276.64,279.4,281.74,284.68,287.6]);amps.extend([.86,.73,.8,1.,1.08,.9])
 else:
  amp=.81 if i in (7,9,14,21,22,23,25) else .94
  pts.extend([t0+.1,t0+2.85,t0+4.84,t0+6.03,t0+8.95])
  amps.extend([1.08,amp,1.06,.94,.99])
y*=np.interp(np.arange(N)/sr,pts,amps).astype('f')[:,None]*1.058
hot=np.abs(y)>.53
y[hot]=np.sign(y[hot])*(.53+.32*np.tanh((np.abs(y[hot])-.53)/.32))
y[:int(sr*.053)]*=np.linspace(0,1,int(sr*.053))[:,None]
y[-int(sr*.53):]*=np.linspace(1,0,int(sr*.53))[:,None]**2
print('peak',np.max(abs(y)),'db',db(y),'l/r',np.corrcoef(y[:,0],y[:,1])[0,1],'beyond',np.sum(hot))
print('segments',[float(db(y[round(t0*sr):round(t1*sr)])) for t0,t1 in zip(st,st[1:])])
write('music.wav',sr,np.round(y*32767).astype('int16'))
