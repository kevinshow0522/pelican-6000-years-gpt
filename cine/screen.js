function screenCast(){
  const l='#100e11',k='#242126',sh='#585253',p='#f1e8d0',paper='#fff8ea'
  function tube(x,y,X,Y,a,b,f){
   let dx=X-x,dy=Y-y,L=Math.hypot(dx,dy)
   at(x,y,Math.atan2(-dx,dy),1,()=>f(L,a,b))
  }
  function coat(x,y,X,Y,a,b){
   tube(x,y,X,Y,a,b,(L)=>{
    poly([-a,0,a,0,b,L,-b,L],grad(-a,0,a,0,'#423c37','#1b1718','#0c0b0c'),l,1.7)
    line([-a+3,1,-b+2,L-4],'#938b7e87',1.5)
    line([0,11,4,L-6],'#151417',1.6)
   })
  }
  if(i===21){
   // A jerky silent-picture double take gives way to a full-body faint.
   const t0=F(t*16)/16,call=pulse(2.36,4.29,t0,.42),stop=pulse(1.8,4.94,t0,.42)
   const huff=pulse(4.45,5.58,t0,.42),fall=e(5.01,5.95,t0),impact=12*pulse(5.92,6.28,t0,.15)
   const u=fall*fall,px=64*u,py=-184+152*u-impact
   const bend=-.075*call+.20*huff+1.525*u-.08*pulse(5.94,6.21,t0,.14)
   o(14+108*u,-1,69+136*u,5.6,'#100e1170')
   for(let j of [-1,1]){
    let fx=j*21-(119+11*j)*u,fy=-10-12*u*(j+1)
    let x=px+17*j*(1-u),y=py+j*7*u
    let kneeX=(fx+x)*.5-12-26*S(P*u),kneeY=(fy+y)*.5-70*S(P*u)-58*u
    coat(x,y,kneeX,kneeY,18,15)
    o(kneeX,kneeY,15,14,k)
    coat(kneeX,kneeY,fx,fy,14,12)
    at(fx,fy,1.19*u,1,()=>{
      path('M-11 -12 L12 -12 L14 7 Q10 11 -4 9 L-36 9 Q-52 -3 -26 -4Z',l)
      line([-37,4,-20,5,6,4],sh,1.4)
      o(-27,-1,7,1.6,'#f5eee980')
    })
   }
   at(px,py,bend,1,()=>{
    // Far hand with bright gloves, a raised palm and four fingers.
    let X=-61-45*stop,Y=-55-58*stop
    coat(-27,-102,X,Y,14,10)
    dot(X,Y,11,k)
    let U=X-17-22*stop,V=Y+37-82*stop
    coat(X,Y,U,V,12,10)
    at(U,V,-.31+(1-stop)*2.5,1,()=>{
      rect(-9,-2,18,8,p,l,1.2,1)
      path('M-7 -3 Q-14 -12 -12 -24 L-12 -38 Q-9 -44 -7 -39 L-5 -20 L-4 -43 Q-3 -46 0 -42 L0 -20 L3 -41 Q7 -45 7 -38 L6 -20 L10 -32 Q14 -34 13 -28 L12 -11 Q11 -3 7 -2Z',p,l,1.6)
      path('M-7 -5 Q-13 -9 -17 -22 Q-16 -27 -11 -22 L-3 -15',p,l,1)
      line([-6,-16,6,-13],'#988b79',1)
    })
    path('M-30 -121 Q-58 -106 -41 -69 L-37 -39 L-51 18 Q-14 27 40 18 L32 -35 L44 -95 Q43 -116 22 -121Z',grad(-43,0,38,0,sh,k,l,k,l),l,2.2)
    path('M-28 -128 L20 -127 L9 -73 L-14 -71Z',paper,l,2)
    poly([-19,-121,-4,-126,3,-117,-5,-109,1,-73,-15,-66,-11,-110],l)
    poly([-34,-128,-11,-83,-8,-60,-43,-101,-31,-105,-44,-114],sh,l,1.9)
    poly([18,-130,27,-109,12,-106,24,-95,-9,-57,0,-92],sh,l,1.9)
    path('M-48 -110 Q-24 -124 -14 -120 M13 -119 L34 -116','#fff8dd8a',p,2)
    for(let z=0;z<4;z++)for(let a of [-23,6])dot(a,-73+19*z,3.1,rad(a-1,-74+19*z,4,paper,p,'#6a5a43'))
    rect(-42,-42,78,14,l,'#867969',.9,2);rect(-20,-43,23,15,p,l,2,1);rect(-16,-40,15,9,k)
    path('M13 -95 L19 -99 L27 -94 L26 -84 L19 -76 L12 -84Z',p,l,1)
    star(19,-89,5,k,5)
    // Bony profile, moustache, peak and metal badge.
    at(-9,-144,-.19*call+.25*huff+.18*u,1,()=>{
     path('M-15 24 L-18 7 L16 -8 L22 26 L5 35Z','#c2ad94',l,2)
     path('M-29 -23 Q-17 -43 12 -36 C33 -31 29 -9 24 7 L9 17 Q-3 22 -9 30 Q-24 31 -30 20 L-30 10 L-48 8 L-30 -5Z',grad(-31,-27,12,17,paper,'#c1b39b','#766959'),l,1.8)
     path('M-39 -19 C1 -37 33 -33 26 0 L16 11 L7 -10 L-3 -20Z',k)
     o(13,0,6,8,'#d3c6b0',l,1.4)
     o(-24,-6,6,7,paper,l,1.4);dot(-27,-6,3.8,l)
     line([-31,-12,-26,-14-6*huff,-17,-15],l,3)
     path('M-30 10 Q-38 16 -46 9 Q-47 17 -33 19 Q-22 23 -11 13 Q-23 16 -30 10',l)
     o(-26,21,4,2+5*huff,l)
     path('M-35 -20 L-35 -33 Q-30 -59 1 -63 Q24 -62 32 -43 L32 -19Z',grad(-34,-55,21,-34,sh,k,l),l,2)
     path('M-36 -23 Q-49 -23 -57 -16 Q-41 -12 -14 -16 L31 -21 L31 -30Z',l,'#918682',1.3)
     line([-36,-27,30,-33],p,1.8)
     o(-19,-43,8,12,p,l,1.1,-.13);star(-19,-43,6,k,6);dot(-18,-43,3,p)
     if(call>.04){
      line([-31,20,-47,20],k,3);dot(-49,21,5,sh,p,1)
      path('M-51 23 Q-41 97 26 55',null,p,1.1)
      if(call>.64)for(let n=-1;n<=1;n++)line([-57,20+4*n,-67-14*A(S(17*t0)),20+13*n],p,2.8)
     }
    })
    const bX=37+24*call+43*huff,bY=-48+20*call-27*huff
    const x=29-85*call-23*huff,y=6-124*call-56*huff
    coat(32,-106,bX,bY,15,12);dot(bX,bY,12,k)
    coat(bX,bY,x,y,13,11)
    at(x,y,Math.atan2(x-bX,bY-y),1,()=>{
     rect(-12,0,24,8,p,l,1.2,2);o(0,-9,11,12,p,l,1.4)
     for(let j=0;j<3;j++)line([-7+j*6,-18,-6+j*6,-10],'#bda789',1.6)
    })
   })
   if(fall>.81)alpha(1-e(5.97,6.31,t),()=>{for(let j=0;j<8;j++){let b=j*T/8;line([224+C(b)*29,-37+S(b)*27,224+C(b)*51,-37+S(b)*48],paper,2)}})
   return
  }

  if(i===24){
   const ink='#130d1a',red='#e81929',blue='#0756bc',dark='#0b2972',lemon='#ffdb1f',ivory='#fff7df',cyan='#75e7ff'
   if(!screenCast.raster){
    const patch=canvas(16,16),c=patch.getContext('2d')
    for(const x of [4,12])for(const y of [4,12]){c.fillStyle='#ca2534';c.beginPath();c.arc(x,y,2.86,0,T);c.fill()}
    const p=g.createPattern(patch,'repeat');p.setTransform({a:.53,b:.11,c:-.11,d:.53,e:0,f:0})
    screenCast.raster=p
   }
   function skin(d){path(d,'#fff8e3',ink,5);path(d,screenCast.raster)}
   const wince=pulse(2.64,7.15,t,.48),blink=Math.max(pulse(1.38,1.68,t,.13),pulse(4.1,4.4,t,.12),pulse(6.17,6.35,t,.08))
   rect(-165,-635,422,904,ivory);rect(-155,-609,395,814,lemon,ink,5)
   g.save();g.beginPath();g.rect(-152,-599,389,790);g.clip()
   at(1+26*pulse(4.8,7.13,t,.59)*(1-.62*C(t*6.28)),-247,.043*S(t*3)+.07*wince+.09*pulse(4.8,7.13,t,.59),1,()=>{
    path('M-88 -84 C-44 -179 113 -167 142 -60 Q162 28 152 81 C141 128 202 196 245 233 C193 240 175 213 148 193 Q184 233 228 259 L141 264 L7 209 L-85 255 L-175 225 C-82 136 -173 4 -88 -84Z',blue,ink,5)
    path('M-117 49 Q-127 119 -157 152 Q-117 126 -104 98 Q-152 213 -100 209 Q-50 112 -15 127 L93 196 Q129 198 172 176 Q101 123 104 73Z',dark,ink,3)
    path('M-129 67 Q-122 -64 -65 -91 Q-114 -61 -129 67 M102 -74 Q171 44 146 72 Q139 -30 102 -74',ivory,ink,2.7)
    skin('M-30 82 Q-22 123 -45 193 L98 187 Q57 125 66 61Z')
    path('M-29 101 Q-23 128 -31 151 L57 97 L58 58Z',ink)
    path('M-158 333 Q-154 186 -115 166 L-57 143 Q-30 181 71 147 L103 133 Q230 162 255 260 L250 473 L-243 473Z',ivory,ink,5)
    path('M-79 154 L-20 218 L2 180 L42 215 L96 137 L7 163Z',ivory,ink,4)
    skin('M-91 -50 Q-64 -110 29 -96 Q92 -78 97 2 C120 -7 120 45 77 48 Q56 100 -10 121 Q-31 128 -73 85 Q-102 56 -91 -50Z')
    path('M-103 -12 C-128 -72 -52 -145 16 -125 C94 -122 119 -81 90 -16 Q87 -62 37 -75 C-13 -88 -34 -52 -63 -36 Q-100 -17 -84 -56 Q-97 -39 -103 -12Z',blue,ink,4)
    path('M-64 -81 Q-19 -127 44 -99 Q-24 -104 -64 -81 M-65 -47 Q-84 -69 -44 -87',ivory,ink,2.4)
    path('M-45 -54 C7 -116 79 -86 85 -45 Q56 -86 3 -73Z',dark,ink,2.6)
    for(let j of [-1,1])at(j<0?-63:21,-11+j*3,-.07*j-.03*wince,1,()=>{
     path('M-30 -22 C-24 -40 15 -42 30 -28 Q4 -37 -30 -22',ink)
     at(0,0,0,1,()=>{
      path('M-31 4 Q-5 -37 27 -8 L31 6 Q-3 14 -31 4',blue,ink,2.5)
      path('M-32 4 Q-4 -23 30 1 Q13 18 -12 13 Q-19 11 -32 4Z',white,ink,2.5)
      dot(-6+1.5*C(t),1.3,11,blue,ink,1.7);dot(-7,1,6,ink);dot(-10,-3,2.7,white)
      path('M-42 -6 Q-31 1 -27 -3 Q5 -23 34 -3 L29 2 Q-1 -16 -31 6Z',ink)
      for(let q=0;q<7;q++)line([-23+q*8,-2-7*S(P*q/6),-29+q*10,-13-8*S(P*q/6)],ink,1.7)
     },1-.92*blink)
     path('M-19 17 Q-8 23 6 18',null,ink,1.6)
    })
    path('M-36 -6 Q-36 12 -51 28 Q-51 36 -36 39 M-33 37 Q-28 32 -22 36',null,ink,2.5)
    at(-20,68,-.08,1,()=>{
     path('M-37 -3 Q-24 -24 -6 -15 L0 -11 Q21 -24 37 -4 Q6 40 -23 15Z',red,ink,3)
     path('M-27 -3 Q-14 -2 0 -6 Q18 -9 28 -4 Q-5 24 -27 -3Z',ink)
     path('M-24 -4 Q-15 -2 8 -6 L24 -4 Q15 2 -14 2Z',ivory)
     o(-7,14,9,2.4,white)
    },.68+.39*wince+.44*wince*A(C(t*10)))
    for(let j=0;j<3;j++){
     const dt=mod((t-2.48)*.76+j*.34,1)
     alpha(wince*S(P*dt)**.4,()=>at([-74,-58,10][j]+5*dt,9+dt*(j==2?46:67),.08,.79+dt*.47,()=>{
      path('M0 -7 C-1 -3 -12 11 -6 16 Q0 22 6 14 C9 9 2 -3 0 -7Z',cyan,ink,1.7);o(-2,10,2,4,white)
     }))
    }
    let q=1-wince
    at(73*q,19*q+10,.09*C(t*3)+.18*q,1,()=>{
     skin('M228 246 C155 257 95 182 70 122 Q53 100 49 69 L21 53 Q-22 52 -34 43 Q-41 28 -19 31 L30 35 Q36 27 59 34 L12 14 Q-34 19 -47 18 C-64 17 -61 2 -47 0 L14 -5 Q47 -1 88 17 C109 25 120 36 123 63 L151 106 C177 114 220 149 246 191Z')
     path('M40 35 Q81 49 105 91 Q92 43 52 31 M55 67 Q85 79 89 111 M126 68 Q156 139 137 185',null,ink,3)
     for(let [x,y] of [[-46,8],[-23,39]])o(x,y,10,5,red,ink,2,-.08)
    })
   })
   g.restore()
   return
  }
  if(i===25){
   const grey='#81848a',black='#151721',tin='#a7abb0',snow='#eeece5',dark='#383940'
   function suit(x,y,X,Y,a,b,n){
    tube(x,y,X,Y,a,b,L=>{
     const c=grad(-a,0,a,1,tin,white,snow,'#b3b2b2','#575a62',tin)
     o(0,0,a,a*.79,c,dark,1.3);poly([-a,-1,a,-1,b,L,-b,L],c)
     o(0,L,b,b*.69,c)
     for(let j=1;j<=n;j++){
      let q=j/(n+1),v=q*L,w=mix(a,b,q),h=7+3*C(j)
      path('M'+(-w)+' '+v+' q'+w+' '+h+' '+(w*2)+' '+(3*S(j)),null,'#434148b0',3.5)
      path('M'+(-w)+' '+(v-1)+' q'+w+' '+h+' '+(w*1.7)+' 0',null,'#fffefeb5',1.8)
     }
    })
   }
   function flag(x,y,w,h){
    at(x,y,0,w/110,()=>{
    for(let j=0;j<13;j++){
     let y=j*6
     path('M0 '+y+' q28 7 55 1 t55 -1 v6 q-28 -5 -55 1 t-55 -1Z',j%2?snow:grey)
    }
    rect(0,0,49,41,dark)
    for(let r=0;r<9;r++)for(let j=0;j<(r%2?5:6);j++)dot(4+8*j+4*(r%2),3+r*4.2,1.13,white)
    path('M0 0 q28 7 55 1 t55 -1 v77 q-28 -5 -55 1 t-55 -1Z',grad(0,0,110,0,'#10121f66','#fffbeb35','#231f2773','#ffffff22'))
    },h/78)
   }
   const f=.5+.5*S(2*t-2.1),arc=e(1.85,3.5,t)*e(5.5,3.5,t)
   at(4*S(t),-28*f-13*arc,-.026-.04*f,1,()=>{
    for(let j of [-1,1]){
     let x=-21+j*37.5-9*j*S(t*2)-17*f,y=-97-8*f*(1+j)
     let fx=37*j+14*f-20*S(t*2)*j,fy=-22-19*f*(1+j)-9*A(C(t))
     suit(25*j,-187,x,y,25,22,5);suit(x,y,fx,fy,22,22,6)
     rect(x-19,y-9,32,23,tin,grey,2,4);rect(x-14,y-6,22,16,snow,grey,1)
     at(fx,fy,j*.12*S(t*2)+.2*f,1,()=>{
      path('M-22 -19 L19 -17 L23 17 L-47 17 Q-55 0 -23 -2Z',grad(0,-12,0,15,grey,white,tin),black,2)
      line([-49,17,24,17],dark,6);line([-50,5,-18,3,-15,-9,14,-8],grey,4)
      for(let j=-43;j<19;j+=8)rect(j,17,4,5,dark)
     })
    }
    // Back-mounted portable life support system.
    rect(3,-316,81,127,grad(10,0,92,0,black,tin,grey,white,grey),dark,2,6)
    for(let j=0;j<3;j++)rect(54,-307+j*39,26,34,grey,tin,2)
    line([71,-306,71,-412],snow,2)
    for(let j=0;j<2;j++)line([64+j*9,-297,64+j*9,-215],dark,2)
    suit(0,-283,0,-186,52,51,4)
    rect(-58,-290,79,67,grad(-55,0,25,0,white,tin,grey),dark,2,8)
    rect(-51,-277,59,32,dark,tin,2,5)
    rect(-43,-272,32,15,grey,snow,1)
    for(let j=0;j<3;j++)dot(-37+14*j,-251,3.3,snow)
    for(let j of [-1,1]){
     let x=-18+j*24
     dot(x,-220,7,black,grey,2)
     let d='M'+x+' -220 C'+(x-24)+' -185 '+(x+49)+' -163 71 -203'
     path(d,null,dark,10);path(d,null,snow,6);path(d,null,tin,2)
    }
    o(-9,-308,49,12,black,tin,4)
    at(-14,-344,-.05+.18*C(t*2.7),1,()=>{
     dot(0,0,49,rad(-25,-38,94,white,snow,tin,grey),dark,2)
     o(-11,0,40,38,dark,grey,3)
     o(-13,-2,36,34,grad(0,-32,0,28,'#4e5469','#090a14','#17181b','#76787a','#22242b'),black,2.5)
     path('M-40 -14 Q-22 -38 1 -26 Q-17 -28 -40 -14',snow)
     path('M-43 8 Q-24 5 13 10 Q-24 5 -42 12',tin)
     dot(-26,-19,3.5,white);rect(22,-24,16,45,grey,snow,3,5)
     for(let j=0;j<4;j++)line([25,-9+5*j,35,-9+5*j],dark,1.4)
    })
    const X=-96-7*S(1.3*t),Y=-231-18*f
    suit(-45,-283,-78,-223,18,15,5);suit(-78,-223,X,Y,15,13,4)
    at(X,Y,.072*C(t),1,()=>{
     rect(-4,-160,8,387,grad(-4,0,4,0,grey,white,dark))
     flag(-147,-155,143,95);line([-147,-155,0,-155],snow,4)
     dot(0,-159,5,white)
     o(-1,0,13,17,snow,dark,1)
     for(let j=0;j<4;j++)line([-12,-9+6*j,0,-8+6*j],grey,1.4)
    })
    let elbow=79+22*arc,wrist=52+60*arc,v=-177-108*arc
    const toss=pulse(2.97,4.3,t,.47)+pulse(6.19,7.7,t,.51)
    wrist-=33*toss;v-=59*toss
    const M=g.getTransform()
    rideRef.hand={x:(M.a*wrist+M.c*v+M.e)/1.5,y:(M.b*wrist+M.d*v+M.f)/1.5}
    suit(42,-281,elbow,-230,20,17,6);suit(elbow,-230,wrist,v,17,14,5)
    flag(41,-282,31,21)
    at(wrist,v,arc*2.7+toss*2,1,()=>{o(0,14,12,17,snow,dark,2);rect(-15,-3,30,10,grey,dark,1.3,4);for(let j=-9;j<12;j+=6)line([j,15,j,28],grey,1.2)})
   })
  }
}
