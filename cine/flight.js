// All times are seconds from the bell for the last gallery, at 04:48.
function flightPath(v){
 const z=e(9.11,13.21,v),rise=e(8.48,9.43,v),last=e(13.08,16.36,v)
 return {x:578-74*e(8.38,9.57,v)+542*z+51*last,
  y:560-38*rise-274*e(9.65,13.41,v)-24*last-14*S(1.92*v)*pulse(9.82,13.15,v,1.04),
  s:.769-.679*e(10.09,13.27,v)-.045*last,turn:-.215*rise-.39*e(9.08,10.65,v)+.055*e(11.12,13.45,v)}
}
function orbitPose(p){
 const hit=(v,w)=>pulse(v-w,v+w,t,w),hold=(v,u,d)=>pulse(v,u,t,d)
 const read=hold(1.92,3.61,.54),sigh=hold(3.12,5.48,.59),shrug=hit(4.38,.54)
 const peck=hit(5.67,.48),spring=hit(6.03,.32),lift=hit(8.18,.34),blast=hold(8.52,11.76,.54)
 p.rot=-.188*read+.128*sigh+.146*shrug-.118*peck+.11*spring+.035*lift-.11*blast
 p.dx=-19*read-17*sigh-12*shrug+29*peck-13*spring-8*lift+24*blast
 p.dy=-16*read+24*sigh+16*shrug-26*peck+8*spring+12*lift+15*blast
 p.squash=5*sigh+7*shrug-4*peck
 p.wing=.29*read-.21*sigh-.115*shrug+.44*peck+.44*hold(6.53,7.97,.43)+.55*blast
 p.blink=hit(2.12,.1)+hit(3.17,.146)+hit(4.31,.26)+hit(5.3,.12)+hit(6.07,.119)+hit(8.2,.112)+hit(9.19,.16)
 p.jaw=.35*hit(2.36,.27)+.21*shrug
 // The brakes engage, the eyes go up, then the shoulders go down.
 const close=faceCut(),up=e(3.07,3.70,t),release=e(4.42,4.91,t)
 p.rot=mix(p.rot,-.148-.100*up+.416*release,close)
 p.blink=mix(p.blink,hit(4.604,.175),close)
 p.dx=mix(p.dx,-19-9*up+8*release,close)
 p.dy=mix(p.dy,-16-8*up+51*release,close)
 p.jaw*=1-close
}
function faceCut(){return e(2.53,3.12,t)*e(5.31,4.72,t)}
function courierEyes(q){
 const close=faceCut(),up=e(3.10,3.79,t),release=e(4.53,4.69,t)
 const slow=mix(pulse(3.11,5.36,t,.39),.25*up+.75*e(4.43,4.75,t),close)
 const look=mix(pulse(2.01,3.25,t,.22),1-e(3.12,3.71,t),close)
 const size=mix(1+e(1.64,2.4,t)*.45+.21*look-.24*e(6.12,6.78,t),1.68-.095*e(4.41,4.77,t),close)
 const ink='#182136'
 at(3,-5,0,size,()=>{
  // Follow a bowed arc along the upper lid, then disappear under the blink.
  const X=mix(1.97+1.01*look-4.65*e(3.23,3.72,t)*e(5.28,4.73,t),mix(4.15*C(up*2.39),-2.07,release),close)
  const Y=mix(1.14-3.2*look,mix(-1.82-8.62*e(3.10,3.66,t)+1.57*e(3.54,3.83,t),.79,release),close)
  const lid=mix(mix(-8.4,-1.28,slow)+1.4*pulse(4.41,5.08,t,.25),-9.3+1.34*e(3.38,3.87,t)+8.55*e(4.43,4.75,t),close)
  o(0,0,9.88,8.8,'#e78333',ink,1.16)
  g.save()
  o(0,0,9,7.9,close?rad(2,3,13,'#fffefa','#fffbef','#e0dcd5','#aa9d9b'):'#fffcec')
  g.clip()
  dot(X,Y,5.67,close?rad(X,Y,5.67,'#98501a','#d09418','#ffd674','#ba540d'):'#d79321',ink,.7)
  if(close)alpha(.66*close,()=>{
    for(let j=0;j<46;j++)at(X,Y,.13659*j,1,()=>line([3.35,.43,5.01+.17*C(j*16),0],j%2?'#ffedab':'#8e4d1e',.118))
  })
  dot(X,Y,3.89,ink)
  dot(X+1.27,Y-1.7,1.18,'#fff')
  if(close)alpha(close,()=>{dot(X-1.73,Y+2.8,.49,'#fff');dot(X+2.79,Y-2.78,.36,'#fff')})
  let b=lid+q.blink*(8.7-lid)
  if(close)path('M-12 -11 L12 -11 L12 '+(b+slow+1.3)+' Q1 '+b+' -12 '+(b+.2)+' Z','#63353542')
  path('M-12 -11 L12 -11 L12 '+(b+slow)+' Q1 '+(b-1.4)+' -12 '+(b-1.2)+' Z','#efa83f',ink,1.63)
  if(slow>.06)path('M-13 8 Q0 '+(10-3*slow)+' 13 6 L13 11 L-13 11Z','#dc8225',ink,.8)
  g.restore()
  const yy=-9.55-3*look+1.84*slow-close*(1.21+1.07*up-1.16*release)
  path('M-10 '+(yy-2.9*slow)+' Q-1 '+(yy-2.7-1.7*look)+' 10 '+(yy+1.52*slow)+' Q-1 '+(yy+.24)+' -10 '+(yy+.86-2*slow),ink)
  alpha(.85*slow,()=>path('M-7 9 Q-1 12 6 9 M-5 12 L-2 13',null,'#754831',.75))
 })
}
// Dolly onto the courier after braking, then widen to see each piece lock.
function framing(){
 const read=e(2.17,3.26,t)*e(5.85,5.02,t)
 const med=e(2.17,3.26,t)*e(8.93,8.23,t)
 const mag=1+1.57*read+.47*med
 const X=578-117*read+18*med,Y=272-7*read-34*med
 const cut=faceCut()
 if(!cut)return {mag,X:X-mag*578,Y:Y-mag*272}
 const {eye,m}=rideRef,ax=eye.x+positionOnStrip(29,m),ay=eye.y
 const z=mix(mag,10.25,cut)
 return {mag:z,X:mix(X+mag*(ax-578),431,cut)-z*ax,Y:mix(Y+mag*(ay-272),399,cut)-z*ay}
}
function reactionCamera(){
 const {mag,X,Y}=framing()
 if(mag===1)return
 ctx(aux);g.drawImage(world,0,0);aux.data()
 ctx(world,scale)
 g.imageSmoothingQuality='high'
 g.drawImage(aux,X,Y,1280*mag,720*mag)
 // Resolve the ink and highlights at final output scale, with the museum out of focus.
 if(faceCut()){
  const r=rideRef
  at(X+mag*(r.x+positionOnStrip(29,r.m)),Y+mag*r.y,r.turn,mag*r.s,()=>novelBird(r.a,r.act,r.phase))
 }
}
function nextOrder(){
 const {mag,X,Y}=framing()
 const read=pulse(3.18,5.37,t,.35)
 const yes=e(5.644,5.728,t),a=pulse(1.82,6.25,t,.29)
 const ink='#1b1a2b',ocean='#007762'
 const x=983+31*read,y=109-227*(1-a)
 alpha(a,()=>at(x,y,0,.926,()=>{
  g.shadowColor='#25113443';g.shadowBlur=25;g.shadowOffsetY=6
  rect(-231,-91,462,176,'#fffdf7',null,0,20)
  g.shadowBlur=0;g.shadowOffsetY=0
  rect(-231,-91,462,176,null,'#69371a3b',1.5,20)
  txt('叮！您有新的订单',-200,-56,22,ink,'Hei','left')
  txt('鲜鱼 × 1',200,-56,19,'#605858','Thin','right')
  line([-203,-33,202,-33],'#dfd9cd',1.1)
  at(-161,22,.22,.64,()=>redPlanet(false))
  txt('火星',-103,0,34,'#b13f1d','Hei','left')
  txt('·    公元 2126 年',-19,2,22,ink,'Thin','left')
  txt('预计送达　马上',-102,47,20,'#705744','Thin','left')
 }))
 const push=pulse(5.52,5.85,t,.14)
 alpha(pulse(4.71,6.24,t,.22),()=>at(982,213+6*push,0,1-.11*push,()=>{
  rect(-75,-24,150,54,'#1c141e7a',null,0,27)
  rect(-75,-28,150,54,yes>.38?ocean:'#ffc42f','#ffffdc',2,27)
  txt(yes>.38?'已接单':'接单',0,-2,24,yes>.38?'#fff':ink,'Hei')
 }))
 if(yes&&t<6.14)alpha(e(6.14,5.7,t),()=>o(982,219,73+82*e(5.63,6.14,t),28+55*e(5.63,6.14,t),null,'#ffcc3d',3))
 const eye=rideRef.eye
 for(let j=0;j<3;j++){
  const u=e(3.41+.211*j,3.57+.211*j,t)
  alpha(u*e(4.76,4.48,t),()=>{
   let xx=X+eye.x*mag-179+j*38,yy=Y+eye.y*mag-98-9*S(P*u)-j*5
   xx=mix(xx,919+j*53,faceCut())
   yy=mix(yy,249-9*S(P*u),faceCut())
   dot(xx,yy,10+3*faceCut(),ink,'#fff6d9',2)
  })
 }
 alpha(pulse(4.93,5.42,t,.15),()=>{
  const x1=X+rideRef.tip.x*mag,y1=Y+rideRef.tip.y*mag
  at(x1+41+28*(t-4.93),y1+29,.32,1,()=>{
   path('M-25 -7 Q9 -13 34 -30 M-19 0 Q-1 3 26 0 M-21 7 Q3 12 12 22',null,'#674530ad',3)
  })
 })
 if(t>=11.86)finalCard(t-5.68)
}
function redPlanet(large){
 const old=seed
 seed=4514
 dot(0,0,65,rad(-27,-31,101,'#ffdfa0','#fd9c57','#e35632','#7c2631','#281438'),'#febd83',1.1)
 g.save();g.clip()
 for(let j=0;j<124;j++){
  let x=r(-92,61),y=r(-65,63),w=r(3,26)
  const pts=[]
  for(let l=0;l<22;l++)pts.push(x+l*w/15,y+2.3*C(l*.36+j)+r(-1,1))
  poly([...pts,x+w,y+r(2,5),x,y+3],pick(['#70142738','#ffedbe44','#f08c4146','#ffa03f39']))
 }
 for(let d=0;d<(large?90:9);d++){
  let x=r(-62,62),y=r(-65,65),h=r(.26,3.73)
  o(x,y,h,h*.6,'#91363470','#ffc48795',.23,.012*x)
 }
 path('M-64 6 Q-35 -9 -20 -3 L-30 0 L-24 3 L-12 -2 L8 6 L16 4 L30 12 L6 8 L-6 11 L-25 4 L-44 7 L-56 13Z','#7422316e')
 path('M-54 -50 Q-29 -45 -11 -54 L-3 -51 L11 -54 L25 -55 L35 -63 L-33 -73Z','#fff5dfbe')
 dot(0,0,67,rad(-35,-38,105,'#ffa45d00','#ff832000','#c4222926','#391436ad','#100a25f7'))
 g.restore()
 seed=old
}
function deepSpace(tm){
 const u=e(10.22,15.95,tm)
 const x=1090+72*u,y=110,d=2.077
 at(x,y,.219,d,()=>{
  dot(0,0,119,rad(0,0,119,'#fd6e40bc','#f15a363a','#e63a2600'))
  approachPlate()
 })
 const saved=seed;seed=556
 alpha(pulse(10.77,13.65,tm,.42),()=>{
  for(let j=0;j<67;j++){
   const X=mod(r(0,1440)-tm*r(240,691),1440),Y=mod(r(0,741)+tm*115,741)
   if(Math.hypot(X-x,Y-y)<d*67)continue
   const L=16+34*S(8*j)**2
   line([X,Y,X+L,Y-.41*L],grad(X,Y,X+L,Y,'#9ffaff00','#b0ebff5b'),r(.34,1.54))
  }
 })
 seed=saved
}
function thruster(x,y,s){
 const on=e(8.45,9.14,t)*e(16.3,15.7,t)
 if(on<=0)return
 const old=seed
 seed=367
 alpha(on,()=>at(x,y,rideRef.turn,s,()=>at(-205,-146,0,1,()=>{
  let d=(108+425*e(8.79,10.09,t)+756*e(10.62,12.99,t))*on*(1-.6*e(12.02,13.88,t))
  for(let l=0;l<4;l++){
   const L=d*(1.28-.22*l)*(.93+.08*C(t*44+l))
   const w=66-l*14
   path('M4 -15 Q'+(-.29*L)+' -'+w+' -'+L+' -8 Q'+(-.34*L)+' '+(w+24)+' 4 13Z',grad(-L,0,0,0,'#ff661700',['#f7633722','#ffa134ad','#fffca5f7','#e7ffff'][l],l>1?'#ffffff':'#ffce78cc'))
  }
  for(let j=0;j<68;j++){
   const q=mod(r(1,2)*t+r(0,1),1),x=-d*q,y=r(-104,104)*q
   alpha(S(q*P),()=>line([x,y,x-19-66*q,y*1.08],j%3?'#ffb632':'#fff3bf',r(1.4,4.4)))
  }
  dot(0,0,130,rad(0,0,130,'#fff9d1','#ff66225d','#ff491400'))
 })))
 alpha(pulse(8.52,9.75,t,.33),()=>{
  for(let j=0;j<37;j++){
   const u=cl((t-8.53-r(0,.7))/.65)
   const X=x-145-u*r(190,485),Y=516+r(0,36)-u*r(26,146),d=31+u*74
   alpha(S(P*u),()=>dot(X,Y,d,rad(X,Y,d,'#ffdba6b8','#f4c9866f','#cc7e7000')))
  }
 })
 seed=old
}
function parcel(){
 const c='#231c34'
 rect(-42,-23,84,48,grad(-18,-25,-9,28,'#ffe690','#ffbe27','#f58c16'),c,2,6)
 rect(-44,-24,88,13,'#ffd351',c,2,4)
 rect(-32,-24,5,46,c);rect(26,-24,5,46,c)
 path('M-20 5 Q-8 -6 8 1 L18 -6 L17 4 L18 12 L7 8 Q-8 17 -20 5Z',c)
 dot(-12,4,1.8,'#fff7d6')
}
// Original end card in the same sky, while the courier is still en route.
function finalCard(t){
  alpha(e(6.76,7.33,t),()=>{
   rect(0,0,1280,720,grad(0,0,0,720,'#08082230','#040615b5','#0e0d22fb'))
   for(let j=0;j<165;j++){let a=.2+.14*S(j+t*2);alpha(a,()=>dot(mod(j*71.8,1280),mod(j*533.2,720),1.1+1.2*C(j)*C(j),cream))}
   at(0,18*(1-e(6.81,7.57,t)),0,1,()=>{
    g.shadowBlur=18;g.shadowColor='#ffa33c97';titleType(596,239,98,grad(0,171,0,299,'#ffe698','#fff5d5','#e3a45d'));g.shadowBlur=0
    txt('一 份 迟 到 了 六 千 年 的 外 卖',596,338,26,'#ece2d6')
    line([328,393,865,393],'#ffd47c8e',1.1);rect(565,381,62,23,'#161226');fish(596,393,.49,0,gold)
    alpha(e(7.35,7.9,t),()=>{
     for(let [z,word,value] of [[363,'配送时长','6026 年'],[596,'准时率','0%'],[829,'好评率','80%']]){
      txt(word,z,449,18,'#ddd5ca','Thin');txt(value,z,498,38,gold,'Hei')
     }
     for(let x of [480,712])line([x,441,x,512],'#b69d7d70',1.2)
    })
    alpha(e(8.19,8.61,t),()=>{dot(441,593,5,'#f77445');txt('下一单     火星 · 2126 年    （配送中）',610,593,18,'#e2dbea','Thin')})
   })
  })
}
// A larger hand-painted plate is needed for the approach. Keep all marks
// attached to the surface while the camera crosses its edge.
function approachPlate(){
 if(!approachPlate.sheet){
  const old=g,save=seed
  const sheet=canvas(1800,1800)
  ctx(sheet,13.42);g.translate(67,67)
  redPlanet(true)
  seed=179
  g.save();g.beginPath();g.arc(0,0,64.9,0,T);g.clip()
  for(let j=0;j<8400;j++){
   const x=r(-67,67),y=r(-67,67),d=r(.24,6.51),a=.03*S(.31*x)+.13*C(.26*y)
   o(x,y,d,r(.02,.39),pick(['#5a1b220c','#fdd3800b','#5c1a330b','#e6976111']),null,0,a)
  }
  for(let j=0;j<181;j++){
   const x=r(-65,65),y=r(-59,62),d=r(.23,1.92)
   at(x,y,r(-.34,.19),d,()=>{
    o(0,0,1,.54,'#692c3344','#ffdf9b44',.055)
    path('M-1 0 Q-.14 .65 .96 .05 Q.39 1.02 -1 0','#ffcd9588')
    path('M-1 0 Q-.13 -.93 .96 .05 Q-.16 -.55 -1 0','#5a16255e')
   })
  }
  for(let j=0;j<35300;j++)dot(r(-64,64),r(-61,61),r(.014,.19),j%3?'#2e101b12':'#ffe2a116')
  g.restore()
  sheet.data();approachPlate.sheet=sheet
  g=old;seed=save
 }
 g.drawImage(approachPlate.sheet,-67,-67,134,134)
}
