// Ambient animation for the rock wall, inlaid stone, frescoes, and handscrolls.
function earlyMotion(x,y,s,cx,cy,cs,pan,front){
 if(i<0||i>9)return
 const tau=t,ink='#3c3029',ivory='#fff2cc'
 const wave=(a,b)=>S(tau*a+b),each=(n,f)=>{for(let j=0;j<n;j++)f(j)}
 // A low flickering source suggests a fire just outside the painted wall.
 if(i===0&&!front){
  const fire=.53+.10*wave(5,0)+.06*wave(11,.9)+.04*wave(16,7)
  const u=340-1.3*pan+29*wave(2.2,1)
  alpha(fire,()=>dot(u,614,476,rad(u,614,476,'#ffb0328a','#ff641442','#d5480500')))
  alpha((1-fire)*.5,()=>dot(1157,560,433,rad(1157,560,433,'#4b0e10aa','#5b201300')))
  each(12,j=>{
   const q=mod(tau*(.51+.07*C(j))+j*.618,1)
   alpha(.55*S(q*P),()=>o(x-s*(121+q*(164+47*S(j))),y-4-31*S(P*q)*(1+.49*C(j*5)),2+3*q,1.6,j%2?'#ffe391':'#763519',null,1,2*q+j))
  })
 }
 if(i===0&&!front){
  each(3,j=>{
   const q=e(3.94+.17*j,7.36+.22*j,t),l=A(S(P*q*4)),k='#631e14cf'
   at(989-89*j-pan+390*q,312+43*j-41*l,-.07-.25*S(T*q*4)*l,.52+.09*j,()=>{
    path('M-72 -23 Q-35 -45 21 -30 L46 -53 Q75 -65 77 -45 L55 -43 L28 -12 L-54 -4Z',k)
    path('M59 -48 Q45 -97 -28 -89 M55 -45 Q38 -83 -38 -80',null,k,4)
    for(let h of [-1,1]){
     line([22,-19,33+14*h*l,1,43+h*(11+32*l),28-17*l],k,6)
     line([-45,-16,-52+h*17*l,6,-62+h*(10+23*l),29-15*l],k,6)
    }
    each(7,n=>line([n*8-39,-22,n*8-46,-13],'#efb678',2))
   })
  })
 }
 // The alternating shell inserts along the base catch the light under the wheels.
 if(i===1&&!front){
  for(const k of [-1,1]){
   let mid=x+k*s*114
   for(let j=F((mid+pan)/13)-11;j<F((mid+pan)/13)+5;j++){
    let u=j*13+2-pan,dist=u-mid
    alpha(.74*e(-146,-12,dist)*e(54,0,dist),()=>{
     rect(u,567,10,14,j%2?'#fff8dcb5':'#ff9911b3')
     poly([u,567,u+10,567,u,580],ivory)
    })
   }
  }
  each(51,j=>{
   let u=mod(j*276,1596)-pan,v=mod(j*204,720)
   let k=wave(.86,j*41)
   alpha(.45*e(.74,1,k),()=>poly([u,v,u+9,v-1,u+8,v+5,u,v+10],'#bfe5ff'))
  })
 }
 // Coils of resin smoke in the open spaces above the two lotus stands.
 if(i===2&&!front){
  for(const X of [310-pan,1396-pan])for(let j=0;j<2;j++){
   const coords=[]
   for(let n=0;n<=28;n++){
    const h=n/28,z=6*h-2.3*tau+j*.74+X*.004
    coords.push(X+j*12-6+h*(23*S(z)+7*S(2*z)-18),296-120*h)
   }
   line(coords,grad(X,296,X,176,'#78441d00','#a5552656','#8e490900'),3.7)
   line(coords,grad(X,296,X,176,'#fffae100','#fff9dfc8','#fce5ba00'),1.9)
  }
  for(const k of [-1,1])at(x+k*114*s,560,0,1,()=>{
   line([-85,0,36,0],grad(-85,0,36,0,'#ffce5800','#ffef99','#fffce1','#fac95600'),2.5)
  })
 }
 if(i===3&&!front){
  // Narrow highlights move on the curved varnish as the camera pans.
  const a=450-.76*pan+42*wave(.56,.8)
  at(a,0,0,1,()=>{
   path('M55 153 Q-100 354 23 584 L117 629 Q-51 361 119 128Z',grad(0,129,0,624,'#ffdfc100','#ffe2aa20','#ffdaa700'))
   path('M37 185 Q-53 337 -2 483 Q-48 317 63 161Z','#ffedc527')
  })
  // A few painted bay leaves tumble from the judge's laurel.
  each(6,j=>{
   const q=cl((t-4.08-j*.22)/2.4),u=939-pan+32*S(j*3)-q*147+39*S(q*7+j),v=294+q*255-37*S(P*q*2)
   alpha(.85*pulse(0,1,q,.2),()=>at(u,v,j+q*7,.82+.22*S(j*7),()=>{
    path('M-16 0 Q-2 -11 14 0 Q2 10 -16 0Z','#241816')
    path('M-14 0 Q2 -2 9 0',null,'#e79653',1)
   }))
  })
 }
 if(i===4&&!front){
  const X=888-pan,burst=pulse(.5,7.92,t,1.9)
  // Rising umber wash with smaller, hotter folds near the vent.
  each(31,j=>{
   let f=mod(tau*.292+.25*e(.5,7.5,t)+j*.618,1),side=S(j*34.32)
   const r=9+f*(29+11*S(j*1.56)),u=X+f*(side*(77+25*burst)+26*S(6*f)-60*f),v=194-251*f
   alpha((.46+.34*burst)*pulse(0,1,f,.18),()=>{
    o(u,v,r*1.23,r,rad(u-9,v-r*.51,r*1.4,'#dfac83','#725448','#3c2626ae','#57302b00'))
   })
  })
  alpha(.45+.27*burst+.1*wave(8,0),()=>dot(X,188,79,rad(X,188,79,'#fffcb9','#ff9b52b0','#f13a0800')))
  each(48,j=>{
   let f=mod(tau*(.4+.17*C(j))+j*.784,1),u=X+f*(235*S(j*16)-154)+9*S(13*f+j),v=172+f*(227+87*S(j*6.42))-75*S(f*P)
   alpha(.88*S(P*f),()=>o(u,v,1.1+1.1*f,.9,j%4?'#4a3029':'#ffdf87',null,1,f*9+j))
  })
 }
 if(i===5){
  if(!front){
   // Two tiers of gilded cloud scrolls at the height of the wheels.
   each(4,j=>{
    let u=mod(j*427-t*48-pan,1690)-188,v=522+15*S(j*9+t)
    at(u,v,.06*wave(1.5,j),.64+.2*C(j),()=>{
     path('M-167 6 Q-106 6 -86 -14 C-63 -42 -24 -31 -30 0 C-4 -36 41 -27 42 -4 Q92 -17 151 -8 Q97 -5 64 9 Q-2 30 -62 13Z',grad(0,-28,0,19,'#fff0ba','#efbc72','#bb543b'),G,2)
     path('M-129 6 Q-79 1 -74 -13 C-53 -34 -28 -6 -53 -3 Q-62 -4 -57 -10 M-30 6 Q28 -33 25 -3 C19 8 2 3 10 -3 M34 5 Q74 -7 107 -6',null,'#ffebbe',2)
    })
   })
  }
  each(front?5:23,j=>{
   const f=mod(tau*(.118+.028*C(j))+j*.461+(front?.1:0),1)
   const u=mod(952+671*j-71*tau+55*S(j+13*f)+(front?331:0),1460)-90,v=95+f*448+19*S(j*8+11*f)
   const sc=front?1.08:.43+.25*(1+C(j))
   alpha((front?.65:.92)*pulse(0,1,f,.15),()=>at(u,v,j+f*8+S(f*9),sc,()=>{
    path('M-11 0 Q-5 -4 -1 -6 Q9 -10 12 -3 Q10 4 5 5 Q-3 4 -11 0Z',j%3?'#d6533b':'#ffeab2','#fcd16b',1.1)
    path('M-9 0 Q0 1 8 -4',null,'#ffdf98',1.3)
   },sc*(.16+.84*A(S(j+f*21)))))
  })
 }
 if(i===6&&!front){
  // The red and blue threads interlace under the wheels, and loosen in their wake.
  for(let k of [-1,1]){
   for(let j=0;j<130;j++){
    const u=j*13-pan
    const h=a=>578+k*(6+5*e(114,28,A(a-x+109*s)))*S(.075*(a-x)+t*1.8)
    if(u < -16||u>1280)continue
    const r=[u,h(u),u+6,h(u+6),u+11,h(u+11)]
    line(r,k>0?'#9a3826':'#39506a',3.7)
    line([u+1,r[1]-.8,u+6,r[3]-.8,u+10,r[5]-.8],'#fdd99694',.84)
   }
  }
 }
 if(i===7&&!front){
  for(const a of [315-pan,1325-pan])at(a,561,0,1.13,()=>{
   const swish=wave(2.83,a*.013)*.35+S(t*5)*pulse(3.6,5.8,t,.55)+1.16*S((t-6.1)*9)*pulse(6.08,7.67,t,.18)
   for(let j=0;j<9;j++){
    const tip=-190+2.9*j+swish*33
    path('M-105 -158 Q-136 -149 -134 -108 Q-130 -52 '+tip+' '+(-25-j*2+swish*12)+' Q-136 -58 -138 -103Z',j%3?ink:'#7b624b')
   }
   // A blink and a few fine strokes blown back from the mane.
   const b=mod(t+a*.001,3.44)
   alpha(Math.max(pulse(6.03,6.49,t,.17),pulse(.4,.69,b,.13)),()=>{o(182,-257,6,5,'#f0e4c7');path('M176 -257 Q182 -253 187 -257',null,ink,1.4)})
   each(14,j=>path('M'+(131-j*6)+' '+(-292+j*5)+' q-24 -6 -42 '+(-4+wave(3,j*.46)*6+8*swish),null,'#584638ae',1.18))
  })
 }
 if(i===8&&!front){
  // The near water moves a little faster than the far bank. Repeat on the scroll seam.
  const z=pan+22*t
  each(3,j=>{
   let u=mod(j*441-z,1280),v=309+j*46+9*wave(.62,j)
   for(let b of [u-1280,u,u+1280])if(b>-265&&b<1545)at(b,v,0,1,()=>dot(0,0,256,rad(0,0,256,'#ffe3ad7d','#ffe2a600')),.11)
  })
  let u=mod(1200-pan-t*44,1280)
  for(let b of [u-1280,u,u+1280])if(b>-146&&b<1426)at(b,661+2*wave(1.8,.4),.02*wave(1.8,0),.85,()=>{
   const c='#153d44',a=wave(2.25,0)
   path('M-98 -16 Q-4 4 88 -14 L66 6 L-65 7Z',c)
   path('M-34 -6 Q-31 -53 13 -31 Q28 -27 25 -5Z','#dea754',c,2)
   each(7,j=>line([-21+j*5,-29-4*S(j*.51),-21+j*5,-7],'#966535',1))
   at(45,-7,a*.18,.9,()=>{path('M-9 0 L-5 -30 L6 -30 L12 0Z','#792d22',c,2);dot(0,-33,6,c);poly([-14,-36,1,-46,15,-36],'#eac787',c,1)})
   const point=pulse(5.06,7.51,t,.61)
   at(44+4*a,-29,1.88-2.59*point,1,()=>{
    line([0,0,12,4,21,1],c,7)
    line([0,0,12,4,21,1],'#ae5133',4)
    line([21,1,28,1,33+3*point,0],'#eacc86',3.6)
   })
   line([30,-30,72+31*a,13+3*wave(2.25,1)],c,2.4)
   o(70+31*a,14,21+7*a,2,null,'#f6d999',1.6)
   each(10,j=>line([-61+18*j,10+3*(j%4),-27+20*j,10+3*(j%4)],'#1e545296',1.7))
  })
 }
 if(i===9){
  if(!front){
   each(7,j=>{
    const u=1370-61*t+A(3-j)*43,v=134+16*wave(.51,.9)+j*15
    const k=wave(4.11,j*.81)
    at(u,v,-.14,.54+.22*C(j*4),()=>{
     path('M-19 1 Q-5 -3 8 0 L15 -1 Q8 4 -19 1Z M-2 1 Q-11 '+(-16*k)+' -26 '+(-14*k)+' Q-17 '+(-11*k)+' 2 3 M-2 1 Q13 '+(-22*k)+' 26 '+(-19*k)+' Q17 '+(-15*k)+' 3 3','#483b30ca',ink,.98)
    })
   })
   each(12,j=>{
    const f=mod(.53*t+j*.618,1)
    const u=x-112*s-f*(194+43*C(j)),v=y+3+f*45
    alpha(.46*S(f*P),()=>o(u,v,11+62*f,1+4*f,null,'#443832',1.14))
   })
  } else {
   for(let a of [133-pan*1.29,1280-pan*.61])each(13,j=>{
    let u=a+j*14,v=742,h=69+48*S(j*8),d=-18+20*C(j*31)+13*wave(1.8,j*.41)
    at(u,v,0,1,()=>{
     path('M0 0 Q-4 -48 '+d+' '+(-h)+' Q-1 -47 3 0Z','#4b442ee3')
     path('M1 -22 Q-12 -72 '+(d-32)+' '+(-h+8)+' Q-20 -57 1 -22Z','#46402ebd')
     if(j%3===0)o(d-4,-h-7,2.6,13,'#513c25bb',null,1,d*.014)
    })
   })
  }
 }
}
