// All coordinates lie in each artist's own picture plane. No character template.
function manuscriptCast(){
 const N=(n,f)=>{for(let j=0;j<n;j++)f(j)},sl=(d,c,w=1)=>path(d,null,c,w)
 if(i===10){
  const k='#40251e',r='#9d2733',v='#2c4278',a='#e8b947',p='#fff4c9',w='#fcf0d0',steel='#9a9cb2',shade='#505978',fill=(d,c)=>path(d,c,k,1.63),wire=(d,c=k)=>sl(d,c,1.21)
  const h=pulse(1.95,7.9,t,1.05),wy=(-148-21*h+7*S(4.7*t))*.93,du=4*S(t*3),u=pulse(4.55,7.5,t,.5)
  function lily(x,y,s){at(x,y,0,s,()=>{
    path('M0 10Q-3 7 -3 5H-8L-4 1C-6 -7 -10 -2 -9 0Q-16 -7 -9 -10Q-4 -11 -2 -4L-4 -12L0 -19L4 -12L2 -4Q4 -11 9 -10Q16 -7 9 0C10 -2 6 -7 4 1L8 5H3Q3 7 0 10Z',a,k,.74)
    line([-5,2,5,2],w,1)
  })}
  function mail(x,y,n,h){
    for(let j=0;j<h;j++){
     for(let a=0;a<n;a++)sl('M'+(x+a*5+j%2*2.5)+' '+(y+j*3.8)+'q2 4 4 0',k,.85)
    }
  }
  // Jointed greaves, buckled shoes, spurs.
  for(let s of [1,-1])at(s*8,-94,0,1,()=>{
    let dx=s*17
    line([0,0,dx,-1+46,-3+dx*2,86],k,16)
    line([0,0,dx,45,-3+dx*2,86],s>0?shade:steel,13)
    line([0,2,dx-3,38,dx*2-5,83],p,1.87)
    at(dx,45,-s*.3,1,()=>{
      path('M-8 -9Q-18 -1 -8 8L8 8L9 -9Z',steel,k,1.41)
      wire('M-10 -6L6 -5M-10 2L6 4');dot(5,0,2.4,a,k,1)
    })
    at(dx*2-3,84,0,1,()=>{
      fill('M-8 -8 Q-12 -1 -22 4 Q-31 9 -23 9 H6 L7 -5Z',v)
      line([-9,-3,6,-4],a,2.31);line([-13,1,-8,7,-2,0],a,1.12)
      line([5,1,14,4],k,1.1);star(16,5,4.77,a,6,0,k,.82,.32)
    })
  })
  at(1,-133,-.03-.086*h,1,()=>{
    // Chain shirt, fitted split tabard and a small heraldic mantle.
    fill('M-12 -52Q-27 -48 -24 -16L-17 12L-32 49 Q-10 56 26 53 L17 7L23 -42Z',shade)
    for(let j=0;j<4;j++)mail(-24-2*j,32+5*j,10,1)
    fill('M-22 -44L12 -50Q28 -42 20 -16L14 6L26 41Q1 44 -7 40L-10 14L-17 41L-32 38L-20 5Q-28 -29 -22 -44Z',v)
    path('M-12 -45L-8 12L-3 40L22 40L12 7L20 -45Z',r)
    wire('M-22 -40L-17 3L-26 37M-10 -46Q-5 -26 -6 4 M-9 13L-3 40L25 41',a)
    lily(3,-20,.75);lily(-21,25,.45);lily(7,23,.57)
    fill('M-24 1Q-16 6 16 4L17 11Q-14 14 -25 7Z',a)
    N(6,j=>dot(-20+6.8*j,5+2.7*S(j*.43),1.54,k))
    rect(-13,3,7,7,w,k,1.03)
    // Raised visor with its transverse brass hinge. Two long plumes.
    at(-7,-54,.06*S(4*t)+.118*u,1,()=>{
      for(let j of [1,-1])at(9,-43,.11*S(6*t)+.18*j,1,()=>{
        fill('M-1 4Q7 -22 31 -26 Q50 -25 63 -8 Q40 -20 30 -8 Q15 3 5 4Z',j>0?r:v)
        wire('M4 1 Q18 -27 50 -17',a)
        N(7,n=>line([10+n*5,-8-9*S(n*.44),16+n*5,-17-7*S(n*.44)],j>0?p:a,.91))
      })
      fill('M-18 0 L-28 16 Q-6 32 27 14 L17 -15Z',steel)
      N(5,j=>mail(-18-j,0+j*3,6+j,1))
      fill('M-20 3 Q-33 -23 4 -55 Q27 -27 21 -4 L16 9 Q-3 11 -20 3Z',steel)
      path('M6 -49 Q17 -10 5 6 L17 6Q29 -21 6 -49',shade)
      wire('M3 -49 Q-17 -29 -16 -18L-11 -19Q-8 -32 3 -49',w)
      fill('M-24 -23 Q-6 -26 14 -17 L0 7L-23 3L-34 -11Z',shade)
      fill('M-30 -14L-19 -19L8 -15 L-3 -10Z',k)
      line([-23,-16,-12,-15],p,.9);line([-25,-21,11,-17],a,1.36)
      for(let j=0;j<5;j++)line([-24+j*4,-8,-23+j*4,0],w,1.04)
      dot(12,-16,4.75,a,k,1.23);dot(12,-16,1.35,k);dot(4,-52,3,a,k,1)
    })
  })
  // Gloved wrist for the tiny passenger, articulated at the elbow.
  let ey=-109-20*h
  for(let [hue,z] of [[k,17],[steel,14.3],[shade,4.2]]){
    line([-17,-165,-55,ey,-118,wy+5],hue,z)
  }
  line([-20,-164,-57,ey-5,-110,wy+1],milkWhite(),1.21)
  function milkWhite(){return '#fff9df'}
  at(-57,ey,.12,1,()=>{
    fill('M-9 -8L9 -10 Q22 3 8 11L-8 7Z',shade);dot(0,0,4,a,k,1)
  })
  at(-117,wy+5,.1,1,()=>{
    fill('M14 -7 H2 Q-14 -10 -25 -6Q-20 5 -6 6L10 8Z',steel)
    line([5,-8,3,6],a,3);N(4,j=>line([-9-3*j,-5,-9-3*j,2-j],k,1))
  })
  at(11,-157,.07+.07*S(t*3.71),1,()=>{
    fill('M-37 -6Q-54 54 -7 81Q25 67 29 -9Z',v)
    path('M-29 -1H-8V72Q-42 47 -29 -1',r)
    sl('M-32 -2Q-45 51 -7 76Q23 57 24 -5Z',a,2.55)
    line([-7,-6,-7,73],a,2);lily(-10,40,1.09)
    N(5,j=>dot(-29+12*j,6,1.57,p))
  })
  return
 }
 if(i===13){
  const k='#301928',rose='#c63842',coral='#ff8c53',a='#eeb244',p='#ffe78e',milk='#fff6d6',violet='#4f297a',jade='#15586a',cerulean='#173b85',sienna='#873126',skin='#ffcea0'
  const draw=(d,c)=>path(d,c,k,1.32)
  const act=pulse(3.32,7.8,t,.83),breath=S(t*2.8)*1.6
  function garden(x,y,d){
    at(x,y,.13*S(x+y),d,()=>{
     sl('M-3 13Q9 7 -3 -6Q-8 -14 3 -16',a,1.05)
     path('M1 11Q-8 9 -10 3Q-6 2 1 11M1 0Q7 -9 10 -7Q8 1 1 0',p)
     bloom(-2,-8,6.31,a,'#812329',6)
     dot(-2,-8,2,milk)
    })
  }
  function court(col,edge,lord,offset){
    let nod=.11*S(t*2.4+offset)+(lord?.17*act:.025)
    // Slender shoes beneath the floral overcoat.
    for(let z of [-1,1])at(z*18,-13,0,1,()=>{
     draw('M-10 -27L12 -22L11 10Q-22 16 -36 7Q-42 3 -41 -4Q-22 2 -10 -5Z',lord?rose:k)
     line([-8,-9,10,-11],p,1.94);sl('M-31 6Q-8 12 9 5',p,1)
    })
    at(0,breath,0,1,()=>{
      draw('M-21 -277Q-49 -273 -47 -240L-29 -195Q-55 -102 -83 -24Q-32 -11 18 -20Q58 -15 91 -27Q58 -89 36 -199L51 -266L10 -277Z',col)
      path('M8 -181Q-4 -112 -19 -21L26 -18Q10 -113 8 -181Z',edge,k,1.33)
      for(let z of [-1,1])sl('M'+21*z+' -187Q'+32*z+' -82 '+61*z+' -30',a,1.72)
      sl('M-77 -29 Q-47 -20 -3 -24T83 -31',a,4);sl('M-77 -34Q-40 -27 -3 -30T80 -37',milk,1.26)
      draw('M-30 -268 Q-20 -219 5 -188 Q18 -225 27 -269Z',edge)
      line([-27,-270,5,-193,25,-270],p,2.11)
      for(let n=0;n<5;n++){
        let Y=-56-27.5*n
        for(let z of [-1,1])for(let j=0;j<(n<2?3:2);j++)garden(z*(16+14*j)+.024*(Y+70)*z,Y-.6*j,.71)
      }
      for(let z of [-1,1])N(3,n=>garden(24*z,-208-n*25,.72))
      path('M-35 -197 Q-5 -186 36 -200L40 -180 Q8 -169 -37 -181Z',a,k,1.47)
      sl('M-35 -189Q1 -174 38 -191',rose,3.1);star(-12,-185,11,p,8,0,k,1.1);dot(-12,-185,5,edge,k,1)
      draw('M-12 -185Q-36 -148 -24 -112L-17 -125L-9 -120 Q-19 -149 -8 -185Z',edge)
      // Safavid profile, narrow eye, arched brow and folded silk turban.
      at(-8,-278,nod,1,()=>{
       draw('M-14 21L-8 8Q-41 7 -38 -11L-42 -20L-48 -21L-40 -35Q-47 -80 2 -72 Q38 -68 32 -28 Q28 -7 15 3L17 17L5 37Z',skin)
       path('M-27 -62Q-12 -36 -6 -8Q2 -39 8 -31Q20 -19 9 -14 L19 6Q47 -31 24 -56Z',k)
       if(lord)path('M-36 -10Q-24 -2 -12 -10L-1 -22Q-4 6 -27 17L-37 11Z',k)
       sl('M-38 -35Q-29 -42 -17 -37',k,2.34)
       path('M-37 -30 Q-26 -35 -19 -31 Q-25 -24 -37 -30Z',milk,k,1.22);dot(-32,-30,2.37,k)
       line([-38,-22,-34,-20],sienna,1.37)
       sl('M-39 -14Q-32 -10 -27 -15',rose,1.99)
       if(lord)sl('M-39 -17Q-29 -23 -19 -14Q-13 -10 -11 -17',k,2.38)
       o(-16,-22,6,4,'#ee806a64');dot(7,-14,3,a,k,1)
       draw('M-53 -43Q-66 -80 -35 -89 Q-35 -109 -6 -102Q17 -113 29 -95Q56 -92 58 -68Q61 -37 28 -33Q4 -38 -19 -44Z',milk)
       draw('M-53 -49Q-40 -87 19 -98Q-15 -82 -29 -44Z','#f9dea1')
       draw('M-41 -48 Q12 -45 31 -95 Q56 -76 3 -40Z',milk)
       draw('M10 -39Q36 -48 55 -79 Q59 -59 26 -34Z','#f9dea1')
       sl('M-46 -52Q-18 -89 12 -91M-2 -42Q39 -55 36 -85M26 -40Q45 -53 53 -67',sienna,.98)
       if(lord){
        draw('M-25 -51 Q-2 -83 55 -71 L51 -59Q15 -72 -21 -44Z',jade)
        sl('M-18 -52Q-1 -76 53 -65',p,1.42)
        at(-25,-57,.11*S(3.4*t),1,()=>{
          path('M0 0Q-22 -38 -2 -73Q8 -28 0 0Z',jade,k,1);sl('M0 0Q-12 -37 -3 -65',p,1.23)
          N(8,j=>line([-6,-15-6*j,1,-21-6*j],p,1))
          star(0,0,15,p,9,0,k,1,.69);dot(0,0,8,rose,k,1.29);dot(-2,-4,2.4,milk)
        })
       }
      })
      // Wrist pivots toward the nose, folded scented cloth.
      const u=lord?act:.15,wx=-45-2*u,wy=-215-76*u
      draw('M25 -249 Q59 -267 56 -212Q53 -181 36 -162 L17 -179Z',edge)
      const d='M40 -190 Q3 '+(-165-57*u)+' '+wx+' '+wy
      sl(d,k,40);sl(d,col,37.28)
      sl(d,p,1.2)
      for(let j=0;j<5;j++){let z=(j+.5)/5;garden(mix(37,wx,z),((1-z)*(1-z))*(-190)+2*z*(1-z)*(-165-57*u)+z*z*wy,.64)}
      at(wx,wy,.36-.54*u,1,()=>{
       rect(-9,-17,13,34,a,k,1,3);line([-5,-15,-5,16],rose,2)
       draw('M-7 -11Q-23 -23 -37 -17L-26 -12 Q-33 0 -25 7L-8 8Z',skin)
       if(lord){
        draw('M-27 -13 Q-53 11 -37 59L-23 41Q-17 54 -10 62 Q-24 18 6 -7L-2 -27Z',milk)
        sl('M-30 -7Q-45 18 -37 51M-21 -5Q-20 9 -29 34',a,1.66)
        bloom(-17,-5,6,rose,a,7)
       }
      })
    })
  }
  at(142,-56,.015*S(t*2),.57,()=>court(cerulean,rose,false,1.2))
  at(69,-26,-.015,.68,()=>court(rose,violet,false,2))
  at(-14,0,0,.9,()=>court(jade,'#982d44',true,0))
  return
 }
 if(i===15){
  const k='#1b0c12',ch='#661210',rust='#a3260e',iv='#ffd56b',cut='#ffcd72',gr='#124e31',red='#c93a11'
  const p=(d,c=k,w=3)=>path(d,c,k,w),perforate=(d,w=1.6)=>sl(d,cut,w)
  const bob=4*S(t*4.72),beat=t*5.91
  function rivet(x,y,d){dot(x,y,d,ch,k,1.8);dot(x,y,d*.65,iv,k,.86);dot(x,y,d*.28,k)}
  function starCut(x,y,d,c=red){dot(x,y,d,k);star(x,y,d*.92,c,8,0,iv,1.13,.69);bloom(x,y,d*.69,iv,ch,8);dot(x,y,d*.22,k)}
  at(0,-113+bob,-.04*S(beat),1,()=>{
   p('M70 -19Q155 -55 169 25Q178 68 202 61Q196 77 166 72Q170 87 198 95Q133 101 128 28Q122 -10 85 7Z')
   N(6,j=>sl('M99 '+(-17+j*3)+' Q'+(154-j*3)+' -26 '+(151-j*3)+' 29 Q'+(151-j*3)+' 72 184 '+(70+j*4),j%2?rust:cut,1.48))
  })
  for(let z of [-1,1])for(let a of [-1,1]){
   let v=S(beat+z*1.66)*a,w=A(C(beat))*e(-.1,.82,z*a*S(beat))
   const X=z*74+a*8,KX=X-z*11+v*14,KY=-56-13*w,FX=X-6+v*27,FY=-12-19*w
   line([X,-107+bob,KX,KY,FX,FY],k,16)
   line([X,-107+bob,KX,KY,FX,FY],a>0?rust:ch,10)
   line([X,-115+bob,KX,KY,FX,FY],iv,1)
   rivet(KX,KY,7.4)
   at(FX,FY,.13*v,1,()=>{p('M-7 -7L8 -7L10 10H-16Z');line([-9,-2,8,-3],cut,1.65)})
  }
  at(0,bob,0,1,()=>{
   p('M-112 -138Q-84 -179 -22 -149Q21 -149 59 -156Q111 -167 112 -112Q107 -75 75 -77L46 -89Q-21 -75 -69 -86Q-124 -74 -112 -138Z',rust)
   perforate('M46 -92 Q-9 -78 -75 -89M46 -103 Q73 -88 85 -88',1.8)
   p('M-103 -126 Q-109 -167 -144 -185Q-170 -185 -185 -166Q-208 -179 -193 -198L-145 -237L-145 -263L-130 -244Q-95 -244 -76 -205L-39 -145L-68 -96Z',rust)
   p('M-134 -241L-148 -251L-142 -228L-118 -232Q-108 -188 -73 -142L-45 -153L-59 -162L-43 -167L-76 -181L-66 -181L-80 -199L-63 -199L-102 -236Z')
   p('M-152 -229 L-165 -246 L-164 -221Z',ch)
   N(12,j=>perforate('M'+(-121+4.47*j)+' '+(-240+7.2*j)+'q6 -4 18 0',1.17))
   p('M-168 -211Q-158 -226 -142 -219Q-151 -204 -168 -211Z',iv,1.8);dot(-155,-216,5,k)
   dot(-190,-191,5,k);line([-198,-180,-178,-185],k,2.66)
   sl('M-161 -226L-140 -186L-179 -179L-185 -201 M-180 -183 Q-131 -93 -26 -211',k,3.7)
   sl('M-180 -183Q-113 -101 -26 -211',iv,1.14)
   rivet(-140,-189,8)
   p('M-70 -169 Q-105 -151 -110 -126L-105 -104Q-68 -109 -56 -144Z',gr)
   N(7,j=>{let a=j/6;starCut(-66-37*a,-153+43*a,5.01)})
   p('M-55 -162H69L55 -67L-43 -68Z',gr)
   rect(-40,-139,83,65,rust,k,4)
   N(11,j=>{let x=-38+8*j;line([x,-69,x,-60+5*S(t*4+j)],k,4);dot(x,-57+5*S(t*4+j),2,red)})
   starCut(83,-119,19,gr)
   N(8,j=>dot(80+24*C(j*P/4),-119+25*S(j*P/4),2,cut))
   for(let j=3;j>=0;j--)at(24,-236,.32+j*.26+.044*S(t*4+j),1,()=>{
    line([0,22,0,-204],k,4)
    p('M0 -194L57 -146L0 -80Z',j%2?gr:rust)
    p('M5 -181L45 -146L5 -95Z',k,1)
    perforate('M7 -179L43 -146L7 -100Z',2.08)
    for(let l=0;l<12;l++)o(6+l*3.5,-187+3.2*l,1.5,2,iv)
    starCut(19,-145,12,j%2?red:gr)
    dot(0,-206,5,rust,k,2)
    sl('M0 -203 q27 23 47 4 t54 '+(-31*S(beat+j)),rust,4)
   })
   p('M-19 -297 Q31 -319 44 -270L37 -215 L65 -146L28 -132L-41 -145L-17 -204L-37 -251Z',gr,4.5)
   for(let j=0;j<7;j++)for(let n=0;n<6;n++){
    let q=-14+8.6*n+j%2*3
    sl('M'+q+' '+(-274+j*9)+'q4 8 8 0',iv,1.51)
   }
   N(7,j=>at(-23+10*j,-213,.45-.156*j,1,()=>{
    p('M-5 0L-5 63L0 69L6 63L5 0Z',j%2?rust:gr,2.1)
    N(7,n=>o(0,7+8*n,1.72,2.93,cut))
   }))
   rect(-25,-223,66,15,ch,k,2)
   N(6,j=>starCut(-18+10*j,-216,4.6))
   starCut(-7,-247,21,rust)
   p('M6 -178L-28 -145L-8 -94L-30 -87L-38 -76L10 -81L-4 -139L27 -162Z')
   line([-14,-147,1,-90],gr,13);rivet(-17,-146,10)
   // A single human puppet from entrance to exit. Pivot the head at the neck.
   const salute=pulse(5.31,6.52,t,.48),nod=pulse(5.51,6.37,t,.39)+.26*pulse(6.47,7.05,t,.27)
   line([-10,-279,-17-3*nod,-315+5*nod],k,12)
   at(-12,-287,-.055+.035*S(t*5)-.39*nod,1,()=>{
    g.translate(-3,-26)
     p('M-31 -31L-30 -14L-49 4L-35 6L-33 20L-26 25L-3 17L15 27L25 -9L28 -30Z',cut)
     p('M-35 -14 Q-30 -28 -6 -27 Q-20 -22 -9 -12L-24 -7Z',k,1.56)
     o(-23,-14,6.5,3.6,iv);dot(-25,-14,2.88,k)
     p('M-32 8Q-3 10 8 -20Q16 -3 8 14Q-11 41 -48 61 Q-36 37 -45 30L-35 22Z')
     N(5,j=>perforate('M'+(-32+j*7)+' '+(14-4*j)+' q4 9 -18 35',.84))
     p('M-37 -18L-42 -52L-28 -46L-27 -78L-7 -64L4 -101L23 -67L48 -80L41 -41L60 -18L26 -7Z',rust,4)
     p('M-26 -45L-19 -64L8 -49L22 -58L37 -43L23 -19L-22 -26Z',gr)
     starCut(4,-42,18);starCut(-23,-32,11);starCut(33,-31,12)
     rivet(4,-77,7)
     N(5,j=>{let x=-33+17*j,Y=-59-26*S(j*P/4);line([4,-30,x,Y],k,1.3);dot(x,Y,5.6,rust,k,2);dot(x,Y,2,cut)})
     for(let z of [-1,1])sl('M0 -77 Q'+(z*69)+' -167 '+(z*138)+' '+(-74+12*S(t*4+z)),k,2.66)
   })
   let X=-93+9*S(t*3)-16*salute,Y=-197-54*pulse(1.71,4.12,t,.67)+5*S(t*5)-74*salute
   line([X,Y,58,59],k,2.14);line([27,-237,211,90],k,2.05)
   line([24,-261,-19,-209,X,Y],k,26)
   line([24,-261,-19,-209,X,Y],rust,17)
   N(9,j=>dot(mix(-19,X,j/9),mix(-209,Y,j/9),2.86,cut))
   starCut(24,-261,22,gr);starCut(-19,-209,13);rivet(X,Y,8)
   for(let n=0;n<4;n++)line([X-5,Y,X-19,Y-15+n*7],k,3)
  })
 }
}
