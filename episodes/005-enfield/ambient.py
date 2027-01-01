"""Deep slow mystery drone, synthesised (no third-party audio). Usage: python ambient.py out.wav seconds"""
import sys, numpy as np, soundfile as sf
sr=48000; dur=float(sys.argv[2]); t=np.arange(int(sr*dur))/sr; g=np.random.default_rng(3)
def side(det):
    x=0*t
    # low D drone with slowly beating pairs, a minor third and fifth that drift in and out
    for f,a,rate in [(36.71,.22,.05),(73.42,.5,.07),(73.9,.4,.04),(110.0,.22,.06),(174.61,.09,.09),(220.0,.05,.11)]:
        x+=a*(.65+.35*np.sin(2*np.pi*rate*t+f))*np.sin(2*np.pi*f*det*t)
    n=np.fft.rfft(g.standard_normal(len(t))); fr=np.fft.rfftfreq(len(t),1/sr)
    w=np.fft.irfft(n*np.exp(-((fr-260)/170)**2),len(t)); x+=.3*w/np.abs(w).max()*(.6+.4*np.sin(2*np.pi*.11*t))
    for start in np.arange(1.0,dur,4.5):   # slow deep pulse
        s=np.clip(t-start,0,None); x+=.3*np.sin(2*np.pi*46*s)*np.exp(-s*1.3)*(s>0)*np.minimum(s*12,1)
    # soft minor pad in the range phone speakers can play
    for f,a,rate in [(146.83,.3,.07),(147.6,.22,.05),(220.0,.26,.09),(293.66,.2,.06),(349.23,.16,.045),(440.0,.07,.11),(587.33,.035,.08)]:
        v=np.sin(2*np.pi*f*det*t+.35*np.sin(2*np.pi*.23*t+f)); x+=a*(.55+.45*np.sin(2*np.pi*rate*t+f*det))*(v+.18*np.sin(4*np.pi*f*det*t))
    return x
y=np.stack([side(1.0),side(1.003)],1); y*=np.minimum(np.minimum(t/1.5,(dur-t)/1.0),1).clip(0)[:,None]
sf.write(sys.argv[1],.6*y/np.abs(y).max(),sr)
