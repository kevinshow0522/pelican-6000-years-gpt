"""Use the original uncompressed soundtrack except during the inspection."""
import sys,wave,subprocess
import numpy as np
def pcm(name):
 return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-nostdin','-i',name,'-map','0:a','-ac','2','-ar','48000','-f','s16le','-']),'<i2').reshape(-1,2).copy()
s=48000
src=pcm(sys.argv[1])[:14601600]
cue=pcm(sys.argv[2])
assert len(src)==round(s*304.2) and len(cue)==round(s*9.6)
a,b=round(s*206.4),216*s
# Phase matched to the cut. Fade out any preceding orchestral tail within a few frames.
n=round(s*.075)
v=np.ones((b-a,1))
v[:n,0]=np.sin(np.linspace(0,np.pi/2,n))**2
v[-n:,0]=v[:n,0][::-1]
src[a:b]=np.rint(v*cue+(1-v)*src[a:b])
with wave.open(sys.argv[3],'wb') as out:
 out.setparams((2,2,s,len(src),'NONE','not compressed'))
 out.writeframes(src.astype('<i2').tobytes())
