// Each beat here moves the pelvis, neck, beak and near wing. The props below
// follow the resulting world-space landmarks rather than a second animation.
function poseA(p){
 const h=(a,b,c)=>e(a,b,t)*e(c,b,t),q=(a,b,w)=>pulse(a,b,t,w)
 if(i===1){
  const watch=q(1.7,4.68,.59),flinch=h(4.06,4.23,4.48),hop=h(4.51,4.85,5.24)
  p.dy=18*watch-21*flinch-11*hop;p.dx=20*watch-38*flinch
  p.rot=.31*watch-.32*flinch-.16*hop;p.jaw=.69*flinch
  p.wing=.5*flinch+.64*hop;p.hop=25*hop;p.lean=-.086*h(4.51,4.69,4.95)+.068*h(4.91,5.11,5.22)
  p.blink=h(4.09,4.2,4.35);p.reach=31*watch-21*hop
 }
 if(i===2){
  const look=q(1.52,2.97,.38),flick=h(2.44,2.98,3.66),fall=h(3.25,4.68,5.74),salute=h(5.74,6.17,6.76)
  p.dx=18*look-25*flick+28*fall;p.dy=13*look-21*flick+21*fall+26*salute
  p.rot=.29*look-.22*flick+.26*fall+.21*salute;p.reach=32*q(3.78,5.93,.69)
  p.wing=.48*flick+.21*salute;p.blink=h(5.99,6.16,6.32)
 }
 if(i===3){
  let seek=h(1.6,2.31,2.97),bow=h(2.63,3.05,3.57),shake=h(4.12,4.44,4.95),no=q(5.17,6.87,.32)
  p.rot=-.22*seek+.25*bow-.33*shake+.13*no;p.dy=-14*seek+33*bow-28*shake+18*no
  p.dx=23*seek-19*shake+14*S(t*13)*no;p.blink=h(2.75,2.98,3.17)
  p.jaw=shake;p.wing=.41*shake;p.reach=50*q(1.54,4.58,.88)-23*no
 }
 if(i===4){
  const look=q(2.21,4.16,.49),jolt=h(4.01,4.24,4.74),puff=h(4.84,5.24,5.92),tail=h(5.76,6.16,6.66)
  p.rot=-.28*look+.27*jolt+.23*puff-.22*tail;p.dy=-18*look+35*jolt+19*puff-14*tail
  p.dx=22*look-29*jolt+26*puff;p.jaw=.59*look+.8*puff+.29*tail
  p.wing=.57*jolt+.4*puff;p.blink=Math.max(q(4.03,4.49,.13),h(4.96,5.2,5.41));p.squash=13*jolt-9*puff
 }
 if(i===5){
  const see=h(1.64,2.49,3.58),reach=q(2.46,4.31,.61),brush=h(3.52,4.09,4.94),rise=h(5.06,5.85,6.81)
  p.rot=-.156*see+.32*brush-.11*rise;p.dx=29*reach-41*brush+15*rise
  p.dy=-14*see+39*brush-16*rise;p.blink=q(3.62,4.04,.15);p.wing=.46*brush+.42*rise
  p.jaw=.28*q(2.11,3.57,.4);p.reach=44*reach+39*rise;p.lean=-.058*rise
 }
 if(i===6){
  let tap=0
  for(let j=0;j<8;j++)tap+=h(2.01+j*.42,2.134+j*.42,2.39+j*.42)
  const catchAll=q(1.29,6.48,.61),toss=h(6.19,6.54,7.22)
  p.rot=-.09*catchAll+.11*tap-.29*toss;p.dy=-16*catchAll+16*tap-11*toss;p.dx=-15*tap+12*catchAll
  p.blink=.8*tap;p.jaw=.63*catchAll+.33*toss;p.squash=9*catchAll+6*tap
  p.wing=.22*tap+.52*toss
 }
 if(i===7){
  const reach=q(2.18,4.71,.6),tug=h(4.13,4.64,5.24),see=h(4.83,5.67,6.87)
  p.dy=31*reach-29*tug+28*see;p.dx=18*reach-35*tug+20*see;p.rot=.19*reach-.26*tug+.28*see
  p.wing=.39*tug;p.jaw=q(2.71,3.57,.32)+.87*q(4.61,5.43,.27);p.blink=h(4.34,4.58,4.76)
  p.reach=-22*reach-25*tug+20*see
 }
 if(i===8){
  const pause=h(4.32,4.91,5.84),jump=h(4.81,5.16,5.69),confused=q(5.3,7.5,.55)
  p.reach=22*pause-48*jump+confused*24*S(4.57*t);p.rot=.2*pause-.3*jump+.16*confused*S(8*t)
  p.hop=19*jump;p.lean=-.08*jump;p.wing=.69*jump+.29*confused;p.jaw=.63*jump
 }
}
function greetA(r,front){
 if((i===8)!==(!front))return
 const {x,y,cx,cy,cs,s,tip,crown,bell}=r
 const ink='#37201a',foil='#ffc566',milk='#ffebbc',rust='#b2331a'
 if(i===1&&t>=4.08&&t<5.92){
  const a=cl((t-4.08)/.48),b=cl((t-4.56)/1.2),pivot=r.front
  for(let j=0;j<6;j++){
   const u=cl(a-j*.011),d=cl(b*(1.04+.15*S(j*13))),z=19*S(j*9)
   const X=mix(cx-136*cs,pivot.x+31,u)+z-336*d,Y=mix(cy-53*cs,549,u)-(78+21*C(j*8))*S(P*u)-(35+15*C(j*3))*A(S(P*d*2))*(1-d)+7*d
   alpha(e(1,.69,d),()=>at(X,Y,7*u+11*d+j,.82+.24*C(j*12),()=>{
    poly([-14,-8,6,-14,13,6,-6,11],j%3?milk:foil,ink,1.6);line([-11,-6,4,-11,8,-5],'#fffdee',2.1);line([-5,7,10,3],ink,1.2)
   }))
  }
  for(let j=0;j<2;j++){
   const f=cl((t-4.51-j*.61)/.39)
   alpha(S(P*f),()=>{for(let n=0;n<9;n++)at((j?r.front.x:r.back.x)+5,558,-.26-n*.31,1,()=>line([11+27*f,0,29+38*f,0],milk,2.8))})
  }
 }
 if(i===1&&t>4.53&&t<5.93){
  const hub=r.local(114,-62),f=cl((t-4.53)/.59),d=cl((t-5.12)/.81),a=1.05+f*2.43
  const X=hub.x+62*s*C(a)-227*d,Y=hub.y+62*s*S(a)+d*d*64-48*S(P*d)-9*A(S(3*P*d))
  alpha(pulse(4.53,5.93,t,.12),()=>at(X,Y,a+d*12,.83,()=>{
   poly([-13,0,-1,-12,10,1,4,10],milk,ink,2);poly([-12,0,10,1,4,9],foil);line([-8,-2,-1,-9,5,-2],'#fffef3',3)
  }))
 }
 if(i===3&&t>4.28&&t<6.67){
  const f=cl((t-4.28)/2.39),d=e(4.62,6.67,t)
  alpha(pulse(4.28,6.67,t,.23),()=>at(crown.x-27-242*d,crown.y+7-21*S(3*P*d)+148*d,-.63+7*d+S(11*f),1,()=>{
   path('M-14 0 Q-1 -12 15 0 Q-2 10 -14 0Z','#47211a',ink,1.6)
   line([-17,1,8,-1],'#edaa5f',1.8)
  }))
 }
 if(i===4&&t>4.05&&t<5.78){
  const mark=r.bill(150,-4),lift=e(4.96,5.78,t)
  alpha(.77*pulse(4.05,5.78,t,.26),()=>at(mark.x+54*lift,mark.y-29*lift,r.turn+r.tilt-.097*r.opening,s,()=>{
   path('M-21 -2 Q-3 -10 23 -2 L4 0 L18 2 Q0 7 -21 -2Z','#4a281f')
   path('M-18 -4 Q3 -9 14 -5',null,'#f7be73',1.8)
  }))
 }
 if(i===5&&t>5.15&&t<6.41){
  for(let j=0;j<3;j++){
   const f=cl((t-5.15-j*.26)/.74)
   alpha(S(P*f),()=>at(bell.x,bell.y,-.18,1,()=>{
    for(let h of [-1,1]){
     const z=h*(15+22*f)
     const ring='M'+z+' -14 q'+(14*h)+' 14 0 28'
     path(ring,null,'#754321',4);path(ring,null,foil,2)
    }
   }))
  }
 }
 if(i===3&&t>1.92&&t<5.53){
  const a=.69*pulse(1.74,4.25,t,.67)-.51*pulse(4.13,7.65,t,.67)
  const u=e(1.92,2.91,t),v=e(4.28,5.53,t),f=u*(1-v),arc=S(P*u)+S(P*v)
  const X=cx+.966*cs*(-39+.94*(-107*C(a)+55*S(a))),Y=cy+cs*(-34+.966*(-274+.94*(-107*S(a)-55*C(a))))
  const xx=mix(X,crown.x-3,f),yy=mix(Y,crown.y+3,f)-67*arc
  at(xx,yy,mix(a-.13*S(3*t),.04*S(6*t),f)+.38*arc,.966*.94*cs,()=>{
   o(0,0,42,19,null,ink,4.2)
   for(let n=0;n<28;n++){
    const b=n*T/28,X=42*C(b),Y=19*S(b)
    o(X,Y,9,3.6,n%3?'#412018':'#f1d298',ink,1,b+.82);line([X,Y,X+7*C(b+.82),Y+7*S(b+.82)],'#e59752',1.25)
   }
  },.966*.94*cs*(1-.42*f+.48*arc))
 }
 if(i===4&&t>4.96&&t<6.6){
  for(let j=0;j<14;j++){
   let f=cl((t-4.96-.022*j)/1.25),a=4*f*(1-f)
   let X=tip.x+f*(121+45*S(j*3)),Y=tip.y-109*f*f+16*S(j*4)*a+10*S(9*f+j)
   alpha(.66*a,()=>dot(X,Y,9+f*24,rad(X,Y,10+f*24,'#f9ddaacc','#fde0b872','#d6a36800')))
  }
 }
 if(i===5&&t>1.51&&t<8.12){
  // Slip the loose end of the stole over the bill. It slides onto the bell.
  const X=cx-126*cs,Y=cy-206*cs,extend=e(1.56,3.58,t),slip=e(3.72,4.64,t),land=e(4.36,5.26,t),release=e(6.37,8.09,t)
  const U=mix(mix(tip.x,X-146,slip),bell.x,land),V=mix(mix(tip.y,Y+94,slip),bell.y,land)
  const approach=extend*(1-release),a=mix(X-32,U,approach)-15*extend*(1-land),b=mix(Y+41,V,approach)+13*S(4.1*t)*(1-approach)
  const up=[],low=[],fiber=[],thread=[]
  const knot=5+6*approach
  alpha(pulse(1.52,8.1,t,.36),()=>{
   for(let j=0;j<=66;j++){
    const u=j/66,h=S(P*u),theta=t*5.6+u*8.9
    const xx=mix(X,a,u)+h*(9*S(theta*.67)+16*S(P*slip)),yy=mix(Y,b,u)+h*(17+15*S(theta)-57*(1-land)+34*S(P*slip))
    const w=4+5*h+1.15*S(theta)
    up.push(xx,yy-w);low.unshift(xx,yy+w);fiber.push(xx,yy-w*.45);thread.push(xx,yy+w*.66)
   }
   poly([...up,...low],grad(X,Y,a,b,'#aa281c','#f48549','#ab2123','#f49a4c','#a11f1c'),ink,1.3)
   line(fiber,'#ffdc7e',1.6);line(thread,'#ffffc0',.9)
   at(a,b,-.55+.32*S(t*6),1,()=>{
    for(let z=0;z<7;z++)o(knot*.6*C(z*T/7),knot*.6*S(z*T/7),knot*.57,knot*.32,rust,foil,1,z*T/7)
    dot(0,0,knot*.39,foil,ink,1)
   })
  })
  for(let j=0;j<22;j++){
   const f=cl((t-3.6-j*.012)/(1.36+.72*C(j*22)))
   if(f<=0||f>=1)continue
   let X=mix(tip.x-16,x+115*s,f)-f*(122+176*S(j*21)),Y=mix(tip.y,y-163,f)-S(P*f)*(68+76*S(j*41))+98*f*f
   alpha(e(0,.11,f)*e(1,.65,f),()=>at(X,Y,j+f*7,.85,()=>{
    path('M-13 1 Q-1 -9 11 -3 Q15 4 7 6 Q0 7 -13 1Z',j%3?'#e85e39':'#ffeca2','#ffca63',1.4)
    path('M-11 0 Q4 3 12 -3',null,'#ffebb4',1.15)
   },.22+.65*A(S(j+f*9))))
  }
 }
 if(i===7&&t>2.39){
  let [ix,iy]=groomMoment().wrist
  const cast=e(2.44,3.28,t),release=e(4.33,4.72,t),pull=pulse(3.95,4.58,t,.25)
  const d=cl((t-4.43)/.68),drop=d*d
  const X=mix(cx+ix*cs,cx-74,release)-58*drop,Y=mix(mix(cy+iy*cs,cy-237,release),cy,drop)
  const x2=mix(mix(X-19,r.mouth.x-15,cast),cx-55,e(4.43,5.18,t)),y2=mix(mix(Y+68,r.mouth.y,cast)-56*S(P*cast),cy-4,drop)
  alpha(pulse(2.41,7.83,t,.26),()=>{
   for(let k=0;k<2;k++)path('M'+X+' '+Y+' Q'+((X+x2)/2)+' '+((Y+y2)/2+(48+k*21)*(1-pull)*(1-drop)+k*3-20*drop)+' '+x2+' '+y2,null,'#3b2923',1.5)
   o(x2,y2,6,4,'#ecdbb4','#422b21',1.35,.3)
   for(let j=0;j<6;j++)line([x2,y2,x2-4-j*2-6*drop,y2+13+j*.67-13*drop],'#952e20',1.2)
  })
 }
 if(i===8&&t>2.24&&t<7.76){
  const hit=t-4.83,draw=e(2.28,4.81,t),pass=e(4.88,7.76,t)
  const X=mix(1147,mix(tip.x+47,707,e(4.83,5.12,t)),draw)-579*pass,Y=451
  const spin=hit<0?0:Math.PI*e(0,.67,hit)+.38*S(12*hit)*e(1.43,.34,hit)
  alpha(pulse(2.24,7.76,t,.4),()=>{
   line([X,Y-33,X,501],ink,7);line([X-1,Y-32,X-1,501],foil,2.3)
   poly([X-14,501,X-10,490,X+10,490,X+16,501],'#385439',ink,1.4)
   at(X,Y,spin,.81,()=>{
    poly([-62,-13,25,-13,25,-26,61,0,25,26,25,13,-62,13,-50,0],'#9d3b21','#4d2b24',2.3)
    line([-47,-9,29,-9,29,-18,54,0,29,18,29,10,-47,10],foil,1.7)
    for(let z of [-33,-19,-5,9,23])line([z-4,-6,z+3,0,z-4,6],milk,2.3)
   })
  })
  if(hit>0)for(let j=0;j<6;j++){
   let f=cl((hit-.05*j)/1.76),u=X+f*(340-39*j),v=431-f*(147+22*j)
   alpha(S(P*f),()=>at(u,v,-.35,.9,()=>{
    let h=10*S(t*16+j*.85)
    path('M-14 '+h+' Q-5 '+(.9*h)+' 0 1 Q8 '+(h-1)+' 17 '+(h-2)+' Q9 '+(h+5)+' 0 5 Q-7 '+(h+3)+' -14 '+h,'#162e2b')
   }))
  }
 }
}
