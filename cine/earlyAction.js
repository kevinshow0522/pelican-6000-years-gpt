function earlyAction(x,y,s,cx,cy,cs,pan,front){
 if(i<1||i>9)return
 const sep='#43201c',ink='#272323',honey='#f5be67',sun='#fff2cb',ruby='#a12e1f',blue='#144449'
 const count=(n,f)=>{for(let q=0;q<n;q++)f(q)}
 const glow=(x,y,r,c)=>dot(x,y,r,rad(x,y,r,c,c.slice(0,7)+'00'))
 const flare=(x,y,r,c=sun)=>{glow(x,y,3.2*r,c+'80');star(x,y,r,c,4,.05,null,1,.18)}
 const act=pulse(2.25,7.62,t,1.2),dusk=pulse(1.3,7.68,t,.4)
 const letters=(w,x,y,sz,c)=>[...w].forEach((L,k)=>txt(L,x,y+k*sz*1.21,sz,c))
 const chop=(x,y,q,letter,angle=-.14)=>at(x,y,angle,q,()=>{
  rect(-21,-23,42,46,ruby,null,1,3);rect(-18,-19,36,38,null,'#ffe4ad',1.8,2)
  txt(letter,.2,-.5,28,'#ffeac5');count(24,j=>o(17*S(j*71),21*C(j*7),1.5,.88,'#f6e5aa8c'))
 })
 // The disk in the lapis mosaic cracks along its seams.
 if(i===1&&front){
  alpha(pulse(1.44,4.31,t,.28),()=>{
   const px=x+114*s,py=y-68*s
   let q=mod(t,1.25)/1.25
   alpha(.82*(1-q),()=>{dot(px,py,61+27*q,null,honey,2);ring(px,py,66+27*q,25,cream,t,1.8)})
  })
 }
 if(i===2&&front){
  // A tiny plume from his wing drops on the far side of the scales.
  let vx=rideRef.wing.x+21,vy=rideRef.wing.y-3
  const a=pulse(1.95,7.9,t,1.05),react=pulse(4.13,7.65,t,.67)
  const scalePans=nileLoad(),rightPan=scalePans.pan(1)
  const ox=cx+cs*(rightPan.x+10),oy=cy+cs*(rightPan.y+56)
  let u=e(3.04,4.47,t)
  alpha(pulse(2.95,4.58,t,.13),()=>{
   let X=mix(vx,ox,u)+26*S(u*P)*S(t*7),Y=mix(vy,oy,u)-158*S(P*u)
   at(X,Y,-1.04+1.25*u+.71*S(t*7)*S(P*u),.93-.19*u,()=>{
    path('M0 0 Q-13 -9 -11 -30 L-8 -27 Q-14 -48 0 -75 Q13 -61 10 -35 L8 -36 L10 -28 Q12 -9 0 0Z',grad(-12,0,11,0,'#b57a44',cream,white,'#f3c868'),sep,1.4)
    line([0,13,0,-62],sep,1.3)
    count(6,j=>{line([0,-11-j*7,-8,-21-j*7],'#805139',.84);line([0,-9-j*7,7,-18-j*7],'#b48841',.84)})
   })
  })
  alpha(pulse(4.43,5.6,t,.38),()=>{flare(ox-4,oy,17);flare(ox-140*cs,oy,14)})
  // Pendant reads overweight, then balance.
  alpha(pulse(2.97,6.07,t,.21),()=>{
   const xx=cx-124*cs,yy=cy-54*cs
   at(xx,yy,.02*S(4*t),1,()=>{
    rect(-45,-20,90,40,t<4.74?'#982e1b':blue,honey,2,18);rect(-41,-16,82,32,null,sun+'b5',1,15)
    txt(t<4.74?'超 重':'平 衡',0,-1,22,sun)
   })
  })
 }
 if(i===3&&front){
  const xx=855-pan
  alpha(pulse(1.25,4.19,t,.35),()=>{
   txt('ΚΑΛΟΣ',xx+145,227,21,'#170c0c','DejaVu Serif')
   path('M'+(xx-151)+' 236 q160 7 361 1',null,'#321619',1.4)
  })
  alpha(pulse(4.18,7.49,t,.34),()=>{
   const k=.91+.07*pow(1-e(4.21,4.55,t),2)
   at(Math.max(x+235,Math.min(903,cx-137)),420,-.067,k,()=>{
    let dark='#241014',light='#f8bb77'
    poly([-110,-44,110,-44,115,-33,115,39,103,46,-110,46,-116,32,-116,-37],dark,light,2.3)
    rect(-108,-37,216,76,null,light,1.25)
    txt('Α Κ Υ Ρ Ο Ν',0,-17,20,light,'DejaVu Serif')
    txt('成绩无效',0,15,29,sun)
    for(let z of [-1,1])star(86*z,13,9,light,5)
   })
  })
 }
 if(i===4&&front){
  const {x:tipX,y:tipY}=rideRef.bill(150,-1)
  const source=888-pan
  for(let j=0;j<21;j++){
   let k=mod(.65*t+j*.495,1),xx=source+(183*S(11.53*j)-48)*k,yy=189-466*k+652*k*k
   alpha(1-k,()=>{glow(xx,yy,13,'#ff9937be');line([xx,yy,xx-5,yy-7],j%2?'#ff9615':'#fff7a1',2.4)})
  }
  alpha(pulse(2.48,4.24,t,.13),()=>{
   let a=cl((t-2.48)/1.58)
   count(14,j=>{let b=cl(a-.008*j),xx=mix(source,tipX,b),yy=mix(186,tipY,b)-164*S(P*b)
    glow(xx,yy,20-j*.7,j%2?'#ff8711dd':'#e12723dc')
    dot(xx,yy,7.2-.45*j,j%2?'#ffd743':sun)})
  })
  const burst=e(4.05,4.85,t)
  if(burst>0&&burst<1){
   flare(tipX,tipY,48*S(P*burst));count(19,j=>{let a=burst*(52+33*S(j*.83)),X=tipX+a*S(j*18),Y=tipY+a*C(j*18)+12*burst
    dot(X,Y,3.5*(1-burst),j%2?'#ff8111':sun)})
  }
  alpha(pulse(4.05,6.7,t,.43),()=>{
   count(12,j=>{let a=mod(1.1*(t-4.05)-j/12,1);glow(tipX+25*S(a*7+j*.42),tipY-124*a,17+36*a,'#fff2d435')})
   at(source+43,136-10*e(4,6,t),-.062,1,()=>{
    g.shadowColor='#30131e';g.shadowBlur=7;g.shadowOffsetY=2
    txt('烟熏风味',0,0,29,sun,'Hei');txt('＋1',91,-2,36,'#ffe354','Hei')
   })
  })
 }
 if(i===5){
  const x1=cx-123*cs,y1=cy-205*cs
  if(!front){
   // Gold cloud scroll with concentric spirals under the tyres.
   alpha(pulse(1.58,8.08,t,.57),()=>at(x,y+2,0,s,()=>{
    const mass='M-185 26 C-170 19 -194 -17 -155 -9 C-143 -19 -111 -15 -105 -4 C-74 -15 -35 -17 -17 -1 C-5 -19 27 -16 37 -5 C67 -28 101 -13 118 -6 C151 -19 175 -1 174 7 Q203 12 231 10 Q194 57 108 36 C57 63 3 39 -6 37 Q-50 60 -106 36 Q-178 57 -232 25 L-331 -3Z'
    path(mass,grad(0,-23,0,48,'#fff3ce','#ecbc71','#75ba9e','#236b73'),sep,2)
    path('M-295 2 Q-192 45 -112 24 Q-65 40 -26 24 Q28 44 84 22 Q155 34 214 17',null,sun,2)
    count(7,j=>at(-164+j*51,8+3*S(j),.19*S(t+j),.7+.15*S(t*2+j),()=>{
     path('M-31 12 C-13 4 -24 -23 6 -22 C32 -23 31 13 5 14 C-17 14 -9 -12 5 -10 Q19 -9 8 2',null,blue,4)
     path('M-31 11 C-13 3 -24 -24 6 -23 C32 -24 31 12 5 13 C-17 13 -9 -13 5 -11 Q19 -10 8 1',null,sun,2.4)
    }))
   }))
  }else{
   let l=t<4.28
   const X=l?374:Math.max(x-256,166),Y=l?99:119
   alpha(l?pulse(1.32,4.28,t,.37):pulse(4.28,7.6,t,.39),()=>at(X,Y,.031*S(2*t),1,()=>{
    rect(-43,-6,86,166,grad(-41,0,45,0,'#ba8149','#fff1ba','#f2ca86','#ffe8b1'),sep,2,3)
    rect(-37,0,74,155,null,'#975e35',1)
    for(let yy of [-9,163]){line([-51,yy,51,yy],sep,7.5);line([-48,yy-1,48,yy-1],honey,2.1)}
    letters(l?'汝既能飞':'骑手守则',17,16,24,sep);if(l)letters('何故骑车',-15,43,24,sep)
    else letters('须骑行配送',-15,29,21,sep)
    chop(16,138,.44,l?'天':'令',.1)
   }))
  }
 }
 if(i===6&&front&&t>1.21&&t<7.72){
  const {x:xx,y:yy}=rideRef.throat(125,9)
  for(let j=0;j<8;j++){
   let release=1.35+.42*j,k=cl((t-release)/.69)
   if(k<=0)continue
   const B=rideRef.throat(125+15*(j-3.5),12),f=e(6.3,7.42,t),u=B.x+283*(1-k)-420*f+126*f*C(j),v=B.y-283*(1-k)-12*S(P*k)-146*S(P*f)+349*f*f
   const a=rideRef.tilt-1.04+.83*j/7+.08*(1-k)+f*(3+2*S(j*3))+.095*S(31*(t-release))*e(.79,1,k)*e(1.31,.68,t-release)
   alpha(pulse(release,7.52-.03*j,t,.21),()=>at(u,v,a,s,()=>{
    if(k<.98)poly([-14,0,3,-6,2,6],ink)
    line([0,0,88,0],ink,5.2);line([0,0,88,0],honey,2.2)
    poly([58,0,71,-7,89,-7,82,0,89,7,71,7],j%2?ruby:blue,ink,1.3)
    for(let k=0;k<3;k++)line([64+k*5,0,74+k*5,-6],sun,1.3)
   }))
   const impact=(t-release-.69)*4
   if(impact>0&&impact<1){
    const z=S(impact*P)
    at(u,v,rideRef.tilt,s,()=>{
     const weave='M-25 1 Q-12 '+(-22*z)+' 0 0 Q11 '+(17*z)+' 24 0'
     alpha(z,()=>{path(weave,null,j%2?ruby:blue,5);path(weave,null,sun,1.5);dot(0,0,4*z,honey,ink,1)})
    })
   }
  }
 }
 if(i===7&&front){
  // The horse groom holds the name card. A matching vermilion accession mark joins the empty margin.
  const X=906-pan-84,Y=188
  alpha(pulse(3.58,7.89,t,.35),()=>{
   letters('第六匹',X+8,Y-89,19,sep)
   chop(X+8,Y+2,.9+.44*(1-e(3.66,4.11,t)),'六',.02)
  })
  alpha(pulse(3.21,5.48,t,.34),()=>{
   const [u,v]=groomMoment().nose,from=rideRef.throat(235-38*rideRef.opening,11-15*rideRef.opening)
   const endX=cx+u*cs-5,endY=cy+v*cs
   for(let j=0;j<3;j++){
    const reach=e(3.2+.17*j,4.28+.13*j,t),lo=e(4.32+.1*j,5.2+.14*j,t),arr=[]
    for(let a=0;a<=52;a++){
     const f=mix(lo,reach,a/52),q=S(P*f),wave=12*f-5*t+j
     const X=mix(from.x,endX,f)+q*7*S(wave),Y=mix(from.y,endY,f)-q*(29+13*j+11*C(wave))-6*j
     arr.push(X,Y)
    }
    line(arr,'#7c6c4b25',7)
    line(arr,j===0?'#382a22cf':'#5949359d',j===0?2.5:1.6)
    if(j<2)path('M'+arr[78]+' '+arr[79]+' q24 -15 14 -24 q-7 -4 -10 1 q-1 5 4 4',null,'#544336cb',1.5)
   }
   alpha(pulse(4.22,4.87,t,.18),()=>at(endX-5,endY-12,0,1,()=>{
    path('M-15 0L-40 -12 M-10 -10L-32 -33 M-2 -17L-10 -46',null,'#442c26',2.3)
   }))
  })
  const z=cl((t-6.08)/.7)
  alpha(S(P*z),()=>{
   for(let j=0;j<31;j++){
    let a=cs*(115+109*S(56*j)),b=a+97*z*C(j*13)
    o(cx+b,cy-4-44*S(P*z)*(1+.64*C(9*j)),1.1+1.6*A(C(8*j)),1+1.4*A(S(3*j)),j%4?'#835b376e':'#432d24ab')
   }
   for(let j=0;j<5;j++)at(cx+158+33*j,cy-3,(-.9+j*.37),z+.45,()=>{
    path('M-1 0L0 -33L3 0Z','#45301dcc')
   })
  })
 }
 if(i===8&&front){
  // Signature and engraved milestone, leaving open space for the blue-green mountain panorama.
  alpha(pulse(2.85,7.72,t,.43),()=>{
   const xx=979-26*(t-4),yy=505
   at(xx,yy,0,.9,()=>{
    o(7,-4,83,7,'#193f3890')
    path('M-57 -8 L-53 -177 L-31 -207 L8 -217 L41 -189 L58 -18 L44 -6Z',grad(-43,-176,45,-152,'#1a5148','#58866a','#335a52','#163d41'),blue,2)
    path('M-55 -14 L-47 -175 L-29 -203 L5 -209 L26 -181 L37 -6Z',grad(-36,-180,11,-14,'#e9d497','#a5ae78','#8c995e'),sep,1)
    path('M-46 -175 L-35 -168 L-24 -179 L-21 -165 M-55 -27 L-35 -47 L-28 -42 L-25 -58',null,'#41645a',1)
    letters('距目的地',9,-148,20,blue);letters('四千九百一十三年',-19,-180,17,blue)
    line([-64,-18,48,-18],blue,5);line([-67,-9,51,-9],blue,8)
   })
  })
  alpha(pulse(5.06,7.78,t,.21),()=>at(803,203,-.19,1+.83*(1-e(5.01,5.41,t)),()=>{
   rect(-70,-39,140,78,'#a02418',null,.9,3)
   rect(-64,-33,128,66,null,cream,2.4,2)
   txt('迷路',0,-3,54,cream)
   count(46,j=>o(66*S(j*27),37*C(j*39),1.97,1,'#f5c685a1'))
  }))
 }
 if(i===9){
  const endX=cx-106*cs,endY=cy-22*cs
  if(!front)at(cx,cy,0,cs,()=>{
   path('M-246 -33 Q-28 12 224 -41 L162 32 Q-22 41 -189 22Z',grad(0,-30,0,39,'#d4ba86','#634a39','#241d1a'),ink,3)
   path('M-237 -26 Q-8 30 213 -34 M-206 4 Q-40 38 189 1',null,'#e4c792',2)
   count(12,j=>line([-184+26*j,38+8*S(t*3+j),-107+29*j,38+8*S(t*3+j)],ink+'98',1.6))
   o(-102,-16,55,19,ink,'#996e45',4)
  })
  else {
   const twist=.22*pulse(2.68,4.96,t,.79)
   const X=x+177*s,Y=y+6,midX=rideRef.mouth.x+13,midY=rideRef.mouth.y+1
   const u=e(2.48,3.71,t),v=e(4.17,5.81,t),fishX=mix(mix(X,midX,u),endX,v)+47*S(u*P),fishY=mix(mix(Y,midY,u),endY,v)-114*S(P*v)
   alpha(pulse(2.39,5.96,t,.26),()=>at(fishX,fishY,mix(1.09,.08,u)+1.09*v,.92+.06*S(t*13),()=>{
    path('M-51 1 Q-24 -25 20 -6 Q30 -11 44 -17 L37 0 L48 15 L20 5 Q-13 25 -51 1Z',grad(0,-15,0,18,ink,'#616458','#d7c585','#dad2b5'),ink,1.7)
    dot(-36,0,5,sun);dot(-37,-1,3,ink);path('M-28 -8 Q-17 2 -24 10 M-6 0 L3 7 M2 1 L13 -6 M22 0 L38 -9',null,ink,1.3)
   }))
   alpha(pulse(2.4,3.3,t,.24),()=>{
    const a=e(2.4,3.3,t);count(18,j=>o(X+96*S(j*12)*a,Y-56*A(S(j*19))*S(P*a),1.6,4,ink,null,0,j));o(X,Y,9+91*a,13*a,null,ink,1.5)
   })
   if(t>5.75&&t<7.83){
    count(3,j=>{
     const f=cl((t-5.75-.24*j)/1.55)
     alpha(.82*S(P*f),()=>o(endX+f*32,cy+(41+4*j)*cs,(39+137*f)*cs,(3+12*f)*cs,null,ink,2.8-1.7*f))
    })
    const splash=cl((t-5.75)/.69)
    alpha(1-splash,()=>count(7,j=>o(endX+cs*(22+splash*62)*C(7*j),endY-S(P*splash)*(32+23*S(j*13)),2.5,5,ink,null,0,C(j*7))))
   }
   at(endX,endY,0,cs,()=>{
    path('M-51 7 Q-5 27 49 7 L36 44 L-38 39Z',grad(-49,0,44,3,'#e5c48c','#a07b42','#3d3429'),ink,2)
    count(9,j=>line([-43+10*j,12,-38+9*j,38],ink,1))
   })
   alpha(pulse(4.37,7.84,t,.44),()=>{letters('独钓无收',820,76,27,ink);letters('赠君一尾',782,119,27,ink);chop(780,269,.61,'渔')})
  }
 }
}
