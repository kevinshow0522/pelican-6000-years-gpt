// Odometer and framing are independent. All distances are in 1280-wide units.
// The motor is the foot on the pedal. The camera eases behind the bicycle,
// holds briefly over the change of material, then moves ahead to find the cast.
const routeBegin=starts.slice(1,30)
const easeEdge=x=>x<-134?0:x>134?x:(x+134)**2/536
// Integrate the deceleration and pull-away at the museum. The road,
// the two hubs and the crank all stop on the same frame.
function deliveryWait(sec){
 const f=sec-starts[28],length=2*1.2/.29
 function ramp(a){
  const d=f-a+.92,u=cl(d/1.84)
  return 1.84*u*u*u*(1-.5*u)+Math.max(d-1.84,0)
 }
 return ramp(2.805)-ramp(2.805+length)
}
function distanceAt(sec){
 let d=(sec-deliveryWait(sec))*202
 for(const mark of routeBegin){
  const s=sec-mark,z=A(s),u=cl((z-1.28)/1.10)
  const half=1.28+.55
  const acc=Math.min(1.28,z)+1.1*(u-u*u*u+.5*u**4)
  d+=205*(half+Math.sign(s)*acc)
 }
 return d
}
const stations=starts.map(distanceAt)
function camera(sec){
 let place=0
 while(place<29&&starts[place+1]<=sec+.00001)++place
 let k=(place===0||place<29&&sec-starts[place]>starts[place+1]-sec)?place+1:place
 const dt=sec-starts[k],walk=distanceAt(sec)
 // One short burst at the join. The camera then absorbs the extra
 // distance over the rest of the shot, without overshooting the rider.
 const z=cl(.5+dt/1.72)
 const pass=2*z*z*z*(10+z*(-15+6*z))-1
 const match=e(3.87,.92,A(dt))
 const running=566+71*(pass-Math.max(-1,Math.min(1,dt/4.8)))
 const tracking=mix(running,578,e(275.49,277.32,sec)*e(285.6,283.76,sec))
 const camX=walk-tracking
 const post=stations[k]-camX
 const surge=e(1.96,1.41,A(dt))
 const laneSpeed=202+205*e(2.38,1.28,A(dt))
 return {place,k,dt,tracking,camX,post,walk,match,surge,laneSpeed}
}
function positionOnStrip(n,m){
 return (n>0?easeEdge(stations[n]-m.camX):0)-
        (n<29?easeEdge(1280-(stations[n+1]-m.camX)):0)
}
// One smooth elevation profile for the whole journey. Both wheels sample it.
function terrain(x){
 return 559.6+5.3*S(x*.00581+.54)+2.9*S(.00917*x)+1.5*C(.01423*x+.62)
}
const tileBank=new Map()
function material(n){
 if(n>=29)return material(28)
 n=Math.min(29,Math.max(0,n))
 if(tileBank.has(n))return tileBank.get(n)
 const old=g,orig=i,clock=t,saved=seed,tile=canvas(1152,81)
 setup(n);ctx(tile,1.5);g.translate(0,12)
 ;[roadA,roadB,roadC][F(n/10)](n)
 const pixels=tile.getContext('2d').getImageData(0,0,1152,81).data
 tileBank.set(n,pixels)
 setup(orig);t=clock;seed=saved;g=old
 return pixels
}
const terrainBank=new Map()
function paving(n){
 if(terrainBank.has(n))return terrainBank.get(n)
 const L=stations[n],R=stations[n+1]
 const x0=2*F((L-(n?136:1300))/2),w=2*Math.ceil((R-x0+(n==29?1350:136))/2)
 const cut=canvas(w*1.5,120),ct=cut.getContext('2d'),img=ct.createImageData(w*1.5,120),pix=img.data
 const prior=material(n-1),now=material(n),next=material(n+1)
 const trans=Array.from({length:81},(_,k)=>e(0,11,k)*e(80,49,k))
 // A gently interlocking material joint. Tiles and patina on opposite
 // sides occupy one continuous physical strip, including the far edge.
 for(let j=0;j<cut.width;j++){
  const coord=x0+j/1.5,h=(terrain(coord)-535-12)*1.5,j0=F(h),frac=h-j0
  const at=mod(j+1.5*x0,1152)
  const a=coord<L+135?prior:now,b=coord<L+135?now:next
  const c=coord<L+135?L:R
  const joint=coord-c
  const scaleV=.99+.013*S(coord*.045)
  for(let k=0;k<81;k++){
   const idx=4*(at+k*1152),dst=4*((j0+k)*cut.width+j)
   const v=joint<-134?0:joint>134?1:e(-112,112,joint+9*S(k*.21)+4*C(k*.85)+.27*(k-22))
   for(let l=0;l<3;l++){
    const a0=a[idx+l],b0=b[idx+l],a1=k?a[idx-4608+l]:a0,b1=k?b[idx-4608+l]:b0
    pix[dst+l]=scaleV*mix(mix(a0,b0,v),mix(a1,b1,v),frac)
   }
   pix[dst+3]=255*trans[k]
  }
 }
 ct.putImageData(img,0,0)
 cut.data()
 if(terrainBank.size>=3)terrainBank.delete(terrainBank.keys().next().value)
 const result={x0,cut,w}
 terrainBank.set(n,result);return result
}
function pave(n,m,shift){
 const v=(n===9||n===23)?1-pulse(1.45,8.19,t,.59):n==8?1-pulse(1.4,8.17,t,.95):n==27?1-pulse(1.4,8.17,t,.26):n==0?e(2.3,4.15,t):1
 if(v<=0)return
 const {x0,cut,w}=paving(n)
 alpha(v,()=>g.drawImage(cut,x0-m.camX-shift,535,w,80))
}
function tireShadows(x,y,s,sec,ground,turn,m,shift){
 const fade=i===17?1-pulse(3.29,6.91,t,.60):i===29?e(5.32,4.13,t):i===27?1-pulse(1.4,8.17,t,.24):i===8?1-.75*pulse(1.54,8.24,t,.96):1
 if(fade<=0)return
 const heightAbove=Math.max(0,ground-y)
 const lev=fade*(1-cl(heightAbove/246))
 alpha(lev,()=>at(x,ground,turn,s,()=>{
  o(0,2,233,15,rad(0,0,228,'#1b0c1755','#23102000'))
  for(let a of [-114,114]){
   const b=i==17?(a>0?103:-132):a
   const weight=e(31,0,heightAbove)
   o(b,0,58,6,grad(b-58,0,b+58,0,'#15071e00','#0d061458','#1a151600'))
   alpha(weight,()=>{o(b,0,27,3.2,grad(b-28,0,b+28,0,'#1b0b1200','#160a18de','#15131300'));o(b,.1,11,1.4,'#1a0c14be')})
  }
 }))
}

// Block each action once, in metres travelled along its painting. The
// rider can lean sharply, but the bicycle and follow camera have inertia.
const rides=new Map()
function followOffset(n,age){
 if(!rides.has(n)){
  const was=i,clock=t,saved=seed
  const data=[]
  for(let j=0;j<=288;j++){
   t=j/30;setup(n)
   const m=camera(starts[n]+t)
   const p=pos(n,m,true)
   const q=staging({...p,a:0,terrainX:0,m,raw:true},starts[n]+t)
   data.push(q.x-m.tracking)
  }
  const curve=data.map((a,j)=>{
   let num=0,sum=0
   for(let k=-46;k<=46;k++){
    const w=Math.exp(-.5*(k/16)**2)
    num+=w*(data[j+k]||0);sum+=w
   }
   return 58*Math.tanh(.74*num/sum/58)
  })
  rides.set(n,curve)
  setup(was);t=clock;seed=saved
 }
 const q=cl(age/9.6)*288,f=F(q),table=rides.get(n)
 return mix(table[f],table[Math.min(f+1,288)],q-f)*e(1.01,2.64,age)*e(8.59,6.96,age)
}
