// A single continuous contour is shared by the wall, the reed and the live fish.
const caveMarks=(()=>{
 const strokes=[],body=[]
 const arc=(a,b,c,n)=>{for(let j=0;j<=n;j++){
  let u=j/n,v=1-u
  body.push([v*v*a[0]+2*u*v*b[0]+u*u*c[0],v*v*a[1]+2*u*v*b[1]+u*u*c[1]])
 }}
 arc([-80,1],[-44,-47],[42,-11],36)
 body.push([81,-33],[78,31],[42,10])
 arc([42,10],[-34,46],[-80,1],36)
 strokes.push(body,[[41,-10],[42,10]],[[45,0],[71,17],[49,0],[74,-17]],[[29,-14],[17,0],[28,13],[9,0],[18,-16],[0,0],[13,17],[-12,1],[-2,-18],[-22,0],[-10,19],[-33,2],[-24,-21]],[[-40,-20],[-33,-6],[-32,3],[-40,20]],[[-58,1],[-57,-1]])
 return strokes.map((points,i)=>{
  let len=0
  const ds=points.map(([x,y],j)=>j?len+=Math.hypot(x-points[j-1][0],y-points[j-1][1]):0)
  return {points,ds,len,start:[.62,2.15,2.31,2.76,3.51,3.87][i],end:[2.04,2.23,2.64,3.41,3.66,3.96][i],width:[5.4,4,3,3.15,3.8,8.2][i]}
 })
})()
function caveStroke(j){
 const {points,ds,len,start,end}=caveMarks[j]
 const u=cl((t-start)/(end-start)),run=(.73*u+.27*sm(u))*len
 let k=0
 while(k+1<points.length&&ds[k+1]<=run)k++
 let line=points.slice(0,k+1)
 if(k<points.length-1){
  let v=(run-ds[k])/(ds[k+1]-ds[k])
  line.push(points[k].map((x,axis)=>mix(x,points[k+1][axis],v)))
 }
 return line
}
function caveNib(){
 let j=0
 while(j<5&&caveMarks[j+1].start<=t)j++
 let [x,y]=caveStroke(j).at(-1)
 const {end}=caveMarks[j]
 if(j<5&&t>end){
  const d=e(end,caveMarks[j+1].start,t),[X,Y]=caveMarks[j+1].points[0]
  x=mix(x,X,d);y=mix(y,Y,d)-9*S(d*P)
 }
 const lift=e(3.97,4.65,t)
 x=mix(x,-150,lift);y=mix(y,113,lift)
 const bx=-200-x,by=-248+y
 // The painter faces right in this scene. Pull the wrist back along the reed.
 let l=Math.hypot(bx+28,by+245)
 const len=Math.min(l-29,90)
 const wx=bx+len*(-28-bx)/l,wy=by+len*(-245-by)/l+28*(1-lift)
 return {wx,wy,bx,by}
}
function caveMotion(pan,cs){
 const X=439-pan+200*cs, Y=531-248*cs
 const v=e(4.01,4.81,t),fall=cl((t-4.12)/1.43),coil=e(5.28,5.63,t)
 const jump=cl((t-5.55)/1.35),dip=e(6.62,6.9,t)
 const berth=e(6.29,6.56,t)
 const point=rideRef.head(290-127*e(6.50,6.917,t),17+10*dip)
 const crest=cl((t-5.55)/1.02)
 const apex=cl((jump-.76)/.24)
 let x=mix(X,892,sm(fall)),y=mix(Y,477,fall*fall)-35*S(fall*P)
 x=mix(mix(x,802,sm(crest))+36*S(P*crest),point.x,berth)
 y=mix(mix(y,226,sm(crest))-113*S(P*crest),point.y,berth)
 const tilt=mix(mix(-2.08*v,1.27,coil)-1.71*e(.46,.83,crest),rideRef.turn+rideRef.tilt,berth)
 const size=cs-.45*v-.19*dip
 return {x,y,v,tilt,size,fall,coil,jump}
}
function caveOpening(x,y,s,cx,cy,cs,pan){
 if(t>=6.9)return
 const m=caveMotion(pan,cs),{fall,coil,jump}=m
 const pigment='#752418',ink='#471518',bone='#ffdb85'
 const life=e(3.90,4.42,t)*e(6.91,6.76,t)
 const tail=life*13*S(16*t)
 const animate=([u,v])=>[u,v+tail*e(25,81,u)]
 alpha(pulse(3.89,4.88,t,.3),()=>{
   dot(m.x,m.y,160,rad(m.x,m.y,160,'#ffe992bf','#ffcf6229','#ffab3300'))
   for(let n=0;n<17;n++){
     const d=mod(n*.67+(t-3.99)*1.62,1)
     alpha(1-d,()=>dot(m.x+117*d*C(n*5),m.y+91*d*S(n*5),2+(n%3),n%2?bone:pigment))
   }
 })
 if(t>=5.46){
   for(let j=0;j<4;j++){
    const q=cl((t-5.46-j*.08)/.59)
    alpha(.79*S(q*P),()=>o(893,529,47+139*q,6+11*q,null,pigment,2))
   }
   for(let j=0;j<23;j++){
    let f=cl((t-5.49-j*.004)/.61)
    if(f>0&&f<1)o(891+142*f*C(j*37),518-(53+j*4)*4*f*(1-f),2,4.3,bone,null,0,.51*C(j*37))
   }
 }
 at(m.x,m.y,m.tilt,m.size,()=>{
  alpha(life,()=>{
   poly(caveMarks[0].points.flatMap(animate),grad(0,-26,0,26,'#ffcc66','#fff2b2','#f8c266'))
   poly([-24,-19,-9,-39,22,-22,35,-14],pigment,ink,2)
   poly([0,21,23,38,22,16],pigment,ink,2)
  })
  caveMarks.forEach((stroke,j)=>{
   if(t<stroke.start)return
   const q=caveStroke(j).map(animate)
   if(q.length<=1)return
   line(q.flat(),pigment,stroke.width)
   for(let k=0;k<q.length-1;k++){
    const [x,y]=q[k],[u,v]=q[k+1],a=Math.hypot(x-u,y-v),N=1+F(a/5)
    for(let m=0;m<N;m++){
     const l=(j*238+k)*43+m*13
     o(mix(x,u,m/N)+1.8*C(l*4),mix(y,v,m/N)+2.1*S(l*7),.82,1.04,l%3?'#3e160f8a':'#ffb75e9e')
    }
   }
  })
  if(t>=3.85&&t<4.96)alpha(pulse(3.86,4.96,t,.23),()=>{dot(-57,0,7,ink);dot(-59,-2,2.35,bone)})
 })
}
