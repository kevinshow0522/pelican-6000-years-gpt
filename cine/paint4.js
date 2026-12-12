// Five studies of the machine and rider in twentieth-century graphic languages.
function paint4(r,part){
 const {a,hx:X,hy:Y,bob:b,wa,opening:j,sag:H,tilt}=r,isBike=part==='cycle'
 const ink=(p,k,w=1)=>path(p,null,k,w)
 function face(fn){at(X,Y,tilt,1,fn)}
 function jaw(fn){at(10,3,.161*j,1,fn)}
 function bill(fn){at(9,0,-.097*j,1,fn)}
 function flight(fn){at(-25,-254+b,wa,1,fn)}
 function eye(n,dx,dy,main,iris,light){
  at(dx,dy,-.096,n,()=>{
   o(0,0,9.1,8,main,light,1)
   at(.5,0,0,1,()=>{
    dot(0,0,6.6,iris)
    dot(1+r.p.gx,1.4*r.p.gy,4.4,main)
    dot(-1.3,-2.4,1.8,light)
   },1-.99*r.blink)
   ink('M-10 -4 Q-2 -12 10 -5',main,1.7)
  })
 }
 function disc(x,d,fn){at(x,-d,2*a*68/d+(x>0?.91:0),1,fn)}
 function pipe(p,pens){for(const [k,w] of pens)ink(p,k,w)}
 function clip(p,fn){g.save();g.clip(new Path2D(p));fn();g.restore()}
 if(i===20){
  const K='#20191b',och='#bb772e',desert='#dbaa61',page='#fff2c7',coal='#282526',grey='#536469',wood='#8e5630',steel='#a7a593',rust='#d6592f'
  const shard=(p,c,w=1.6)=>poly(p,c,K,w)
  function hatch(x,y,ang,n,l,d,k){
   at(x,y,ang,1,()=>{for(let m=0;m<n;m++)line([0,m*d,l-3*(m%4),m*d],k,m%4?1:2.3)})
  }
  if(isBike){
   const adjust=(68-cycleBounce(a))/(10.5+48*(A(C(2*a))+A(S(2*a))))
   for(const x of [-114,114])at(x,-68,0,1,()=>{
    g.rotate(2*a+(x>0?P:0))
    rect(-53,-53,106,106,null,K,11,5);rect(-52,-52,104,104,null,desert,3.3,5)
    for(let z=0;z<4;z++)at(0,0,z*P/2,1,()=>{
     poly([0,0,-50,-49,8,-49],[page,coal,grey,och][z],K,2.3)
     line([0,0,32,-51,50,-51,0,0],K,1.8)
     poly([0,0,15,-50,24,-50],wood,K,1.1)
     line([-49,-44,-49,-50,-39,-50],page,3)
     for(let j=0;j<4;j++)line([-26+j*8,-47,-13+j*4,-26],z===1?page:K,.94)
     rect(-46,-57,33,4,z%2?page:wood)
    })
    dot(0,0,14,K,steel,1.5);shard([-9,4,-3,-12,12,1,2,10],page)
   },adjust)
   shard([-176,-157,-71,-164,-110,-139,-129,-79,-111,-68,-53,-143,-42,-176],och)
   shard([-123,-68,-62,-166,6,-72,-91,-62],steel,4)
   shard([-102,-79,-53,-140,-25,-85],K)
   poly([-103,-79,-76,-119,-77,-79],desert)
   hatch(-72,-89,-.51,4,17,2.9,page)
   shard([-71,-166,77,-152,74,-143,18,-80,-13,-74],wood,4)
   shard([-54,-160,-8,-92,24,-112,61,-148],page)
   shard([-44,-155,-2,-92,-24,-153],K)
   line([-23,-145,57,-147,0,-88],K,2)
   hatch(-15,-141,.065,4,37,4,K)
   shard([0,-78,68,-160,94,-159,0,-65],desert,3)
   poly([1,-78,28,-101,17,-84],K)
   shard([73,-200,111,-154,123,-61,104,-68,76,-138],grey,4)
   shard([90,-186,111,-148,85,-150],page)
   shard([75,-194,67,-210,131,-221,103,-195],rust)
   shard([-79,-182,-61,-189,-16,-179,-70,-167],K)
   line([-68,-182,-45,-180,-48,-154],page,2)
   line([-115,-80,2,-102,0,-54,-114,-58],K,2.3)
   dot(98,-217,7,page,K,2)
   return
  }
  // A second profile on the dark plane, pages of type in the wing.
  shard([-44,-278+b,6,-285+b,54,-244,122,-208,93,-195,20,-208],wood,4)
  shard([-13,-256,29,-263,102,-211,61,-218],grey)
  hatch(61,-229,.43,4,27,4,page)
  shard([-73,-269,X-84,Y-31,X+22,Y-22,X-12,Y+28,48,-230,-40,-178+b,-136,-202,-212,-287],desert,4.3)
  shard([X-58,Y-21,X-2,Y-27,X-35,Y+49,-42,-254],coal)
  shard([-44,-222,X-30,Y+8,X-7,Y+25,43,-231,-26,-191],page)
  shard([-23,-233,X-28,Y+47,-3,-269],rust)
  shard([-98,-213,-18,-185,46,-232,27,-205,-47,-176],grey)
  hatch(24,-235,1.97,6,21,4,K)
  flight(()=>{
   shard([28,21,-22,-55,-198,0,-149,9,-191,41,-36,51],coal,4)
   shard([13,9,-28,-57,-123,-17,-89,46],page)
   shard([29,12,-25,35,-91,32,7,-21],och)
   shard([-199,0,-46,-53,-149,29,-89,-8],grey)
   shard([-116,-13,-58,39,-76,-28],rust)
   line([-191,37,-96,24,-142,34,-58,48],page,2.1)
   at(-51,-26,-.19,1,()=>{
    poly([-22,-11,29,-11,35,18,-24,24],page,K,1.1)
    txt('ART',3,1,17,K,'DejaVu Serif')
    hatch(-19,11,-.02,3,47,3,K)
   })
   hatch(-170,-1,-.23,4,47,4,page)
   dot(-13,7,11,K);dot(-14,5,6,page)
  })
  face(()=>{
   shard([-94,18,-62,-44,-3,-31,24,-14,8,28,-64,37,-47,9],steel,3)
   shard([-49,-21,-20,-40,15,-31,21,14,-21,17],page)
   shard([-64,34,-54,-32,-13,-25,-22,14],wood)
   poly([-55,-13,-25,-23,-29,-4],page)
   o(-35,-14,5.6,4.6,K)
   line([-52,-31,-22,-28,-29,15,-15,10],K,3)
   if(r.caught)tailFin(r,coal,steel,K)
   jaw(()=>{
    shard([-14,0,216,10,162,H*.52,106,H+14,31,H-8],och,3.3)
    shard([13,11,99,H+12,81,15],rust)
    shard([85,14,126,16,105,H+11],coal)
    shard([136,11,212,12,123,54],page)
    hatch(136,19,-.02,4,29,4,K)
   })
   bill(()=>{
    shard([-8,-8,67,-25,193,-4,225,11,215,25,203,14,-8,6],page,3)
    shard([23,-5,69,-23,135,-4],grey)
    poly([76,0,218,4,214,12],wood)
    line([-5,3,197,10],K,2.2)
   })
   path('M-17 -4 Q-2 -19 17 -5 Q4 8 -17 -4Z',page,K,2)
   eye(.96,1,-6,K,och,page)
  })
  return
 }
 if(i===21){
  const K='#121214',silver='#b9b6ae',mist='#888781',ivory='#f7f4e8',coal='#303034'
  const chrome=(p,w)=>pipe(p,[[K,w+3],[mist,w],[ivory,w*.38]])
  if(isBike){
   // Low, curved roadster, chain case, cream sidewalls, front lantern.
   for(const [x,d] of [[-118,55],[115,80]]){
    disc(x,d,()=>{
     dot(0,0,d-6,null,K,12)
     dot(0,0,d-7,null,ivory,6)
     dot(0,0,d-12,null,coal,4)
     for(let n=0;n<32;n++){
      let a=n*P/16,tx=(d-11)*C(a),ty=(d-11)*S(a)
      line([8*C(a+.49),8*S(a+.49),tx,ty],n%2?mist:'#e1dfd6',1.05)
     }
     rect(-9,-d+7,17,4,K)
     dot(0,0,10,K,ivory,1.6);dot(0,0,5,rad(-3,-4,9,ivory,coal))
    })
    let f=x<0?'M-182 -79 C-170 -144 -70 -151 -46 -74':'M38 -126 Q78 -194 159 -153'
    chrome(f,4.3)
   }
   chrome('M-118 -55 L-56 -152 Q-13 -108 37 -127 Q59 -132 74 -168 L57 -182 Q49 -210 99 -205 M-54 -182 L-47 -154 L0 -79 L-118 -55 M76 -177 Q125 -136 115 -80',7)
   chrome('M-54 -159 C0 -92 6 -67 41 -103 C63 -127 76 -148 77 -164',4.2)
   path('M-121 -69 L-4 -102 Q21 -105 20 -77 Q15 -53 -14 -55 L-119 -46 Q-133 -54 -121 -69Z',grad(-65,-87,-54,-48,coal,ivory,mist,coal,K),K,2)
   ink('M-122 -64 L-42 -85 M-122 -53 L-27 -62',K,1.4)
   for(let j=0;j<6;j++)line([-63+j*5,-74-j,-59+j*5,-68-j],K,1.9)
   o(-51,-179,35,7,grad(0,-187,0,-173,silver,K,K),K,1.8,-.061)
   line([73,-206,102,-206],K,9)
   dot(96,-216,9,rad(93,-222,13,ivory,mist,K),K,1.2)
   chrome('M-169 -122 L-71 -128 M-119 -56 L-155 -123',3)
   at(103,-181,-.12,1,()=>{
    path('M-10 2 Q0 -15 22 -12 L22 8 Q0 16 -10 2',grad(0,-10,0,12,K,mist,ivory,coal),K,3)
    o(23,-2,5,11,ivory,K,1.5)
    dot(27,-3,23,rad(26,-4,20,'#ffffea90','#ffffea00'))
   })
   return
  }
  path('M-31 -283 C16 -292 42 -261 65 -236 Q74 -223 110 -212 L101 -196 C43 -190 6 -220 -49 -242Z',grad(0,-286,0,-196,coal,K,K,mist),K,2)
  line([82,-222,79,-204,96,-202,98,-218],ivory,7)
  path(`M-123 -256 Q-64 -300 ${X-55} ${Y+35} Q${X-48} ${Y-26} ${X+2} ${Y-12} Q${X+1} ${Y+32} 15 -277 Q68 -218 -15 ${-185+b} Q-82 -174 -123 -256Z`,grad(-75,-305,2,-322,silver,ivory,ivory,silver,mist),K,2.4)
  path('M-59 -305 L-30 -276 Q-58 -198 0 -185 Q-47 -168 -91 -194 L-213 -191 L-153 -220 L-241 -228 Q-176 -236 -140 -255 Q-106 -282 -59 -305Z',grad(-52,-293,-85,-183,mist,coal,K),K,3.2)
  line([-114,-225,-170,-207,-124,-220],mist,2.1)
  poly([-53,-305,-22,-282,-8,-195,-44,-239,-39,-250,-62,-247],coal,ivory,1.4)
  poly([-30,-294,-3,-286,14,-220,-3,-201],ivory)
  for(let n=0;n<4;n++)dot(3+n*2,-252+11*n,3,K,ivory,.6)
  path('M-5 -278 Q-14 -295 -32 -295 L-32 -268 Q-19 -264 -5 -277 Q12 -263 19 -263 L21 -292 Q5 -293 -5 -278',K,mist,1.2)
  dot(-4,-278,7,coal,K,2)
  const salute=pulse(7.02,7.995,t,.28)
  if(salute<.01)flight(()=>{
   path('M-8 21 Q19 5 -12 -22 Q-41 -45 -109 -12 L-186 5 L-159 12 L-191 21 L-139 23 L-175 33 Q-80 46 -8 21Z',grad(0,-36,0,46,ivory,mist,coal,K,coal),K,3)
   for(let n=0;n<7;n++)ink('M-24 '+(-20+6*n)+' Q-66 '+(5+5*n)+' '+(-152+n*4)+' '+(3+5*n),n<2?ivory:mist,1)
   for(let n=0;n<3;n++)dot(-54+9*n,-8,2.7,ivory)
  })
  face(()=>{
   path('M-61 11 Q-55 -24 -21 -30 Q16 -34 27 -6 L23 13 Q-16 31 -49 51',rad(-18,-10,59,ivory,ivory,silver,mist),K,1.9)
   if(r.caught)tailFin(r,coal,silver,K)
   jaw(()=>{
    path('M-16 -1 L216 10 Q66 '+(H*1.82)+' -16 -1Z',grad(0,5,0,H,K,silver,ivory,mist,K),K,2)
    for(let n=0;n<7;n++)ink('M'+(n*9)+' 9 q15 '+(47-4*n)+' '+(58+n*6)+' '+(51-n*4),coal+'ab',1.05)
   })
   bill(()=>{
    path('M-11 -5 Q0 -26 204 2 Q229 5 216 23 L201 13 Q48 18 -11 3Z',grad(0,-14,0,18,coal,ivory,silver,mist,K),K,2)
    ink('M13 -3 Q54 -10 198 4',ivory,2.5)
    ink('M17 4 L196 11 M210 8 L217 16',K,1.5)
   })
   const address=pulse(6.85,7.93,t,.24)
   eye(1+.113*address,3,-6,K,silver,ivory)
   ink('M-13 -17 Q-8 '+(-25-address*8)+' 8 '+(-20-address*6),K,1.8)
   ink('M-45 -1 q6 -12 14 -11 M-47 7 q4 -7 10 -9 M-43 22 q6 -13 19 -16','#736f66',.91)
   o(4,-5,15,15,'#d2dce01e',K,2.3)
   ink('M-8 -14 Q-5 -18 2 -18',ivory,2.2)
   ink('M-11 -2 Q-29 16 -24 59 Q-18 87 -8 83',coal,1.4)
   const liftHat=pulse(7.27,7.91,t,.206),jolt=cue(t,2.135,.21)+.6*cue(t,5.69,.215)
   at(-18-12*liftHat,-24-51*liftHat-14*jolt,-.15+.034*S(2*a)-.36*liftHat+.2*jolt,1,()=>{
    path('M-40 0 C-43 -74 40 -71 36 -1Z',grad(-39,-18,37,-38,K,coal,mist,coal,K),K,3)
    rect(-40,-16,77,15,K,coal,1.4,3)
    path('M-64 -11 Q-56 12 -28 9 L46 7 Q66 6 64 -8 Q45 4 -64 -11Z',coal,K,2.7)
    ink('M-60 -8 Q-41 6 36 -1 Q58 -1 62 -7',ivory,1.65)
   })
  })
  if(salute>=.01){
   // The feather tips and the hat brim share the same contact point.
   const hand=pulse(7.27,7.91,t,.206),angle=-.15+.034*S(2*a)-.36*hand
   const xx=-18-12*hand-53*C(angle),yy=-24-51*hand-53*S(angle)
   const hx=X+xx*C(tilt)-yy*S(tilt),hy=Y+yy*C(tilt)+xx*S(tilt)
   const tx=mix(-202,hx,salute)-37*S(P*salute),ty=mix(-221,hy,salute)-21*S(P*salute)
   const ex=mix(-91,-119,salute),ey=mix(-241,-301-15*hand,salute)
   suitTube(-38,-248,ex,ey,24,18)
   const dx=ex-tx,dy=ey-ty,L=Math.hypot(dx,dy)
   at(tx,ty,Math.atan2(-dx,dy),1,()=>{
    suitTube(0,27,0,L,14,17)
    rect(-14,21,28,13,grad(-15,23,16,28,mist,ivory,silver),K,1.5,2)
    path('M-11 22 Q-21 10 -16 -6 L-9 0 Q-8 -12 -4 -13 L3 -3 Q8 -11 13 -9 L8 2 Q23 1 21 6 L11 23Z',grad(-14,1,18,19,coal,K,coal,mist),K,2)
    ink('M-7 -2 L-3 11 M5 1 L2 13 M11 5 L7 16',silver,1.45)
    for(let j=0;j<3;j++)dot(8,43+7*j,2.3,ivory)
   })
  }
  return
 }

 if(i===22){
  // A soft, sunlit bicycle with a drooping dial for a front wheel.
  const K='#2b1721',umber='#793b27',copper='#b87231',brass='#f7bd57',sky='#4982a2',ultra='#152a4a',milk='#fff8d0',pearl='#f5ce95',sea='#70b4bb'
  const gild=(p,w)=>pipe(p,[[K,w+3],[copper,w],[brass,w*.61],[milk,w*.19]])
  if(isBike){
   disc(-114,62,()=>{
    dot(0,0,59,null,K,7);dot(0,0,57,null,brass,2.4)
    for(let q=0;q<19;q++)at(0,0,q*T/19,1,()=>{
     ink('M8 0 Q22 -17 56 0',q%2?umber:ultra,1.6)
     dot(55,0,2,milk,K,1)
    })
    dot(0,0,11,rad(-3,-5,12,milk,brass,umber),K,1.4)
   })
   gild('M-115 -63 Q-105 -130 -67 -145 Q-4 -172 -77 -187 M-67 -149 Q-23 -168 10 -136 Q57 -80 96 -154 L105 -201 Q126 -197 111 -209',5.7)
   gild('M-116 -64 C-80 -21 -41 -70 -2 -78 Q38 -78 57 -141 Q62 -161 90 -154 L114 -82',6)
   o(-46,-179,35,7,grad(0,-185,0,-174,brass,umber,K),K,1.7,.1)
   gild('M-49 -172 Q-64 -144 -29 -128 Q6 -114 1 -80',5)
   gild('M-115 -73 Q-59 -85 0 -102 M-115 -52 Q-53 -40 0 -54',1.2)
   dot(97,-213,10,rad(94,-218,12,milk,brass,copper,K),K,1.2)
   // Brass sweeps over a pendulous dial. The numbers bend with the rim.
   at(119,-74,0,1,()=>{
    const watch='M-76 6 Q-98 -72 -41 -79 Q14 -86 46 -60 C97 -18 38 56 91 63 Q45 82 23 55 Q10 39 9 72 C-17 77 -23 4 -42 28 Q-66 53 -76 6Z'
    at(-32,-83,-.16,1,()=>{
     o(0,-11,9,9,null,umber,5);o(0,-11,9,9,null,brass,2)
     rect(-10,-7,20,12,grad(-10,0,10,0,K,brass,umber,milk,copper),K,2,2)
    })
    at(0,0,.034*S(2.99*t),1,()=>{
     path(watch,grad(0,-81,-30,70,brass,milk,sea,sky,ultra),K,12)
     ink(watch,grad(-60,-8,72,-51,umber,brass,milk,copper,brass,K,pearl),8)
     ink('M-69 0 Q-87 -92 0 -63 Q41 -55 46 -28',milk,2.7)
     for(let q=1;q<=12;q++){
      let l=q*P/6-P/2,x=54*C(l)-10+7*S(l),y=43*S(l)-15+12*C(l)+5*S(2*l)
      if(q===5)x+=9,y+=13
      if(q===6)x+=3,y+=4
      at(x,y,.32*S(l)+.26,.98,()=>txt(''+q,0,0,16,K,'DejaVu Serif'),q===6?1.48:1)
     }
     at(-8,-15,.24,1,()=>{
      line([0,0,14,-29],K,3.4)
      line([0,0,36*C(a*.67),32*S(a*.67)],K,2.3)
      dot(0,0,5,copper,K,1.6);dot(-1,-1,2,milk)
     })
     ink('M52 -17 Q41 26 70 56 Q45 49 42 29 M-21 17 Q-5 31 -2 63',ultra,2.2)
     ink('M44 -18 Q34 -1 47 28 M-29 13 Q-8 21 -3 55',milk,2.1)
    })
   })
   return
  }
  // A high, arched bleached neck and a wing that turns into a fall of wax.
  const limb='M-44 -278 C-8 -287 23 -278 40 -252 C61 -213 77 -233 114 -210 L103 -199 Q49 -194 23 -226 Q10 -234 -21 -223Z'
  path(limb,grad(0,-280,0,-211,milk,pearl,copper,umber),K,1.7)
  ink('M37 -243 Q52 -215 92 -218 M57 -219 Q68 -209 106 -211',milk,1.5)
  let torso=`M-202 -262 Q-172 -232 -112 -284 C-64 -322 -163 ${Y-46} ${X-10} ${Y-21} L${X+18} ${Y+8} Q${X+2} ${Y+24} ${X-40} ${Y+17} C-92 ${Y+8} -54 -323 -18 -288 C39 -234 26 -202 -26 ${-182+b} Q-69 -165 -105 -203 Q-139 -227 -202 -262Z`
  path(torso,grad(-128,-273,5,-329,umber,brass,pearl,milk,pearl,copper),K,2.2)
  clip(torso,()=>{
   o(-54,-247,113,91,rad(-82,-223,107,ultra,umber,copper+'00'))
   ink(`M-113 -262 C-73 -291 -145 ${Y-49} ${X-10} ${Y-15}`,milk,4)
   for(let n=0;n<9;n++)ink(`M${X-17} ${Y-10+n*2} C-135 ${Y-53+n*5} -72 -323 -91 -276`,n%2?milk+'aa':copper+'69',1)
   o(-72,-324,7,19,grad(-80,-341,-72,-300,umber,ultra,sky),milk,1.3,-.39)
  })
  flight(()=>{
   let u=7*S(t*4)
   path('M8 1 C-20 -96 -103 -11 -168 -16 Q-212 -25 -194 3 Q-179 -14 -164 18 C-138 64 -154 '+(72+u)+' -137 '+(68+u)+' C-125 67 -144 -3 -112 27 C-83 61 -102 '+(95-u)+' -88 '+(95-u)+' C-67 93 -95 12 -67 36 Q-40 59 -20 34 Q2 29 8 1Z',grad(-59,-31,-47,78,milk,pearl,brass,copper,umber,pearl),K,2.3)
   ink('M-180 -7 Q-159 -12 -152 14 Q-141 29 -141 '+(58+u)+' M-132 8 Q-80 7 -89 '+(82-u),milk,3)
   path('M-147 3 Q-85 -42 -30 -28 Q-66 11 -100 4 Q-128 -2 -147 3Z',grad(0,-31,0,10,K,ultra,sky,sea),umber,1)
   for(let n=0;n<5;n++)ink(`M${-115+n*14} ${-2-n*2} q12 -8 21 -8`,milk+'bd',1.2)
   for(let x of [-138,-88]){
    let h=mod(t*1.51+x*.251,1)
    alpha(S(h*P),()=>o(x-3*S(h*4),95+51*h*h,3,6,brass,K,1.1))
   }
  })
  face(()=>{
   path('M-77 -10 C-52 -37 -17 -44 16 -15 L25 8 Q-4 29 -42 15',grad(-22,-36,-23,19,milk,pearl,brass,copper),K,1.5)
   path('M-60 -14 Q-81 -11 -93 -7 Q-74 -28 -18 -33 Q-51 -45 -70 -40 Q-17 -61 0 -22',grad(0,-43,0,-8,copper,milk,pearl),K,1.4)
   if(r.caught)tailFin(r,ultra,sea,K)
   jaw(()=>{
    let u=8*S(t*5.11)
    path(`M-16 0 Q128 21 216 8 Q176 32 120 ${H-14} Q90 ${H} 91 ${H+19} C89 ${H+37+u} 73 ${H+34+u} 75 ${H+16} Q78 ${H-1} 57 ${H-4} Q2 ${H-9} -16 0Z`,grad(0,6,0,H+29,umber,copper,brass,pearl,copper,umber,milk),K,1.8)
    ink(`M-7 12 Q17 ${H-12} 60 ${H-8} Q84 ${H-6} 80 ${H+17} M116 ${H-19} Q150 30 182 21`,milk,2.8)
    for(let n=0;n<8;n++)ink('M'+(5+n*10)+' 15 q16 '+(34-n*2)+' 38 30',umber+'7e',1.04)
   })
   bill(()=>{
    path('M-11 -3 C27 -23 92 10 159 -1 C217 -9 231 8 218 21 L209 10 Q167 6 136 13 Q47 29 -11 2Z',grad(0,-11,0,18,umber,milk,brass,copper,K),K,2.2)
    ink('M7 -4 Q40 0 84 1 M112 4 Q183 -4 201 2',milk,1.9)
   })
   path('M-24 -8 Q-2 -30 19 -7 Q7 15 -24 -8Z',milk,K,2)
   for(let n=0;n<7;n++)ink('M'+(n*6-22)+' '+(-12-4*S(n*.53))+' q-6 -5 '+(2*n-10)+' -12',K,1.8)
   eye(1.15,-1,-9,K,sky,milk)
  })
  return
 }

 if(i===23){
  const K='#141418',slate='#282d2b',stone='#45443f',fog='#636965',paper='#fbf6e4',verm='#b43122',wash='#bbc2b6'
  // Split camel hair, a pool at the beginning of the mark and broken fibres at the end.
  function dry(p,w=5,k=K){
   at(1,1,0,1,()=>ink(p,k+'34',w*1.56))
   ink(p,k+'c6',w)
   at(-.6,-1.4,0,1,()=>ink(p,k,.54))
  }
  if(isBike){
   for(let x of [-114,114])disc(x,68,()=>{
    for(let k=0;k<6;k++){
     g.beginPath();g.arc(C(6*k),.74*S(k*8),63+k*.45,k*2.31,k*2.31+3.36)
     g.lineWidth=[6.3,2.7,1.3,2.2,.85,1][k];g.strokeStyle=[K,slate,K,stone,K,paper][k];g.stroke()
    }
    dot(0,0,57,null,slate,1.5)
    for(let m=0;m<19;m++){
     let u=m*T/19
     line([2,0,57*C(u),57*S(u)],m%3?slate:K,m%4?1:2)
     if(m%3===2)o(61*C(u),61*S(u),1.4,5,slate,null,0,u)
    }
    dot(0,0,8,K,paper,2);o(.5,-1,4,3,wash)
   })
   dry('M-113 -68 L-48 -165 L0 -78 L-114 -66 M-48 -163 Q20 -112 65 -158 M91 -188 Q53 -121 0 -78 M115 -68 Q94 -149 83 -167 L98 -205 Q129 -205 116 -184',5.7)
   dry('M-82 -178 Q-46 -190 -20 -180',9)
   dry('M-46 -154 L-52 -185',5)
   dry('M-62 -152 Q-104 -125 -82 -110 Q-61 -108 -65 -122',1.9)
   dry('M-115 -79 L-5 -101 M-111 -60 L1 -55 M-46 -155 L-49 -176',1.7)
   for(let n=0;n<3;n++)line([-45+n*12,-149+n*21,-34+n*12,-155+n*21],paper,1.6)
   dot(96,-215,8,K);o(94,-218,4,1.5,paper)
   // A reed rack and vermilion berries.
   dry('M-161 -151 L-47 -157 M-114 -69 L-153 -152',3)
   dry('M-123 -156 L-166 -174 L-178 -168 L-192 -176 M-161 -173 L-170 -193',3.4)
   for(let k=0;k<4;k++){
    const x=k*11-188,y=-185+8*S(5*k)
    for(let m=0;m<5;m++)dot(x+6*C(m*1.26),y+6*S(m*1.26),4.5,verm+'cc')
    dot(x,y,2.6,K)
   }
   return
  }
  path('M-22 -262 Q31 -273 62 -233 L124 -208 Q46 -205 7 -229Z',grad(-12,-270,14,-210,wash,K,slate,K),K,1.4)
  dry('M-15 -268 Q29 -227 105 -200',3.8)
  path(`M-212 -294 Q-128 -269 -83 -288 Q-52 -303 -51 -342 Q-41 ${Y-44} ${X+17} ${Y-17} L${X+24} ${Y+13} Q${X-18} ${Y+37} 26 -269 C74 -191 -39 ${-149+b} -129 -221 Q-177 -253 -212 -294Z`,grad(-119,-275,-69,-169,wash,paper,paper,paper,wash,stone),slate,1.4)
  dry(`M-205 -288 Q-154 -259 -89 -284 C-28 -298 -68 ${Y-42} ${X+10} ${Y-17}`,2)
  dry(`M${X+16} ${Y+16} C-41 ${Y+32} 53 -271 29 -231`,2.3,stone)
  for(let q=0;q<13;q++)ink(`M${X-29+q*2} ${Y+25-6*S(q)} q-9 22 ${-16+q*2} ${53+14*C(q*23)}`,stone+'59',.7+1*S(q)**2)
  flight(()=>{
   for(let n=0;n<9;n++)at(-10,n*3-20,.24-n*.023+.09*S(n*6.8),1,()=>{
    let x=-205+n*6+9*S(n*87)
    path('M18 5 Q-36 -41 '+x+' 0 Q-76 44 18 5',grad(x,-5,-33,4,K,slate,fog,stone),slate,.7)
    for(let m=0;m<2;m++)at(0,m*4,0,1,()=>ink('M'+(x-6)+' 1 q35 4 63 1',n%3?paper+'82':K,.7+m*.41))
   })
   path('M-122 -34 Q-75 -71 -7 -34 Q41 -12 19 20 Q-4 61 -84 6Z',grad(-43,-28,-74,13,paper,wash,stone,K))
   for(let n=0;n<32;n++){
    let x=n%8*13-92,y=F(n/8)*10+x*.31-18+7*S(n*8)
    o(x,y,9*S(n*11)**2+3,4,n%3?paper+'cd':K+'ab',null,1,.36+.29*C(n*43))
   }
   dry('M-115 -33 Q-84 -12 -19 5',1.2,stone)
  })
  face(()=>{
   path('M-57 4 Q-23 -66 23 -14 L21 17 Q-9 33 -31 51',grad(-36,-4,4,-1,wash,paper,paper),null)
   dry('M-65 7 Q-28 -53 21 -17',2.4)
   for(let k=0;k<9;k++)ink('M0 -24 Q-43 '+(-52+3*k)+' '+(-105+8*k)+' '+(-23+6*k+10*S(5*t+k)),k%3?K:stone,k%2?1.06:2.8)
   if(r.caught)tailFin(r,K,wash,K)
   jaw(()=>{
    path('M-17 -8 Q91 25 216 10 Q'+(44+H)+' '+(H+13)+' 62 '+H+' Q6 '+H+' -17 -8',grad(20,0,6,60,stone,'#dd8156','#f2b06f','#ee8b68','#b83927'),K,1.45)
    dry('M-15 1 Q17 '+(H*2)+' 216 12',1.3)
    for(let n=0;n<6;n++)ink('M'+(n*9)+' 11 q25 '+(51-4*n)+' '+(60+5*n)+' '+(49-4*n),K+'84',1)
   })
   bill(()=>{
    path('M-5 -8 L210 3 Q226 5 216 25 L211 11 Q135 19 -4 2Z',grad(0,-4,-1,14,paper,'#f6aa60','#ec6234'),K,1.7)
    dry('M3 4 L212 12 L217 22',2)
    ink('M-2 -5 L164 3',paper,1.1)
   })
   path('M-36 -14 L22 -10 L-13 1Z',K)
   eye(.91,0,-6,K,'#f1b458',paper)
  })
  return
 }
 if(i===24){
  const K='#131020',y='#ffe32d',red='#f21d35',w='#fffbe5',c='#0977d8',pink='#fc9a84'
  const hatch=(shape,col,dx,dy,n,m,step=8)=>clip(shape,()=>{
   g.beginPath()
   for(let j=0;j<m;j++)for(let k=0;k<n;k++){
    let x=dx+(k+.5*(j%2))*step,b=dy+j*step*.81
    g.moveTo(x+step*.27,b);g.arc(x,b,step*.27,0,T)
   }
   g.fillStyle=col;g.fill()
  })
  if(isBike){
   for(const x of [-112,112])disc(x,68,()=>{
    dot(0,0,68,K)
    dot(0,0,59,c,w,5)
    for(let h=0;h<6;h++)at(0,0,h*T/6,1,()=>{
     poly([-4,-2,-27,-45,2,-54,20,-45,7,-37,15,-25,0,-28],y,K,3)
     poly([-16,-45,-5,-26,-5,-42],red)
     line([-8,-63,9,-62],w,3)
    })
    dot(0,0,14,red,K,4);dot(0,0,6,w)
   })
   pipe('M-115 -67 L-55 -161 L0 -79 L79 -167 L112 -68 M-60 -171 L-51 -143 L80 -160 L95 -205',[[K,18],[red,10],[y,3]])
   let shield='M-140 -113 L44 -137 L-7 -63 L-111 -45 L-133 -62 L-46 -101Z'
   path(shield,w,K,5);hatch(shield,red,-141,-137,28,17)
   poly([-123,-92,-29,-111,-48,-94,15,-104,-55,-65,-45,-80,-119,-65],y,K,3.5)
   path('M-80 -192 Q-59 -192 -21 -181 L-23 -171 L-82 -175Z',K,w,2)
   line([74,-206,113,-206],K,11);dot(95,-217,10,y,K,4)
   star(97,-218,5,w,4)
   return
  }
  path('M-18 -270 Q32 -280 69 -230 L114 -214 L101 -197 Q48 -191 -26 -229Z',c,K,5)
  line([73,-227,65,-201],w,5)
  path(`M-125 -221 L-156 -266 Q-74 -247 -76 -331 Q-64 ${Y-47} ${X+6} ${Y-26} L${X+18} ${Y+19} Q-23 ${Y+63} 25 -273 Q64 -230 20 -200 Q-43 -157 -125 -221Z`,w,K,5)
  let vest='M-135 -239 L-87 -289 Q-27 -272 10 -301 L36 -245 Q59 -188 -30 -181 Q-98 -178 -135 -239Z'
  path(vest,red,K,5)
  hatch(vest,K,-145,-235,23,14)
  poly([-27,-280,8,-301,18,-278,-23,-255],y,K,4)
  poly([-103,-232,-74,-287,-189,-327,-154,-282,-257,-290,-192,-251,-220,-244],red,K,5)
  line([-236,-281,-193,-278],y,3)
  flight(()=>{
   let p='M14 34 Q54 -7 7 -32 Q-60 -48 -216 -43 L-163 -12 L-198 -3 L-136 16 L-159 32 Q-38 62 14 34Z'
   path(p,c,K,6)
   hatch(p,K,-216,-45,33,17)
   poly([-193,-34,-17,-37,-48,-12,14,-19,-106,32,-81,6,-179,-2,-85,-16],w,K,4)
   poly([-141,-29,-38,-31,-60,-10,-13,-13,-88,19,-67,-1,-111,-3,-61,-18],y)
   star(-12,6,26,red,5,.4,K,4);star(-12,6,13,w,5,.4)
  })
  face(()=>{
   path('M-49 -2 Q-21 -59 28 -8 L21 12 Q-5 40 -37 29',w,K,4)
   if(r.caught)tailFin(r,c,w,K)
   jaw(()=>{
    let p='M-13 0 L214 9 Q166 '+(H-18)+' 88 '+(H+5)+' Q13 '+(H+13)+' -13 0Z'
    path(p,y,K,5)
    hatch(p,red,-26,29,31,14)
    ink('M12 17 Q41 '+(H*1.18)+' 119 41',w,5)
   })
   bill(()=>{
    path('M-6 -11 L210 -1 Q233 1 218 24 L205 13 L-4 5Z',y,K,5)
    line([18,-4,200,5],w,4)
    poly([201,1,223,4,218,22],red,K,2)
   })
   path('M-79 -7 L-45 -29 L-85 -34 Q-27 -67 5 -44 L50 -20 L-58 0Z',red,K,5)
   poly([-69,-34,-25,-41,-42,-30,10,-33,-34,-18,-21,-29],y,K,2)
   path('M-46 0 Q-5 -29 22 -16 L20 -4 Q11 7 -3 6 L-28 -6 L-41 3Z',K)
   eye(1.17,3,-7,K,c,w)
   line([-34,-4,-17,-8],w,2.9)
   dot(-48,2,12,y,K,4);star(-48,2,8,red)
  })
 }
}
