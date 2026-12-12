// Mineral figures, painted in the same register as each wall.
function rockCast(){
 const museum=i===28
 if(i===0||museum){
  const red='#89301c',dark='#682516',umber='#a04223',ocher='#b67030',wash='#f5be7a'
  const trade=museum?pulse(3.35,7.56,t,1.38):0, salute=museum?pulse(7.7,11.38,t,.53):0
  const step=museum?pulse(3.2,4.9,t,.23)+pulse(6.13,7.74,t,.19):0
  const lift=step*S(10.3*t),breath=2*S(3*t)
  const paintStroke=museum?0:pulse(.34,4.43,t,.43),nib=museum?null:caveNib()
  const wx=museum?-119-58*trade:nib.wx
  const wy=museum?-192-42*trade:nib.wy
  let tx=4*S(2*t)-18*trade-6*paintStroke+7*salute,ty=breath+11*trade-3*A(lift)
  const c=grad(-58,-315,32,-128,'#732214',red,umber,'#742618')
  const stain=(x,y,j,w=1)=>o(x,y,w*(.54+1.25*A(S(68*j))),w*(.58+.6*A(S(17*j))),j%3?'#efac735c':'#4c1a1551')
  function arm(x,y,u,v,X,Y,thick){
   let a=Math.atan2(v-y,u-x),b=Math.atan2(Y-v,X-u)
   let w=7*thick,z=5.3*thick
   poly([x-w*S(a),y+w*C(a),u-z*S(a),v+z*C(a),u+z*S(a),v-z*C(a),x+w*S(a),y-w*C(a)],red)
   line([u,v,X,Y],red,2*z)
   dot(x,y,w,red);dot(u,v,z,red);dot(X,Y,z*1.21,red)
   for(let j=0;j<20;j++){let f=(j%10)*.1
    stain(mix(j<10?x:u,j<10?u:X,f)+2*S(j*7),mix(j<10?y:v,j<10?v:Y,f)+3*C(j*2),j)}
  }
  // The walking feet meet the lower edge of the exhibit.
  for(let z of [-1,1]){
   let kx=z*(8+17*lift)-4,ky=-81+10*lift,fx=12*z+z*28*lift-7*trade,fy=-4-12*Math.max(0,z*lift)
   poly([z*9-12,-165,kx-7,ky,fx-4,fy-2,fx-4,fy+3,fx+14,fy+3,fx+16,fy-1,fx+6,fy-5,kx+9,ky-10,z*9+11,-165],z===1?red:dark)
   for(let q=0;q<26;q++)stain(mix(kx,fx,q/26)+2*S(25*q),mix(ky,fy,q/26),q)
  }
  let backX=78-5*S(2*t)+64*salute,backY=-176-12*S(2.1*t)-127*salute+11*salute*S(t*10.47)
  let penX=backX+salute*(31+6*C(10.47*t)),penY=backY-31*salute
  const lean=.016*S(4*t)-.075*trade+.045*salute
  arm(tx+26*C(lean)+268*S(lean),ty-268*C(lean)+26*S(lean),tx+43+39*salute,-217-26*salute,backX,backY,.93)
  if(salute>.001)alpha(salute,()=>{line([backX-7,backY+10,penX,penY],dark,4);o(penX,penY,3,7,red,null,0,.76)})
  at(tx,ty,lean,1,()=>{
   path('M-10 -317 L-11 -293 Q-42 -291 -39 -271 Q-31 -247 -23 -231 L-17 -183 L20 -184 L17 -212 Q27 -246 39 -268 Q37 -291 10 -295 L11 -317 Z',c)
   for(let j=0;j<140;j++){let q=j/140;stain((18+13*(1-q))*S(j*45)*C(j*7),-285+q*93,j)}
   path('M-29 -286 Q-4 -254 27 -286',null,'#fbc6774e',2)
   for(let j=0;j<8;j++)dot((j-3.5)*6,-280+13*S(j*P/7),1.8,'#ffcd8b95')
   at(-3,-313,-.075+.12*trade-.08*salute+.05*S(t*2.8),1,()=>{
    path('M-10 -14 Q-37 -43 -23 -80 Q-23 -51 -6 -22Z',dark)
    path('M-12 -14 Q-26 -46 -24 -71',null,red,2.6)
    path('M-26 -4 Q-29 -26 -6 -30 Q20 -34 23 -12 Q29 14 9 21 Q-12 24 -22 12 L-29 7Z',c)
    for(let j=0;j<36;j++)stain(20*C(j*31)*C(66*j),-6+19*S(55*j),j)
    const lid=1-.89*pulse(1.71,1.97,mod(t,3.16),.086)
    for(let k of [-1,1]){
     let xx=k*7-5-3*trade+9*salute
     o(xx,-7,3.5,lid*4.4,'#f4b477')
     dot(xx-1,-7,1.3,umber)
    }
    path('M-8 6 Q-2 12 6 6',null,'#ef995a89',1.8)
   })
  })
  at(tx+106*S(lean),ty*.47,0,1,()=>{
   path('M-21 -192 Q-33 -168 -39 -130 Q-9 -123 37 -131 Q30 -177 18 -192Z',grad(-26,-190,18,-148,'#9c5122','#ba7131','#a04e25'))
   path('M-20 -192 L17 -192 M-37 -133 Q-9 -127 34 -134',null,dark+'89',3)
   for(let j=0;j<9;j++)line([(j-4)*4.4,-188,(j-4)*8,-134],'#e4a36567',1.55)
   for(let j=0;j<41;j++)stain(25*S(23*j),-155+20*C(13*j),j)
  })
  arm(tx-26*C(lean)+268*S(lean),ty-268*C(lean)-26*S(lean),museum?-73-27*trade:.52*wx-17,museum?-205+8*trade:wy*.47-93,wx,wy,1)
  if(!museum){
   const xt=nib.bx,yt=nib.by,dx=xt-wx,dy=yt-wy
   line([wx-.19*dx,wy-.19*dy,xt,yt],dark,4.7)
   line([wx-.14*dx,wy-.14*dy,xt-.08*dx,yt-.08*dy],wash,1.25)
   line([xt,yt,xt-.14*dx,yt-.14*dy],red,5.3)
   dot(wx,wy,6.9,red)
   o(backX,backY+5,17,9,dark,red,2)
   o(backX,backY+3,12,5,wash)
   o(backX,backY+2,10,4,red)
  }
  return [wx,wy]
 }
 if(i!==1)return [0,0]
 const k='#211a22',ivory='#efe1be',clay='#b44131',milk='#fff4d6',dark='#302931',gold='#cfa257'
 const nacre=(x,y,w,h)=>grad(x,y,x+w,y+h,'#e6d3b8','#fff4d8','#e6ddc7','#c8af89','#eddfbd')
 const inc=(d,w=1.25,col=k)=>path(d,null,col,w)
 const band=(p,c,w)=>{line(p,k,w+2.5);line(p,c,w)}
 const panel=(d,c=ivory,w=1.72)=>path(d,c,k,w)
 const smash=e(4.07,4.36,t),drop=e(4.11,4.75,t),turn=pulse(2.43,7.09,t,.62)
 const step=t*8.8
 function donkey(j){
  let a=step+j*2.3
  at(133+27*j,-5-3*j-5*A(S(a)),0,1,()=>{
   let c=j===0?nacre(-87,-173,161,96):['','#dfd1b0','#cdba9b','#bbab93'][j]
   for(let z of [-1,1])for(let m of [-1,1]){
    let q=a+(z+m)*1.54,p=70*z+10*m
    let X=p+28*C(q)-7*z,Y=6-22*Math.max(0,S(q)),u=p+14*C(q)+9*z,v=-47-14*Math.max(0,S(q))
    poly([p-8,-95,u-5,v,X-3,Y-9,X-4,Y,X+9,Y,X+4,Y-9,u+5,v,p+9,-95],m<0?'#ccbea9':c,k,1.3)
    poly([X-4,Y,X+9,Y,X+6,Y-9,X-3,Y-8],dark)
   }
   path('M-76 -119 Q-108 -109 -93 -67 Q-88 -40 -104 -24 Q-85 -23 -87 -63 Q-98 -100 -74 -108Z',c,k,1.6)
   panel('M-83 -89 Q-87 -128 -47 -130 L43 -141 L75 -211 L75 -223 L100 -200 L135 -161 Q139 -149 126 -149 L92 -162 L79 -106 Q76 -83 53 -75 Q36 -70 -4 -67 Q-75 -64 -83 -89Z',c)
   inc('M-84 -91 L-68 -102 M-67 -80 Q-12 -65 54 -82 M-34 -91 L42 -97 M63 -107 L81 -158',1.1)
   path('M43 -141 L75 -211',null,dark,4)
   for(let z=0;z<12;z++)line([43+z*2.5,-141-z*5.6,36+z*2.83,-147-z*5.6],k,1.45)
   at(79,-203,.11*S(a),1,()=>{
    panel('M0 2 Q-16 -15 -13 -42 Q1 -37 4 -9 L6 2Z',c)
    inc('M-7 -33 Q-5 -12 0 -5',1.15)
   })
   o(96,-190,4.7,3.6,k);dot(95,-191,1.35,milk)
   dot(129,-158,1.88,k);inc('M122 -155 L134 -153')
   band([86,-208,76,-169,107,-155],clay,4.5)
   band([123,-173,107,-155,49,-138],clay,4)
   band([49,-138,75,-93],clay,4)
   dot(82,-185,3.5,ivory,k,1.25)
   line([-31,-133,-26,-92],dark,1.1)
  })
 }
 for(let j=3;j>=0;j--)donkey(j)
 function shellHead(x,y,z,helmet,look){
  at(x,y,z,look,()=>{
   panel('M-24 -3 Q-28 -27 -5 -31 Q17 -34 24 -15 Q32 8 15 20 L11 25 L-9 24 L-17 14 L-23 13 L-23 6 L-31 4Z',nacre(-15,-27,26,44),1.5)
   inc('M-22 -8 Q-15 -14 -5 -9 M-22 -4 Q-15 -10 -7 -4 Q-14 3 -22 -4 M-23 9 L-16 9 M3 2 Q8 -7 13 -1 Q14 7 6 9 Q2 8 3 2 M6 5 L10 0',1.35)
   dot(-16,-4,3,k);dot(-17,-5,1,milk)
   if(helmet){
    panel('M-29 -13 Q-18 -46 13 -33 Q37 -27 27 4 L18 8 L10 -11 L-10 -16Z',ivory)
    inc('M-16 -27 Q3 -30 9 -12 M-7 -33 Q17 -34 22 -1 M-25 -19 Q-9 -21 -5 -16')
   }
  },1)
 }
 function wheel(x,y,crack){
  let n=crack?4:10
  at(x,y,crack?-.61:step*.55,1,()=>{
   let c=nacre(-28,-23,46,59)
   dot(0,0,48,c,k,2)
   dot(0,0,43,null,k,.8)
   ring(0,0,45,24,k,.11,1.55)
   if(!crack){
    for(let j of [-2,-1,0,1,2]){
     let h=j*15,u=Q(43**2-h*h)
     line([-u,h,u,h],k,1.13)
    }
   }else{
    for(let j=0;j<n;j++)at(0,0,j*T/n,1,()=>{
      const acc=e(2.18+j*.47,2.44+j*.47,t)
      if(acc>0)at(0,0,0,acc,()=>{
       panel('M15 7 L40 7 Q36 37 7 40 L7 15Z','#152a62',1.7)
       inc('M13 15 L20 23 L25 22 L27 34 M22 9 L27 13 L37 11',1,'#090d22')
      })
      alpha(e(3.28+.15*j,3.56+.15*j,t),()=>inc('M2 -5 L20 1 L27 -4 L35 -2 L44 -5',2))
    })
   }
   dot(0,0,12,ivory,k,1.8);dot(0,0,7,dark);dot(-1,-3,2.6,gold)
  })
 }

 const bounce=S(12*t)*2
 const tilt=-.253*drop-.031*S(17*t)*pulse(4.17,5.53,t,.5)
 let hammer=0,impact=0
 for(let n=0;n<5;n++){
  let z=t-(2.21+n*.47)
  hammer+=pulse(-.39,0,z,.142)
  impact+=pulse(-.042,.19,z,.035)
 }
 const bridge=drop*-.13+.025*S(step),px=-24+65*C(bridge)+85*S(bridge),py=-101+65*S(bridge)-85*C(bridge)
 let hitch=-34+px*C(tilt)-py*S(tilt),hY=-51+bounce+px*S(tilt)+py*C(tilt)
 for(let a=0;a<4;a++)band([hitch,hY+5,65+26*a,-145-3*a,198+27*a,-151-3*a],clay,1.45)
 at(-34,-51+bounce,tilt,1,()=>at(34,51,0,1,()=>{
  band([2,-104,72,-135+25*drop,152,-146+51*drop],ivory,9)
  band([0,-108,72,-139+25*drop,152,-150+51*drop],clay,2.4)
  at(-58,-152,.025*S(step)-.13*drop,1,()=>{
   panel('M-30 27 L-25 -109 Q-21 -132 -2 -136 Q15 -140 22 -128 L36 19Z',nacre(-12,-138,55,126))
   for(let j=0;j<8;j++)for(let m=0;m<3;m++){
    let x=-17+m*16+4*(j%2),y=-104+j*14
    dot(x,y,3.2,ivory,k,1.1);dot(x,y,.8,k)
   }
   at(-5,-142,-.12+.18*S(5*t)-.25*drop,1,()=>{shellHead(0,0,0,true,turn>.5?1:-1)})
   band([1,-122,21,-76,68,-85],ivory,13)
   band([65,-85,90,-69,148,-115],ivory,10)
   band([34,-40,145,-123],ivory,3.5)
   poly([134,-120,164,-137,145,-112],gold,k,1.2)
   for(let y=0;y<3;y++)line([50+y*5,-72,57+y*5,-168],k,3)
   band([47,-48,49,-126,73,-120,67,-43],clay,5)
  })
  let d='M-175 -31 L-168 -125 Q-127 -121 -90 -127 Q-77 -130 -69 -153 L-35 -291 L-15 -291 L11 -36Z'
  panel(d,nacre(-124,-241,177,220),2)
  g.save();g.clip(new Path2D(d))
  for(let m=0;m<30;m++){
   let x=-195+13*m
   line([x,-308,x+91,-8],'#3a160c93',.83)
   let y=-306+m*12
   line([-180,y,10,y-49],'#3a160c93',.83)
  }
  g.restore()
  inc('M-168 -123 Q-102 -116 -85 -128 Q-73 -136 -70 -156 L-35 -287 L-17 -288',6,clay)
  inc('M-159 -112 Q-82 -105 -73 -127 L-26 -282',1.6,k)
  // The second Sumerian works through the solid wheel in rhythm.
  at(-118,-148,.21*drop+.035*C(6*t),1,()=>{
   panel('M29 23 L19 -18 L-38 -32 L-40 -3 L-19 21Z',nacre(-30,-31,18,65))
   at(-43,-26,-.38-.23*turn-.19*hammer,1,()=>shellHead(0,0,0,false,1))
   band([-22,-17,-64,-3+hammer*14,-88,-21+hammer*14],ivory,12)
  })
  if(smash<1)alpha(1-smash,()=>wheel(-136,-51,true))
  wheel(-34,-51,false)
  const h=-94-63*hammer+9*impact,l=-152-25*hammer
  band([-135,-163,-159,-128-13*hammer,l,h],ivory,12)
  band([l-5,h-12,l+14,h+19],gold,4.5)
  at(l+14,h+19,-.49,1,()=>panel('M-16 -5 L15 -8 L15 7 L-16 6Z',gold))
  dot(l,h,7,ivory,k,1.2)
  if(impact>0){star(-139,-71,19*impact,milk,7,t,null,1,.24);for(let n=0;n<6;n++)dot(-139+29*C(n)*impact,-71+23*S(n)*impact,2*impact,gold)}
 }))
 if(t>4.08){
  for(let j=0;j<34;j++){
   let u=cl((t-4.08-.01*(j%6))/.82),a=j*2.39,d=23+20*S(j*13)
   let x=-136+d*C(a)+u*(77*S(17*j)+15),y=Math.min(-6+3*S(j*65),-51+d*S(a)-116*u*(1-u)+63*u*u)
   at(x,y,a+7*u,.53+.37*C(j),()=>poly([-12,-7,13,-6,8,8,-11,13],j%4?ivory:gold,k,1.4))
  }
 }
 return [0,0]
}
