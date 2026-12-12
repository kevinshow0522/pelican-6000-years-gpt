// Five travelling workshops. Each redraws the entire bird and machine in its own medium.
function paint3(r,part){
 const {a,hx:X,hy:Y,tilt,bob:b,wa,blink,opening:gap,sag,phase}=r
 const push=(d,c,n=1)=>path(d,null,c,n)
 const circle=(x,y,r,k,w)=>dot(x,y,r,null,k,w)
 const rim=(n,f)=>{for(let j=0;j<n;j++)at(0,0,j*T/n,1,()=>f(j))}
 const eye=(k,iris,white,sz=1)=>{
  at(3,-4,0,sz,()=>{
   path('M-11 0 Q-1 -11 10 -1 Q0 11 -11 0Z',white,k,1.6)
   dot(0,0,6.4,iris,k,1.1)
   dot(.9+r.p.gx,r.p.gy*1.7,4.45,k)
   dot(2.8,-2.4,1.27,white)
  },sz*(1-.95*blink))
 }
 const cog=(x,y,d,offset,f)=>at(x,-d,a*136/d+offset,d/68,f)
 const tube=(curve,edge,color,w,light)=>{
  push(curve,edge,w+3.3);push(curve,color,w)
  if(light)at(-.7,-w*.22,0,1,()=>push(curve,light,w*.23))
 }
 // Red and green oxhide on an illuminated screen.
 if(i===15){
  const k='#381016',pine='#163e32',red='#a21e10',p='#ffdf7b',amber='#e86d19',lamp='#ffc32e',skin='#f99722'
  const pierced=(d,c,w=2.6)=>path(d,c,k,w)
  const hinge=(x,y,d)=>{dot(x,y,d,k);dot(x,y,d*.76,lamp);dot(x,y,d*.42,red);dot(x,y,d*.22,p)}
  if(part==='cycle'){
   for(const x of [-112,112])cog(x,0,68,x*.005,()=>{
    dot(0,0,64,'#8e210d2c',k,8);circle(0,0,62,red,4);circle(0,0,57,k,2)
    rim(8,j=>{
     path('M0 -6 Q-5 -24 -13 -35 Q-20 -47 0 -57 Q20 -47 13 -35 Q4 -25 0 -6Z',j%2?red:pine,k,2.7)
     path('M0 -27 Q-14 -43 0 -50 Q14 -43 0 -27Z',p)
     dot(0,-42,3,k);line([0,-16,0,-23],p,2.5)
     poly([-6,-60,0,-63,6,-60,0,-59],p)
    })
    hinge(0,0,16)
   })
   for(const d of ['M-112 -68 L-43 -166 L11 -82 L-112 -68','M-43 -166 L-47 -180 M11 -82 Q58 -63 71 -152 L112 -68 M71 -152 L83 -198 L111 -207']){
    tube(d,k,red,8,lamp)
   }
   pierced('M-47 -167 Q10 -157 81 -170 L80 -146 Q15 -119 -38 -140Z',pine)
   for(let j=0;j<7;j++){
    let x=-30+j*16,y=-150+4*S(j*.58)
    poly([x-7,y,x,y-8,x+7,y,x,y+8],lamp,red,1.6);dot(x,y,2,k)
   }
   pierced('M-84 -188 Q-46 -176 -20 -186 Q-13 -172 -45 -171 Q-81 -170 -84 -188',red)
   for(const x of [-112,112])hinge(x,-68,9)
   hinge(-43,-165,7);hinge(78,-160,6);hinge(96,-215,10)
   at(112,-205,.23*S(phase*6),1,()=>{
    line([0,0,0,47],k,2);o(0,24,14,19,red,k,2.3)
    o(0,24,7,18,amber,p,1.7);line([0,42,1,59],red,5);line([-9,42,9,42],k,4)
   })
   return
  }
  // Leather rods are hinged independently of the painted panels.
  line([-44,-247,-158,101],k,2.8);line([X-16,Y+22,-15,128],k,2.7)
  at(0,b,0,1,()=>{
   pierced('M-22 -269 Q14 -277 49 -239 L112 -214 Q104 -191 64 -203 L-23 -225Z',pine)
   for(let j=0;j<6;j++)o(87-14*j,-215-j*5,12,4,p,red,2,.19+j*.077)
   pierced('M-61 -298 Q-123 -283 -174 -287 L-146 -264 L-202 -278 Q-152 -199 -70 -184 Q14 -176 36 -230 Q44 -277 -61 -298Z',red,4)
   for(let j=0;j<10;j++)o(-111+j*12,-207+8*S(j*.55),5,12,j%2?lamp:pine,k,1.7,.6-.17*j)
  })
  pierced('M'+(X-11)+' '+(Y-23)+' Q-83 '+(Y-12)+' -64 -299 L-86 -272 Q-75 -234 30 -232 Q-14 -296 -17 -319 Q-17 '+(Y+36)+' '+(X+16)+' '+(Y+12)+'Z',amber)
  path('M-67 -303 Q-34 -279 -10 -299 L2 -270 Q-13 -249 -74 -272Z',pine,k,2.2)
  for(let j=0;j<6;j++)dot(-61+10*j,-287+12*S(j*.57),3.25,p)
  at(-25,-254+b,wa,1,()=>{
   for(let j=0;j<6;j++)at(-7,-21+j*6,.46-j*.142,1,()=>{
    const d=170-6*j
    path('M0 -11 C-39 -29 -78 10 -'+d+' -8 Q-'+(d-28)+' 28 -62 15 L4 6Z',j%2?red:pine,k,2.7)
    for(let n=0;n<4;n++)o(-58-22*n,3+n*.52,8,3.2,p,null,0,.14)
    push('M-35 -3 Q-90 -4 -128 0',lamp,1.2)
   })
   dot(-22,-3,39,pine,k,3)
   at(-22,-3,0,1,()=>rim(10,()=>o(0,-24,4.3,10,lamp,k,1.8)))
   hinge(-22,-3,16)
  })
  at(X,Y,tilt,1,()=>{
   // Painted operatic coronet, pierced temple and carved cheek.
   for(let j=-2;j<3;j++)at(-22,-19,.53*j,1,()=>{
    pierced('M-8 0 Q-15 -18 -8 -41 Q-2 -47 0 -62 Q17 -38 9 -21 L4 2Z',j%2?red:pine,2)
    o(0,-33,5,12,p);dot(0,-35,3,k)
   })
   for(let j=0;j<3;j++){
    let q=-44-j*9,h=51+13*j+2*S(phase*6+j)
    line([q,-14,q-9,h],k,1.9)
    for(let n=0;n<5;n++)dot(q-2*n,-7+n*(h/5),3,pine,k,.8)
    poly([q-16,h+12,q-10,h-6,q-4,h+12],red,k,1.4)
   }
   pierced('M-60 -10 L-43 -33 Q7 -39 26 -16 L39 7 L-22 37 L-55 26 L-44 10Z',lamp,3.1)
   push('M-53 -8 Q-32 -29 8 -23 L22 -14',red,7)
   hinge(-36,2,14);hinge(-24,26,8)
   if(r.caught)tailFin(r,pine,p,k)
   at(10,3,.161*gap,1,()=>{
    pierced('M-9 0 L217 7 Q176 39 91 '+sag+' Q19 '+(sag+11)+' -9 0Z',red,3.5)
    for(let j=0;j<11;j++){
     let x=22+14*j,y=sag*(.64-.022*j-.004*j*j)
     o(x,11+y*.46,4.7,Math.max(2,y*.41),j%2?amber:p,null,0,.31-.092*j)
    }
    push('M6 5 L207 10',p,3)
   })
   at(9,0,-.097*gap,1,()=>{
    pierced('M-2 -12 Q74 -11 211 0 L224 8 L218 23 L211 12 Q60 16 -2 3Z',lamp,3.3)
    for(let j=0;j<11;j++)poly([13+17*j,-4+.6*j,21+17*j,4+.3*j,29+17*j,-4+.6*j],red)
   })
   push('M-26 -11 Q-4 -24 16 -12',k,3.9);eye(k,red,p,1.12)
  })
  return
 }
 // Prussian blue key block and vermilion registration.
 if(i===16){
  const k='#092039',ind='#215678',sea='#4f91a1',foam='#fff2ce',chalk='#ffffe7',sun='#ce4120',flax='#e9b873',wood='#a3582d'
  const brush=(d,c=foam,w=2.3)=>path(d,c,k,w)
  if(part==='cycle'){
   for(const x of [-118,109])cog(x,0,x<0?60:73,x*.037,()=>{
    circle(0,0,63,k,10);circle(0,0,64,flax,3.7);circle(0,0,56,ind,2.7)
    rim(12,j=>{
     line([0,-5,0,-57],k,4.7);line([-.2,-7,-.2,-55],flax,1.5)
     if(j%2)path('M-26 -48 Q-16 -52 -5 -44 Q7 -34 17 -37 Q3 -23 -11 -35Z',ind,k,1)
    })
    dot(0,0,14,sun,k,4);dot(0,0,6,flax,k,2)
   })
   tube('M-118 -60 L-49 -170 L3 -79 L-118 -60 M-49 -170 L-46 -182',k,wood,9,flax)
   tube('M109 -73 Q56 -110 82 -192 L105 -209 M3 -79 Q61 -85 77 -165',k,wood,8,flax)
   brush('M-185 -151 L-176 -177 Q-148 -137 80 -168 Q106 -169 128 -184 Q111 -142 81 -136 Q-111 -114 -185 -151Z',ind,3)
   push('M-175 -161 Q-93 -126 88 -157 Q103 -158 118 -168',foam,3.6)
   for(let j=0;j<17;j++)line([-161+15*j,-146+12*S(P*j/17),-150+15*j,-139+10*S(P*j/17)],sea,1.8)
   line([-75,-179,-25,-179],k,12);line([-75,-181,-26,-181],sun,4)
   for(let x of [-118,8,69]){
    for(let j=0;j<6;j++)line([x+j*2,-160-(x===69?9:0),x+j*2-3,-138-(x===69?7:0)],j%2?k:flax,1.6)
   }
   dot(95,-216,9,flax,k,2.3)
   return
  }
  at(0,b,0,1,()=>{
   brush('M-30 -261 Q22 -293 59 -240 Q100 -228 122 -203 Q84 -194 62 -206 Q17 -205 -17 -233Z',ind)
   for(let j=0;j<4;j++)push('M-18 '+(-264+j*7)+'q63 42 '+(128-j*4)+' '+(56-j*4),foam,1.6)
   for(let j=0;j<5;j++)at(-76,-226+j*4,.11+j*.08,1,()=>brush('M0 -12 Q-69 -25 -141 9 Q-94 1 -63 12 L0 5Z',j%2?ind:k,1.5))
  })
  brush('M'+(X+11)+' '+(Y-19)+' C'+(X-31)+' '+(Y-56)+' -93 -339 -56 -289 Q-41 -267 -88 -263 Q-141 -267 -172 -235 Q-97 -178 -41 -182 Q41 -185 16 -245 C7 -264 -42 -295 -14 -321 Q'+X+' '+(Y+29)+' '+(X+25)+' '+(Y+9)+'Z',foam,3.3)
  path('M-91 -210 Q3 -185 -17 -258 Q21 -230 8 -212 Q-22 -170 -91 -210','#b0c9b6')
  for(let j=0;j<7;j++)push('M'+(X-23-3*j)+' '+(Y-15+j*4)+'Q'+(-75+j*6)+' -338 -31 '+(-275+2*j),j%2?ind:sea,1.05)
  at(-25,-247+b,wa-.055,1,()=>{
   brush('M-4 -12 Q-36 -39 -87 -26 Q-128 -18 -199 -25 Q-148 18 -102 20 Q-61 35 -26 29 Q10 13 -4 -12Z',chalk)
   for(let j=0;j<6;j++)at(-39,3+j*3,.21-.068*j,1,()=>{
    let d=166-j*12
    path('M0 -4 Q-72 1 -'+d+' -6 Q-'+(d-23)+' 9 -33 6Z',j%3?ind:k,k,1.55)
    push('M-8 1 Q-64 5 -'+(d-8)+' -3',foam,1.1)
   })
   // Rolled wave, with foamy claw tips.
   brush('M-113 -5 Q-48 11 -29 -8 Q-6 -32 -44 -35 C-78 -41 -83 -11 -64 -14 Q-81 -27 -50 -27 Q-28 -25 -51 -5 Q-79 6 -113 -5Z',ind,2)
   for(let j=0;j<12;j++)dot(-59+23*C(.3*j),-26-14*S(.3*j),1.5+j%3,chalk,k,.86)
  })
  at(X,Y,tilt,1,()=>{
   brush('M-58 32 Q-41 8 -91 19 Q-80 6 -49 -3 Q-79 1 -100 -5 Q-48 -8 -31 -23 Q6 -40 26 -10 L31 6 Q18 11 -29 35',foam,2.1)
   path('M-70 -6 Q-19 -38 11 -24 Q8 -13 -14 -13Z',sun,k,1.25)
   for(let j=0;j<4;j++)push('M-13 '+(2+j*4)+'q-21 -5 -56 -1',ind,1.4)
   if(r.caught)tailFin(r,sea,foam,k)
   at(10,3,.161*gap,1,()=>{
    brush('M-16 3 Q22 '+(sag+7)+' 78 '+(sag-4)+' Q161 '+(sag-19)+' 216 12 L215 7Z',flax,2.8)
    for(let j=0;j<12;j++)push('M'+(j*11+3)+' 7q7 '+(32-j*2)+' 43 '+((sag-16)*(1-j/17)),wood,1.18)
    push('M-5 7 Q103 16 214 10',k,3)
   })
   at(9,0,-.097*gap,1,()=>{
    brush('M-2 -9 Q55 -4 202 0 Q228 -1 218 21 Q214 11 205 11 Q99 12 -4 4Z',flax)
    push('M13 -4 Q79 1 206 4',chalk,2.1);path('M204 0 Q227 -3 218 20 L210 9Z',sun,k,1.4)
   })
   push('M-19 -8 L13 -5',k,4);eye(k,flax,foam,.91)
  })
  return
 }
 // Seurat. Split touches of warm and cool colour, a straw boater, and the high ordinary.
 if(i===17){
  const k='#262439',red='#ba3524',leaf='#415930',sky='#619acd',straw='#e7ac4a',light='#fffbc9',lilac='#957e9d',navy='#1d3356',apricot='#df8e36'
  const stipple=(d,u,v,w,h,palette,n,size=2.2)=>{
   g.save();g.clip(new Path2D(d))
   for(let j=0;j<n;j++)dot(u+w*mod(j*.754877,1),v+h*mod(j*.56984,1),size+.9*S(j*40),palette[j%palette.length])
   g.restore()
  }
  if(part==='cycle'){
   for(const [x,d] of [[-132,38],[103,101]])cog(x,0,d,0,()=>{
    circle(0,0,65,k,6.2);circle(0,0,61,straw,2.5);circle(0,0,58,navy,2)
    rim(x<0?13:24,j=>{line([5,0,0,-58],j%3?k:light,1.06);dot(0,-60,1.32,light)})
    dot(0,0,10,red,k,2);dot(0,0,4,straw)
   })
   tube('M-132 -38 C-106 -145 -70 -173 1 -199 Q48 -221 76 -206 L103 -101',k,red,8,straw)
   tube('M-46 -177 L-46 -182 M-53 -163 L0 -79 L103 -101 M-132 -38 L0 -79',k,navy,5,sky)
   tube('M68 -209 Q103 -213 125 -204',k,straw,5,light)
   path('M-78 -183 Q-57 -195 -16 -182 Q-72 -165 -78 -183',red,k,4)
   dot(96,-218,12,straw,k,3.2);dot(91,-222,3,light)
   for(const [x,y] of [[-132,-38],[103,-101]]){dot(x,y,8,straw,k,3.1);dot(x,y,3,navy)}
   return
  }
  path('M-29 -259 Q26 -267 87 -219 L116 -206 Q92 -195 60 -203 Q12 -203 -29 -233Z',navy,k,3)
  for(let j=0;j<5;j++)o(10+j*11,-234+j*4,26,6,j%2?sky:light,navy,1.3,.4)
  const d='M'+X+' '+(Y-17)+' Q-55 '+(Y-29)+' -61 -316 Q-67 -285 -102 -277 Q-149 -271 -185 -267 Q-140 -187 -62 -181 Q32 -169 34 -240 Q-28 -316 '+(X+15)+' '+(Y+4)+'Z'
  path(d,grad(-99,-327,12,-221,light,light,'#f7d477',lilac,sky),k,3.35)
  stipple(d,-170,-402,207,229,['#fbb56e99','#c791cc8d','#fbffd9ae','#5f93b580'],88)
  at(-25,-250+b,wa,1,()=>{
   const wing='M1 -18 C-57 -62 -125 -8 -190 -3 Q-117 36 -52 39 Q14 30 1 -18Z'
   path(wing,grad(-91,-23,-119,28,light,'#efc564',lilac,navy),k,2.4)
   for(let j=0;j<6;j++)o(-120+j*10,8+j*4,71-j*7,7,j%2?navy:k,k,2,.13)
   stipple(wing,-188,-34,190,75,[light,straw,sky,lilac,apricot],86,2.6)
  })
  at(X,Y,tilt,1,()=>{
   path('M-52 28 Q-48 -44 4 -30 Q29 -26 26 4 Q14 25 -22 31',grad(-30,-15,11,21,straw,light,'#ffdd89'),k,2.3)
   at(-26,-36,.107+.031*S(a),1,()=>{
    path('M-31 1 Q-93 20 -144 18 L-121 22 L-131 34 Q-86 32 -35 9',red,k,2.4)
    rect(-42,-33,85,34,straw,k,2.7,8)
    for(let j=0;j<10;j++)line([-32+j*7,-30,-38+j*7,-10],light,2.2)
    rect(-43,-13,88,12,red,k,1.8)
    o(0,3,70,9,light,k,3);o(0,1,61,5,straw)
   })
   if(r.caught)tailFin(r,leaf,sky,k)
   at(10,3,.161*gap,1,()=>{
    const q='M-18 0 L216 9 Q108 '+(sag+1)+' 69 '+sag+' Q8 '+(sag+5)+' -18 0'
    path(q,grad(-14,1,-11,sag,red,apricot,'#ffce41',red),k,3.3)
    stipple(q,2,0,182,sag,[red,light,straw,lilac],58,2.3)
    push('M2 3 Q102 18 212 11',navy,3.1)
   })
   at(9,0,-.097*gap,1,()=>{
    path('M-5 -9 Q87 -14 205 -1 Q229 1 219 21 L208 10 Q64 16 -5 3Z',apricot,k,3.2)
    push('M16 -5 Q81 -8 210 4',light,4);dot(217,9,5,red)
   })
   eye(k,sky,light,1.1)
  })
  return
 }
 // Starry brushwork. Counter-rotating short strokes ride with the rims.
 if(i===18){
  const k='#071638',hi='#fff6b9',gold='#faca34',warm='#eb791c',dark='#1e3771',moss='#599999',aqua='#88ccb7',blue='#204e9c'
  function swirl(x,y,size,turn,colors,w,loops=1.7){
   let pts=[]
   for(let j=0;j<64;j++){
    const a=turn+loops*T*j/63,d=size*(j+1)/64
    pts.push(x+C(a)*d,y+S(a)*d*.96)
    if(j&&j%3===0){
     let u=pts.slice(-8)
     line(u,colors[F(j/3)%colors.length],w)
    }
   }
  }
  function dash(d,c,w,s){
   push(d,c,w);at(.66,-w*.23,0,1,()=>push(d,s,w*.22))
  }
  if(part==='cycle'){
   for(let x of [-114,114])cog(x,0,68,x*.01,()=>{
    dot(0,0,63,dark,k,9);circle(0,0,61,gold,4.5)
    rim(8,j=>{
     push('M-8 0 Q31 -18 0 -55',j%2?aqua:moss,5.5)
     push('M-8 0 Q14 -16 -6 -55',j%2?blue:hi,2.5)
     path('M0 -61 Q15 -67 25 -57 Q22 -63 0 -61',hi)
    })
    swirl(0,0,52,0,[gold,warm,hi,gold],6.5,1.21)
    for(let j=0;j<15;j++){
     let h=j*T/15,d=46+10*C(j*83)
     line([d*C(h),d*S(h),d*C(h+.22),d*S(h+.22)],j%3?'#a8ddbcbd':'#e88012cf',1+1.5*C(j*91)**2)
    }
    dot(0,0,15,gold,k,3.8);dot(0,0,7,hi)
   })
   for(let d of ['M-114 -68 Q-82 -151 -47 -180 Q-44 -104 0 -79 Q-22 -92 -114 -68','M0 -79 Q78 -102 75 -171 Q81 -115 114 -68 M75 -171 Q87 -210 113 -202','M-44 -164 C4 -192 38 -126 76 -171']){
    tube(d,k,moss,9,gold)
   }
   path('M-180 -121 Q-101 -202 -41 -125 Q-133 -168 -180 -121',gold,k,2)
   push('M-165 -132 Q-116 -165 -56 -132',warm,3)
   tube('M-62 -181 Q-11 -166 6 -76',k,blue,4,aqua)
   dot(96,-217,11,gold,k,3);dot(92,-221,3.6,hi)
   return
  }
  path('M-33 -268 Q6 -279 46 -239 L110 -208 Q85 -191 25 -213Z',gold,k,4)
  for(let j=0;j<5;j++)dash('M15 '+(-256+j*8)+' Q55 '+(-229+j*6)+' '+(105-j*5)+' -208',j%2?blue:dark,5,aqua)
  path('M'+(X+1)+' '+(Y-22)+' C-59 '+(Y-27)+' -79 -311 -78 -294 Q-103 -281 -165 -299 L-152 -272 L-226 -263 Q-138 -238 -117 -211 Q-32 -147 13 -201 C46 -239 -46 -299 '+(X+20)+' '+(Y+15)+'Z',grad(-69,-375,-7,-191,hi,gold,'#efa029',gold,warm),k,4.4)
  for(let j=0;j<9;j++)dash('M'+(X-13-j*3.7)+' '+(Y-13+j*3)+' Q'+(-85+j*7)+' -316 '+(-23+j*4)+' '+(-226+j*2),[warm,gold,moss][j%3],4.1,hi)
  for(let j=0;j<40;j++){
   const u=mod(j*.622,1),v=mod(j*.431,1),x=-86+91*u-12*v,y=-239+43*v+6*C(u*T)
   line([x,y,x+12,y+2-9*u],['#d34421ad','#ffcd38dc','#fffbc1c8','#feb210cf'][j%4],1.7+.9*S(j))
  }
  at(-25,-251+b,wa,1,()=>{
   for(let j=0;j<9;j++)at(-25,-6+j*4,.44-j*.067,1,()=>{
    const n=178-j*9+7*S(9*j)
    path('M0 -17 Q-114 7 -'+n+' -32 Q-'+(n-2)+' 0 -82 10 Q-34 19 -3 5Z',j%3?blue:dark,k,2.7)
    dash('M-4 2 Q-113 13 -'+(n-13)+' -19',j%2?aqua:gold,4.1,hi)
   })
   o(-36,0,48,42,dark,k,3)
   swirl(-36,0,41,-phase*1.8,[gold,hi,warm,gold],8.6,2.67)
   swirl(-97,-7,19,-phase*1.65,[moss,aqua,gold,blue],4.4,1.7)
   for(let j=0;j<37;j++){
    let theta=j*.92,d=7+33*mod(.384*j,1)
    line([-36+d*C(theta),d*S(theta),-36+d*C(theta+.45),d*S(theta+.45)],['#a6d693ae','#246ea788','#fffeb7dc','#ffb522d6'][j%4],2.45)
   }
  })
  at(X,Y,tilt,1,()=>{
   for(let j=0;j<8;j++){
    let n=5*j-25,x=-97+17*C(17*j),y=n-24+11*S(j*3+3*phase)
    path('M2 '+n+' Q-47 '+(n-15)+' '+x+' '+y+' Q-66 '+(n+25)+' -16 '+(n+10),j%2?gold:warm,k,2)
    push('M0 '+n+' Q-59 '+(n+8)+' '+(x+11)+' '+(y+9),hi,2.87)
   }
   path('M-36 -12 Q-12 -48 28 -13 L23 12 L-14 31 Q-41 27 -36 -12',gold)
   if(r.caught)tailFin(r,moss,hi,k)
   at(10,3,.161*gap,1,()=>{
    path('M-15 3 Q18 '+(sag+17)+' 92 '+(sag-2)+' Q158 '+(sag-22)+' 216 10Z',warm,k,3.6)
    for(let j=0;j<12;j++)dash('M'+(j*11+4)+' 7 q11 '+(45-j*3)+' '+(36+j*2)+' '+((sag-18)*(1-j/14)),j%2?gold:'#fc9127',5,hi)
    push('M-3 6 L215 11',k,4)
   })
   at(9,0,-.097*gap,1,()=>{
    path('M0 -10 Q114 -18 213 1 L220 22 L206 10 Q96 12 -5 5Z',warm,k,3.8)
    dash('M8 -3 Q103 -7 207 5',gold,7,hi)
   })
   for(let j=0;j<21;j++){
    let x=-60+56*mod(j*.63,1),v=mod(j*.722,1)*37-15
    line([x,v,x+12,v+2*C(j*34)],['#f98f16','#ffeb9d','#b56524','#f9b417'][j%4],1.15+2*v*v*.002)
   }
   push('M-23 1 Q-7 -25 18 -9',k,5);eye(k,moss,hi,1.16)
  })
  return
 }
 // Lithe Jugendstil swan-necked touring cycle with whiplash stays.
 if(i===19){
  const k='#4a2823',cad='#a0552a',copper='#cc8438',brass='#edb969',pearl='#fff4cb',cream='#f6dfaa',jade='#154744',sea='#4d7b69',verm='#ad351f',blue='#26767a'
  function leaf(d,c,w=1.87){path(d,c,k,w)}
  const rose=(x,y,d,j=0)=>{
   at(x,y,0,d/11,()=>{
    rim(5,()=>o(0,-6.2,3.86,5.7,j?pearl:verm,k,1.15))
    dot(0,0,4,brass,k,1.35);dot(-1,-1,1.6,pearl)
   })
  }
  if(part==='cycle'){
   for(let x of [-114,114])cog(x,0,68,x*.01,()=>{
    circle(0,0,64,k,8);circle(0,0,63,cream,4.5);circle(0,0,58,jade,3.9);circle(0,0,54,copper,1.4)
    rim(10,j=>{
     path('M0 -5 C-14 -38 -2 -60 4 -49 Q8 -37 0 -5Z',j%2?'#d796414d':'#29554b8e',k,1.4)
     push('M0 -2 Q16 -6 16 -29 Q16 -44 11 -42 Q7 -39 14 -35',jade,1.28)
     dot(0,-46,2.7,brass)
     poly([-4,-59,0,-65,4,-59,0,-56],cad)
    })
    dot(0,0,13,jade,k,1.8);rose(0,0,9,1)
   })
   for(const x of [-114,114])at(x,-68,x<0?-.49:.51,1,()=>{
    leaf('M-79 -9 C-74 -103 71 -114 78 -4 Q56 -73 -8 -70 Q-58 -68 -79 -9Z',jade)
    push('M-69 -36 C-38 -93 35 -94 69 -37',brass,3.1)
   })
   tube('M-114 -68 L-48 -159 L-47 -183 M-48 -159 L-3 -80 L-114 -68',k,sea,7,pearl)
   leaf('M-43 -179 C-11 -65 77 -95 78 -172 Q94 -139 58 -116 Q42 -62 -4 -73Z',sea,2.6)
   push('M-39 -154 Q27 -65 77 -157',jade,4.6)
   push('M-38 -142 Q20 -60 69 -128',brass,2.1)
   tube('M114 -68 C75 -112 64 -226 98 -207 Q103 -198 112 -214',k,jade,6.4,brass)
   leaf('M-78 -189 Q-37 -172 -22 -184 L-20 -177 Q-36 -167 -67 -175Z',cad)
   for(let x of [-114,114])dot(x,-68,6,copper,k,2.2)
   for(let j=0;j<3;j++)at(-114-j*9,-142,0,1,()=>{
    push('M0 -45 Q-46 -51 -66 -28 Q-75 -9 -63 -6 Q-53 -3 -50 -17 Q-42 -20 -49 -4 Q-62 11 -78 4',k,3.9)
    push('M0 -45 Q-46 -51 -66 -28 Q-75 -9 -63 -6 Q-53 -3 -50 -17 Q-42 -20 -49 -4 Q-62 11 -78 4',brass,1.5)
   })
   tube('M-114 -68 L-152 -161 L-47 -166 M-97 -163 L-114 -68',k,sea,3.2,brass)
   leaf('M-171 -165 Q-84 -181 -76 -162 L-89 -152 Q-138 -158 -171 -150Z',jade)
   rose(-159,-157,15);rose(-137,-160,11,1);rose(-118,-160,10)
   rose(-41,-160,11,1);rose(96,-219,11)
   return
  }
  at(X,Y,tilt,1,()=>{
   dot(-10,-5,71,'#fff5bf8c',k,3);circle(-10,-5,66,copper,7);circle(-10,-5,59,k,1.6)
   at(-10,-5,phase*.058,1,()=>rim(24,j=>poly([0,-60,-5,-65,0,-69,5,-65],j%3?pearl:verm,k,1)))
  })
  // Silk train trails from the shoulder brooch.
  for(let j=0;j<3;j++)at(-48,-267,j*.21+.04*S(phase*4+j),1,()=>{
   const swing=14*S(phase*4+j*2)
   leaf('M0 0 C-59 -94 -112 22 -172 -7 Q-201 -16 -219 '+(-46+swing)+' Q-197 '+(2+swing)+' -158 8 C-99 18 -50 -52 -9 31Z',j%2?verm:jade)
   push('M-7 9 C-66 -74 -121 42 -193 -13',brass,2.1)
  })
  at(0,b,0,1,()=>{
   leaf('M-11 -247 Q10 -286 39 -254 Q74 -214 124 -216 Q92 -197 59 -216 C106 -190 123 -214 132 -206 Q93 -179 41 -206 Q8 -218 -11 -247',jade,2.7)
   for(let j=0;j<4;j++)push('M1 '+(-255+j*6)+' Q49 -216 106 '+(-214+3*j),brass,1.83)
  })
  const torso='M'+(X-16)+' '+(Y-21)+' Q-76 '+(Y-2)+' -54 -304 C-40 -271 -107 -259 -179 -248 Q-141 -196 -52 -184 Q37 -171 19 -253 C14 -278 -58 -322 '+(X+12)+' '+(Y+15)
  leaf(torso,grad(-34,-365,-78,-192,cream,pearl,cream,'#daa05a'),3.7)
  for(let j=0;j<7;j++)push('M'+(X-8-j*4)+' '+(Y+2)+' Q'+(-57-j*4)+' -320 '+(6-5*j)+' -255',j%2?brass:cad,1.11)
  leaf('M-55 -303 Q-37 -282 -6 -295 L8 -268 Q-34 -251 -67 -283Z',jade)
  for(let j=0;j<8;j++)dot(-56+j*7,-289+15*S(j*.32),2.5,pearl,cad,1)
  rose(-20,-270,11)
  at(-25,-245+b,wa,1,()=>{
   leaf('M3 -2 C-23 -69 -116 -29 -162 -31 Q-212 -42 -195 -68 Q-172 -84 -165 -61 Q-164 -47 -177 -49 Q-176 -65 -185 -60 C-204 -38 -95 -61 -63 -53 Q16 -43 3 -2',cad,2)
   for(let j=0;j<6;j++)at(-4,-9,.28-j*.115,1,()=>{
    let d=185-j*18
    leaf('M-6 8 Q-8 -19 -59 -12 Q-'+(d-47)+' 3 -'+d+' -9 Q-'+(d-32)+' 23 -44 12Z',j%2?jade:sea)
    push('M-21 -1 Q-69 12 -'+(d-8)+' -4',brass,2)
    o(-d+32,2,14,5,pearl,k,1.4,.1);o(-d+32,2,8,3.2,verm)
   })
   leaf('M-104 -27 Q-28 -71 2 -14 Q12 29 -29 31 Q-69 29 -64 -3 Q-61 -31 -31 -23 Q-9 -14 -24 4 Q-42 14 -44 -4 Q-38 -11 -34 -6 Q-25 -18 -41 -15 Q-66 3 -31 15 Q-7 20 -9 -9 Q-16 -37 -104 -27Z',brass)
   rose(-20,-20,17);rose(-49,-31,11,1);rose(-74,-32,9)
  })
  at(X,Y,tilt,1,()=>{
   for(let j=0;j<5;j++)at(-26,-21,-.18*j,1,()=>{
    leaf('M6 0 C-14 -58 -94 -39 -102 -11 C-113 18 -72 41 -61 14 Q-51 -5 -72 -8 Q-82 -6 -78 8 Q-74 -2 -68 8 Q-74 21 -89 9 C-105 -17 -52 -41 -3 17Z',j%2?cad:copper,2.35)
    push('M-11 -7 C-40 -51 -114 -16 -92 8 Q-79 26 -64 13',brass,1.5)
   })
   leaf('M-48 21 Q-34 -38 -6 -33 Q21 -29 29 -11 L36 7 Q18 20 -20 31',pearl,2.27)
   leaf('M-46 -4 Q-32 -48 17 -29 Q-8 -18 -46 -4',jade)
   rose(-36,-8,15);rose(-25,-29,11,1);rose(-5,-33,9)
   if(r.caught)tailFin(r,jade,pearl,k)
   at(10,3,.161*gap,1,()=>{
    leaf('M-15 0 Q-3 '+(sag+12)+' 70 '+sag+' Q144 '+(sag-9)+' 216 10Z',grad(0,0,0,sag,brass,'#f3cc8d',copper),3)
    push('M-2 6 Q7 '+(sag+9)+' 89 '+(sag-7)+' Q163 40 207 12',pearl,3.1)
    for(let j=0;j<8;j++)push('M'+(4+14*j)+' 9 q12 '+(sag-32-j*4)+' '+(39+4*j)+' '+(sag-16-j*5),cad,1.19)
    push('M1 5 Q102 16 213 10',jade,3.9)
   })
   at(9,0,-.097*gap,1,()=>{
    leaf('M-1 -9 Q82 -10 213 0 Q230 7 218 23 L204 11 Q105 16 -5 5Z',cream,2.6)
    push('M14 -2 Q130 4 209 5',copper,4)
    path('M206 0 Q227 4 218 23 L210 9Z',verm,k,1.76)
   })
   push('M-16 -11 Q-7 -21 17 -11',k,2.6)
   eye(k,blue,pearl,1.02)
  })
 }
}
