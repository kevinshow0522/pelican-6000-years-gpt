// 1969 to 2126. Each rider has its own chassis and its own contour drawing.
function paint5(r,part) {
 const {a,phase,hx,hy,bob,wa,sag,tilt,opening,blink}=r
 const cycle=part==='cycle',W='#ffffff',ink='#111424'
 const stroke=(d,c,w)=>path(d,null,c,w)
 const rim=(x,y,z,c,w)=>dot(x,y,z,null,c,w)
 const plum=fn=>at(-25,-254+bob,wa,1,fn),head=fn=>at(hx,hy,tilt,1,fn)
 const upper=fn=>at(9,0,-.097*opening,1,fn),lower=fn=>at(10,3,.161*opening,1,fn)
 const wheel=(x,s,fn)=>at(x,-s,a*136/s+(x>0?.91:0),1,fn)
 const eye=(k,c,size=1)=>at(3,-4,0,size,()=>{
  o(0,0,9,8,k)
  at(0,0,0,1,()=>{
   dot(0,0,6.5,c);dot(.8+.7*r.p.gx,1.1*r.p.gy,4,k)
   dot(-.4,-2,1.52,W)
  },Math.max(.04,1-blink))
 },size)
 if(i===25){
  // Lunar Survey. Wire mesh tyres, ladder chassis, foil equipment and circular life support couplings.
  const k='#101016',shadow='#4c4c55',d='#222329',dust='#a9acb3',shell='#e2e3e6'
  const al=(v,z)=>grad(0,v,0,z,k,dust,W,dust,shadow,d)
  const cloth=(x,z)=>grad(x,0,z,0,shadow,shell,W,shell,dust,shadow)
  if(cycle){
   for(const X of [-114,114]){
    wheel(X,67,()=>{
     dot(0,0,63,k,dust,2)
     rim(0,0,56,shadow,10)
     for(let j=0;j<26;j++)at(0,0,j*T/26,1,()=>{
       line([-7,-64,3,-61,8,-51],j%2?dust:shell,2)
       line([7,-64,-8,-51],dust,1)
       if(j%2===0)line([0,-47,5,-13],shell,4)
     })
     rim(0,0,46,shell,3)
     rim(0,0,40,dust,2)
     dot(0,0,27,rad(-8,-9,37,W,dust,d),W,1.8)
     ring(0,0,20,6,k,.1,2.3)
     dot(0,0,10,d,W,2)
    })
    at(X,0,0,1,()=>{
      stroke('M-71 -91 Q-36 -167 51 -120',k,13)
      stroke('M-71 -91 Q-36 -167 51 -120',shell,7)
      stroke('M-71 -91 Q-36 -167 51 -120',shadow,3)
    })
   }
   for(let side of [-1,1]){
    for(let y of [-108,-76]){
     let l=[side*116,-68,side*48,y,side*19,-81]
     line(l,k,10);line(l,dust,6);line(l,shell,1.5)
    }
    at(side*80,-101,-.61*side,1,()=>{
     line([0,-28,0,32],k,9);line([0,-28,0,32],shell,4)
     for(let j=-4;j<=4;j++)line([-8,j*4-2,8,j*4+1],dust,2.4)
    })
   }
   poly([-98,-123,-69,-154,68,-145,103,-104,49,-96,22,-65,-50,-72],al(-158,-65),k,3)
   for(let v=0;v<5;v++)rect(-51+21*v,-135,17,13,k,shell,.8,2)
   for(let xx of [-46,51])line([xx,-105,xx+(xx<0?-1:32),-181],dust,9)
   line([-91,-125,-160,-176,-144,-204,-43,-177],k,9)
   line([-91,-125,-160,-176,-144,-204,-43,-177],shell,4)
   rect(-187,-201,101,51,cloth(-187,-86),k,3,4)
   for(let j=0;j<6;j++)line([-178+j*15,-196,-165+j*15,-162],shadow,1)
   line([-49,-175,-40,-122],k,10);line([-49,-175,-40,-122],shell,5)
   rect(-64,-188,52,11,k,dust,2,4)
   line([108,-142,91,-189,80,-204,107,-205],d,14)
   line([108,-142,91,-189,80,-204,107,-205],shell,7)
   rect(92,-227,39,40,cloth(92,131),k,3,7)
   dot(118,-212,9,k,shell,1.4);dot(120,-215,4,W)
   return
  }
  // Deeply folded sleeve, foil-covered glove.
  path('M-40 -290 Q17 -285 83 -224 L110 -219 Q127 -195 105 -195 L68 -199 Q17 -206 -42 -235Z',al(-297,-183),k,3)
  for(let j=0;j<7;j++)line([24+9*j,-261+5.6*j,15+9*j,-222+3*j],j%2?shadow:dust,5)
  at(0,bob,0,1,()=>{
    line([-145,-295,-160,-413],dust,2.3);dot(-160,-413,4.3,W)
    at(-140,-274,-.14,1,()=>{
     rect(-30,-70,72,139,cloth(-30,42),k,3,8)
     rect(-36,-45,25,96,cloth(-36,-11),k,1.6,10)
     for(let j of [-35,22])rect(-36,j,75,10,d)
     rect(-20,-16,46,20,shell,k,1.3,2);txt('11',4,-6,14,d,'Hei')
    })
    path('M-40 -326 Q-101 -348 -115 -279 L-109 -212 Q-74 -163 -17 -184 Q41 -189 30 -249 L8 -319Z',cloth(-115,32),k,3)
    rect(-98,-219,117,18,al(-219,-201),k,2,5)
    for(let j=0;j<4;j++)dot(-11+8*j,-211,2,W)
  })
  plum(()=>{
   path('M15 -17 Q-5 -56 -47 -39 L-134 0 L-168 -4 L-185 13 L-152 29 L-111 29 L-65 24 Q-5 43 17 12Z',al(-62,42),k,3)
   for(let j=0;j<6;j++)stroke('M'+(-51-j*12)+' '+(-32+j*5)+'q-8 28 16 '+(56-j*4),j%2?shadow:dust,4.4)
   dot(-18,-6,22,d,W,3);rim(-18,-6,17,dust,1.4)
   path('M-33 -1 L-8 -16 L-13 -5 L-4 -2 Q-21 1 -24 10Z',shell)
   rect(-140,-3,15,32,d,shell,2,3)
  })
  stroke('M-158 -243 Q-138 -158 -9 -205',k,15);stroke('M-158 -243 Q-138 -158 -9 -205',shell,8)
  for(let j=0;j<4;j++)at(mix(-35,hx-20,j/4),mix(-288,hy+35,j/4),.08,1,()=>o(0,0,40,13,al(-16,30),k,1.2))
  dot(-9,-205,11,al(-216,22),k,2);dot(-9,-205,6,d,W,1);dot(-158,-243,9,d,shell,2)
  o(-32,-306,64,14,al(-319,-289),k,2.3,-.1)
  head(()=>{
   dot(-13,0,75,rad(-26,-52,120,W,shell,dust,shadow),k,3)
   dot(1,1,64,rad(-6,28,82,'#73747b',d,k),W,4)
   o(-72,-2,13,32,cloth(-85,-58),k,2)
   path('M-42 -1 Q-36 -36 6 -29 Q40 -25 23 12 L-36 39 L-51 24Z',rad(-1,-23,69,W,shell,dust,d))
   if(r.caught)tailFin(r,shadow,W,k)
   lower(()=>{
    path('M-12 1 L218 9 Q190 31 115 '+(sag-10)+' Q24 '+(sag+38)+' -12 1Z',al(-21,sag+18),k,2.3)
    for(let j=0;j<10;j++)stroke('M'+(j*12)+' 12 q14 33 44 '+(sag-12-j*4),shadow+'bb',1.17)
   })
   upper(()=>{
    path('M-10 -6 Q28 -17 209 0 Q228 3 218 20 L209 11 L-8 6Z',al(-12,18),k,1.8)
    line([26,-5,203,4],W,1.4)
   })
   eye(k,dust)
   path('M-51 -23 Q-38 -58 1 -55 L21 -49 Q-17 -45 -37 -9Z',W+'ae')
   stroke('M-48 33 Q-13 69 28 49',shell,2)
  })
  return
 }
 if(i===26){
  // An eight-colour sprite. Stepped silhouettes and hard specular bands.
  const k='#170d43',v='#4130a6',b='#077ed9',sky='#63f7ff',snow='#fffde8',sun='#ffda2d',flame='#ff782f',red='#f22444',rose='#fc7d93'
  if(cycle){
   for(let x of [-114,114])at(x,-68,0,1,()=>{
    for(let [u,h] of [[66,k],[58,v],[49,sky],[42,k]])poly([-33,-67,33,-67,33,-57,48,-57,48,-48,58,-48,58,-33,67,-33,67,33,58,33,58,48,48,48,48,57,33,57,33,67,-33,67,-33,57,-48,57,-48,48,-58,48,-58,33,-67,33,-67,-33,-58,-33,-58,-48,-48,-48,-48,-57,-33,-57].map(z=>z*u/66),h)
    at(0,0,2*a,1,()=>{
     for(let j=0;j<4;j++)at(0,0,j*P/2,1,()=>poly([-10,0,4,-41,14,-39,3,-8,21,-7,6,3],j%2?b:sky))
     star(0,0,24,sun,5,0,flame,4)
     rect(-10,-58,20,8,snow)
    })
    rect(-28,-64,47,6,snow)
   })
   for(let [l,c] of [[[-114,-68,-41,-149,80,-149,0,-79,-114,-68],red],[[-48,-183,0,-79],red],[[114,-68,75,-189,97,-211,121,-211],sky]]){
    line(l,k,26);line(l,c,14);line(l,c===red?rose:snow,5)
   }
   rect(-84,-190,66,17,k);rect(-79,-188,54,5,snow)
   poly([-18,-156,38,-156,2,-130,15,-130,-13,-93,2,-119,-25,-119],sun,k,5)
   rect(72,-170,43,17,k);rect(80,-166,34,8,b);rect(99,-172,56,28,k);rect(110,-166,38,14,sun);rect(137,-167,10,15,snow)
   return
  }
  path('M-49 -268 H16 V-253 H43 V-237 H78 V-223 H109 V-199 H55 V-207 H-59Z',b,k,9)
  line([4,-249,27,-249,27,-235,57,-235],sky,8)
  // Three tails of a red bandanna.
  const flutter=8*Math.round(S(phase*10))
  poly([-57,-307,-115,-333,-115,-347,-163,-347,-163,-338+flutter,-203,-338+flutter,-203,-315+flutter,-225,-315+flutter,-225,-308+flutter,-144,-312,-144,-321,-128,-321,-128,-305,-87,-287],red,k,9)
  rect(-171,-334,49,9,rose)
  path('M-42 -311 H-90 V-281 H-141 V-267 H-185 V-279 H-210 V-231 H-178 V-218 H-144 V-202 H-102 V-190 H-34 V-181 H6 V-196 H25 V-213 H43 V-258 H22 V-296 H-10Z',sky,k,8)
  rect(-86,-288,89,67,snow);rect(-90,-223,96,14,b);rect(-48,-211,49,8,sky)
  path('M'+(hx-56)+' '+hy+' h58 L4 -275 L-85 -278Z',snow,k,8)
  path('M-89 -307 H-37 V-300 H11 V-271 H-47 V-279 H-87Z',red,k,7)
  plum(()=>{
   path('M-176 -27 H-136 V-19 H-96 V-28 H-54 V-35 H-16 V-26 H4 V-15 H14 V15 H4 V27 H-37 V36 H-88 V27 H-131 V12 H-152 V0 H-175Z',snow,k,9)
   path('M-167 -18 H-143 V-8 H-108 V2 H-64 V16 H-13 V23 H-44 V32 H-88 V22 H-127 V10 H-148 V-1 H-167Z',b)
   rect(-92,3,33,10,sky);rect(-70,-10,20,7,sky)
  })
  head(()=>{
    path('M-75 15 V-13 H-97 V-28 H-69 V-43 H-41 V-57 H-24 V-44 H7 V-31 H30 V-19 H43 V11 H28 V24 H-15 V37 H-53 V22Z',snow,k,9)
    rect(-46,26,35,16,snow);rect(-73,6,42,12,sky);rect(-51,16,27,11,b)
    if(r.caught)tailFin(r,b,sky,k)
    lower(()=>{
     let h=8*Math.round(sag/8)
     poly([-13,1,216,5,216,20,177,20,177,32,149,32,149,h-20,106,h-20,106,h-6,76,h-6,76,h,32,h,32,h-10,16,h-10,16,40,-1,40,-1,23,-13,23],sun,k,8)
     poly([6,17,40,h-26,122,h-26,90,h-13,63,h-13,63,h-4,34,h-4,34,h-13,23,h-13,23,34,7,34],flame)
    })
    upper(()=>{
     path('M6 -16 H85 V-9 H170 V-4 H213 V5 H224 V24 H210 V14 H112 V9 H7Z',flame,k,7)
     rect(17,-11,65,8,sun);rect(80,-6,87,8,sun)
    })
    rect(-15,-17,25,25,k)
    if(blink<.5){rect(-8,-13,8,8,snow);rect(-10,1,15,5,b)}else rect(-17,-19,27,19,snow)
  })
  return
 }
 if(i===27){
  // Reduced for use as a map glyph. Heavy white keyline and oversized location pin.
  const k='#122138',gld='#ffca25',amber='#fa8620',mint='#19a9aa',c='#e9f4f6',tomato='#fc4938'
  function sticker(shape,col,d=6){
    path(shape,null,W,d+13);path(shape,col,k,d)
  }
  if(cycle){
   for(let x of [-113,113])wheel(x,60,()=>{
     dot(0,0,60,W,W,15);rim(0,0,53,k,14);rim(0,0,41,mint,6)
     for(let j=0;j<3;j++)at(0,0,j*T/3,1,()=>line([0,0,-5,-41],k,8))
     dot(0,0,18,k);dot(0,0,10,gld)
    })
   for(let l of [[-113,-60,-44,-137,0,-79,-113,-60],[-43,-177,-38,-106,0,-79,36,-79,76,-142],[115,-62,69,-179,94,-203,122,-203]]){
    line(l,k,27);line(l,gld,14)
   }
   line([-78,-182,-20,-182],k,17)
   at(-141,-192,.03,1,()=>{
    rect(-62,-53,124,96,gld,W,16,16);rect(-62,-53,124,96,null,k,6,16)
    line([-59,-21,57,-21],k,6);rect(-14,-52,26,35,c,k,5,3)
    path('M-28 3 L31 7 L11 14 L4 31Z',k)
   })
   return
  }
  line([-20,-253,39,-232,102,-203],k,37);line([-20,-253,39,-232,102,-203],mint,24)
  let silhouette='M'+(hx-32)+' '+(hy-23)+' Q-97 -346 -76 -279 Q-113 -260 -199 -283 Q-181 -253 -147 -235 Q-101 -176 -31 -178 C99 -182 -41 -325 '+(hx+13)+' '+(hy+12)+'Z'
  sticker(silhouette,W)
  path('M-166 -251 Q-96 -241 -74 -291 Q-38 -277 8 -299 C-11 -249 67 -229 16 -194 Q-68 -152 -166 -251Z',mint,k,5)
  plum(()=>{
   path('M-175 -23 Q-120 -19 -52 -33 Q4 -38 6 -3 Q7 39 -67 30 Q-151 22 -175 -23Z',W,k,5)
   path('M-172 -20 L-99 -23 L-58 -13 L-125 -9 L-52 8 L-95 19 Q-140 14 -172 -20Z',k)
   path('M-32 -21 L-3 8 L-22 5 L-36 16Z',gld,k,3)
  })
  head(()=>{
   path('M-55 9 Q-54 -41 -5 -43 Q39 -35 27 6 Q14 31 -22 24Z',W)
   path('M-63 16 L-52 -14 L-12 -20 L-7 17 L-29 24Z',W)
   stroke('M-59 -10 Q-57 -7 -65 5',k,6)
   if(r.caught)tailFin(r,mint,W,k)
   lower(()=>path('M-8 2 L214 9 Q45 '+(sag*2.16)+' -8 2Z',gld,k,6))
   upper(()=>path('M9 -13 L205 1 Q223 2 220 23 L205 14 L10 6Z',amber,k,6))
   eye(k,gld,1.33)
   sticker('M-65 -10 Q-62 -67 -12 -71 Q37 -72 47 -37 L69 -19 Q-7 -27 -65 -10Z',gld)
   stroke('M-53 -23 Q-48 -51 -24 -56',W,7)
   line([-36,-14,-26,17],k,6)
   dot(-36,-13,12,k);dot(-36,-13,6,mint)
   at(-12,-75,0,.96+.045*S(t*5),()=>{
    path('M0 0 C-87 -90 87 -90 0 0Z',tomato,W,6)
    dot(0,-45,12,W)
   })
  })
  return
 }
 if(i===28||i===29&&!cycle){
  // City delivery bicycle. Swaged aluminium low-step frame, leather grips and insulated pannier.
  const k='#202339',u='#445972',red='#bf4225',sun='#f9b20b',orange='#df6b27',pale='#fff6dd',tarnish='#92867f'
  const alloy=(y,h)=>grad(0,y,0,y+h,k,u,'#bdcbd4',W,'#748a9d',k)
  const honey=(y,h)=>grad(0,y,0,y+h,'#a14320',sun,'#ffeaa7',sun,'#cf6321')
  if(cycle){
   for(let X of [-114,114]){
    wheel(X,68,()=>{
     rim(0,0,63,k,10);rim(0,0,59,'#ae7857',3);rim(0,0,56,'#8297a4',2)
     for(let j=0;j<22;j++){
      let b=T*j/22
      line([9*C(b+.74),9*S(b+.74),56*C(b),56*S(b)],u,.98)
     }
     for(let z of [-1,1])rect(z*49-3,-9,6,18,'#ffbd28',red,.9,2)
     dot(0,0,X<0?23:15,alloy(-19,44),k,1.5);ring(0,0,10,8,k,0,1.5)
    })
    at(X,0,0,1,()=>{
     stroke('M-74 -71 Q-66 -143 0 -142 Q40 -142 64 -104',k,5)
     stroke('M-74 -71 Q-66 -143 0 -142 Q40 -142 64 -104',orange,2.4)
     line([0,-68,0,-142],u,1.8);dot(0,-68,7,k)
    })
   }
   for(let d of ['M-114 -68 L-39 -153 L-48 -185 M-114 -68 L0 -79 L-39 -154','M0 -79 Q49 -56 85 -154','M114 -68 Q97 -70 79 -186 L97 -206 L114 -206']){
    stroke(d,k,14);stroke(d,'#ec5e21',11);stroke(d,'#ffb058',4)
   }
   stroke('M-114 -58 L8 -55 M-114 -80 L-6 -103',u,3)
   stroke('M82 -193 C19 -199 26 -128 102 -97',k,1.3)
   line([-114,-71,-169,-150,-46,-150],k,4)
   path('M-77 -186 Q-63 -192 -26 -183 Q-7 -176 -30 -174 L-72 -170 Q-85 -180 -77 -186Z','#613323',k,2)
   line([94,-206,116,-206],'#763b21',10)
   dot(92,-215,8,alloy(-223,16),k,1.5)
   o(103,-170,15,9,alloy(-179,18),u,1.5)
   o(114,-171,5,8,pale,k,1)
   at(-150,-191,-.016*C(a*2),1,()=>{
    rect(-54,-42,104,83,honey(-42,86),k,2.5,10)
    rect(-55,-41,106,20,honey(-41,21),k,2,7)
    rect(-50,20,96,8,pale)
    for(let j of [-43,30]){rect(j,-38,10,76,k,null,0,2);rect(j-2,-24,14,10,null,'#f8e496',1.9,2)}
    path('M-25 0 Q-9 -15 11 -4 L22 -11 L17 0 L22 9 L10 4 Q-9 16 -25 0Z',k);dot(-14,-2,2.4,pale)
   })
   return
  }
  path('M-12 -273 Q24 -262 66 -231 L111 -213 Q114 -198 63 -207 Q31 -204 6 -217Z',grad(15,-268,47,-197,pale,'#bdc6c9',k),k,1.8)
  for(let j=0;j<6;j++)stroke('M28 '+(-250+j*5)+'Q53 -220 '+(110-j*8)+' '+(-210+j),u,1.2)
  const neck='M'+(hx+2)+' '+(hy-27)+' C'+(hx-93)+' '+(hy-15)+' -44 -283 -95 -281 Q-142 -278 -216 -247 Q-188 -228 -149 -227 Q-88 -169 -31 -183 C22 -185 50 -219 19 -268 Q-33 '+(hy+60)+' '+(hx+13)+' '+(hy+17)+'Z'
  path(neck,grad(-88,-347,11,-186,'#8797a6',pale,W,'#dedcc9','#a09d91',u),k,1.6)
  for(let j=0;j<11;j++)stroke('M'+(hx-36+j*3)+' '+(hy+13)+'Q'+(-54+j*4)+' -307 '+(-43+j*3)+' -283',j%3?W+'b8':u+'48',1.18)
  path('M-71 -294 Q-51 -264 11 -287 Q5 -268 19 -257 Q-2 -223 22 -210 Q-66 -175 -111 -226Z',honey(-298,97),'#7e451f',1.5)
  stroke('M-50 -276 Q-15 -247 -54 -198 M-67 -284 Q-21 -236 10 -264',pale,5)
  stroke('M-1 -255 Q-23 -236 -20 -194',k,3)
  if(i===29)spaceCoat(r)
  plum(()=>{
   path('M-182 2 C-119 -9 -58 -53 -4 -27 Q26 -14 4 13 C-32 46 -92 51 -182 2Z',grad(-55,-30,-55,38,W,pale,'#acb5bf',k),u,1.5)
   for(let j=0;j<8;j++)at(-49-j*6,21-j*5,j*.071,1,()=>{
    let d=127-j*5
    path('M1 -3 Q-30 -11 '+(-d)+' 2 Q'+(-d+33)+' 16 -14 10Z',grad(0,-16,0,11,k,u,k),k,.8)
    line([-4,2,-d+7,4],'#9ca8bb',.76)
   })
   for(let j=0;j<9;j++)at(-7-j*7,16-j*5,.22-j*.017,1,()=>{
    let d=69+10*S(j*2.1)
    path('M6 -4 Q-18 -10 '+(-d)+' 2 Q-43 17 -6 8Z',grad(0,-7,0,12,W,pale,'#b3c0c7'),tarnish,.93)
    stroke('M-2 2 Q-24 6 '+(-d+5)+' 2','#a69c8e',.8)
   })
   o(-22,-9,34,22,rad(-16,-12,39,W,pale,'#e9e1c900'))
   if(i===29)flightSleeve()
  })
  head(()=>{
   path('M-52 31 Q-52 -46 17 -31 Q35 -25 31 13 Q-7 36 -23 31',rad(-12,-10,55,W,pale,'#d0baa400'))
   stroke('M-53 11 Q-47 -21 -22 -25',k,1.5)
   for(let j=0;j<5;j++)stroke('M'+(-23+j*5)+' 5 q-12 3 -18 16',tarnish+'99',.85)
   if(r.caught)tailFin(r,'#9f7750',pale,k)
   lower(()=>{
    path('M-18 2 L218 9 Q175 35 100 '+sag+' Q7 '+(sag+25)+' -18 2Z',grad(30,0,25,sag+16,red,orange,'#ffd16e',sun,'#9e4127'),k,1.7)
    for(let j=0;j<13;j++)stroke('M'+(j*9-6)+' 11 q11 31 52 '+(sag-7-j*3),j%2?pale+'85':red+'84',1.2)
   })
   upper(()=>{
    path('M-1 -7 Q5 -15 203 0 Q233 0 218 27 Q214 12 201 12 Q86 15 -5 6Z',grad(0,-10,0,16,'#dc7156',pale,'#f5ae74',orange,red),k,1.3)
    path('M203 1 Q230 3 218 26 Q215 13 203 12Z',red)
    stroke('M11 5 Q180 12 209 10 M28 -4 L190 4','#9c5338',1.4)
   })
   o(3,-4,15,10,orange)
   if(i===29)courierEyes(r)
   else eye(k,sun,.9)
   if(i===29&&t>=7.14){
    for(let j=0;j<5;j++)path('M-4 -20 Q-36 '+(-46-j*4)+' -'+(76-j*8)+' '+(-21-j*6)+' Q-36 -26 -13 -11Z',W,u,1.17)
   }
   const takeOff=i===29?e(6.65,7.12,t):0
   if(takeOff<1)alpha(1-takeOff,()=>at(-51*takeOff,-134*takeOff,-.31*takeOff,1,()=>{
   path('M-54 -9 C-53 -71 17 -66 32 -29 L53 -22 Q-28 -21 -54 -9Z',grad(-31,-56,8,-19,pale,sun,'#f7990c'),k,2.4)
   stroke('M-52 -11 Q-22 -24 53 -22 M-33 -14 L-17 24',k,4.2)
   stroke('M-35 -24 Q-30 -43 -8 -50',W,4)
   dot(-31,-17,9,k);star(-31,-17,6,pale)
   }))
   if(i===29)glassHelmet(r)
  })
  return
 }
 if(i===29){
  // Autonomous courier of 2126. Hollow rotors, monocoque fairing, ion plume and feather vanes.
  const k='#140a36',vio='#4d4387',blue='#3bbfff',ray='#83fcff',amber='#ff8032',pink='#ee377e',silver='#eddfff'
  const shell=(y,h)=>grad(0,y,0,y+h,'#ffae83',W,silver,'#938ccd',vio,k)
  const heat=(x,y,z)=>rad(x,y,z,W,'#fff6bd','#ffa02c','#fd287900')
  if(cycle){
   for(let X of [-115,115]){
    const h=X<0?76:60
    wheel(X,h,()=>{
     rim(0,0,h-14,k,30)
     rim(0,0,h-1,vio,3);rim(0,0,h-6,blue,5);rim(0,0,h-6,ray,1.8)
     rim(0,0,h-28,ray,2)
     for(let j=0;j<13;j++)at(0,0,j*T/13,1,()=>{
       const y=17-h
       poly([-14,y-6,7,y-6,12,y+5,-9,y+5],j===0?amber:j%3?silver:vio)
     })
     dot(0,0,h-30,rad(0,0,h-30,'#7424f100','#30bdff23','#2eabffb8'))
    })
    at(X,-h,0,1,()=>{
     const d='M'+(-h+7)+' 22 A'+(h-1)+' '+(h-1)+' 0 0 1 '+(h-4)+' -15'
     stroke(d,k,17)
     stroke(d,shell(-h-12,h+19),11)
    })
   }
   path('M-159 -167 L-82 -179 C-52 -176 0 -147 39 -157 L117 -191 L181 -169 C110 -159 57 -81 12 -64 L-11 -61 L-79 -143 L-171 -144Z',shell(-184,130),k,3)
   path('M-131 -155 L-22 -156 L37 -147 L129 -170 L76 -145 L-19 -125Z',k)
   stroke('M-124 -148 L-31 -148 L10 -139 L100 -159',ray,4)
   path('M-75 -182 H-21 L-37 -168 H-66Z',k,silver,2)
   line([97,-171,81,-200,108,-207],vio,12);line([97,-171,81,-200,108,-207],ray,3)
   path('M-201 -177 L-162 -163 L-105 -166 Q-69 -150 -94 -128 L-165 -129 L-201 -112Z',shell(-179,68),k,3)
   for(let j=0;j<5;j++)rect(-158+j*12,-170,7,44,j%2?amber:k,k,1,4)
   o(-197,-146,14,34,vio,k,2);o(-201,-146,9,30,heat(-201,-146,33))
   const power=e(8.49,9.05,t)
   dot(-202,-146,21+power*(35+12*C(33*t)),heat(-202,-146,21+power*41))
   line([-53,-178,-42,-153],vio,10);line([-53,-178,-42,-153],ray,2)
   return
  }
 }
}
