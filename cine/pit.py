"""One pianist, a short reel, and a D-minor stride. Original cue for reel 22.
Needs TimGM6mb, libfluidsynth, numpy, scipy and ffmpeg. No audio samples from the film.
"""
import ctypes as c
from pathlib import Path
import argparse,subprocess,re
import numpy as np
from scipy import signal,ndimage
from scipy.io import wavfile

ROOT=Path(__file__).resolve().parent
SR=48000
N=460800
rng=np.random.default_rng(19250622)
notes=[]
pedals=[]
def key(n):
    return 12*(int(n[-1])+1)+dict(C=0,D=2,E=4,F=5,G=7,A=9,B=11)[n[0]]+n.count('#')-n.count('b')
def play(t,n,d,v,roll=.004):
    ns=n.split()
    for j,p in enumerate(ns):
        k=key(p)
        # Pitch-dependent hand lead, naturally broken attacks and shorter inner voices.
        start=t+j*roll+rng.normal(0,.0028)
        vel=round(v+rng.normal(0,2.2)-(0 if len(ns)==1 or j==len(ns)-1 else 7))
        notes.append((start,k,d*rng.uniform(.91,1.04),vel))
def ped(a,b): pedals.extend([(a,100),(b,0)])
def lh(t,n,d=.097,v=72):play(t,n,d,v,.0032)
def rh(t,n,d=.116,v=82):play(t,n,d,v,.0048)

# The proceeding section ends on A. The arrival is D minor, with a ragtime
# sixth in the middle voice. A displaced 3+3+2 figure repeats at the exit.
def ride(t,exit=False):
    lh(t+.014,'D2 D3',.144,77)
    lh(t+.219,'F3 A3 B3',.075,63)
    lh(t+.424,'A2',.126,69)
    lh(t+.634,'F3 B3 D4',.081,66)
    rh(t+.023,'F4 A4',.130,86)
    rh(t+.175,'C5',.058,65)
    rh(t+.259,'C#5',.066,71)
    rh(t+.334,'F4 D5',.185,89)
    rh(t+.561,'F5',.082,81)
    rh(t+.698,'A4 D5',.128,79)
    if not exit:
        lh(t+.833,'F2',.111,77)
        lh(t+1.041,'A3 C4 D4',.075,62)
        lh(t+1.257,'E2 E3',.116,73)
        lh(t+1.464,'G3 Bb3 C#4',.076,72)
        rh(t+.830,'C5',.084,77)
        rh(t+.984,'E4 G4',.060,62)
        rh(t+1.059,'F4 A4',.149,84)
        rh(t+1.269,'E4 G4',.097,73)
        rh(t+1.420,'G4 Bb4',.074,78)
        rh(t+1.549,'Bb4 C#5',.063,83)
    else:
        lh(t+.844,'A2',.093,74)
        lh(t+1.025,'G3 C#4 E4',.088,72)
        lh(t+1.226,'D2 D3',.165,77)
        rh(t+.843,'G4 Bb4',.079,76)
        rh(t+.972,'G4 C#5',.102,82)
        rh(t+1.124,'E5',.064,70)
        rh(t+1.227,'F4 A4 D5',.168,89)
        rh(t+1.397,'A5',.070,60)
        ped(t+1.23,t+1.455)

ride(.02)
# A raised hand, a brake and a little appoggiatura sliding to a halt.
lh(1.674,'A1 A2',.118,82)
rh(1.677,'G4 C#5 E5',.117,91)
rh(1.855,'D#5',.060,77)
rh(1.949,'D5',.064,73)
lh(2.071,'C#3 G3',.083,80)
rh(2.076,'E4 Bb4 C#5',.079,92)

# Intertitle: a quiet, half-resolved question held by the damper pedal.
lh(2.424,'A2 E3',.385,53)
ped(2.451,3.327)
rh(2.488,'G4 Bb4',.29,60)
rh(2.766,'C#5',.246,60)
rh(3.026,'E5',.196,65)
# Bow, open mouth, two uneven sniffs. Keep the held breath dry.
lh(3.589,'D2 D3',.149,70)
rh(3.592,'F4 A4 D5',.143,78)
rh(3.765,'A4',.063,65)
rh(3.879,'F4',.087,61)
lh(4.069,'Bb2 F3',.237,62)
rh(4.077,'Ab3 D4 F4 Bb4',.197,73)
rh(4.403,'B4',.047,57)
rh(4.459,'G4 C5',.074,78)
rh(4.804,'D5',.040,62)
rh(4.865,'A4 Eb5',.083,86)
lh(4.868,'F#3',.068,58)
# No piano attack from here through the held breath.
# Losing his balance: a chromatic sidestep and a hand-over-hand diminished fall.
rh(5.531,'F#4 C5 Eb5',.104,79)
rh(5.631,'G4 Db5 E5',.070,72)
for i,(t,n) in enumerate([(5.731,'Eb5'),(5.814,'C5'),(5.891,'A4'),(5.957,'F#4'),
                            (6.011,'Eb4'),(6.062,'C4'),(6.116,'A3'),(6.163,'F#3')]):
    rh(t,n,.073,69+i*2)
ped(5.88,6.169)
lh(6.219,'G1 G2',.192,92)
rh(6.228,'Bb3 D4 G4',.139,78)
ped(6.235,6.399)
# The hat pops up and settles. A single questioning note for the camera.
rh(6.481,'C#6',.048,61)
rh(6.536,'D6',.077,86)
rh(6.721,'D5',.063,58)
rh(7.239,'A4',.099,74)
# A tiny salute to the audience, then the opening figure in a new cadence.
lh(7.574,'A2 E3',.139,66)
rh(7.535,'C5',.041,61)
rh(7.589,'G4 C#5',.122,77)
rh(7.732,'Bb4 E5',.092,76)
rh(7.855,'G5',.057,65)
ride(8.013,True)

# The General MIDI acoustic grand uses recorded, multi-sampled piano attacks.
# Render offline with no FluidSynth room or chorus. Nine keyboard regions get
# a narrow stereo spread and slight tuning offsets for an older instrument.
try:
    lib=c.CDLL('libfluidsynth.so.3')
except OSError as exc:
    raise SystemExit('生成第 22 幕钢琴伴奏需要安装 libfluidsynth3。') from exc
P,I,F,S=c.c_void_p,c.c_int,c.c_double,c.c_char_p
def fn(name,res,*args):
    f=getattr(lib,name); f.argtypes=list(args); f.restype=res
    return f
def piano():
    settings=fn('new_fluid_settings',P)()
    cfg=fn('fluid_settings_setnum',I,P,S,F)
    cfgi=fn('fluid_settings_setint',I,P,S,I)
    cfg(settings,b'synth.sample-rate',SR)
    cfg(settings,b'synth.gain',.38)
    for prop in (b'synth.reverb.active',b'synth.chorus.active',b'synth.threadsafe-api'):
        cfgi(settings,prop,0)
    synth=fn('new_fluid_synth',P,P)(settings)
    bank=fn('fluid_synth_sfload',I,P,S,I)(synth,b'/usr/share/sounds/sf2/TimGM6mb.sf2',1)
    if bank<0:
        raise SystemExit('无法载入 TimGM6mb.sf2。请安装 timgm6mb-soundfont。')
    fn('fluid_synth_set_interp_method',I,P,I,I)(synth,-1,7)
    on=fn('fluid_synth_noteon',I,P,I,I,I)
    off=fn('fluid_synth_noteoff',I,P,I,I)
    cc=fn('fluid_synth_cc',I,P,I,I,I)
    bend=fn('fluid_synth_pitch_bend',I,P,I,I)
    preset=fn('fluid_synth_program_select',I,P,I,I,I,I)
    for i,detune in enumerate((-2.6,-1.4,-2,.1,-.6,.5,1.4,.7,3.1)):
        preset(synth,i,bank,0,0)
        cc(synth,i,10,53+i*3)
        bend(synth,i,8192+round(detune*40.96))
    write=fn('fluid_synth_write_float',I,P,I,P,I,I,P,I,I)
    events=[]
    for t,k,d,v in notes:
        ch=int(np.clip((k-27)//7,0,8))
        events.extend([(t,on,(ch,k,v)),(t+d,off,(ch,k))])
    for t,val in pedals:
        for i in range(9): events.append((t,cc,(i,64,val)))
    # Allow the internal volume smoothing to settle before the first note.
    lead=SR//5
    data=np.zeros((N+lead,2),np.float32)
    ptr=data.ctypes.data
    a=0
    for t,func,args in sorted(events,key=lambda e:e[0])+[(9.6,None,())]:
        b=min(N+lead,round(SR*t)+lead)
        if b>a and write(synth,b-a,ptr,a*2,2,ptr,a*2+1,2)!=0:
            raise RuntimeError('FluidSynth 无法合成钢琴伴奏。')
        if func:func(synth,*args)
        a=b
    fn('delete_fluid_synth',None,P)(synth)
    fn('delete_fluid_settings',None,P)(settings)
    return data[lead:].astype(float)

def filt(x,hz,kind='lowpass',order=2):
    return signal.sosfilt(signal.butter(order,hz,btype=kind,fs=SR,output='sos'),x,axis=0)
def rms(x):return np.mean(x*x)**.5
def room(dry):
    # First arrivals from floor, wooden sidewalls and ceiling. Diffuse late
    # response is slightly darker than direct sound and decays in under a second.
    wet=np.zeros_like(dry); source=dry.mean(1)
    for ch in range(2):
        for delay,amp in [(.009,.099),(.016,.081),(.022,-.062),(.029,.051),(.044,.038)]:
            d=round((delay+rng.uniform(-.0019,.0019))*SR)
            wet[d:,ch]+=amp*source[:-d]
        t=np.arange(SR)/SR
        ir=rng.normal(size=SR)*np.exp(-t*9.8)*np.clip((t-.024)/.028,0,1)
        ir=filt(ir,[115,5300],'bandpass')
        ir/=np.linalg.norm(ir)
        wet[:,ch]+=.172*signal.fftconvolve(source,ir)[:N]
    return dry+wet

def lufs(x):
    result=subprocess.run(['ffmpeg','-hide_banner','-nostdin','-f','f32le','-ac','2','-ar',str(SR),
        '-i','pipe:0','-af','ebur128=peak=true','-f','null','-'],input=x.astype('<f4').tobytes(),capture_output=True,check=True)
    s=result.stderr.decode().split('Summary:')[-1]
    return float(re.search(r'I:\s+([-.0-9]+)',s)[1]),float(re.search(r'Peak:\s+([-.0-9]+)',s)[1])

def mix(output):
    x=piano()
    x=filt(filt(x,47,'highpass'),11200)
    # Warmth of the case, gentle presence reduction.
    x+=.13*filt(x,[120,530],'bandpass')-.09*filt(x,[2600,5400],'bandpass')
    x=room(x)
    # Distance to the projector booth: diffuse motor/film noise only.
    t=np.arange(N)/SR
    booth=filt(rng.normal(size=(N,2)),[125,2200],'bandpass')
    phase=2*np.pi*(18*t+.024*np.sin(3*t)+.012*np.sin(9*t))
    booth*= (1+.28*np.cos(phase)+.1*np.cos(phase*2))[:,None]
    x+=booth*(rms(x)/rms(booth))*10**(-37/20)
    x*=np.clip(np.minimum(t,(N-1)/SR-t)/.030,0,1)[:,None]
    x*=.1/rms(x)
    # Restrain only the loudest hammer attacks; preserve the breath and rests.
    power=ndimage.uniform_filter1d((x*x).mean(1),round(.051*SR))
    x/=np.maximum(1,power/.014)[:,None]**.205
    peak=ndimage.maximum_filter1d(np.max(abs(x),axis=1),round(.014*SR))
    for _ in range(3):
        gain=10**((-16.65-lufs(x)[0])/20)
        x*=gain;peak*=gain
        atten=np.minimum(1,.739/(peak+1e-10))
        atten=ndimage.uniform_filter1d(atten,round(.009*SR))
        x*=atten[:,None];peak*=atten
    print('attacks',len(notes),'loudness LUFS / dBTP',lufs(x),'RMS',20*np.log10(rms(x)))
    print('rms dB by 0.3s',np.round(10*np.log10(np.mean(x.reshape(32,-1)**2,1)),1))
    wavfile.write(output,SR,np.round(np.clip(x,-1,1)*32767).astype('<i2'))

if __name__=='__main__':
    parser=argparse.ArgumentParser(description='合成第 22 幕的 9.6 秒钢琴伴奏')
    parser.add_argument('output',nargs='?',type=Path,default=ROOT/'pit.wav',help='输出 WAV 路径')
    mix(parser.parse_args().output)
