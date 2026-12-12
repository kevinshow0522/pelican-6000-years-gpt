// The last eight historical exchanges are tied to the actual nail of the bill.
function poseC(p){
 const hold=(a,b,d=.3)=>pulse(a,b,t,d),hit=(a,d=.35)=>hold(a-d,a+d,d)
 if(i===20){
  const lean=hold(1.6,5.37,.77),rake=hit(3.8,.4)+hit(4.87,.43),flick=hit(4.11,.31)+hit(5.18,.31)
  p.dx=23*lean-24*flick;p.rot=.12*lean-.32*rake+.12*flick-.21*hold(5.45,6.55,.51)
  p.reach=39*lean-29*hold(5.04,7.92,.93);p.dy=14*lean-22*rake;p.wing=.42*rake;p.jaw=.37*flick;p.gy=-.6*lean
 }else if(i===21){
  mimePose(p,t)
 }else if(i===22){
  const eyes=hold(3.38,6.86,.91),shake=hold(5.31,6.84,.29),flick=S((t-5.31)*16)*shake
  p.rot=.165*eyes+.146*flick-.285*hit(5.69,.32);p.blink=hit(5.65,.21)+hit(6.36,.13)
  p.dy=16*eyes-18*flick;p.dx=-18*eyes+13*flick;p.wing=.31*eyes+.24*shake;p.squash=10*flick
  p.gy=eyes;p.gx=-.73*eyes;p.jaw=.51*shake;p.reach=-27*shake
 }else if(i===23){
  const lean=hold(1.6,4.71,.82),tickle=hit(3.24,.46),sniff=hit(4.01,.35),sneeze=hit(4.36,.29),flutter=hold(4.88,7.91,.68)
  p.dx=15*lean-24*sniff+21*sneeze;p.dy=11*lean-14*tickle-25*sniff+26*sneeze
  p.rot=.062*lean-.19*tickle-.29*sniff+.21*sneeze+.19*flutter
  p.reach=-45*lean+24*flutter;p.wing=.22*tickle+.62*sneeze;p.blink=hit(3.32,.14)+hit(4.32,.24)
  p.jaw=.92*sneeze;p.squash=-11*sneeze;p.gy=.5*flutter
 }else if(i===24){
  const caller=hold(2.52,4.81,.66),snub=hit(3.41,.51),speak=hold(4.62,7.35,.4),beats=.5+.5*C(14*t+.37*S(5*t)),wave=speak*(.5-.5*C((t-4.76)*T))
  p.reach=38*caller+21*wave;p.dx=-24*snub+49*wave;p.rot=-.155*caller+.148*snub+(.055-.19*beats)*speak
  p.jaw=.91*beats*speak;p.blink=hit(3.43,.14);p.wing=.44*wave+.24*snub;p.squash=8*beats*speak;p.dy=-17*snub+11*wave
 }else if(i===25){
  const turn=hold(2.85,6.88,.64),follow=hold(3.27,4.95,.58),catching=hit(4.91,.44),sling=hit(5.26,.39)
  p.rot=turn*.12-.30*follow+.19*catching-.30*sling
  p.dy=35*catching-21*sling;p.dx=21*turn-13*catching;p.reach=47*turn;p.wing=.58*sling+.24*follow
  p.blink=hit(4.94,.15);p.squash=9*catching;p.gy=-.47*follow-.41*turn;p.hop=11*sling
 }else if(i===26){
  const peek=hold(1.7,3.98,.58),jump=hit(3.98,.36),impact=hit(4.25,.33),spritz=hold(4.43,6.31,.42)
  p.rot=-.23*peek+.065*jump+.31*impact-.11*spritz;p.dy=-13*peek+21*impact;p.dx=24*jump-24*impact
  p.wing=.6*jump+.24*spritz;p.blink=hit(4.15,.19);p.jaw=.63*spritz*(.5+.5*C(11*t));p.squash=13*impact

 }
}

function greetC(r,front){
 if(!front||t<1.27||t>8.27)return
 const {x,y,cx,cy,cs,pan,tip,mouth,hand}=r
 const hold=(a,b,d=.3)=>pulse(a,b,t,d)
 function arc(X,Y,r,start,end,c,w){g.beginPath();g.arc(X,Y,r,start,end);g.strokeStyle=c;g.lineWidth=w;g.stroke()}
 if(i===20){
  for(let k=0;k<2;k++){
   let beat=k?4.87:3.8,u=cl((t-beat)/.49)
   alpha(S(P*u),()=>{for(let a of [0,1])arc(tip.x,tip.y,13+11*a+40*u,.2,2.13,a?'#f4dfa1':'#2f1a11',3)})
   for(let j=0;j<3;j++){
    const v=cl((t-beat-.093*j)/1.77)
    alpha(hold(beat+j*.093,beat+1.77+j*.093,.23),()=>at(848-pan+24*j+203*v+19*S(6*v),306-26*j-129*v+30*C(j+9*v),-.48+.7*S(5*v+j),.94+.26*C(j+v),()=>{
     const c='#33211b',k='#ffe5a3'
     poly([-12,1,0,-8,11,0,-2,10],c,k,2)
     path('M8 0 L8 -41 L32 -31 L29 -15 L12 -30 L12 0Z',c,k,1.6)
     line([16,-35,26,-28],k,1.2)
    }))
   }
  }
 }
 if(i===21){
  const ivory='#fff5de',ink='#1a1615'
  for(let j=0;j<3;j++){
   let u=cl((t-2.53-.08*j)/.38)
   const x=mix(cx-55*cs,tip.x+9,u),y=mix(cy-308*cs,tip.y,u)
   alpha(S(P*u),()=>{for(let col of [ink,ivory])arc(x+25,y,23+17*u,P-.68,P+.68,col,col===ink?8:4)})
  }
  for(let j=0;j<7;j++){
   const v=cl((t-2.89-.05*j)/.54)
   alpha(S(P*v),()=>o(r.back.x-v*91-7*j,r.back.y-17*v-8*S(5*j)-4,v*34+1,8+v*7,ivory+'c0',ink,1.5))
  }
  alpha(hold(5.73,7.38,.32),()=>at(tip.x+32,tip.y-39,-.17,.91+.15*C(6*t),()=>{
   txt('?',2,3,51,ink,'DejaVu Serif');txt('?',0,0,51,ivory,'DejaVu Serif')
  }))
 }
 if(i===22){
  for(let j=0;j<10;j++){
   const v=cl((t-5.49-.2*j)/.87)
   const px=tip.x+(41+71*A(S(j*.77)))*v,py=tip.y-4-4*v*(1-v)*(48+57*A(C(j)))+v*v*(559-tip.y)
   alpha(hold(5.49+.2*j,Math.min(8.2,6.36+.2*j),.16),()=>at(px,py,9*v+j,.95,()=>{
    for(let k=-1;k<=1;k++)for(let l of [-1,1])line([0,0,7*k,3*l,9*k+2*S(t*28),9*l],'#241813',1.57)
    o(-7,0,6,4.2,'#20171b','#ffcf78',.9);dot(1,0,3.5,'#221812');dot(7,0,3.4,'#251a13')
   }))
  }
 }
 if(i===23){
  const u=e(1.31,3.04,t),v=e(4.25,6.72,t),z=hold(1.31,7.44,.47)
  const X=mix(mix(1232-pan,tip.x+3,u),883+69*S(9*v),v)
  const Y=mix(mix(309,tip.y-16,u)-101*S(P*u),553,v)-178*S(P*v)
  alpha(z,()=>at(X,Y,-1.31+u*2.42+7*v+.22*S(6*t),.85,()=>{
    path('M-6 22 Q-39 5 5 -36 Q29 -3 2 21Z',grad(0,-36,0,23,'#ad293b','#df786b','#f8cfa9d9'),'#942a3690',1.27)
    path('M-6 22 Q0 -5 5 -36 M-3 14 Q14 -6 6 -24',null,'#9c293590',.98)
  }))
  for(let j=0;j<3;j++){
   const w=cl((t-6.47-.15*j)/1.18)
   alpha(.61*S(P*w),()=>o(883+69*S(9),560,9+92*w,2+13*w,null,'#2e3838',1.1))
  }
  // The wake of the falling petal startles a minnow.
  const swim=e(6.66,7.93,t)
  alpha(hold(6.27,8.03,.29),()=>at(934+229*swim,565-22*S(P*swim),-.21*C(P*swim),1,()=>{
   path('M-19 0 Q5 -13 21 -1 Q11 10 -19 0',grad(-18,0,17,0,'#272f3933','#1e2f35cb'))
   poly([-16,0,-33,-7+7*S(t*24),-30,2,-32,8+7*S(t*24)],'#2030399b')
   dot(13,-2,1.34,'#f0e6d1')
   path('M-17 3 Q-43 5 -57 9 M-27 -2 Q-40 -4 -50 -2',null,'#24393776',1)
  }))
 }
 if(i===24){
  const dark='#1c1224',gold='#fff29c'
  for(let n=0;n<3;n++){
   const dt=t-(4.9+n*.76)
   for(let j=0;j<3;j++){
    const u=cl((dt-j*.081)/.61)
    const X=mix(mouth.x+12,cx-146*cs,u)
    alpha(S(P*u),()=>{for(let c of [dark,gold])arc(X-42,mouth.y+4,45+32*u,-.74,.6,c,c===dark?10:4)})
   }
  }
 }
 if(i===25&&hand){
  // Twice parabolic in lunar gravity: hand, bill and back to the same glove.
  let left=cl((t-3.49)/1.42),right=cl((t-5.26)/1.51),u=left-right
  const age=Math.max(0,t-6.77),recoil=12*S(21*age)*Math.exp(-6*age)
  const bx=mix(hand.x-10,tip.x-4,u),by=recoil+mix(hand.y-23,tip.y-25,u)-4*(73*left*(1-left)+67*right*(1-right))
  alpha(hold(2.81,7.56,.42),()=>o(bx,560,21-(560-by)*.017,3,"#17172480"))
  alpha(hold(2.81,7.56,.42),()=>at(bx,by,4.9*left+5.4*right,1.22,()=>{
   const moon='M-20 -6 L-12 -18 L6 -17 L21 -6 L17 11 L5 19 L-17 12Z'
   path(moon,grad(-10,-16,9,16,'#fafaf6','#969696','#31313b'),'#212123',3)
   poly([-20,-6,-12,-18,-2,-7,-8,4],'#efefeb');poly([-2,-7,21,-6,17,11,7,4],'#737374')
   o(2,1,6,4,'#504d4f','#dbdadb',1,-.4);o(-10,-9,3,2,'#53525b')
   dot(-10,9,2,'#494957');o(10,-8,4,2,'#5f6060')
  }))
  if(age>0)alpha(hold(6.77,7.56,.13),()=>at(hand.x-10,hand.y-8+recoil,0,1,()=>{
   path("M-21 -2 Q-5 8 14 -6 Q27 -11 22 0 Q4 17 -17 9Z","#eeeef2","#222125",2)
   line([-10,2,-10,9,0,9,0,2],"#4e4e57",1.7)
  }))
 }
 if(i===26){
  // Atomiser sends a visible mint spray over the pouch and through the wheel.
  for(let j=0;j<32;j++){
   const u=cl((t-4.17-.027*j)/.89)
   alpha(S(P*u),()=>{
    let px=F((tip.x-168*u+59*S(28*j)*u)/4)*4,py=F((tip.y-35-38*S(P*u)+u*u*(130+90*C(11*j)))/4)*4
    rect(px,py,8,8,j%2?'#71ffcb':'#f3ffcb');if(j%5===0){rect(px-6,py+2,20,4,'#ffed93');rect(px+2,py-6,4,20,'#ffed93')}
   })
  }
 }
 if(i===27){return
 }
}
