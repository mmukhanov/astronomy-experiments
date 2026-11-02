import numpy as np, sys
from scipy.ndimage import median_filter
from scipy.optimize import curve_fit
from astropy.coordinates import EarthLocation, AltAz, SkyCoord, LSR
from astropy.time import Time
import astropy.units as u
d=np.loadtxt(sys.argv[1],delimiter=',')
f,cal=d[:,0],d[:,3]
c=299792.458; f0=1420.405752
v=c*(f0-f)/f0  # topocentric radial velocity, + = receding
y=median_filter(cal,21)
# baseline: linear fit over line-free windows
m=((v>40)&(v<250))
p=[0,np.median(y[m])]; r=y-np.polyval(p,v)
# geometry, mid-observation
loc=EarthLocation(lat=37.97*u.deg,lon=23.72*u.deg,height=100*u.m)
t=Time('2026-11-01T15:54:00')
z=SkyCoord(alt=90*u.deg,az=0*u.deg,frame=AltAz(obstime=t,location=loc)).icrs; z=SkyCoord(ra=z.ra,dec=z.dec,frame='icrs')
g=z.galactic; print('pointing l=%.1f b=%.1f'%(g.l.deg,g.b.deg))
# LSR correction: v_lsr = v_topo + (observer velocity toward source in LSR)
bc=z.radial_velocity_correction(kind='barycentric',obstime=t,location=loc).to(u.km/u.s).value
# solar motion wrt LSR (Schoenrich 2010) projected
U,V,W=11.1,12.24,7.25
l,b=np.radians(g.l.deg),np.radians(g.b.deg)
sol=U*np.cos(l)*np.cos(b)+V*np.sin(l)*np.cos(b)+W*np.sin(b)
corr=bc+sol; print('topo->LSR correction %+.1f km/s'%corr)
vl=v+corr
G=lambda x,*q: sum(q[i]*np.exp(-0.5*((x-q[i+1])/q[i+2])**2) for i in range(0,len(q),3))
sel=(vl>-110)&(vl<60)
p0=[15,0,8, 4,-30,15, 5,-75,15]
q,cov=curve_fit(G,vl[sel],r[sel],p0=[15,0,6, 4,-40,10, 5,-75,10],bounds=([0,-15,2, 0,-60,3, 0,-95,3],[50,15,20, 30,-20,25, 30,-60,25]),maxfev=20000)
err=np.sqrt(np.diag(cov))
R0,V0=8.2,233.0
for i in range(0,9,3):
    A,mu,s=q[i:i+3]
    # flat rotation curve: v = V0*sin l*(R0/R - 1)  -> R
    R=R0*V0*np.sin(l)/(mu+V0*np.sin(l))
    disc=R**2-(R0*np.sin(l))**2
    dist=R0*np.cos(l)+np.sqrt(disc) if disc>0 else float('nan')
    print('err v %.1f'%err[i+1]); print('peak: amp %.1f  v_LSR %+.1f km/s  sigma %.1f  -> R_gal %.1f kpc, distance %.1f kpc'%(A,mu,abs(s),R,dist))
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
fig,ax=plt.subplots(figsize=(10,5))
ax.plot(vl,r,lw=0.8,color='#888',label='spectrum (baseline removed)')
ax.plot(vl[sel],G(vl[sel],*q),color='C3',lw=2,label='3-Gaussian fit')
names=['Local arm (Orion spur)','Perseus arm','Outer arm']
for i,nm in zip(range(0,9,3),['A','B','C']):
    ax.plot(vl[sel],G(vl[sel],*q[i:i+3]),'--',lw=1)
ax.set_xlim(-160,120); ax.invert_xaxis(); ax.set_xlabel('v_LSR, km/s'); ax.set_ylabel('relative power'); ax.legend(); ax.grid(alpha=.3)
ax.set_title('PICTOR 13169936 — HI 21 cm, l=%.0f°, b=%.0f°'%(g.l.deg,g.b.deg))
fig.savefig(sys.argv[2],dpi=130,bbox_inches='tight')
