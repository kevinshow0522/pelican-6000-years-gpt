// Attic black-figure runners, painted on the belly of an amphora.
function stadionRunner(j,x,ground,scaleX,scaleY,phase){
 const ink='#180f14',cut='#db945e',slip=j%2?'#9a3927':'#f3c98f'
 const short=.19+.045*j,run=cl(1-.66*pulse(3.38,5.8,t,.6)*(j===3?0:1))
 const hip=-106-10*run*A(S(phase*2))+.9*S(phase),lurch=short+.046*C(2*phase)
 function muscle(x1,y1,x2,y2,r1,r2,side){
  const h=Math.hypot(y2-y1,x2-x1),rot=Math.atan2(y2-y1,x2-x1)
  at(x1,y1,rot,1,()=>{
    g.beginPath();g.moveTo(-1,-r1);g.quadraticCurveTo(.51*h,-1.18*r1,h,-r2);g.lineTo(h,r2)
    g.quadraticCurveTo(.36*h,1.41*r1,-1,r1);g.closePath();paint(ink,cut,.8)
    dot(0,0,r1,ink);dot(h,0,r2,ink)
    if(side)line([.23*h,.56*r1,.53*h,.61*r1,.78*h,.56*r2],cut,1.2)
  })
 }
 function leg(a,near){
  let f=mod(a/T,1),s=cl((f-.34)/.66)
  const U=f<.34?49-105*f/.34:-56+105*sm(s)-24*S(T*s)
  const V=-9-54*S(P*pow(s,.72))*run
  let end=U*(.61+.39*run),d=Math.hypot(end,V-hip),h=Q(Math.max(1,62*62-d*d*.25))
  const k=end*.5+h*(V-hip)/d,y=(V+hip)*.5-h*end/d
  muscle(0,hip,k,y,15,8,near);muscle(k,y,end,V,8.1,4.6,near)
  at(end,V,.12+.8*S(P*pow(s,.75)),1,()=>{
   path('M-5 -3 Q-6 5 -3 9 H19 Q24 6 20 4 Q11 2 5 -5Z',ink,cut,.8)
   line([5,4,18,6],cut,.9)
  })
  if(near)path('M'+(k-4)+' '+(y-5)+' q8 -2 7 7',null,cut,1)
 }
 function arm(a,near){
  let f=-C(a-1.02),q=-.27+.98*f,el=39*S(q),y=39*C(q)
  const fore=1.53+q,fx=el+39*S(fore),fy=y+39*C(fore)
  muscle(0,0,el,y,9,6,near);muscle(el,y,fx,fy,6.5,4,near)
  at(fx,fy,-fore,1,()=>{
   path('M-4 -1L-5 9L-1 16Q4 17 6 12L6 3L1 0Z',ink,cut,.9)
   line([-2,7,4,8],cut,1)
  })
 }
 at(x,ground,0,scaleX,()=>{
  leg(phase+P,false)
  at(0,hip,lurch,1,()=>at(2,-75,0,1,()=>arm(phase+P,false)))
  path('M-14 '+(hip-18)+' q-12 16 -4 32 q18 8 33 -10l-3 -23Z',ink)
  leg(phase,true)
  at(0,hip,lurch,1,()=>{
   path('M-17 3 Q-5 -19 -18 -54 Q-29 -87 -5 -91 Q23 -94 22 -66 C22 -51 13 -49 12 -35 L14 -3 L3 5Z',ink,cut,1.25)
   path('M-10 -48 Q0 -31 16 -39 M-11 -24 Q1 -14 13 -24 M2 -54Q4 -39 2 -21 M-14 -11 Q3 -23 16 -13 M9 -76Q20 -66 19 -54',null,cut,1.33)
   path('M-18 -12L14 -17L19 0L9 5L-22 4Z',ink,cut,1.14)
   line([-17,-9,15,-13],slip,3)
   for(let y=-14;y<13;y+=5)line([y,-5,y-1,1],cut,1)
   path('M-8 -80L-8 -108L11 -106L15 -83Z',ink)
   at(2,-109,-lurch+.05+.07*C(phase),1,()=>{
    path('M-15 -14 Q-8 -29 10 -22 Q19 -19 17 -7L23 1L18 1L17 10L10 13L-3 11L-18 4Z',ink,cut,1)
    for(let n=0;n<6;n++)dot(-15+5*n,-15-6*S(n*.51),6,ink)
    if(j%2)o(-17,-5,6,13,ink)
    if(j===2)path('M3 7L17 7L11 23L1 12Z',ink,cut,.8)
    path('M5 -7 Q10 -12 16 -7 Q11 -2 5 -7M5 -13L14 -14M13 5L18 4M-4 -6 q-6 -8 -7 0 q2 8 7 5',null,cut,1.25)
    dot(13,-7,1.7,cut)
    path('M-19 -12 Q-3 -20 17 -16',null,slip,3)
    path('M-15 -12 q-11 8 -18 '+(6+6*S(phase)),null,ink,3)
   })
   at(0,-76,0,1,()=>arm(phase,true))
  })
 },scaleY)
}
const potForm='M417 -8L863 -8L878 71 Q1157 105 1234 153 C1280 192 1300 474 1231 586 Q1142 692 936 734 H344 Q138 692 49 586 C-20 474 0 192 46 153 Q123 105 402 71Z'
function potBase(){
 const save=g,old=seed
 const bg=canvas(1920,1080)
 ctx(bg,1.5);seed=2531
 rect(0,0,1280,720,rad(742,284,780,'#53352b','#1e161a','#100f14'))
 path(potForm,grad(0,0,0,720,'#ce703e','#be5428','#da7645','#df824d','#d37340','#b95433','#ee9864'), '#1b1113',5)
 g.save();g.clip(new Path2D(potForm))
 for(let j=0;j<575;j++){
  let x=r(0,1280),y=r(0,720),d=r(11,83)
  dot(x,y,d,rad(x,y,d,j%3?'#732c1b10':'#ffdeaf1f','#fff8ef00'))
 }
 for(let n=0;n<48350;n++){
  let x=r(0,1280),y=r(0,720)
  rect(x,y,r(.22,1.9),r(.43,1.6),n%2?'#fbe6b52b':'#2313241f')
 }
 g.restore()
 bg.data();potBase.cache=bg;g=save;seed=old
 return bg
}
function amphora(){
 const k='#201013',rust='#892b22',cut='#f2b676',cx=640
 g.drawImage(potBase.cache||potBase(),0,0,1280,720)
 const rot=1.53-.66*t+.54*Math.max(0,Math.min(3.82,t-2.55))-.12*e(.45,1.95,t)
 // Handles lie opposite one another on the neck, the rear one is occluded.
 for(let n=0;n<2;n++){
  const a=rot+n*P,xx=S(a)
  if(C(a)<-.14)continue
  at(cx,0,0,xx||.0001,()=>{
   path('M217 -20 C347 -56 388 -5 412 111',null,k,27)
   path('M217 -20 C347 -56 388 -5 412 111',null,'#583632',10)
   path('M218 -24 C338 -47 371 -12 406 111',null,'#a57254',2)
  },1)
 }
 g.save();g.clip(new Path2D(potForm))
 function ringBand(n,fn){
  for(let j=0;j<n;j++){
   let a=j*T/n+rot,v=C(a),u=S(a)
   if(v<0)continue
   fn(u,v,j)
  }
 }
 function band(y,bow,width,c,radius=650){
  let pts=[];for(let n=0;n<=40;n++){let q=n/20-1;pts.push(cx+radius*q,y+bow*q*q)}
  line(pts,c,width)
 }
 band(65,7,8,k);band(54,6,2,k)
 band(144,12,10,k);band(186,11,8,k);band(194,11,1.5,k)
 band(530,-5,5,k);band(539,-5,2,k)
 band(595,-6,30,k);band(615,-6,2,k)
 ringBand(30,(u,v)=>at(cx+259*u,52+2*u*u,0,v,()=>{
  for(let n=-3;n<=3;n++)o(6*n,-13,3.7,17-A(n)*1.5,k,null,0,n*.36)
  dot(0,1,5,k)
 },1))
 ringBand(55,(u,v,j)=>{
  function x(d,h){return cx+(241+350*h)*(u+v*d)}
  const high=70+2*u*u,low=137+13*u*u
  g.beginPath();g.moveTo(x(0,0),high)
  g.bezierCurveTo(x(-.054,.38),high+13,x(-.061,1),low,x(0,1),low)
  g.bezierCurveTo(x(.061,1),low,x(.054,.38),high+13,x(0,0),high);paint(j%3?k:rust,cut,.57)
  line([x(0,.34),high+23,x(0,.93),low-4],'#edaa6546',1.6)
 })
 ringBand(83,(u,v,j)=>at(cx+624*u,149+12*u*u,.03*u,v,()=>{
  line([-24,31,21,31,21,2,-18,2,-18,22,10,22,10,10,-8,10,-8,15],k,4)
  if(!(j%8))dot(-22,27,3,k)
 },1))
 ringBand(85,(u,v,j)=>{
  const x=(a,d)=>cx+a*(u+v*d)
  poly([x(583,-.032),604-6*u*u,x(583,.032),604-6*u*u,x(387,0),766-20*u*u],j%6===1?rust:k)
 })
 const goal=1074-387*t
 if(goal>-100&&goal<1350)at(goal,528,0,1,()=>{
  rect(-5,-231,10,230,k);rect(-9,-230,18,6,k);dot(0,-241,10,k)
  for(let j=0;j<13;j++)line([-5,-10-j*17,5,-17-j*17],cut,1.5)
 })
 // Four rivals converge on the line. The outer runner surges again after
 // the ruling, while the others keep running with a shorter stride.
 for(let j=0;j<4;j++){
  const intro=e(.24,3.22,t),push=e(5.6+j*.09,8.31-j*.13,t),exit=e(7.82,10.93,t)
  const xx=mix(229+140*j,101+92*j,intro)+push*[34,74,151,432][j]+exit*195+8*S(3.3*t+j)
  const yy=514+5*j-6*((xx-cx)/640)**2
  const sy=.84+j*.047,sw=Q(Math.max(.08,1-((xx-cx)/663)**2))
  const step=T*(t*(1.37+.022*j)+j*.324-.92*e(3.1,5.23,t)+.58*push)
  stadionRunner(j,xx,yy,sy*sw,sy,step)
 }
 alpha(pulse(1.25,7.26,t,.42),()=>txt('Π Ε Λ Ε Κ Α Ν Ο Σ',855-rideRef.pan,226,20,k,'DejaVu Serif'))
 rect(0,0,1280,720,grad(0,0,1280,0,'#240e0eca','#4c110f3b','#fbb26e19','#fff0ab0b','#68171c1b','#220e16c8'))
 const shine=368+44*S(.65*t)
 rect(shine-145,0,290,720,grad(shine-145,0,shine+145,0,'#fff2d300','#ffe2c310','#fff6c64b','#ffe0bb16','#fff0de00'))
 g.restore()
}
