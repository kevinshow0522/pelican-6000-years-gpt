# -*- coding: utf-8 -*-
"""Synchronise the short, diegetic contact sounds with the drawn action.
Run once against the fresh output of audio_mix.py. All excitations are synthetic.
    python3 reactions.py music.wav
"""
import sys
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt, oaconvolve
from scipy.io import wavfile

SR = 48000
TAU = 2 * np.pi
starts = [0] + [round(14.4 + k * 9.6, 2) for k in range(28)] + [288., 299.4]
sin, exp = np.sin, np.exp
def time(d):
    return np.arange(round(d * SR)) / SR

def window(t, attack, release):
    rise = sin(.25 * TAU * np.clip(t / attack, 0, 1))
    fall = sin(.25 * TAU * np.clip((t[-1] - t) / release, 0, 1))
    return (rise * fall) ** 2

def strip(x, lo, hi):
    filt = butter(2, [lo, hi], fs=SR, btype='bandpass', output='sos')
    return sosfilt(filt, x, axis=0)

def power(x):
    return np.sqrt(np.mean(x*x) + 1e-15)

def noise(t, lo, hi):
    z = strip(rand.standard_normal(len(t)), lo, hi)
    return z / power(z)

def emit(at, w, level, pan=0.1):
    # A centred 20 ms RMS target keeps a tiny ceramic rim strike audible
    # without giving its long decay the same weight as its attack.
    m = min(len(w), round(.020 * SR))
    acc = np.r_[0., np.cumsum(w*w)]
    mx = np.sqrt(np.max(acc[m:] - acc[:-m]) / m)
    signal = w * level / (1.e-9 + mx)
    bal = np.clip(pan, -.93, .93)
    left = signal * np.sqrt(1 - bal)
    right = signal * np.sqrt(1 + bal)
    sample = round(at*SR)
    track[sample:sample+len(w),0] += left
    track[sample:sample+len(w),1] += right

def tap(at, hz, length, level, kind='wood', pan=.15):
    # Resonant modes, relative excitation and ringing time for each material.
    modes = {
      'wood':[(1,1,1), (1.47,.48,.96), (2.68,.67,.7), (4.48,.26,.56), (7.73,.21,.51)],
      'skin':[(1,1,1), (1.58,.62,.8), (2.05,.52,.75), (3.64,.39,.73), (6.2,.24,.39)],
      'shell':[(1,.73,.62), (1.23,.55,.78), (2.64,.4,.43), (3.6,.19,.43), (4.18,.39,.23)],
      'bronze':[(1,1,.88), (1.01,.57,.62), (1.52,.46,1), (2.19,.5,.46), (3.66,.17,.31)],
      'glass':[(1,.92,1), (1.003,.32,.89), (2.66,.39,.6), (4.41,.2,.28)],
      'china':[(1,1,.74), (1.014,.18,.73), (1.58,.47,.98), (2.34,.32,.57), (3.82,.19,.31)]
    }
    t = time(length)
    w = 0.
    for ratio, gain, decay in modes[kind]:
        if hz*ratio > 12500:
            continue
        phi = TAU*hz*ratio*t + rand.uniform(0, 1.7)
        if kind in ('skin', 'wood'):
            phi -= 2.36 * ratio * exp(-175 * t)
        w += gain * sin(phi) * exp(-6*t/(length*decay))
    treble = .36 if kind in ('wood','skin') else .57
    w += treble * noise(t, 520, 7330) * exp(-t*250)
    emit(at, w * window(t,.00088,.008), level, pan)

def friction(at, duration, level, band=(580,4650), x=.15, x2=.12, rate=63):
    # A pass of silk, a reed or a soft wing. The brushed fibres have
    # independently varying grains, with a short build-up before contact.
    t = time(duration)
    grain_count = max(4, int(rate*duration))
    lo,hi = band
    grain = np.interp(t, np.linspace(0,duration,grain_count),
                      rand.uniform(.29,1.21,grain_count))
    core = noise(t,lo,hi)*grain + .46*noise(t,lo*.34,lo*1.1)
    w = core*window(t,duration*.43,duration*.61)**1.35
    emit(at-duration*.43, w, level, x + (x2-x)*t/duration)

def cascade(at, duration, count, level, band=(1040,6700), x=.21, x2=-.21):
    # Impacts separate into shorter, softer fragments.
    for j in range(count):
        s = (j + rand.random()*.82) / count
        t = time(rand.uniform(.025,.071))
        w = noise(t,band[0]*rand.uniform(.82,1.14),band[1])
        w *= window(t,.00058,.009)*exp(-t*rand.uniform(71,177))
        emit(at+s*duration,w,level*(1-.6*s)*rand.uniform(.59,1.1),x+(x2-x)*s)

def pluck(at, hz, length, level, pan=.12, tensile=0.08):
    # Instantaneous string tension settles quickly after release.
    t=time(length)
    phase = TAU*hz*(t + tensile*.047*(1-exp(-t/.047)))
    w = sum(sin(phase*k*(1+.0006*k*k)) * exp(-(4.7+1.26*k)*t/length)
            / k**.9 for k in range(1,8))
    w += .29*noise(t,540,3400)*exp(-128*t)
    emit(at,w*window(t,.0018,.027),level,pan)

def bubble(at,hz,level,pan=.20):
    # Damped, rising liquid resonance with a transient short enough to
    # merge into the surrounding splash.
    t=time(.115 * np.sqrt(780/hz))
    phase=TAU*hz*(1.37*t - .37*.013*(1-exp(-t/.013)))
    w=(sin(phase)+.13*sin(phase*1.97)+.09*noise(t,730,3200))
    emit(at,w*exp(-5*t/t[-1])*window(t,.0011,.011),level,pan)

def splash(at,level,pan=.18):
    for c in [-1,1]:
        t=time(.52)
        w=noise(t,187,980)+.46*noise(t,900,3800)+.27*noise(t,3800,8140)
        emit(at,w*exp(-12.7*t)*window(t,.016,.09),level*.65,pan+c*.18)
    bubble(at+.006,361,level*1.23,pan)
    for k in range(16):
        s=rand.uniform(0,1)
        bubble(at+.018+s*.365,rand.uniform(655,2970),level*rand.uniform(.29,.65)*(1-.78*s),
               pan+rand.uniform(-.29,.31)*s)

def glide(at,duration,f0,f1,level,pan=.27):
    t=time(duration)
    freq=f1+(f0-f1)*exp(-3.6*t/duration)
    phase=TAU*np.cumsum(freq)/SR
    w=sin(phase)+.29*sin(2.014*phase)+.18*noise(t,.72*min(f0,f1),1.32*max(f0,f1))
    emit(at,w*window(t,.017,duration*.8),level,pan)

def contacts(i):
    if i == 0: # The catch closes with a wet, elastic click.
        tap(6.9,208,.217,.042,'skin')
        tap(6.935,838,.095,.026,'shell')
        bubble(6.969,639,.034)
        cascade(6.92,.24,14,.013)
    elif i == 1:
        friction(4.567,.29,.024,(1470,7600),.22,-.06,124)
        for n,d in enumerate((0,.033,.087,.165)):
            tap(4.56+d,975+197*n,.173,.051*.73**n,'shell',.12-.06*n)
    elif i == 2:
        friction(4.362,.45,.015,(1210,5270),.1,.42)
        tap(4.47,881,.92,.038,'bronze',.43)
        tap(4.546,2328,.68,.014,'bronze',.5)
    elif i == 3:
        for n,at in enumerate((2.9,4.35)):
            sign=1-2*n
            friction(at-.11*sign,.34,.026,(650,4290),.2+.26*sign,.2-.26*sign)
            cascade(at-.05,.23,9,.019,(1340,6200),.16,.16-.11*sign)
            if not n:
                tap(at,333,.14,.026,'skin')
    elif i == 4:
        cascade(4.05,.39,16,.033,(2370,9130),.21,.043)
        friction(4.13,.31,.027,(2060,8530))
        bubble(4.081,969,.026)
    elif i == 5:
        for at,d,pan in ((3.65,.66,.54),(5.26,.53,-.23)):
            friction(at,d,.036,(291,1760),pan,.16-pan)
            friction(at+.023,d*.71,.021,(1440,6170),pan,.16-pan)
            cascade(at-.071,.29,11,.011,(1760,5630),.14,.15-pan)
        tap(5.26,1762,.764,.032,'bronze',.025)
    elif i == 6:
        for j,val in enumerate((587,440,659,523,784,587,880,659)):
            at=2.04+j*.42
            pluck(at,val,.24,.031,.14-.049*j)
            friction(at+.028,.089,.018,(895,5100),.25,-.21)
    elif i == 7:
        friction(4.55,.31,.034,(370,3250),.4,.07,192)
        pluck(4.59,219,.63,.064,.2,.51)
        tap(4.659,361,.18,.023,'wood',.23)
    elif i == 8:
        tap(4.83,381,.298,.066,'wood',.22)
        tap(4.915,598,.161,.022,'wood',.26)
        friction(4.869,.35,.014,(441,2170),.23,.31)

        friction(5.156,.38,.023,(276,1540),.22,.09,127)
        tap(5.507,542,.156,.031,'wood',.1)
    elif i == 9:
        splash(2.48,.039,.39)
        bubble(3.71,418,.047)
        tap(3.731,685,.13,.035,'shell')
        tap(5.81,253,.23,.044,'wood',.44)
        friction(5.867,.24,.02,(645,5350),.47,.41)
    elif i == 10:
        tap(3.88,666,.135,.034,'shell',.24)
        bubble(3.891,318,.03)
        pluck(4.89,428,.31,.037,.18,-.25)
        friction(5.03,.42,.016,(246,2450),.2,-.29)
    elif i == 11:
        tap(4.31,1319,1.17,.046,'china',.23)
        for j in range(5):
            bubble(4.392+j*.081,725+j*310,.028*(1-j*.147),.28+.047*j)
    elif i == 12:
        friction(3.087,.29,.033,(961,6400),.4,.13,139)
        tap(3.13,1035,.18,.038,'wood')
        tap(3.258,254,.38,.028,'skin',-.11)
        friction(3.435,.44,.025,(133,1570),-.21,.02)
    elif i == 13:
        splash(3.45,.035,.35)
        bubble(4.27,601,.049)
        tap(4.29,1231,.12,.026,'shell')
        splash(5.2,.04,.39)
    elif i == 14:
        friction(4.25,.22,.033,(239,3080),-.22,.31)
        tap(4.34,1476,1.35,.033,'glass',.54)
        tap(4.377,1175,.91,.018,'glass',.67)
    elif i == 15:
        tap(6.1,536,.19,.042,'wood',.24)
        tap(6.148,929,.12,.033,'wood',.29)
        friction(6.177,.29,.022,(750,3020),.32,.19)
    elif i == 16:
        splash(3.18,.061,.19)
        friction(3.353,.54,.029,(413,3610),.19,.51)
        cascade(5.438,.34,17,.031,(550,7650),.31,.11)
        bubble(5.454,530,.052)
        tap(5.43,205,.22,.059,'skin',.22)
        tap(5.487,797,.11,.049,'shell',.14)
    elif i == 17:
        tap(3.29,1764,1.03,.043,'bronze',.12)
        tap(3.347,1772,.94,.031,'bronze',.13)
        friction(3.491,.423,.034,(538,5230),.12,-.19,136)
        glide(3.343,.32,1994,926,.022,-.12)
    elif i == 18:
        for n,hz in enumerate((1175,1761,2349)):
            tap(2.95+n*.08,hz,1.02-.16*n,.035-.007*n,'glass',.22+n*.17)
        friction(5.48,.389,.023,(801,6400),-.22,-.41)
        cascade(5.47,.25,10,.012,(1260,6460),-.21,-.5)
    elif i == 19:
        friction(4.386,.177,.028,(560,3268),.3,.13,152)
        tap(4.42,496,.122,.039,'wood',.22)
        pluck(4.53,327,.5,.036,.31,.34)
    elif i == 20:
        for at,hz in ((3.8,220),(4.87,293.66)):
            friction(at-.018,.143,.02,(695,3830),.1,.24)
            pluck(at,hz,.99,.055,.23,.014)
            pluck(at+.014,hz*2,1.12,.024,.18,.019)
            tap(at+.002,118,.31,.031,'wood',.3)
    elif i == 21:
        # A reed and a pair of wooden blocks serve as a silent-film pit band.
        t=time(.28)
        ph=TAU*1834*t+.52*sin(52*t)-4.74*exp(-45*t)
        whistle=(sin(ph)+.48*sin(ph*1.018)+.2*noise(t,1353,3980))
        emit(2.61,whistle*window(t,.017,.088),.023,.35)
        friction(2.99,.242,.035,(470,3160),.17,-.24,144)
        glide(2.955,.223,1429,638,.022,-.16)
        tap(4.54,545,.18,.035,'wood')
        tap(4.628,883,.127,.023,'wood')
        tap(5.96,121,.36,.062,'skin',.37)
        tap(6.017,314,.17,.035,'wood',.39)
    elif i == 22:
        for n,at in enumerate((5.69,6.37)):
            friction(at,.183,.032,(630,4380),.19,.35-.3*n)
            cascade(at+.03,.33,12,.017,(1207,5636),.22,.4-.3*n)
    elif i == 23:
        friction(3.24,.315,.022,(1160,7200),.24,.14,90)
        cascade(3.227,.204,7,.015,(2210,7040),.24,.14)
        # A shallow breath, then a burst of air that blows the lotus petals away.
        friction(4.057,.33,.016,(561,2780),.09,.01)
        t=time(.494)
        z=noise(t,404,1646)+.69*noise(t,1560,6230)+.58*noise(t,157,472)
        emit(4.344,z*exp(-10.1*t)*window(t,.017,.15),.064,.06+.36*t/t[-1])
        glide(4.36,.25,496,173,.021,.11)
        cascade(4.5,.43,12,.01,(1230,5150),.39,.52)
    elif i == 24:
        tap(3.41,312,.17,.041,'skin',.58)
        friction(3.413,.13,.023,(950,5070),.39,.63)
        for n,at in enumerate((4.96,5.103,5.88,6.59)):
            tap(at,(735,596,671,479)[n],.134,.028,'wood',.17)
    elif i == 25:
        # Telemetry only. No airborne impact sound in a vacuum.
        for at,hz in ((3.5,1460),(4.91,1810),(5.26,1450),(6.77,1810)):
            t=time(.131)
            tone=sin(TAU*t*hz)+.42*noise(t,738,2040)
            emit(at,tone*window(t,.009,.089),.024,.04)
    elif i == 26:
        t=time(.184)
        f=np.where(t<.044,587.33,np.where(t<.085,1174.66,1760))
        z=np.sign(sin(TAU*np.cumsum(f)/SR))
        emit(3.98,strip(z,220,7800)*window(t,.003,.094),.037)
        for j in range(8):
            t=time(.065)
            wh=strip(np.repeat(rand.choice((-1,1),len(t)//4+1),4)[:len(t)],1320,8000)
            emit(4.53+j*.046,wh*window(t,.003,.033),.031*(1-.09*j),.17-.05*j)
    elif i == 27:
        for at,hz in ((2.4,1174.66),(3.26,880),(4.5,1318.5)):
            tap(at,hz,.322,.025,'glass',.23 if at==3.26 else .56)
        friction(3.81,.231,.034,(525,3890),-.11,.57)
        glide(3.81,.16,411,1010,.024,.34)
    elif i == 28:
        tap(5.33,1419,.131,.028,'shell',.23)
        tap(5.402,588,.17,.022,'wood',.32)
        for at in (9.54,9.91):
            friction(at,.33,.022,(241,2450),-.08,-.41)
    elif i == 29:
        tap(2.53,746,.12,.025,'wood',.14)
        tap(2.566,1320,.56,.016,'glass',.21)
        tap(3.53,105,.43,.061,'skin',-.34)
        cascade(3.53,.57,19,.018,(962,5240),-.15,-.48)

def render_segment(i, data):
    global rand,track
    # Each scene has its own noise stream so revising one cue leaves all others intact.
    rand=np.random.default_rng(582740+i)
    track=np.zeros_like(data,dtype='f')
    contacts(i)
    # Early wall reflections in interiors; open-air exteriors get a shorter tail.
    room=i in (2,4,10,11,12,14,15,19,20,28)
    dry=track.mean(1)
    if i not in (25,26,27):
        nz=np.flatnonzero(np.abs(dry)>1.e-7)
        lo,hi=nz.min(),nz.max()+1
        t=time(.55 if room else .27)
        for ch in range(2):
            ir=noise(t,231,4700)*window(t,.026,.065)*exp(-t*(12 if room else 22))
            ir*=.144/np.linalg.norm(ir) if room else .079/np.linalg.norm(ir)
            tail=oaconvolve(dry[lo:hi],ir)
            track[lo:lo+len(tail),ch]+=tail
    # Leave untouched music samples exactly as delivered. Small gain trims follow
    # the bed beneath each group, with a mild knee only for overlapping peaks.
    bed=data.astype('f')/32768
    meter=SR//50
    def level(z):
        return np.sqrt(np.mean(z.reshape(-1,meter,2)**2,axis=(1,2))+1.e-14)
    bed_meter=level(bed)
    bed_meter=np.convolve(np.pad(bed_meter,(5,5),mode='edge'),np.ones(11)/11,mode='valid')
    trim=np.clip(.40+.60*bed_meter/.127,.82,1.24)
    pos=(np.arange(len(trim))+.5)*meter
    track*=np.interp(np.arange(len(bed)),pos,trim).astype('f')[:,None]
    audible=np.abs(track).max(axis=1)>1.e-7
    # Use a short de-emphasis only when very loud transients overlap.
    mixed=bed+track
    hot=audible & (np.max(abs(mixed),axis=1)>.72)
    if np.any(hot):
        peak=np.max(abs(mixed[hot]),axis=1)
        mixed[hot]*=((.72+.124*np.tanh((peak-.72)/.124))/peak)[:,None]
    output=np.rint(mixed*32768).astype(np.int16)
    assert np.max(np.abs(mixed))<.86
    print('%02d   contact %6.1f dB   peak %5.3f' % (
        i,20*np.log10(level(track).max()),np.max(np.abs(mixed))))
    return output

if __name__=='__main__':
    p=Path(sys.argv[1] if len(sys.argv)>1 else 'music.wav')
    fs,y=wavfile.read(p)
    assert fs==SR and y.dtype==np.int16 and y.shape==(round(starts[-1]*SR),2)
    for i,(l,h) in enumerate(zip(starts,starts[1:])):
        span=slice(round(l*SR),round(h*SR))
        y[span]=render_segment(i,y[span])
    wavfile.write(p,fs,y)
