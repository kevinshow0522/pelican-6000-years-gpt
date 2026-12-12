// Five travellers, built in the idiom of each scroll.
function paint1(r,part){
 const {phase:u,hx:X,hy:Y,tilt,bob,wa,sag:h,opening:jaw}=r
 const cyc=part==='cycle',mouth=(f)=>at(10,3,.161*jaw,1,f),ridge=(f)=>at(9,0,-.097*jaw,1,f)
 const head=f=>at(X,Y,tilt,1,f),wing=f=>at(-25,-254+bob,wa,1,f)
 const stroke=(p,c,w=1)=>path(p,null,c,w)
 function wheel(x,d,f){at(x,-d,r.a*136/d,1,()=>f(d))}
 function cable(p,c,k,w,inset=1.6){stroke(p,k,w+inset*2);stroke(p,c,w)}
 function eye(k,c,m,R=6,tilt=0){
  at(3,-4,tilt,1,()=>{
   path('M-12 -1 Q-3 -12 11 -4 Q6 7 -3 6 Q-10 5 -12 -1Z',c,k,1.3)
   dot(.6,0,R,m,k,.8);dot(1+1.1*r.p.gx,1.15*r.p.gy,R*.65,k);dot(2,-1.8,1.16,'#fffceb')
  },1-.944*r.blink)
 }
 if(i===5){
  // Mogao. Petalled wheels, suspended beads, gilt cloud filigree and a radiant bodhisattva.
  const k='#44211b',p='#fff0ba',li='#ffdb79',pearl='#fffbe1',jade='#20716a',aqua='#77d1b3',rust='#bd3c27',red='#7c271e'
  const petals=(x,y,z,n=8)=>at(x,y,u*.32,z,()=>{
   for(let j=0;j<n;j++)at(0,0,j*T/n,1,()=>path('M0 0Q-12 -7 0 -19 Q12 -7 0 0',j%2?rust:'#e97c3a',li,1.4))
   dot(0,0,7,jade,k,1.25);dot(-1,-1,3.6,li)
  })
  if(cyc){
   for(let z of [-1,1])wheel(114*z,69,d=>{
    dot(0,0,64,'#145853b4',k,10);dot(0,0,64,null,li,7.4);dot(0,0,64,null,rust,3.7)
    dot(0,0,56,null,li,2)
    for(let j=0;j<12;j++)at(0,0,j*T/12,1,()=>{
     path('M0 -12 C-5 -23 -24 -29 0 -55 Q22 -32 0 -12',j%2?jade:'#53a89a',li,1.7)
     path('M1 -20 Q-7 -32 0 -48 Q4 -34 1 -20Z',j%2?p:'#bbddaa')
     dot(0,-64,2.9,p,k,.85)
    })
    petals(0,0,1.23)
   })
   const frame='M-114 -69 Q-66 -114 -46 -177 Q-4 -119 0 -79 Q70 -97 88 -173 Q64 -129 114 -69 M-114 -69 Q-48 -49 0 -79 M-53 -169 Q19 -127 88 -173 L99 -205'
   cable(frame,li,k,9);stroke(frame,rust,4)
   for(let z of [-1,1])at(z*114,-69,0,z,()=>{
    path('M-76 9 C-79 -39 -58 -72 -5 -78 Q36 -84 54 -114 Q48 -90 30 -78 Q78 -90 91 -119 Q79 -51 31 -61 C-6 -71 -50 -68 -76 9',grad(0,-115,13,-49,jade,aqua,jade),k,2)
    stroke('M-70 -24 Q-53 -78 13 -68 Q58 -63 79 -95',li,3.1)
    dot(0,0,10,li,k,1.8);dot(0,0,4,rust)
   },1)
   petals(8,-143,1.05)
   path('M-78 -185 Q-44 -173 -17 -185 Q-31 -154 -63 -168Z',jade,k,2);stroke('M-75 -182 Q-46 -174 -17 -185',li,4)
   cable('M82 -202Q94 -212 116 -205',li,k,5)
   path('M84 -210 Q86 -227 96 -222 Q105 -224 108 -210Z',li,k,1.8);dot(96,-225,2.8,p,k,.8)
   return
  }
  // Long swaying stoles in two different planes.
  for(let n=0;n<2;n++){
   const top=[],bottom=[],hem=[]
   for(let j=0;j<=49;j++){
    let f=j/49,a=7.8*f-4.5*u+n*1.88,x=-60-(224-24*n)*f,y=-300+f*(-42+54*n)+S(a)*f*32+9*S(15*f-u*2)*f,w=7+6.4*C(6*f-3*u+n)
    top.push(x,y-w);bottom.unshift(x,y+w);hem.push(x,y-w*.57)
   }
   poly([...top,...bottom],n?grad(-279,0,-63,0,rust,'#fd9956',red,'#f2974e',rust):grad(-279,0,-63,0,jade,aqua,jade,aqua,jade),k,1.74);line(hem,li,1.8)
  }
  dot(X,Y-4,77,'#ebbd5a41',li,2.3);dot(X,Y-4,71,null,p,1.2)
  ring(X,Y-4,74,32,li,.13*u,1.77)
  path('M-24 -270 C31 -269 60 -201 112 -215 Q100 -182 39 -212 Q-6 -215 -24 -270',grad(0,-247,90,-215,li,p,jade),k,1.9)
  for(let j=0;j<4;j++)stroke('M12 '+(-252+j*7)+' Q60 '+(-217+j*4)+' '+(107-j*10)+' '+(-209+j*3),j%2?k:li,1.31)
  path('M'+X+' '+(Y-19)+' C'+(X-84)+' '+(Y-26)+' -66 -324 -73 -291 Q-74 -261 -143 -259 Q-189 -260 -206 -289 C-188 -214 -95 -177 -40 '+(-180+bob)+' C44 -184 54 -229 -3 -277 Q-48 -315 '+(X+16)+' '+(Y+15),grad(-57,-349,6,-218,pearl,li,p,pearl,'#d88642'),k,2.3)
  for(let j=0;j<5;j++)stroke('M'+(X-11-j*5)+' '+(Y+6)+' Q'+(-49-j*4)+' -336 '+(-28-j*7)+' -285',j%2?pearl:'#b47642',1.4)
  path('M-72 -310 Q-38 -287 0 -290 L14 -258 Q-51 -242 -76 -286Z',jade,k,1.6)
  stroke('M-74 -306 Q-41 -279 2 -284 M-76 -290 Q-34 -251 12 -266',li,2.4)
  for(let j=0;j<=9;j++)dot(-67+j*8,-289+27*S(j*.19),3.4,li,red,.9)
  petals(-27,-268,.9)
  wing(()=>{
   // Peacock eyes and sweeping elongated flights.
   for(let j=0;j<6;j++){
    const z=-156-j*11,y=33-j*13-j*j*.71+4*S(phaseMod(j))
    path('M-12 -8 Q-119 19 '+z+' '+y+' Q'+(z+28)+' '+(y+35)+' -46 32Z',j%2?jade:'#449c91',k,1.52)
    stroke('M-30 13 Q-125 29 '+(z+8)+' '+(y+5),li,1.48)
    at(z+32,y+8,.12*j,1,()=>{o(0,0,12,5.3,li);o(-2,0,7.5,3.6,rust);dot(-2,0,2.5,p)})
   }
   function phaseMod(j){return u*7.3-j*.8}
   path('M15 -3 Q-5 -49 -69 -26 Q-124 -9 -155 -34 C-146 -7 -106 47 -47 38 Q12 39 15 -3',grad(-80,-30,-46,34,li,p,'#e7ad66'),k,2)
   for(let j=0;j<4;j++)at(-51-j*13,19-9*j,.16*j,1,()=>{
    path('M0 0 Q-23 19 -57 -8 Q-26 4 0 -14',p,'#ab5a27',1.26)
    stroke('M-9 0 Q-34 5 -50 -5',jade,1.7)
   })
   petals(-16,-1,1.38)
  })
  head(()=>{
   path('M-56 18 C-42 -19 -16 -37 9 -23 Q28 -15 28 7 Q-28 14 -47 44',grad(-19,-30,-17,36,p,pearl,li),k,1.48)
   if(r.caught)tailFin(r,jade,li,k)
   mouth(()=>{
    path('M-13 2 Q38 10 216 11 Q155 44 117 '+(h-5)+' Q24 '+(h+27)+' -13 2Z',grad(0,0,1,h,red,'#e97735',li,'#db602a'),k,2)
    stroke('M-10 6 Q32 '+(h+22)+' 113 '+(h-9)+' Q165 37 202 15',p,2)
    for(let j=0;j<7;j++)stroke('M'+(14+j*13)+' 15 q15 '+(42-j*3)+' '+(42+j*5)+' '+(38-j*3),'#ab4e29',.89)
   })
   ridge(()=>{path('M0 -8 Q111 -12 209 4 Q221 4 218 20 L209 12 Q76 17 0 5Z',grad(0,-8,0,13,p,li,'#ec8530'),k,2);stroke('M10 -3 Q102 -9 202 7',pearl,2.1);path('M202 4 Q221 2 218 20 L209 12Z',red)})
   path('M-39 -17 Q-23 -41 19 -19 L11 -13 Q-17 -23 -39 -4Z',jade,k,1.4)
   for(let j=0;j<5;j++)at(-13,-22,(j-2)*.49,1,()=>path('M-6 0 Q-13 -20 0 '+(-46+8*A(j-2))+' Q12 -21 6 0Z',j%2?jade:rust,li,2))
   petals(-14,-24,.81)
   path('M-23 -9 Q-2 -6 16 -10 L11 1 Q-9 10 -23 -9',rust,k,1.2)
   eye(k,li,aqua,5)
   stroke('M-17 -11 Q-9 -4 9 -11',k,1.8)
  })
  return
 }

 if(i===6){
  // Bayeux. Thick couched outlines, coloured wool panels, short bundles of stitches.
  const k='#31251d',w='#f0dea6',teal='#2a5e62',rust='#ab4129',olive='#657043',ochre='#d1993c'
  function weave(s,c,stripe,bounds,width=3.1){
   path(s,c,k,width)
   let [x,y,W,H]=bounds
   g.save();g.clip(new Path2D(s))
   for(let j=0;j<W+H*.6;j+=5.6)line([x+j,y,x+j-H*.6,y+H],stripe,1.32)
   g.restore()
  }
  function seam(points,c,z){
   line(points,k,z+3);line(points,c,z)
   g.setLineDash([2,7]);line(points,w,z-2);g.setLineDash([])
  }
  if(cyc){
   for(let n of [-1,1])wheel(114*n,n===1?62:73,d=>{
    for(let j=0;j<8;j++)at(0,0,j*T/8,1,()=>{
     poly([-9,-6,-3,-d+2,4,-d+2,8,-6],j%2?teal:ochre,k,2.2)
     line([0,-d+8,0,-21],w,1.4)
    })
    dot(0,0,d-7,null,k,14);dot(0,0,d-7,null,rust,8.6)
    g.setLineDash([4,11]);dot(0,0,d-7,null,w,7.1);g.setLineDash([])
    dot(0,0,16,teal,k,2.7);star(0,0,13,w,6,0,k,1.2)
   })
   // Embroidered oak truss. A little pennon swings behind the rear wheel.
   seam([-114,-73,-50,-173,81,-165,114,-62],ochre,13)
   seam([-114,-73,0,-79,79,-165,99,-205],teal,9)
   seam([-50,-174,0,-79],rust,9)
   poly([-165,-165,-56,-160,-70,-132,-160,-140],rust,k,2.5)
   for(let j=0;j<4;j++)poly([-158+j*22,-158,-146+j*22,-141,-137+j*22,-158],w,k,1.23)
   seam([-124,-140,-114,-73],olive,7)
   seam([86,-205,114,-205],rust,7)
   seam([-84,-178,-20,-177],rust,12)
   for(let j of [-114,114])dot(j,j>0?-62:-73,7,w,k,2.4)
   return
  }
  weave('M-43 -280 Q21 -264 109 -207 L89 -197 L57 -213 L40 -205 L-33 -229Z',teal,'#bbad6e77',[-45,-280,160,95])
  path('M-163 -236 L-232 -256 L-213 -265 L-232 -279 L-172 -264 L-207 -294 L-120 -256Z',rust,k,3.5)
  weave('M'+X+' '+(Y-21)+' Q'+(X-51)+' '+(Y-35)+' -62 -317 L-89 -282 L-188 -273 L-155 -222 L-79 -186 L-23 -181 L30 -213 L18 -270 L-11 -296 L'+(X+15)+' '+(Y+10)+'Z',w,'#a4754580',[-196,-429,238,256])
  weave('M-69 -312 L-11 -301 L25 -267 L26 -241 L14 -230 L2 -245 L-16 -233 L-46 -242 L-91 -280Z',teal,'#dbc6758a',[-92,-316,125,93])
  seam([-71,-314,-17,-295,5,-292],rust,9)
  for(let n=0;n<3;n++)for(let j=0;j<6;j++)stroke('M'+(-61+j*12+n*4)+' '+(-293+n*11+j*2)+' q5 11 10 2',w,1.55)
  wing(()=>{
   for(let j=0;j<5;j++){
    let x=-187+j*15,y=-61+j*20
    poly([-38,-22,x,y,x+13,y+16,-70,39],j%2?teal:olive,k,3)
    line([-82,13,x+17,y+9],w,2)
   }
   weave('M0 -23 L-53 -32 L-136 -28 L-109 4 L-76 24 L-39 34 L-18 28 L-5 37 L7 22 L18 3Z',rust,'#ffc3699b',[-148,-45,189,89])
   for(let j=0;j<4;j++)poly([-116+j*23,-22,-95+j*23,-18,-77+j*17,8+j*5],j%2?ochre:w,k,1.8)
   dot(-17,1,21,w,k,2);star(-17,1,17,teal,8,.04,k,1.4);dot(-17,1,6,rust,k,1.3)
  })
  head(()=>{
   weave('M-54 9 Q-29 -39 16 -19 L32 -2 L6 16 L-26 38 L-49 21Z',w,'#bb814c7b',[-58,-35,101,85],2)
   if(r.caught)tailFin(r,olive,w,k)
   mouth(()=>{
    weave('M-14 3 L216 11 L110 '+(h-9)+' L69 '+h+' L24 '+(h-17)+' L-14 3Z',ochre,'#833f2677',[-16,0,253,101])
    seam([2,4,166,14,209,10],rust,5)
    for(let j=0;j<6;j++)poly([23+j*21,21,38+j*21,22,42+j*21,37-1.7*j],teal,k,1.7)
   })
   ridge(()=>{poly([-3,-6,87,-12,198,-2,223,7,218,21,204,10,79,13,-5,3],ochre,k,3);line([14,-1,94,-5,203,4],w,2.6)})
   // Conical helmet with stitched nasal and streaming fabric.
   let v=11*S(6*u)
   path('M-37 -50 Q-81 '+(-67+v)+' -95 -49 T-160 '+(-54-v)+' Q-141 -28 -118 -30 L-127 -22 Q-83 -16 -74 -36 L-32 -35Z',rust,k,2.8)
   weave('M-51 -8 Q-51 -48 -26 -78 Q4 -64 21 -20 L18 -14Z',teal,'#dfc08895',[-58,-76,103,87])
   seam([-25,-75,-9,-40,-5,-19],ochre,6)
   seam([-54,-6,-24,-13,17,-17,25,1],ochre,8)
   eye(k,w,teal,5.7,.04)
  })
  return
 }
 if(i===7){
  // Song iron-wire drawing. Fine continuous curves, bare silk and horse trappings.
  const k='#31251e',light='#f6ead0',c='#644f3d',fade='#91795d'
  function rod(p,w){cable(p,light,k,w,1.6)}
  function tassel(x,y,length,angle){
   at(x,y,angle-.22+.09*S(5*u),1,()=>{
    line([0,0,0,14],k,2)
    path('M-2 12 Q-14 27 -6 '+length+' L10 '+(length-8)+' Q0 29 3 12Z',light,k,1.8)
    for(let j=-1;j<=2;j++)stroke('M0 16 Q'+(j-4)+' 22 '+(j*4)+' '+(length-j*3-7),k,.99)
    rect(-5,11,10,7,k)
   })
  }
  if(cyc){
   for(let z of [-1,1])wheel(z*114,z===1?52:82,d=>{
    for(let n=0;n<24;n++)at(0,0,T*n/24,1,()=>{
     line([1,-4,2,-d+5],k,1.12)
     if(n%3===0)line([-2,-7,-2,-d+4],k,.9)
    })
    dot(0,0,d-5,null,k,10);dot(0,0,d-5,null,light,5.7);dot(0,0,d-6,null,c,1)
    for(let n=0;n<10;n++)at(0,0,n*T/10,1,()=>line([0,-d+1,0,-d+8],k,2.5))
    dot(0,0,13,light,k,2.4);dot(0,0,9,null,k,1.1)
   })
   rod('M-114 -82 L-40 -175 Q-23 -136 0 -79 Q53 -106 79 -165 Q91 -201 112 -215',5)
   rod('M-114 -82 L0 -79 M-44 -173 L80 -163 Q110 -105 114 -52',5.4)
   rod('M-194 -136 Q-153 -198 -77 -171 Q-32 -156 -26 -94 M68 -110 Q89 -127 114 -121 T171 -88',3.6)
   rod('M-84 -192 Q-69 -174 -20 -185 Q-48 -172 -81 -176Z',4)
   stroke('M-88 -184 Q-46 -166 -22 -183 M65 -172 Q77 -202 113 -215',k,1.8)
   for(let n of [-1,1]){dot(n*114,n===1?-52:-82,5,k);dot(n*114-1,n===1?-53:-83,2,light)}
   o(98,-208,10,7,light,k,1.9)
   tassel(108,-204,50,-.37)
   tassel(-180,-151,52,-.56)
   return
  }
  path('M-29 -281 Q20 -282 80 -222 L113 -217 Q102 -198 82 -199 Q20 -205 -8 -231Z',light,k,1.85)
  for(let n=0;n<6;n++)stroke('M4 '+(-267+6*n)+' Q28 '+(-234+n*5)+' '+(101-6*n)+' '+(-212+n*2),k,1.12)
  path('M'+(X+5)+' '+(Y-28)+' C'+(X-99)+' '+(Y-11)+' -36 -289 -97 -272 Q-154 -254 -209 -270 Q-136 -171 -27 '+(-184+bob)+' C22 -187 36 -239 0 -270 Q-42 -327 '+(X+21)+' '+(Y+11),light,k,2.23)
  for(let j=0;j<11;j++){
   stroke('M'+(X-22+1.8*j)+' '+(Y+12+j*.99)+' Q'+(-76+j*5)+' '+(-332+j*3)+' '+(-65+j*6)+' '+(-267+j*1.73),c,.92)
   stroke('M'+(-113+j*10)+' '+(-221+j*.85)+' q12 23 28 25',c,.95)
  }
  // The bridle descends in a loose loop like those on the Five Horses scroll.
  rod('M-62 -300 Q-28 -277 0 -292 L20 -244',4)
  dot(17,-241,6,light,k,1.6);dot(17,-241,3,k)
  stroke('M17 -240 Q43 -172 95 -206 M18 -235 Q55 -159 98 -204',k,1.4)
  tassel(15,-237,47,.08)
  wing(()=>{
   for(let j=0;j<7;j++){
    let x=-213+8*j,y=4+5*j
    path('M-8 -20 Q-110 -5 '+x+' '+y+' Q'+(x+37)+' '+(y+27)+' -33 32 Z',j<3?k:light,k,1.6)
    stroke('M-64 17 L'+(x+9)+' '+(y+2),j<3?light:k,1)
   }
   path('M12 6 C7 -52 -69 -19 -148 0 Q-111 39 -32 39 Q15 39 12 6Z',light,k,1.8)
   for(let j=0;j<9;j++)at(-14-j*10,-6+.96*j,.2-.049*j,1,()=>{
    path('M3 0 Q-22 1 -42 11 Q-35 26 1 14',light,k,1.18)
    stroke('M0 8 Q-13 9 -37 13',c,.77)
   })
   path('M7 -7 Q-24 -43 -101 -6 Q-78 -8 -66 5 Q-52 -1 -42 7 Q-33 1 -27 11 Q-7 8 -4 20 Q18 14 7 -7',light,k,1.34)
   for(let n=0;n<7;n++)stroke('M'+(-59+n*9)+' '+(-8+4*C(n*31))+' q-4 6 -7 6',c,1.03)
  })
  head(()=>{
   for(let j=0;j<6;j++)stroke('M-4 -17 Q-44 '+(-49+j*5)+' -70 '+(-9+j*4+2*S(j+u*6)),k,1.2)
   path('M-52 19 C-29 -36 -1 -37 23 -13 Q36 2 -4 13 Q-35 17 -39 36',light,k,1.76)
   if(r.caught)tailFin(r,c,light,k)
   mouth(()=>{
    path('M-17 3 Q26 '+(h+51)+' 216 11 Q96 17 -17 3',light,k,2.1)
    for(let j=0;j<12;j++)stroke('M'+(-9+5*j)+' 9 Q'+(13+9*j)+' '+(h+23-j*2)+' '+(198-j*4)+' '+(15+j*.4),j%2?fade:k,.81)
   })
   ridge(()=>{path('M-7 -5 Q42 -15 206 3 Q223 4 218 20 L207 11 Q41 15 -7 3',light,k,1.9);stroke('M8 -2 Q65 -9 205 6 M18 3 Q148 8 204 8 M208 3 Q215 6 218 18',c,1.1)})
   eye(k,light,fade,5.55,-.19);stroke('M-17 -6 Q-2 -20 13 -10 M-35 0 Q-22 -11 -17 -11 M-38 4 Q-21 -5 -18 -4',k,1.1)
  })
  return
 }

 if(i===8){
  // Mineral blue, gold veins and layers of green peaks. A curved boat hull on waterwheels.
  const k='#122f31',deep='#133e61',blue='#13698b',aqua='#40aeac',green='#639967',sand='#ccab66',ivory='#fce8a0',red='#a53720'
  const rock=(a,b)=>grad(0,a,0,b,deep,blue,aqua,green,sand)
  if(cyc){
   for(let z of [-1,1])wheel(z*114,z<0?48:83,d=>{
    dot(0,0,d-6,'#00746ba8',k,12);dot(0,0,d-6,null,ivory,6);dot(0,0,d-6,null,deep,3)
    for(let j=0;j<12;j++)at(0,0,T*j/12,1,()=>{
     poly([-4,-9,-d*.24,-d*.82,-5,-d+7,4,-d*.83,4,-8],j%2?blue:aqua,k,2)
     line([0,-9,-3,-d+9],ivory,2)
     rect(-10,-d,20,6,sand,k,1)
    })
    dot(0,0,d*.29,null,k,5);dot(0,0,d*.29,null,ivory,3)
    dot(0,0,12,red,k,2)
   })
   cable('M-114 -48 L-52 -173 L0 -79 L-114 -48 M0 -79 Q48 -91 85 -175 L96 -205 M85 -175 L114 -83',sand,k,10)
   path('M-193 -163 Q-98 -122 10 -150 Q66 -208 115 -174 Q39 -170 38 -127 Q5 -93 -119 -109 Q-175 -114 -193 -163Z',rock(-166,-101),k,3)
   stroke('M-181 -147 Q-81 -100 21 -145 Q50 -176 89 -178 M-175 -134 Q-83 -98 15 -129',ivory,2.1)
   for(let j=0;j<5;j++)dot(-106+j*29,-128+4*S(j),4,deep,k,1)
   path('M-95 -192 L-32 -179 L-5 -193 L-13 -170 L-69 -166Z',red,k,2)
   cable('M74 -206 Q96 -198 118 -218',red,k,5)
   dot(96,-216,8,ivory,k,1.8)
   return
  }
  path('M-45 -279 L10 -265 Q59 -254 105 -211 L91 -198 L49 -212 L52 -206 L16 -216Z',rock(-269,-210),k,3)
  stroke('M-6 -257 Q36 -236 93 -212 M3 -243 L63 -217',ivory,2.4)
  path('M'+(X+6)+' '+(Y-19)+' C'+(X-74)+' '+(Y-26)+' -63 -281 -110 -282 L-193 -277 L-148 -231 Q-27 -141 32 -219 C48 -251 -37 -299 '+(X+11)+' '+(Y+10),grad(-58,-350,-17,-189,ivory,'#faf0c0',ivory,green,aqua),k,2.7)
  for(let j=0;j<4;j++)stroke('M'+(X-17-j*3)+' '+(Y+14)+' Q'+(-35-10*j)+' -282 '+(-91-j*5)+' -253',j%2?ivory:blue,1.9)
  path('M-79 -292 Q-52 -278 -4 -286 L13 -266 Q-48 -259 -83 -273Z',red,k,2.1)
  stroke('M-73 -287 Q-27 -272 0 -280',ivory,2)
  wing(()=>{
   for(let j=0;j<5;j++){
    let x=-220+j*14,y=7+j*12
    path('M-28 -16 Q-119 11 '+x+' '+y+' Q-111 '+(y+24)+' -29 22Z',j%2?green:deep,k,2.35)
    stroke('M-30 18 L'+(x+8)+' '+(y+2),ivory,1.56)
   }
   // Long pointed primaries overlap like the ridges of the handscroll.
   for(let j=0;j<5;j++)at(-4-j*16,14-j*6,.16-.12*j,1,()=>{
    let len=-166+j*16,d=-10-j*14
    path('M13 -16 C-49 -43 -95 12 '+len+' '+d+' Q-72 58 -9 23 Q17 19 13 -16',grad(0,-28,0,31,deep,blue,aqua,green,sand),k,2.2)
    stroke('M5 4 Q-46 17 '+(len+4)+' '+(d+6),ivory,2)
    for(let n=1;n<=6;n++)stroke('M'+(-n*11)+' 8 q-17 -2 -27 -12',n%2?aqua:ivory,1.1)
   })
   for(let j=0;j<5;j++)at(-35,0,-.6+j*.33,1,()=>path('M21 -2 C-29 -24 -46 6 -81 0 Q-24 32 21 4Z',rock(-12,17),ivory,1.3))
  })
  head(()=>{
   for(let n=3;n>=0;n--){
    let d=-123-19*n,y=-54+23*n+7*S(u*5+n)
    path('M6 -18 Q-42 '+(-55+10*n)+' '+d+' '+y+' Q-52 '+(-30+n*8)+' -7 -5Z',n%2?deep:aqua,k,1.6)
    stroke('M-7 -18 Q-47 '+(-42+10*n)+' '+(d+14)+' '+y,ivory,1.7)
   }
   path('M-57 20 Q-18 -61 27 -10 L18 8 L-7 19 L-37 43Z',rock(-37,32),k,2.1)
   if(r.caught)tailFin(r,red,ivory,k)
   mouth(()=>{
    path('M-12 1 Q18 '+(h+26)+' 103 '+(h-3)+' Q147 47 216 11 Q36 0 -12 1',grad(0,0,0,h,red,sand,ivory,'#d37f3b'),k,2.5)
    stroke('M-6 4 Q37 '+(h+36)+' 194 19',ivory,3.4)
   })
   ridge(()=>{path('M-11 -9 Q168 -7 214 1 L218 19 L208 11 L-5 5Z',ivory,k,2.6);line([2,-2,204,6],red,2.9)})
   path('M-24 -8 Q-2 -22 19 -10 Q5 -2 -7 13Z',ivory,k,1.5)
   eye(k,red,ivory,6.1)
  })
  return
 }
 if(i===9){
  // Southern Song. Densest carbon at the plumage and hollow brush rings, thin diluted neck.
  const k='#151e1d',p='#f4ead5',grey='#55635d'
  function wash(s,x,y,a,b){
   path(s,grad(x,y,a,b,k,'#27322f','#697674','#b1b5a6a8'),k+'c3',1.32)
  }
  if(cyc){
   for(let z of [-1,1])wheel(z*114,z===1?78:56,d=>{
    for(let n=0;n<8;n++)at(0,0,n*T/8,1,()=>{
     path('M0 -5 Q-3 -41 -1 '+(-d+5)+' L4 '+(-d+4)+'Z',k)
    })
    const edge=[],core=[],fine=[]
    for(let j=0;j<=100;j++){
     let w=j*T/100,v=d-4.4+3*S(w*2.0)+.65*S(j*12)
     edge.push((d-.71*C(j*23))*C(w),(d-.81*S(j*19))*S(w))
     core.unshift((v-4)*C(w),(v-4)*S(w))
     fine.push((v-7.7)*C(w),(v-8)*S(w))
    }
    poly([...edge,...core],grad(0,-d,d*.5,d,k,grey,k,'#74827a'))
    line(fine,k+'ae',1.45)
    for(let n=1;n<11;n++){
     const ang=n*.119,d1=d-.73+4*S(31*n)
     o(d1*C(ang),d1*S(ang),3.3,.84,k+'a4',null,0,ang+1.58)
    }
    dot(0,0,10,k);dot(.6,1,5,p);dot(0,0,3,k)
   })
   wash('M-115 -53 Q-63 -126 -51 -182 L-43 -179 Q-6 -79 -2 -89 Q60 -139 85 -178 L94 -177 L116 -75 L111 -76 L85 -163 Q58 -111 0 -73 L-43 -170 L-110 -48Z',-78,-178,87,-51)
   path('M-121 -54 L2 -85 L4 -76 L-111 -52Z',k)
   stroke('M-49 -177 Q33 -126 87 -177 L101 -206',k,4.5)
   path('M-83 -189 Q-61 -178 -21 -186 Q-39 -166 -76 -173Z M75 -212 Q100 -197 120 -218 Q117 -202 91 -201Z',k)
   for(let j=0;j<6;j++)line([-61+5*j,-165,-62+5*j,-157],p,1.23)
   // Reed creel hanging from the back carrier, echoes the fisherman's basket.
   stroke('M-46 -176 L-178 -156 L-111 -57',k,4)
   path('M-166 -158 L-162 -199 Q-134 -211 -116 -195 L-114 -164Z',grad(-166,-169,-115,-177,k,'#a88c61','#7a6650',k),k,1.77)
   for(let j=0;j<5;j++)stroke('M-162 '+(-195+j*7)+' q24 3 45 0',k,1.6)
   for(let j=0;j<6;j++)line([-158+j*7,-199,-157+j*7,-163],p+'a4',1.22)
   return
  }
  wash('M-23 -267 C34 -270 53 -211 116 -210 Q57 -189 18 -223 L48 -205 L3 -215Z',72,-193,-18,-264)
  path('M'+X+' '+(Y-20)+' C'+(X-53)+' '+(Y-14)+' -84 -326 -80 -288 Q-133 -258 -215 -245 Q-80 -164 -14 '+(-188+bob)+' C61 -223 -42 -302 '+(X+11)+' '+(Y+16),grad(-86,-274,25,-218,'#66716b','#dcd8c5',p,'#9b9a8f'),k+'b8',1.64)
  path('M'+(X-10)+' '+(Y-12)+' C'+(X-53)+' '+(Y-9)+' -88 -313 -75 -277 Q-56 -282 -40 -255 Q-60 -308 '+(X-10)+' '+(Y+9),grad(-81,-287,-37,-356,'#192422','#394242ad','#f9edda'))
  for(let j=0;j<8;j++)stroke('M'+(X-15-j*2)+' '+(Y+1+j)+' Q'+(-40-j*6)+' -322 '+(-49-j*3)+' -287',k+'80',.78+1.3*S(j*12)**2)
  wing(()=>{
   // Broad separate feather strokes with dry split tips.
   for(let j=0;j<10;j++){
    let x=-195+5*j+16*S(23*j),y=-67+j*12+6*C(j*24)
    wash('M-9 -7 Q-103 -1 '+x+' '+y+' Q-113 '+(y+38)+' -3 24Z',-116,y,9,19)
    for(let n=0;n<3;n++)stroke('M-34 12 Q-103 13 '+(x-16+n*4)+' '+(y+2*n),n?k+'a1':p+'91',n===1?2.37:.88)
   }
   path('M15 -23 Q-56 -54 -110 -19 Q-81 0 -112 14 Q-86 11 -74 19 Q-55 38 -12 38 Q27 19 15 -23',grad(-78,18,4,-17,k,'#343c38','#b6baa7ab','#e3dac680'))
   for(let j=0;j<17;j++){
    let n=j%7,x=-9-n*12,y=-15+20*F(j/7)+6*C(j*6.5)
    o(x,y,13+6*S(j*8),4+1.4*C(j),j%5?p+'41':k+'a6',null,0,-.42+j*.03)
   }
   for(let j=0;j<15;j++)dot(-176+29*C(j*6.71),-28+33*S(j*22),.72+1.34*C(j*34)**2,k+'bd')
  })
  head(()=>{
   path('M-53 17 Q-23 -39 12 -20 L23 -1 L-2 18 Q-19 21 -43 46',grad(-13,-26,-6,32,k,'#566460',p,'#e7e0cb'))
   for(let j=0;j<5;j++)stroke('M14 -9 Q-14 '+(-34-j*4)+' '+(-72-j*8)+' '+(29-j*10+5*S(5*u+j*.33)),j%2?k+'7e':k,j===2?3.3:.96)
   if(r.caught)tailFin(r,k,p,k)
   mouth(()=>{
    path('M-20 -2 C23 '+(h+28)+' 72 '+(h+7)+' 216 11 L-20 -2',grad(25,8,36,h,'#324341','#8a8876','#d3c8a1','#74807a'),k+'c4',1.4)
    for(let n=0;n<6;n++)stroke('M'+(n*12)+' 9 Q'+(52+n*4)+' '+(h+11-n*7)+' '+(180+n*4)+' 17',k+'96',.97)
   })
   ridge(()=>{path('M-10 -4 Q53 -9 210 1 Q224 3 218 19 L210 9 L-7 4Z',grad(-7,0,213,-1,k,grey,p,k),k,1.42);stroke('M32 -2 L188 4',p,1.7)})
   eye(k,p,'#a18857',4.97,.12)
  })
 }
}
