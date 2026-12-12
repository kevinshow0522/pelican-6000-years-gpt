// Five early dressings. Each wheel rolls on its own rim and the bill shares
// a pair of jaw hinges with the animated objects in the scene.
function paint0(r,part){
 const {hx:x,hy:y,bob:b,wa,opening,sag:s,a,phase}=r,cycle=part==='cycle'
 const trace=(d,c,w=1.55)=>path(d,null,c,w)
 const crown=f=>at(x,y,r.tilt,1,f),jaw=f=>at(10,3,.161*opening,1,f),top=f=>at(9,0,-.097*opening,1,f),wing=f=>at(-25,-254+b,wa,1,f)
 const wheel=(x,d,f)=>at(x,-d,136*a/d+(x>0?.28:0),1,()=>f(d))
 const radial=(n,fn,rot=0)=>{for(let j=0;j<n;j++)at(0,0,rot+j*T/n,1,()=>fn(j))}
 const pin=(X,Y,d,c,k)=>dot(X,Y,d,c,k,1.6)
 const iris=(c,k,w=1)=>at(3,-4,0,w,()=>{
   o(0,0,8,6.5,c,k,1.8)
   dot(.6+1.45*r.p.gx,1.35*r.p.gy,3.9,k)
   dot(-.8,-1.4,1.13,c)
 },w*(1-.965*r.blink))
 if(i===0){
  // Mineral wash, scratched chevrons, ladder ribs and rough lashings.
  const k='#551c18',red='#87311d',warm='#a74326',dust='#f3b26b',pale='#ffcf83'
  const clay=grad(-100,-310,27,-209,red,k,'#762615','#501814')
  const reed=(points,w)=>{line(points,k,w);line(points,red,w*.55)}
  function stipple(X,Y,u,v,n){
   for(let j=0;j<n;j++){
    let xx=mod(j*.6181,1),yy=mod(j*.4917,1)
    o(X+u*xx,Y+v*yy,1+1.45*C(j*5)**2,.47+1.07*S(j*.5)**2,j%3?dust+'65':k+'aa',null,0,C(j*17)*1.8)
   }
  }
  if(cycle){
   function limb(d){
    const out=[]
    for(let j=0;j<36;j++){let z=T*j/36,L=d-4+1.62*S(5*z+5)+.95*C(7*z);out.push(L*C(z),L*S(z))}
    poly(out,null,k,7.8)
    poly(out.map(e=>e*.91),null,red,2.7)
    radial(7,j=>{let q=d-4;poly([0,-3,q,-3-j%3,q,.8,0,4],red,k,1.8);line([q-12,-6,q-10,5,q-8,-5],dust,1.65)})
    pin(0,0,12,red,k);dot(1,1,5,dust);line([-12,0,11,1],k,2.5)
   }
   wheel(-117,57,limb);wheel(116,82,limb)
   reed([-117,-57,-46,-174,0,-79,-117,-57],10)
   reed([-74,-148,80,-164,1,-79],8)
   reed([112,-76,74,-194,98,-211,125,-203],9)
   path('M-87 -190 Q-71 -180 -26 -185 L-17 -176 L-73 -170Z',k)
   for(let [u,v] of [[-47,-174],[-66,-149],[79,-166],[1,-79],[88,-200]]){
    line([u-9,v-7,u+8,v+7,u-4,v-9,u-5,v+8,u+8,v-7],warm,3.3)
    line([u-8,v-4,u+6,v+6,u+4,v-6,u-5,v+5],pale,1.2)
   }
   for(let j=0;j<8;j++)line([-65+14*j,-155-j*1.5,-59+14*j,-146-j*1.5],dust,1.8)
   return
  }
  poly([-22,-262,20,-252,80,-212,118,-208,100,-202,117,-196,78,-202,5,-230,-32,-222],red,k,3)
  // A narrow crook neck and elongated rock-art torso.
  path('M'+(x+3)+' '+(y-18)+' Q'+(x-34)+' '+(y-30)+' -64 -335 Q-75 -306 -71 '+(-260+b)+' L-143 -263 L-203 -241 L-237 -211 L-180 -226 L-123 -206 Q-17 -161 24 -206 L33 -221 Q44 -244 -31 -274 C-59 -285 -43 '+(y+28)+' '+(x+7)+' '+(y+11),clay,k,2.3)
  line([-219,-221,-149,-248,-111,-250],red,4)
  line([-185,-226,-141,-230,-93,-206,-33,-197,-4,-202,15,-214],dust,2.4)
  for(let j=0;j<6;j++)line([7-j*11,-219-1.6*j,3-j*11,-205-.1*j],warm,2.4)
  stipple(-107,-245,122,39,38)
  wing(()=>{
   path('M12 5 L-3 -29 L-62 -41 L-173 -40 L-207 -25 L-125 -16 L-184 -4 L-83 0 L-53 13 L-4 25Z',red,k,2.8)
   line([-3,-5,-96,-21,-185,-29],pale,3.4)
   for(let j=0;j<9;j++){
    let X=-12-15*j,Y=-8-2*j
    line([X-14,Y-12,X,Y,X-19,Y+11],dust,2)
   }
   stipple(-133,-32,118,28,22)
  })
  crown(()=>{
   for(let j=0;j<4;j++)poly([-9,-3,-43-j*8,-39+15*j,-23,2],k)
   path('M-56 5 Q-36 -14 -15 -21 Q13 -31 31 -6 L9 17 L-43 21',red,k,2.4)
   if(r.caught)tailFin(r,red,dust,k)
   jaw(()=>{
    path('M-11 6 L218 11 L'+(101+2*b)+' '+(s*.88)+' L37 '+(s-1)+' L2 33 Z',red,k,3.1)
    line([3,19,43,s-10,94,s*.75,182,17],dust,2)
    for(let j=0;j<11;j++)line([16+11*j,16,28+11*j,27+16*S(.3*j)],warm,2.2)
   })
   top(()=>{
    path('M-11 2 L22 -9 L177 -4 L208 1 L222 6 L218 21 L209 12 L55 7 L-11 6Z',k)
    line([21,-3,169,1,212,5],dust,2)
   })
   iris(pale,k,1.18)
  })
  return
 }
 if(i===1){
  // Rectangular inlay, broken wood and eight-petal shells, as on the Standard.
  const bone='#ffeabb',pearl='#fff7d4',k='#191629',red='#ae4835',blue='#284579',stone='#c89873'
  function rosette(X,Y,radius){
   at(X,Y,0,radius/20,()=>{
    pin(0,0,20,blue,k)
    radial(8,j=>o(11,0,7.6,3.6,pearl,k,.84))
    pin(0,0,5,red,k)
   })
  }
  function tiles(X,Y,n,d,h){
   for(let j=0;j<n;j++)rect(X+d*j,Y,d,h,[bone,red,pearl,blue][j%4],k,1.6)
  }
  if(cycle){
   function circ(d){
    dot(0,0,d-2,null,k,4)
    dot(0,0,d-8,null,bone,11)
    dot(0,0,d-17,null,k,5)
    radial(20,j=>poly([d-2,-.144*(d-2),d-1,.13*(d-2),d-15,.137*(d-15),d-14,-.142*(d-15)],j%4===0?red:j%4===2?blue:pearl,k,1.7))
    radial(5,j=>{poly([0,-9,d-17,-6,d-15,4,0,9],bone,k,3.1);line([15,0,d-20,0],stone,2)})
    rosette(0,0,d*.29)
   }
   wheel(-114,77,circ);wheel(114,62,circ)
   poly([-120,-78,-50,-169,62,-149,116,-73,70,-132,-23,-154,3,-78,-17,-77,-51,-149,-110,-71],bone,k,3.7)
   line([-119,-77,-5,-77,65,-137,96,-203,111,-208],k,12)
   line([-119,-77,-5,-77,65,-137,96,-203,111,-208],bone,6.4)
   path('M-120 -132 L-140 -182 L-79 -177 L-70 -186 L-17 -177 L62 -169 L69 -133Z',bone,k,3)
   tiles(-122,-159,15,12,17)
   for(let j=0;j<9;j++)poly([-108+j*18,-163,-100+j*18,-173,-91+j*18,-163],j%2?blue:red,k,1.7)
   rosette(-117,-77,14);rosette(114,-63,12)
   rosette(96,-206,10)
   return
  }
  poly([-3,-262,52,-249,100,-216,118,-211,106,-201,58,-212,-14,-224],bone,k,3)
  line([36,-232,68,-219,100,-210],stone,3)
  path('M'+x+' '+(y-28)+' L'+(x-49)+' '+(y-19)+' L-79 -330 L-90 -279 L-169 -258 L-213 -263 L-216 -220 L-175 -214 L-110 -190 L-41 '+(-181+b)+' Q6 -177 31 -208 L37 -231 L12 -262 L-34 -289 L-24 '+(y+29)+' L'+(x+21)+' '+(y+17),bone,k,4.5)
  line([-82,-312,-40,-300,-80,-294,-40,-284],k,2.4)
  for(let j=0;j<4;j++)poly([-79+j*11,-310+j*3,-75+j*11,-325+j*3,-68+j*11,-307+j*3],j%2?red:blue,k,1.8)
  poly([-91,-278,-34,-289,14,-260,-38,-242],blue,k,3.3)
  tiles(-66,-274,5,12,14)
  line([-11,-253,14,-219,-14,-197,-70,-193],stone,4)
  wing(()=>{
   poly([-1,18,-31,38,-137,25,-193,4,-191,-40,-142,-27,-52,-33,-12,-16],blue,k,4)
   for(let j=0;j<7;j++){
    let X=-40-j*21
    poly([X,-18,X-19,-24,X-29,8-j*1.5,X-15,14-j*1.5],j%2?bone:pearl,k,2.2)
    poly([X-12,-13,X-11,6-j*1.5,X-21,-1-j*1.5],j%3?stone:red)
   }
   rosette(-22,-1,24)
   tiles(-99,16,5,13,11)
  })
  crown(()=>{
   poly([-42,-17,-22,-28,11,-29,33,-10,18,20,-18,32,-47,13],pearl,k,3.8)
   line([-5,-17,-29,-11,-34,6,-16,14],blue,3.3)
   if(r.caught)tailFin(r,blue,bone,k)
   jaw(()=>{
    poly([-10,4,216,10,149,s*.66,86,s,50,s-2,21,s-18],bone,k,3)
    poly([17,14,186,15,136,s*.65-6,83,s-8,49,s-10],stone,k,1.78)
    for(let j=0;j<7;j++){
     const x0=26+18*j,h=27+S(j*.49+.45)*21
     line([x0,16,x0+13,h],k,1.65)
     o(x0+13,h-7,4.45,3.86,j%2?pearl:red,k,1.45)
    }
   })
   top(()=>{
    poly([-7,3,18,-14,174,-2,212,1,222,6,218,18,205,10,10,9],pearl,k,3.3)
    for(let j=0;j<6;j++)line([37+26*j,-10+1.8*j,33+26*j,8],stone,2)
   })
   iris(stone,k,1.13)
  })
  return
 }
 if(i===2){
  // Thebes. A solar disk, falcon eye and a spreading broad collar in profile.
  const gold='#edaf34',leaf='#ffe087',lapis='#183d63',mal='#227974',tile='#56b5a9',k='#30221e',ruddy='#b93921',paper='#ffeeb2'
  function shaft(pts,w,c){
   line(pts,k,w+3.7);line(pts,c,w)
  }
  function lotus(X,Y,d){
   at(X,Y,0,d,()=>{
    poly([-19,-13,0,8,19,-13,5,-7,0,-21,-6,-8],tile,k,2.4)
    poly([0,6,1,-18,7,-6],lapis);line([-7,5,7,5],gold,4.3)
   })
  }
  if(cycle){
   for(const x of [-114,114])wheel(x,68,d=>{
    dot(0,0,d-7,null,k,13)
    dot(0,0,d-7,null,gold,7)
    dot(0,0,d-4,null,leaf,2.2)
    radial(6,j=>{
     poly([0,-8,34,-3,51,-6,56,-12,56,12,49,5,29,3,0,8],ruddy,k,2)
     line([15,0,54,0],gold,3.5)
     line([40,-6,40,5],k,1.7)
     for(let n=0;n<3;n++)line([56+4*n,-7,56+4*n,7],n===1?leaf:lapis,3.1)
    })
    dot(0,0,16,gold,k,2.6);dot(0,0,11,lapis,k,1.4);dot(0,0,5,leaf)
   })
   shaft([-114,-68,-49,-174,-2,-80,-114,-69],6,ruddy)
   shaft([-48,-159,74,-150,0,-79],6,gold)
   shaft([114,-68,78,-134,82,-191,97,-203,113,-206],8,lapis)
   for(let j=0;j<6;j++)line([76,-147-j*7,86,-147-j*7],j%2?mal:leaf,2.8)
   // Papyrus skiff suspended between the axles.
   path('M-191 -174 C-154 -116 30 -149 99 -153 Q130 -158 147 -195 Q138 -142 90 -136 Q-48 -118 -129 -134 Q-169 -136 -191 -174Z',gold,k,3)
   trace('M-166 -154 Q-101 -124 91 -145 Q125 -148 137 -169',ruddy,4)
   for(let j=0;j<16;j++)line([-139+15*j,-145+7*S(P*j/15),-135+15*j,-136+7*S(P*j/15)],lapis,2.1)
   line([-185,-172,-190,-178],k,4);line([143,-189,148,-198],k,4);lotus(-189,-175,1.1);lotus(148,-194,.96)
   poly([-91,-195,-79,-177,-24,-175,-17,-183,-47,-182],ruddy,k,2.5)
   shaft([-75,-171,-29,-173],4,gold)
   return
  }
  // Four long split feathers project behind the breast.
  for(let j=0;j<4;j++){
   poly([-52,-282+j*13,-253+j*9,-265+j*15,-241+j*10,-248+j*14,-49,-214],j%2?mal:lapis,k,1.9)
   line([-185,-262+j*15,-239+j*9,-258+j*15],leaf,1.8)
  }
  path('M-19 -261 Q18 -282 69 -232 L118 -212 L114 -202 Q48 -206 6 -222Z',mal,k,2.6)
  for(let j=0;j<3;j++)trace('M23 '+(-250+9*j)+' Q66 '+(-225+5*j)+' '+(112-9*j)+' '+(-210+3*j),leaf,2)
  path('M'+(x+1)+' '+(y-26)+' Q'+(x-67)+' '+(y-35)+' -76 -312 L-77 -274 Q-118 -270 -180 -244 L-85 -194 Q-45 '+(-172+b)+' 0 -195 Q39 -216 19 -246 L-15 -278 Q-30 -314 '+(x+14)+' '+(y+6),leaf,k,2.7)
  // Inlaid lappets, bicolour bands and eight gilded drops.
  path('M-81 -311 Q-46 -291 -12 -306 L18 -260 Q-6 -225 -70 -244 L-91 -275Z',lapis,k,3.2)
  for(let j=0;j<6;j++){
   const z=-307+7.5*j
   trace('M'+(-76-j)+' '+z+' Q-50 '+(z+20+j*3)+' '+(-13+5*j)+' '+(z+1),[leaf,mal,gold,ruddy,tile,leaf][j],j%2?4.5:2.7)
  }
  for(let j=0;j<8;j++)o(-71+12*j,-243+8*S(j*.57),3.8,6.4,j%2?gold:ruddy,k,1.33)
  wing(()=>{
   path('M7 14 Q-3 -61 -70 -54 Q-168 -55 -220 -104 C-201 -35 -153 4 -101 36 Q-29 79 7 14Z',mal,k,3.4)
   // Wing geometry fans out from the shoulder into the outer flight feathers.
   for(let j=0;j<11;j++){
    let q=j/10,x=-204+118*q,y=-87+122*Q(q)*.59+40*q
    path('M-16 -4 Q-98 '+(-29+54*q)+' '+x+' '+y+' Q'+(x-7)+' '+(y+7)+' '+(x+14)+' '+(y+18-13*q)+' Q-81 '+(34*q)+' -16 -4Z',j%2?tile:lapis,k,1.5)
    line([x+4,y+6,-36,1],leaf,1.35)
   }
   path('M-61 -37 Q-19 -50 0 -18 Q20 20 -42 45 Q-18 -4 -87 -21Z',ruddy,k,2.1)
   for(let j=0;j<3;j++)trace('M'+(-65+j*11)+' -30 Q'+(-9+j*12)+' -25 '+(-41+j*11)+' '+(39-j*6),[gold,lapis,leaf][j],4.8)
   pin(-18,-10,12,leaf,k);pin(-18,-10,7,tile,k)
  })
  crown(()=>{
   // Sun disk with the raised cobra in front.
   dot(-12,-60,39,ruddy,k,3.2)
   dot(-12,-60,34,null,leaf,2)
   path('M19 -22 Q40 -28 22 -62 Q18 -79 40 -77 L45 -72 L34 -68 Q29 -61 38 -50 Q48 -32 27 -17Z',gold,k,2.4)
   dot(34,-73,1.6,k);line([43,-74,49,-72],ruddy,1.55)
   path('M-75 43 Q-66 -16 -30 -25 Q9 -35 26 -12 L39 -3 L21 13 Q4 10 -16 29 L-32 71 L-59 57Z',lapis,k,2.9)
   for(let j=0;j<7;j++)trace('M'+(-58+j*4.7)+' '+(3-j*2)+' L'+(-66+j*5.4)+' '+(45+j*2.7),j%2?mal:gold,2.8)
   path('M-21 -10 Q-7 -27 20 -18 L32 6 L-4 22 Q-30 19 -21 -10',paper,k,1.9)
   if(r.caught)tailFin(r,mal,leaf,k)
   jaw(()=>{
    path('M-10 3 L215 9 Q109 '+(s+14)+' 44 '+s+' Q9 '+(s-3)+' -10 3Z',gold,k,2.7)
    path('M0 11 L201 12 Q111 '+(s-.4)+' 46 '+(s-8)+' Q6 '+(s-13)+' 0 11',ruddy,k,1.6)
    for(let j=0;j<12;j++)line([17+j*10,13,30+10*j,19+(s-28)*S(P*(j+4)/17)],gold,2.2)
   })
   top(()=>{
    path('M-3 -2 Q26 -15 146 -7 L206 -2 Q231 2 219 22 L207 12 L16 9Z',gold,k,2.7)
    line([27,-6,195,0],leaf,2)
    path('M188 -1 Q231 -1 219 22 L207 12 L190 11Z',lapis,k,1.3)
   })
   path('M-27 -9 Q-5 -22 12 -11 L20 -4 Q7 4 -9 -2Z',k)
   iris(paper,k,.95)
   trace('M-30 -15 Q-6 -25 15 -17 M-9 0 Q-6 15 -18 11 Q-26 5 -17 3 M-4 0 L-3 13',k,2.85)
  })
  return
 }
 if(i===3){
  // Attic black figure, red slip incised with a stylus. Negative spaces carve the wing.
  const k='#160f18',iron='#271622',slip='#d57447',chalk='#f8c281'
  if(cycle){
   for(let X of [-114,114])wheel(X,X<0?49:85,d=>{
    dot(0,0,d-7,null,k,13)
    dot(0,0,d-9,null,slip,1.55)
    radial(4,j=>{
     poly([0,-8,d-17,-5,d-8,-14,d-8,14,d-17,5,0,8],k)
     line([10,0,d-7,0],slip,1.2)
    },.7854)
    pin(0,0,14,k,k);ring(0,0,9,7,slip,0,1.6);dot(0,0,4,slip)
   })
   // A single arched fork and two seatstays.
   const D='M-114 -49 Q-77 -97 -41 -177 Q-9 -134 0 -79 L-114 -49 M0 -79 C43 -131 74 -206 101 -208 Q124 -171 114 -85 M-43 -162 C-11 -135 38 -134 78 -175'
   trace(D,k,11.7);trace(D,slip,1.3)
   path('M-97 -184 Q-54 -170 -17 -181 Q-36 -162 -76 -171Z',k)
   trace('M-105 -48 Q-154 -56 -152 -106 C-151 -140 -103 -123 -123 -108 Q-136 -100 -135 -117',k,7)
   trace('M99 -200 C135 -235 166 -185 147 -185 Q132 -186 146 -200',k,6)
   for(let n=0;n<5;n++)at(112,-115-n*14,-.68,1,()=>o(7,0,9,3,k))
   return
  }
  path('M-61 -252 Q16 -285 66 -229 Q77 -221 127 -215 L115 -207 L126 -204 Q43 -189 -42 -222Z',k)
  trace('M41 -240 Q66 -214 109 -210 M21 -233 Q53 -211 82 -209',slip,1.54)
  // Amphora belly and a negative-space looping neck.
  path('M'+x+' '+(y-25)+' C'+(x-69)+' '+(y-32)+' -111 -334 -72 -278 Q-140 -286 -187 -240 L-218 -210 L-177 -221 Q-113 -162 -40 '+(-185+b)+' C31 -186 55 -242 -6 -267 C-98 -313 '+(x-45)+' '+(y+20)+' '+(x+11)+' '+(y+16),k)
  trace('M'+(x-39)+' '+(y-14)+' Q-111 -324 -56 -278 Q-31 -251 -21 -251 M-128 -205 Q-45 -172 1 -207 Q25 -222 16 -244',slip,1.6)
  for(let j=0;j<4;j++)trace('M'+(-79+j*2)+' '+(-307+6*j)+' l15 '+(-8-j),slip,1.56)
  for(let j=0;j<7;j++)at(-82+j*13,-198-7*C(j*.78),-.17*j+.49,1,()=>trace('M0 1 V-9 H10 V0 H4 V-4',slip,1.29))
  wing(()=>{
   path('M-10 22 C31 -29 -37 -73 -104 -63 Q-203 -57 -193 -138 Q-243 -41 -176 -21 Q-200 -29 -214 -49 Q-207 -5 -166 -3 L-211 -7 Q-193 20 -153 15 Q-101 42 -10 22Z',k)
   for(let j=0;j<9;j++){
    let d='M'+(-4-j*3)+' '+(5-5*j)+' Q-42 '+(53-12*j)+' -132 '+(13-8*j)+' Q'+(-170-5*j)+' '+(4-6*j)+' '+(-184-j*2)+' '+(-2-j*9)
    trace(d,j%3?slip:chalk,j%3?1.1:1.82)
   }
   dot(-31,-14,22,k,slip,2);ring(-31,-14,16,12,chalk,0,1.9);bloom(-31,-14,10,slip,k,7)
  })
  crown(()=>{
   path('M-54 -5 Q-14 -49 26 -14 L37 -7 L25 12 L-8 30 L-41 25Z',k)
   trace('M-49 3 Q-27 -24 -4 -21 M-31 9 Q-4 14 10 7',slip)
   if(r.caught)tailFin(r,iron,slip,k)
   jaw(()=>{
    path('M-14 2 L216 11 Q72 '+(s+63)+' 11 '+(s-9)+' Q-5 31 -14 2Z',k)
    trace('M-7 7 Q9 '+(s+53)+' 199 13 M4 14 L176 14',slip,1.7)
    for(let j=0;j<7;j++)trace('M'+(8+j*7)+' 19 q12 '+(s-20-6*j)+' '+(33+j*7)+' '+(s-25-5*j),slip,1.26)
   })
   top(()=>{
    path('M-9 1 Q22 -14 123 -7 L204 0 Q232 4 216 26 L208 12 L1 7Z',k)
    trace('M-2 3 Q101 3 205 8 M193 3 Q214 1 217 13',slip,1.55)
   })
   path('M-22 -8 Q-4 -24 20 -5 Q4 10 -22 -8Z',chalk)
   iris(slip,k,.74)
  })
  return
 }
 if(i===4){
  // Roman fresco, modeled with a cold half-tone and a thin warm contour.
  const umber='#502b27',oxide='#823726',sun='#ffd477',gold='#bb823c',olive='#38473d',green='#658471',shade='#746461',ivory='#fff4cf',salmon='#ce6650'
  if(cycle){
   const rim=(x,d)=>wheel(x,d,D=>{
    dot(0,0,D-5,null,umber,9)
    dot(0,0,D-4,null,olive,5)
    dot(0,0,D-3,null,sun,1.5)
    dot(0,0,D-9,null,gold,2.7)
    radial(12,j=>{
     path('M-1 -3 C25 -2 39 -6 '+(D-9)+' -2 L'+(D-9)+' 3 Q36 0 0 5Z',j%2?olive:oxide,umber,1)
     line([6,-2,D-12,-2],sun,1.06)
     o(D-10,0,4,6,grad(D-13,2,D-7,-3,umber,gold,sun),umber,1.15)
    })
    pin(0,0,12,rad(-4,-4,16,sun,gold,umber),umber)
    ring(0,0,8,7,ivory,0,1.26)
    dot(0,0,4,olive)
   })
   rim(-117,86);rim(116,49)
   const rod=(d,w,c=olive)=>{
    trace(d,umber,w+3);trace(d,c,w);g.save();g.translate(-1,-2);trace(d,sun,1.9);g.restore()
   }
   rod('M-117 -86 Q-105 -137 -48 -181 Q-5 -148 0 -79 L-117 -86 M-48 -176 Q45 -143 102 -204 C75 -172 108 -82 116 -49 M0 -79 Q76 -96 85 -167',7)
   rod('M-35 -164 Q22 -163 17 -116 Q12 -92 -2 -116 Q-8 -130 12 -126 M20 -147 Q74 -126 65 -163 Q62 -179 53 -161',3.7,oxide)
   rod('M117 -51 Q157 -64 161 -109 Q158 -133 143 -128 Q126 -118 146 -113 Q155 -111 149 -121',4)
   for(let j=0;j<5;j++)at(146+14*S(j*.49),-78-j*8,.63-j*.23,1,()=>o(-10,0,11,4,gold,umber,.9))
   path('M-88 -187 Q-57 -184 -15 -190 Q-3 -183 -17 -178 L-77 -173 Q-88 -171 -88 -187Z',grad(0,-190,0,-178,sun,oxide,umber),umber,1.8)
   for(let j=0;j<7;j++)dot(-77+9*j,-178-j*.54,1.35,sun)
   rod('M77 -198 Q111 -214 124 -201',7,oxide)
   for(let [X,Y] of [[-116,-86],[116,-49],[96,-213],[-43,-172],[89,-175]]){
    pin(X,Y,9,rad(X-2,Y-3,13,ivory,sun,gold,umber),umber)
    dot(X+1,Y+1,3,oxide)
   }
   return
  }
  path('M-16 -268 Q39 -255 59 -233 Q88 -215 118 -211 Q104 -203 81 -206 L100 -201 Q43 -193 1 -213Z',grad(0,-263,0,-199,ivory,'#d4b18c',shade,olive),umber,2)
  for(let j=0;j<5;j++)trace('M'+(18-j*4)+' '+(-245+j*5)+' Q45 '+(-216+j*6)+' '+(106-j*5)+' '+(-212+j*3),j%2?umber:ivory,1.7)
  at(-141,-239+b,.07*S(2*phase),1,()=>{
   for(let j=0;j<6;j++)at(0,j*5,.53-.094*j,1,()=>{
    path('M12 17 Q-32 13 -75 -7 Q-53 -19 -7 -16Z',grad(0,-15,0,12,ivory,'#be9b7f',shade),umber,1)
   })
  })
  let back='M'+(x+14)+' '+(y-17)+' C'+(x-44)+' '+(y-46)+' -93 '+(y+6)+' -79 -307 Q-64 -277 -101 -275 Q-158 -289 -177 -244 Q-157 -217 -120 -201 Q-58 '+(-164+b)+' -7 '+(-195+b)+' Q47 -218 11 -268 C-19 -305 -43 '+(y+52)+' '+(x+17)+' '+(y+14)
  path(back,grad(-84,-278,6,-202,'#ffedc7','#edd1ad','#ddae87','#a27462','#684648'),umber,1.65)
  g.save();g.clip(new Path2D(back))
  path('M-90 -262 L-101 -456 H75 V-197 Q-23 -263 -90 -262',grad(-82,y+87,2,y+63,'#97706a',ivory,'#ffefcc','#deaf96','#906161'))
  for(let j=0;j<16;j++){
   let d='M'+(x-7-j*2)+' '+(y+17+j*.63)+' Q'+(-46-j*1.8)+' '+(y+58)+' '+(-9-j*2)+' '+(-248+j*1.69+8*S(j*23))
   trace(d,j%3?ivory+'85':shade+'61',1.15)
  }
  for(let j=0;j<31;j++){
   let X=-85+108*mod(j*.62,1),Y=-264+68*mod(j*.707,1)
   trace('M'+X+' '+Y+' q2 6 -10 13',j%3?ivory+'98':shade+'85',.76+S(j*5)**2*1.27)
  }
  g.restore()
  // Pompeian narrow vermilion fillet.
  for(let j=0;j<2;j++)at(-65,-290,-.37+.19*j,1,()=>{
   let U=-12+8*S(phase*6+j*2),V=8*S(phase*4+j)
   path('M0 -5 Q-49 '+(U-4)+' -86 3 T-169 '+(V-2)+' L-181 '+(V+7)+' Q-130 28 -78 9 Q-27 '+(U+3)+' 0 6Z',grad(0,0,-166,0,oxide,salmon,'#912420','#ca4838',oxide),umber,1.1)
  })
  path('M-73 -296 Q-50 -276 -9 -291 L-3 -279 Q-39 -259 -72 -284Z',grad(-68,-284,-8,-276,oxide,salmon,oxide),umber,1.45)
  pin(-64,-286,8,rad(-68,-291,13,ivory,sun,gold,umber),umber)
  wing(()=>{
   path('M31 -8 C12 -43 -21 -39 -58 -34 Q-107 -36 -182 -21 Q-187 -1 -159 15 Q-72 58 -12 34 Q29 28 31 -8Z',grad(-43,-40,-73,37,ivory,'#ebcea3','#ae927d','#754744'),umber,1.32)
   for(let j=0;j<9;j++)at(-65+j*6,16-j*5,-.155+j*.066,1,()=>{
    let D=108+6*S(1.46*j)+j*3
    path('M26 -7 Q-19 -18 '+(-D)+' -4 Q'+(-D-6)+' 5 -66 6 Q-18 17 26 -7Z',grad(0,-10,0,9,shade,olive,'#293f42','#342f32'),umber,1.04)
    trace('M12 -5 Q-47 4 '+(-D+5)+' -3','#aaaba2',1.24)
   })
   for(let j=0;j<13;j++)at(-7+15*C(j),17-j*3,-.27+j*.048,1,()=>{
    let D=72+j*1.67+8*S(j)
    path('M11 -9 Q-31 -12 '+(-D)+' -1 Q-77 11 -22 10 Q-2 9 11 2Z',grad(0,-11,0,9,'#9f7a63',ivory,'#dfc397','#866253'),'#83614d',.8)
    trace('M-5 -1 Q-34 4 '+(-D+7)+' 0','#b99772',1.26)
   })
   path('M-44 -27 C10 -39 30 -23 27 -1 Q17 27 -46 23 Q-18 -2 -70 -24Z',rad(-13,-17,52,ivory,'#e9d2ac','#c9906e00'))
   for(let j=0;j<18;j++)at(-27+31*C(j*32),-16+j*1.92,.13-.023*j,1,()=>{
    trace('M3 0 Q-7 7 -18 2',j%3?ivory:'#b5846b',1.1)
   })
  })
  crown(()=>{
   for(let j=0;j<5;j++)at(-9-j*3,-19+j*3,-.13-.065*j+.039*S(j+phase*6),1,()=>{
    path('M12 -2 Q-15 -17 -64 -1 Q-31 -10 4 11',grad(0,-6,0,16,ivory,'#d7a087'),'#83523d',.94)
   })
   path('M-56 24 Q-42 -41 4 -28 Q23 -26 37 -3 L13 19 Q-7 24 -36 44Z',rad(-2,-23,65,ivory,'#f8e0b3','#da9b81','#ab706600'))
   trace('M-51 1 Q-26 -36 4 -28 Q16 -26 24 -15',umber,1.53)
   if(r.caught)tailFin(r,olive,ivory,umber)
   jaw(()=>{
    path('M-16 -1 L216 10 Q179 31 109 '+(s-4)+' C33 '+(s+22)+' 4 '+(s-14)+' -16 -1Z',grad(0,9,0,s+6,oxide,'#db7e4e',sun,'#d58b46',oxide),umber,1.92)
    for(let j=0;j<14;j++){
     let u=j/14
     trace('M'+(-2+j*10)+' 9 q16 '+((s-13)*(1-u))+' 51 '+((s-6)*(1-u)),j%2?oxide+'98':ivory+'ad',.89)
    }
    trace('M-8 6 Q26 15 213 10','#ffe8b8',3)
   })
   top(()=>{
    path('M-8 -3 Q34 -17 146 -4 Q175 -2 211 1 Q232 4 217 22 L205 12 Q28 11 -8 3Z',grad(0,-10,0,12,ivory,sun,'#d8896b','#eec78b',oxide),umber,1.68)
    path('M191 0 Q229 2 217 22 L201 12Z',salmon,oxide,.97)
    trace('M12 -6 Q25 0 192 4 M11 3 Q55 8 196 8',oxide,1.17)
    trace('M27 -5 Q82 -10 187 1',ivory,1.53)
   })
   path('M-12 -7 Q4 -16 26 -15 L18 3 L-3 8Z',salmon,oxide,1)
   iris(sun,umber,.95)
  })
 }
}
