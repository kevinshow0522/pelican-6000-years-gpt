// Each movement has an approach, a moment of contact, and its own recovery.
function poseB(p){
 const q=(a,b,r=.26)=>pulse(a,b,t,r),wave=(u,d)=>q(u-d,u+d,d)
 if(i===10){
  // Kneel to receive the snail, toss it backwards; yield under its weight.
  let bow=q(2.43,4.05,.42),toss=q(3.91,4.83,.28),load=wave(4.94,.25)
  p.rot=.214*bow-.31*toss+.121*load-.13*q(5.5,6.52,.38)
  p.dy=23*bow-24*toss+18*load;p.dx=4*bow-14*toss
  p.wing=.58*q(4.15,4.99,.38)+.24*wave(5.31,.34)
  p.blink=wave(4.03,.12);p.squash=-10*wave(3.88,.16)+10*load
  p.reach=3*q(2.35,4.71,.72)-18*q(4.76,6.02,.52)
 }
 if(i===11){
  let probe=q(2.84,5.01,.61),tap=wave(4.31,.19),flinch=q(4.31,5.29,.32)
  p.rot=.253*probe-.268*flinch-.14*wave(6.12,.47)
  p.dx=27*probe-28*flinch;p.dy=24*probe-21*flinch
  p.blink=wave(4.38,.134);p.wing=.49*flinch+.27*wave(6.38,.49)
  p.squash=-10*tap+5*wave(4.64,.3);p.jaw=.59*wave(4.57,.33)
 }
 if(i===12){
  let check=q(1.68,3.3,.46),jump=q(3.27,4.64,.53),land=wave(6.14,.33)
  p.rot=.19*check-.148*jump+.182*wave(5.46,.63)+.117*land
  p.dy=19*check-18*jump+31*land;p.dx=20*check-19*wave(3.23,.32)
  p.wing=.18*jump+.16*S(t*9)*jump+.42*wave(5.87,.34)
  p.blink=Math.max(wave(3.23,.13),wave(6.1,.12))
  p.jaw=.48*jump;p.squash=13*land
 }
 if(i===13){
  let down=q(3,4.63,.6),bump=wave(4.28,.21),away=q(4.31,5.19,.31)
  p.rot=.33*down-.21*away+.2*wave(5.6,.54)
  p.dx=17*down-28*away;p.dy=38*down-16*away;p.reach=-29*q(2.97,5.66,.78)
  p.wing=.53*away;p.squash=-9*bump+6*away;p.blink=wave(4.35,.14)
 }
 if(i===14){
  let shake=q(2.97,3.82,.21)*S(17*t),load=wave(3.91,.32),kick=wave(4.23,.32)
  p.rot=.109*shake-.211*load+.138*kick-.23*q(4.42,5.52,.34)+.104*wave(5.98,.56)
  p.dx=-28*load+13*kick+11*shake;p.dy=7*shake+17*kick-15*load
  p.wing=.298*load-.262*kick;p.squash=-9*kick+8*load
  p.blink=Math.max(wave(3.13,.13),wave(4.21,.14));p.reach=43*q(3.64,4.79,.51)-31*q(4.48,5.9,.46)
 }
 if(i===15){
  let speak=q(4.07,5.22,.18),check=q(5.27,5.91,.19),bow=q(5.79,6.66,.36)
  p.rot=.16*wave(2.4,.66)-.08*wave(3.22,.42)+.07*speak*S(13*t)-.17*check+.19*bow
  p.jaw=speak*(.48-.4*C(23*t));p.dx=-29*check+32*bow;p.dy=-18*check+15*bow
  p.reach=4*bow;p.dx-=15*bow;p.blink=wave(5.41,.1);p.wing=.58*speak+.33*check
 }
 if(i===16){
  let lift=q(2.8,5.61,.61),hurl=wave(3.25,.43),catching=wave(5.53,.38)
  p.rot=.137*wave(2.77,.36)-.303*lift+.128*catching+.105*wave(6.07,.34)
  p.gy=-lift;p.dx=-19*hurl+25*wave(5.23,.61);p.dy=-18*hurl-11*lift+23*catching
  p.wing=.48*hurl+.24*lift+.352*catching;p.squash=-10*hurl+15*catching-6*wave(5.92,.27)
  p.blink=Math.max(wave(3.01,.097),wave(5.54,.115))
 }
 if(i===17){
  let see=q(2.05,3.39,.44),alarm=q(3.12,4.05,.35),back=q(5.82,7.83,.51)
  p.rot=.31*see-.221*alarm+.16*back
  p.gy=see;p.dx=22*see-29*alarm;p.dy=32*see-18*alarm+20*back
  p.blink=wave(3.44,.133);p.wing=.6*alarm+.28*wave(6.77,.33)
  p.squash=11*wave(3.28,.29);p.jaw=.59*alarm
 }
}
function greetB(r,front){
 if(!front)return
 let {tip,pouch,eye,bell,x,y,s,cx,cy,cs,pan}=r
 const jet=(x,y,k,l,n=12)=>{
   if(k<=0||k>=1)return
   alpha(1-k,()=>{for(let j=0;j<n;j++){
    const f=T*j/n,v=9+(.6+.4*S(j*151))*k*76
    o(x+C(f)*v,y+S(f)*v+55*k*k,2.15,4.71,l,null,0,f+1.55)
   }})
 }
 if(i===10){
  let v=pulse(3.73,4.18,t,.19)
  alpha(v,()=>{for(let j=0;j<5;j++){
   let a=P*(j/4-.91)
   star(tip.x+31*C(a),tip.y+32*S(a),5+3*v,'#fff0ac',4,a,'#80401d',.86,.23)
  }})
 }
 if(i===11){
  jet(tip.x,tip.y,(t-4.31)/.58,'#24518e')
  for(let j=0;j<5;j++){
   let a=cl((t-4.26-.091*j)/1.65),X=tip.x+12+47*a+24*S(7*a+j),Y=tip.y-106*a
   alpha(.9*S(P*a),()=>{
    o(X,Y,13-j,13-j,'#a2dbff43','#295396',1.7);o(X-4,Y-5,3.5,1.66,'#ffffff',null,0,-.53)
   })
  }
 }
 if(i===12){
  // The inked nib meets the bill before the craft starts lifting.
  let u=e(2.52,3.15,t),v=pulse(2.52,3.92,t,.3)
  alpha(v,()=>{
   let x=tip.x,y=tip.y
   g.beginPath();g.arc(x,y,12,-P/2,-P/2+T*u);paint(null,'#52331b',1.6)
   dot(x,y,3,'#4f2517')
   for(let j=0;j<8;j++){let a=j*T/8+u*.63;line([x+18*C(a),y+18*S(a),x+(j%2?23:37)*C(a),y+(j%2?23:37)*S(a)],'#562f1a',1.18)}
  })
 }
 if(i===13){
  // A gilt koi leaves the pool, touches the bill, and dives back.
  let fly=cl((t-3.45)/1.75),u=cl((t-3.45)/.82),d=cl((t-4.31)/.89)
  let X=885-pan,Y=448
  if(fly>0&&fly<1){
   let a=(1-u)**2+d*d,b=1-a,z=X+35*u-24*d
   let xx=a*z+b*tip.x+23*S(P*fly),yy=a*Y+b*tip.y+3*b
   let ang=-1.69-2.98*e(.30,.674,fly)
   alpha(pulse(0,1,fly,.085),()=>at(xx,yy,ang,1.04,()=>{
    const outline='#59332b',p='#fff1a8'
    at(-19,0,.42*S(t*18),1,()=>{
     path('M4 -2 Q-7 -12 -23 -10 Q-19 -3 -11 0 Q-23 4 -25 14 Q-8 12 4 2Z','#ed7834',outline,1.65)
     line([1,0,-18,-7,0,0,-19,10],p,1.5)
    })
    path('M-21 0 Q-15 -18 9 -11 Q23 -6 24 0 Q8 21 -21 0Z',grad(0,-13,0,13,'#b42e22','#ff9721','#ffe990'),outline,1.4)
    for(let n=0;n<3;n++)for(let j=0;j<4;j++)path('M'+(-11+j*5)+' '+(-7+n*5)+'q-6 3 0 6',null,p,.95)
    dot(14,-3,3.3,p,outline,1);dot(15,-3,1.68,outline)
    path('M7 -11 Q2 -1 9 6',null,outline,1.4)
   }))
  }
  for(let [ts,xx] of [[3.4,X],[5.12,X+11]]){
   let d=cl((t-ts)/.82)
   if(d>0&&d<1)alpha(S(P*d),()=>{
    o(xx,Y,18+48*d,4+14*d,null,'#fff1ac',2);o(xx,Y,10+38*d,3+8*d,null,'#f2ffff',1.6)
    for(let j=0;j<13;j++)o(xx+45*d*C(j*4.21),Y-41*S(P*d)*A(S(j*61)),2,4,'#fff8c7')
   })
  }
 }
 if(i===14){
  let a=(t-4.34)/.46
  jet(989-pan,353,a,'#e1ae77',7)
 }
 if(i===17){
  let u=cl((t-3.29)/.68)
  if(u>0&&u<1)alpha(1-u,()=>{
   for(let k=0;k<51;k++){
    let a=k*T/51,h=(17+42*u)*(1+.21*S(k*62))
    dot(bell.x+h*C(a),bell.y+h*S(a),3.22,k%2?'#ffc645':'#f9f7b1')
   }
  })
 }
}
