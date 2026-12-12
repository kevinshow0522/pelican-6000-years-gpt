// Broken edges are registered to the paper. The same lobes spread from a
// wet point over time, so the wash never boils from random frame changes.
function inkPool(x,y,w,h,c,key,amount,angle=0,age=1){
 if(age<=0||amount<=0)return
 const keep=seed
 seed=key*57313+142
 const ph=r(0,T),u=1-(1-cl(age))**3
 alpha(amount,()=>at(x,y,angle,w*(.24+.76*u),()=>{
  for(let j=0;j<5;j++){
   const a=[],q=(1+.025*j),z=r(-.08,.08),f=r(-.06,.06)
   for(let k=0;k<96;k++){
    const p=k*T/96
    let d=q*(.864+.093*S(3*p+ph)+.07*S(p*7-ph)+.047*C(p*11+ph-u*.66)+.032*S(23*p+ph)+r(-.045,.045))
    a.push(z+C(p)*d,f+S(p)*d)
   }
   poly(a,rad(0,0,1.08,c+'64',c+'48',c+'26',c+'20',c+'02'),c+'0c',.009)
  }
  for(let j=0;j<33;j++){
   const p=r(0,T),d=r(.75,1.07),a=C(p)*d,b=S(p)*d
   o(a,b,r(.014,.19),r(.008,.067),c+'13',null,0,p)
  }
 },h*(.19+.81*u)))
 seed=keep
}
// Wet-on-wet mountain slopes, then dry strokes, needles and exposed paper.
function winterBanks(fb){
 const before=seed
 seed=79350
 for(let layer=0;layer<4;layer++){
  const off=255+32*layer, strength=[.25,.21,.33,.48][layer]
  const ridge=x=>off-(60-8*layer+128*fb(x*.0035,layer+13)+37*fb(x*.018,layer+13)+5*fb(x*.12,layer+13))*(.14+.72*e(942,1570,x)+.5*e(1000,430,x))
  let a=[]
  for(let j=0;j<=1610;j+=2)a.push(j,ridge(j))
  alpha(strength,()=>{
   poly([...a,1610,off+56,0,off+56],grad(0,off-140,0,off+10,'#303e40','#394446aa','#5a5f5e42','#efe3c300'))
   for(let n=0;n<270;n++){
    let x=r(370,1610),y=ridge(x)
    for(let j=0;j<4;j++){
     let u=x+r(-7,8),b=y+r(-1,4)
     line([u,b,u+r(-6,5),b+r(5,19),u+r(-14,4),b+r(19,54)],'#1c221f1d',r(.4,3.4))
    }
   }
  })
  for(let j=0;j<12;j++)inkPool(r(326,1540),off+5,r(150,332),r(8,35),'#fff4dc',j+layer*4,.21)
 }
 for(let j=0;j<18;j++){
  let x=r(500,1630),y=r(357,374),w=r(21,115)
  inkPool(x,y,w,r(3,16),'#41443e',j+5,.19)
  for(let k=0;k<14;k++)o(x+r(-w,w),y+r(3,54),r(3,40),r(.2,.9),'#3534261d')
 }
 const cliff=(y)=>435-154*e(203,490,y)+37*S(.014*y)+47*fb(y*.018,77)+10*fb(y*.12,23)
 let pts=[-1,-3]
 for(let y=-3;y<559;y++)pts.push(cliff(y)-151*e(410,554,y),y)
 pts.push(0,559)
 poly(pts,grad(195,0,350,550,'#493f35','#766b5a','#bbaa8d','#eddeba00'))
 g.save();g.clip()
 for(let j=0;j<190;j++){
  let x=r(-10,493),y=r(-154,439)
  const col=pick(['#fbebd444','#2b2b2466','#44393272','#e0cfab55'])
  const w=r(6,45),L=r(20,164)
  inkPool(x,y,w,L,col.slice(0,7),j,.17,r(-.3,.9))
  for(let a=0;a<r(3,9);a++){
   const u=x+r(-6,14),v=y+r(-9,36),dx=23*fb(u*.013,v*.012),end=dx-58*e(138,376,v)
   const b=L*r(.4,1.3)
   poly([u,v,u+dx+4,v+b*.39,u+end,v+b,u+dx-r(1,8),v+b*.39],col)
  }
 }
 g.restore()
 for(let j=0;j<177;j++){
  let v=r(-33,397),u=cliff(v)+r(-27,6)
  o(u,v,r(1,6),r(.8,3.5),pick(['#201e1a7e','#52443289','#f4e3c355']),null,0,r(-.66,.68))
 }
 // A wind-bent pine reaching into the open space above the angler.
 at(337,290,-.11,1,()=>{
  path('M-48 26 Q-2 -1 30 2 L61 -8 Q100 -2 129 -28 L187 -49 L231 -44 L278 -59 L229 -40 L184 -42 L133 -20 L83 -3 L64 1 L16 12 L-18 9Z','#29251f')
  path('M-27 17 L26 5 63 -5 78 -4 126 -24 183 -44 224 -42',null,'#efddb4a9',1.67)
  path('M44 -2L77 -56 94 -70 128 -127 123 -109 98 -65 80 -51 57 -2 M95 -8L135 6 191 7 230 25 181 12 129 10 82 -6 M146 -33L153 -60 220 -93 161 -56 156 -33','#332e25')
  for(let [X,Y] of [[74,-53],[117,-120],[168,-65],[210,-86],[183,-46],[274,-57],[131,7],[224,21]]){
   for(let l=0;l<6;l++){
    const x=X+r(-27,35),y=Y+r(-14,6),sz=r(12,25)
    line([X,Y+8,x,y], '#302820bd',r(.8,2.4))
    inkPool(x,y-3,sz,sz*.33,'#212924',31+l,.87,-.08)
    for(let z=0;z<53;z++){
     const a=r(-3.25,.07),d=r(.5,1.06)*sz,u=x+r(-5,6),v=y+r(0,4)
     poly([u,v,u+d*C(a),v+d*.59*S(a),u+r(1,2.1),v+1.1],pick(['#3931239f','#141815b3','#1e242085']))
    }
    for(let z=0;z<11;z++)o(x+r(-sz*.58,sz*.6),y-sz*.44+r(-4,1),r(1,5),r(.5,2),'#fff3dd8a')
   }
  }
 })
 seed=before
}
function blueIsles(){
 let before=seed
 seed=153
 for(let n=0;n<33;n++){
  const X=r(-45,1660),Y=n<17?r(501,524):r(628,737),W=r(40,208)
  for(let j=0;j<24;j++){
   let x=X+r(-W,W),y=Y+r(-14,27),w=r(6,41)
   poly([x-w,y+2,x-.12*w,y-r(.8,2.3),x+w,y,x,y+1.5],pick(['#ffe6a682','#17504b7f','#49847768']))
  }
 }
 for(let [x,y,w,h] of [[429,701,236,65],[543,699,194,49],[911,536,110,22],[1063,540,111,25],[1291,698,215,59],[1512,675,135,59],[27,694,204,66]]){
  inkPool(x,y,w*1.25,h*.29,'#10394a',F(x),.84)
  let a=[]
  for(let n=-1;n<=1.001;n+=.009)a.push(x+w*n,y-h*(1-n*n)*(.71+.13*S(7*n)+.17*C(14*n)+r(-.05,.05)))
  poly(a,grad(x,y-h,x,y,'#155274','#27695f','#84a46d','#b79951'),'#124953',1.1)
  for(let j=0;j<82;j++){
   const n=r(-.88,.88)
   o(x+w*n,y-r(.11,.62)*h*(1-n*n),r(1,6),r(1,3),pick(['#1545449e','#b1c44e84','#ddbe79af','#186b788a']),null,0,-.4)
  }
  for(let j=0;j<30;j++)line([x+r(-w,w),y+r(1,8),x+r(-w,w),y+r(1,8)],'#ffe59b63',.75)
 }
 seed=before
}
// A short stroke of pressure blooms first, then droplets catch up and
// leave increasingly transparent marks as water wicks through the sheet.
function wetStrike(x,y,w,h,col,t0,life,dir,id,strength=1){
 const age=(t-t0)/life
 if(age<0||age>=1)return
 const k=seed
 seed=id
 alpha(strength*e(0,.068,age)*e(1,.55,age),()=>at(x,y,dir,1,()=>{
  inkPool(0,0,w,h,col,id,.47,0,1.27*age)
  inkPool(-.09*w,.05*h,w*.68,h*.77,col,id+7,.42*e(.8,.17,age),-.13,age*2.11)
  for(let j=0;j<44;j++){
   let p=r(0,T),L=r(.22,1.82),d=r(.67,1.87),u=cl(age*d*1.44),a=1-(1-u)**3
   let xx=w*L*C(p)*a,yy=h*L*S(p)*a,stroke=r(.34,1.39)
   let z=(j%7==0?4.9:2.18)*stroke
   if(j%7===0)poly([xx*.28,yy*.28,xx*.72,yy*.79-z*.5,xx,yy,xx*.7,yy*.78+z*.37],col+'55')
   o(xx,yy,z*(1.12-.33*u),z*(1.63-u),j%4?col+'b5':col+'67',null,0,p+1.52)
  }
 }))
 seed=k
}
function waterCast(x,y,age,sz,col){
 if(age<=0||age>1.65)return
 const old=seed
 seed=829
 alpha(e(0,.105,age)*e(1.65,.49,age),()=>at(x,y,0,sz,()=>{
  for(let j=0;j<3;j++){
   let u=cl((age-j*.13)/1.22)
   if(!u)continue
   alpha(.8*(1-u),()=>at(0,j*3,0,1,()=>{
    const w=25+147*u
    path('M-'+w+' 0 Q '+(-w*.35)+' '+(-21*u)+' '+w+' 0 Q '+(w*.39)+' '+(22*u)+' '+(-w*.93)+' 4 Q '+(w*.37)+' '+(28*u)+' '+w+' 0 Q '+(-w*.27)+' '+(-36*u)+' -'+w+' 0',col)
   }))
  }
  for(let j=0;j<75;j++){
   let u=cl((age-r(0,.12))/r(.52,1.32)),d=r(-1,1),p=r(19,119),a=r(.35,1.75)
   if(!u||u===1)continue
   const xx=d*166*u,yy=-4*p*u*(1-u)
   alpha(.22+.65*S(P*u),()=>{
    if(j%8===0&&u<.57)poly([0,0,xx*.42-a*3,yy*.65,xx,yy,xx*.44+a*2,yy*.57],col+'98')
    o(xx,yy,a,a*(3.75-2*u),col,null,0,Math.atan2(4*p*(2*u-1),166*d)+1.57)
   })
  }
 }))
 seed=old
}
function paintWeather(x,y,s,cx,cy,cs,pan,front){
 const old=seed,red='#a12b17',dark='#242826'
 seed=903
 const u=pulse(1.26,8.29,t,.63)
 if(!front){
  if(i===7)wetStrike(830-pan,190,32,24,red,3.57,1.42,-.17,231,.87)
  if(i===8){
   for(let j=0;j<6;j++){
    const X=mod(233*j-pan-23*t,1280)
    for(let xx of [X-1280,X,X+1280])if(xx>-260&&xx<1540)inkPool(xx,283+31*S(31*j)+12*S(t*.64+j),211,27,'#ffe4b2',202+j,.35,.02*C(t*.5+j))
   }
   alpha(u,()=>{
    inkPool(x,y-32,143,51,'#ffedb1',65,.96,-.05)
    for(let j=0;j<12;j++){
     const a=mod(t*.61+j*.711,1)
     alpha(S(a*P)*.86,()=>at(x-269*a,y+5+10*C(j*9+a*3),.021*S(j),.65+a,()=>{
      path('M-81 1 Q-28 -3 42 -1 L114 1 Q46 -3 -81 1',j%4?'#fef2be':'#164749')
     }))
    }
   })
   wetStrike(803,203,98,51,red,5.04,1.39,-.19,537)
  }
  if(i===9){
   for(let j=0;j<6;j++)inkPool(222+j*185-pan*.34+48*S(.32*t+j),187+35*j,221,19,'#fff7dd',j,.34,-.06)
   wetStrike(x+177*s,558,106,21,dark,2.37,1.72,.02,126)
   wetStrike(cx-106*cs,cy-21*cs,52,29,dark,5.63,1.02,.08,178,.66)
  }
  if(i===23){
   const {tip}=rideRef
   let age=cl((t-4.14)/1.6)
   wetStrike(tip.x+103*age,tip.y+16*age,146,79,'#242e30',4.14,1.77,.26,311,.85)
   wetStrike(883+69*S(9),557,120,26,'#b4223f',6.55,1.89,.038,419,.9)
  }
 }
 if(front){
  if(i===9){
   waterCast(x+177*s,560,t-2.38,1,dark)
   waterCast(cx-106*cs,cy-23*cs,t-5.62,.44,dark)
  }
  if(i===23)waterCast(883+69*S(9),557,t-6.55,.47,'#9e293b')
  if(i===9||i===23||i===8){
   const d=i===9?'#313431':i===8?'#0c655f':'#263734'
   for(const w of [rideRef.back,rideRef.front]){
    const amp=(w===rideRef.back?1:.6)*e(515,558,w.y)*u
    alpha(amp,()=>at(w.x,w.y+2,0,Math.min(1,s*1.55),()=>{
     inkPool(-31,1,98,11,d,639,.75,.008)
     for(let j=0;j<32;j++){
      const q=mod(t*r(1.06,2.52)+r(.02,.96),1),X=-r(23,164)*q,Y=-r(9,42)*4*q*(1-q),a=r(.23,2.1)
      alpha(.91*S(P*q),()=>o(X,Y,a*(2.2-q),a*.75,d,null,0,.54-q*1.32))
     }
     for(let j=0;j<8;j++){
      const q=mod(.8*t+r(0,1),1)
      alpha(S(P*q)*.71,()=>at(-156*q,3+23*S(j*13)*q,-.05*C(j),r(.23,1.1),()=>{
       path('M-62 1 Q-11 -4 14 -1 L77 0 L-15 2Z',j%3?d:'#fffaec')
      }))
     }
    }))
   }
  }
 }
 seed=old
}
// Loaded brush petals and fan veins in the Beijing album leaf.
function lotusShore(){
 const keep=seed
 seed=3690
 function leaf(x,y,a,s){
  at(x,y,a,s,()=>{
   let col=pick(['#31413a','#192a27','#3d4c43'])
   inkPool(0,0,144,61,col,32,.57,.05)
   for(let j=0;j<13;j++){
    const m=j*T/13,b=m+.52,w=r(.62,1.07),h=r(.73,1.15)
    alpha(r(.56,.99),()=>at(0,0,0,w,()=>{
     const xx=132*C(m),yy=53*S(m),u=126*C(b),v=48*S(b)
     const color=grad(0,0,xx,yy,col+'69',col+'c3',col+'ff')
     path('M0 0 Q'+xx*.6+' '+(yy*.42-11)+' '+xx+' '+yy+' Q'+(148*C(b-.25))+' '+(62*S(b-.25))+' '+u+' '+v+' Q'+(.47*u)+' '+(.57*v)+' 0 0',color)
     for(let m=0;m<6;m++)o(xx+r(-15,11),yy+r(-5,4),r(.74,8),r(.81,3.5),col+'67')
     path('M0 0 Q'+(xx*.58)+' '+(.48*yy-6)+' '+(.86*xx)+' '+(.98*yy),null,j%2?'#19251dc2':'#e1d9ba99',r(.87,2.2))
    },h))
   }
   for(let j=0;j<58;j++)o(r(-124,139),r(-57,70),r(.61,3.2),r(.6,2.3),'#141d19bc')
   path('M-79 -7 Q-31 0 0 -5 Q35 -3 77 -13 M2 -3 Q24 9 34 22 M-8 1 L-61 25 M1 -1 L34 -26',null,'#141710c6',2.5)
   for(let j=0;j<8;j++){const x=r(-69,88),y=r(-20,23);o(x,y,3,2,'#f5f3d6b7');dot(x,y-1,1.2,'#fff7dd')}
  })
 }
 function stem(x,y,k,a){
  at(x,y,0,k,()=>{
   const d=(559-y)/k
   path('M-3 0 Q24 '+(.28*d)+' '+a+' '+d+' Q33 '+(.29*d)+' 3 0Z','#172820bc')
   for(let j=0;j<33;j++){
    const q=r(.07,.92)
    let xx=2*q*(1-q)*28+a*q*q,yy=(.58*(1-q)+q)*q*d
    o(xx+r(-4,4),yy,r(.77,1.56),r(.46,1.75),'#1a2519e1')
   }
  })
 }
 function blossom(x,y,s,a){
  at(x,y,a,s,()=>{
   inkPool(0,-30,82,42,'#bc1833',22,.31)
   const petal=(x,y,a,b,w,key,near=false)=>at(x,y,a,w,()=>{
    const shades=near?['#a6092dd9','#de344ca3','#f9a798a0','#f6debca3']:['#aa132ddc','#ed4357b3','#f79e9a70','#f9e9cec7']
    inkPool(0,-54,25,48,'#c12446',key,.39,.06)
    path('M0 0 C-11 -6 -33 -42 -18 -67 Q-13 -78 3 -99 Q6 -87 17 -75 C39 -51 16 -21 0 0',grad(0,-98,-5,1,...shades),'#9e2a3457',.7)
    path('M-19 -69 Q1 -92 3 -99 Q-1 -85 -19 -69 M3 -99 Q24 -74 22 -59 Q14 -79 3 -99','#a1173d70')
    for(let j=0;j<8;j++){
     const dx=r(-25,25)
     path('M0 0 Q'+dx+' -53 '+(dx*.42)+' '+r(-87,-67),null,j%3?'#9f233954':'#fffbd67b',r(.41,1.16))
    }
    for(let j=0;j<10;j++)o(r(-9,9),r(-86,-58),r(.2,1.1),r(.48,2),'#aa042b55')
   },b)
   for(let j=-3;j<=3;j++)petal(j*2,2,j*.34+r(-.19,.17),r(.88,1.22),r(.73,1.12),j+92)
   for(let j of [-1,1])petal(j*3,-1,j*1.37,r(.72,1.06),.81,j+19,true)
   o(0,-14,24,11,'#8f4b19')
   for(let j=0;j<41;j++){
    let a=r(-1.16,1.14),w=r(17,39),X=w*S(a),Y=-4-w*C(a)
    path('M0 -5 Q'+X+' -18 '+X+' '+Y,null,'#87311dda',1)
    o(X,Y,r(1,2.9),r(1.1,3.4),j%4?'#ffce51':'#2d2412','#713913',.48,a)
   }
   for(let j=-2;j<3;j++)petal(2*j,1.5,j*.52+.13,r(.23,.43),r(.68,.94),j+79,true)
   path('M-24 0 Q4 6 27 -6 Q8 11 0 8Z','#314232e4')
  })
 }
 for(const [x,y,s,a] of [[117,489,1.4,28],[1357,472,1.28,-27],[1512,250,.91,-69],[54,325,.94,31]])stem(x,y,s,a)
 leaf(1382,475,-.14,1.19);leaf(1481,263,.22,1.09)
 leaf(105,449,-.23,1.03);leaf(55,307,.32,.87)
 for(let [x,y,s,a] of [[194,361,1.03,-.21],[1337,340,1.21,.13]]){
  stem(x,y,s,-28)
  blossom(x,y,s,a)
 }
 for(let [x,y] of [[86,545],[1367,549],[1618,561],[1440,627],[129,654]]){
  inkPool(x,y,151,12,'#1f2724',x,.52,-.015)
  for(let j=0;j<60;j++)o(x+r(-155,135),y+r(-22,24),r(.33,3.45),r(.22,2),'#1d282288')
 }
 seed=keep
}
