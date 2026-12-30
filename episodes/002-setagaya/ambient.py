"""Deep slow mystery drone, synthesised (no third-party audio). Usage: python ambient.py out.wav seconds"""
import sys, numpy as np, soundfile as sf
sr=48000; dur=float(sys.argv[2]); t=np.arange(int(sr*dur))/sr; g=np.random.default_rng(3)
def side(det):
    x=0*t
    # low D drone with slowly beating pairs, a minor third and fifth that drift in and out
    for f,a,rate in [(36.71,.55,.05),(73.42,.5,.07),(73.9,.4,.04),(110.0,.22,.06),(174.61,.09,.09),(220.0,.05,.11)]:
        x+=a*(.65+.35*np.sin(2*np.pi*rate*t+f))*np.sin(2*np.pi*f*det*t)
    n=np.fft.rfft(g.standard_normal(len(t))); fr=np.fft.rfftfreq(len(t),1/sr)
    w=np.fft.irfft(n*np.exp(-((fr-260)/170)**2),len(t)); x+=.3*w/np.abs(w).max()*(.6+.4*np.sin(2*np.pi*.11*t))
    for start in np.arange(1.0,dur,4.5):   # slow deep pulse
        s=np.clip(t-start,0,None); x+=.7*np.sin(2*np.pi*46*s)*np.exp(-s*1.3)*(s>0)*np.minimum(s*12,1)
    return x
y=np.stack([side(1.0),side(1.003)],1); y*=np.minimum(np.minimum(t/1.5,(dur-t)/1.0),1).clip(0)[:,None]
sf.write(sys.argv[1],.6*y/np.abs(y).max(),sr)
