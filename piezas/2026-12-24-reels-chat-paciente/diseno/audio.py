# python3 audio.py <0|1> · efectos de mensaje sintetizados (sin música), a mezclar con mudo_N.mp4
import sys,wave,numpy as np
n=int(sys.argv[1]);SR=48000
M=[([.05,1.2,2.3,3.4,4.4,5.6,6.5,7.8],10,[11.3],[12.3],15,18),([.05,1.2,2.2,3.4,4.4,5.6,6.4,7.8],10,[11.3],[],14.6,17.6)][n]
a=np.zeros(int(M[5]*SR))
def add(t,x):
    i=int(t*SR);x=x[:len(a)-i];a[i:i+len(x)]+=x
def pop(f,d=.11,v=.45):
    t=np.arange(int(d*SR))/SR;return v*np.sin(2*np.pi*(f*t+f*1.6*t*t))*np.exp(-t*38)*np.minimum(t*400,1)
def whoosh(d=.45):
    t=np.arange(int(d*SR))/SR;x=np.random.default_rng(1).normal(size=len(t));x=np.convolve(x,np.ones(24)/24,'same');return .6*x*np.sin(np.pi*t/d)**2
def ding(f,v=.22):
    t=np.arange(int(1.1*SR))/SR;return v*(np.sin(2*np.pi*f*t)+.4*np.sin(4*np.pi*f*t))*np.exp(-t*5)*np.minimum(t*300,1)
for i,t in enumerate(M[0]): add(t,pop(420 if i%2 else 620))
add(M[1]-.12,whoosh());[add(t,pop(900,.06)) for t in M[2]]
for t in M[3]: add(t,ding(659))
add(M[4]-.12,whoosh());add(M[4]+.1,ding(523));add(M[4]+.25,ding(784))
w=wave.open(f'a_{n}.wav','wb');w.setparams((1,2,SR,0,'NONE',''));w.writeframes((np.clip(a,-1,1)*32000).astype('<i2').tobytes());w.close()
