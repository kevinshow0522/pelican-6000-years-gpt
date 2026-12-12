let rideRef
function staging(q,phase){
 const p={rot:0,dx:0,dy:0,jaw:0,blink:0,wing:0,lean:0,hop:0,reach:0,squash:0,gx:0,gy:0}
 const k=i>=1&&i<=8?0:i>=10&&i<=17?1:i>=20&&i<=27?2:3
 const pose=[typeof poseA=='function'&&poseA,typeof poseB=='function'&&poseB,typeof poseC=='function'&&poseC,typeof poseD=='function'&&poseD][k]
 if(pose)pose(p)
 if(i===2)nilePose(p)
 if(!q.raw&&i>0&&i<27){
  p.dx+=p.reach*.25
  p.reach=0
 }
 // Release story beats before sharing the crossing pose on both sides.
 const drive=q.edge||0
 if(drive)for(const key in p)p[key]*=1-drive
 const thrust=(q.m?e(-1.73,-.79,q.m.dt)*e(1.62,.01,q.m.dt):0)
 const dip=.5+.5*S(2*q.a-.7)
 p.dy+=drive*5+thrust*(20+6*dip)
 p.dx+=drive*5+thrust*(22+3*dip)
 p.rot-=drive*.05+thrust*(.056+.038*dip)
 p.wing+=drive*.072+thrust*(.23+.077*dip)
 p.gy=Math.max(-1,Math.min(1,p.gy+2*p.rot))
 const {s,a,act}=q
 const x=q.x+p.reach,turn=q.turn+p.lean,y=q.y-p.hop-s*114*Math.abs(S(p.lean))*.92
const breath=S(phase*2.73),step=S(a*2-.42),bob=(1.55+drive*2.6)*step+1.13*C(a)+.85*breath
const target=(i==0?pulse(5.24,7.67,t,.57):i==16?pulse(2.91,5.88,t,.59):i==28?pulse(4.41,6.27,t,.57):0)
const opening=Math.max(p.jaw,i==0?pulse(5.71,7.27,t,.43):i==16?Math.max(pulse(2.87,3.66,t,.29),pulse(4.86,5.86,t,.34)):i==28?pulse(4.81,5.78,t,.39):0)
const glance=pulse(1.37,2.53,mod(phase,4.81),.42),headbob=1.6*S(2*a-.86)+1.6*breath-2.4*glance
const hx=p.dx+4+3.3*C(a-.55)+2.4*S(phase*2.14)+(i==9?26:i==16?10:i==28?16:6)*act,
hy=p.dy-374+headbob+(i===16?-8:i==28?7:i==9?12:0)*act-4*target,
tilt=p.rot+.129+.017*S(a-.97)-.054*glance+.012*breath+([5,6,25].includes(i)?-.24:i==16?-.206:i==9?.205:i==28?-.032:i==14?.116:i==10?.14:-.035)*act

 const weight=(i==0?e(6.84,7.18,t):i==16?1-pulse(3.19,5.57,t,.21):i==28?e(5.64,5.18,t):i==29?0:1)
 const sag=p.squash+52+16*weight+1.3*breath+2*S(2*a-1.64)+opening*6

const raised=p.wing+act*(i===2?.26:i===12?.63+.2*S(phase*9):i===14?.48:i===16?.13:0)

 const wa=.017*S(2*a-.91)+.024*S(phase*2.74)+raised
 const wheelDistance=q.m&&[8,27].includes(i)?q.m.walk:q.terrainX+p.reach
 const roll=q.m?wheelDistance/(136*.769):a
 const local=(u,v)=>({x:x+s*(u*C(turn)-v*S(turn)),y:y+s*(cycleBounce(roll)+v*C(turn)+u*S(turn))})
 const rotate=(map,X,Y,ang)=>(u,v)=>map(X+u*C(ang)-v*S(ang), Y+v*C(ang)+u*S(ang))
 const head=rotate(local,hx,hy,tilt), bill=rotate(head,9,0,-.097*opening),throat=rotate(head,10,3,.161*opening)
 const tip=bill(218,18),lower=throat(216,11),pouch=throat(64,sag+3),mouth={x:(tip.x+lower.x)*.5,y:(tip.y+lower.y)*.5}
 const wing=rotate(local,-25,-254+bob,wa)(-177,12)
 const meet=[typeof greetA=='function'&&greetA,typeof greetB=='function'&&greetB,typeof greetC=='function'&&greetC,typeof greetD=='function'&&greetD][k]
 const blink=i===29?p.blink:Math.max(p.blink,pulse(.57,.77,mod(phase+.15,3.76),.092))
 const caught=!(i===2&&t>=2&&t<6.875)&&i!==29&&(i!==0||t>=6.9)&&(i!==28||t<5.3)&&!(i===16&&t>3.18&&t<5.43)
 return {...q,p,x,y,turn,phase,roll,blink,caught,hx,hy,tilt,breath,bob,opening,sag,wa,meet,tip,lower,mouth,pouch,eye:head(3,-4),crown:head(-8,-27),wing,bell:local(96,-220),front:local(114,0),back:local(-114,0),local,head,bill,throat}
}
function interact(front){
 if(rideRef.meet){
  const saved=seed
  g.save();rideRef.meet(rideRef,front);g.restore()
  seed=saved
 }
}
