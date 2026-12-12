function silkCast(){
 const time=t,tw=t*2.2,K='#30201b',jade='#136453',lapis='#164762',azur='#7ab89a',flesh='#efb16b',chalk='#fcdfaa',foil='#f3bb57',madder='#a9321b'
 const repeat=(n,f)=>{for(let j=0;j<n;j++)f(j)}
 const ink=(p,k=K,w=1.45)=>path(p,null,k,w)
 const art=(p,c,k=K,w=1.75)=>path(p,c,k,w)
 const clip=(p,f)=>{g.save();g.clip(new Path2D(p));f();g.restore()}
 const wave=pulse(2.7,5.5,t,.78),react=pulse(4.7,7.27,t,.71)
 if(i===5){
  const butterfly=(x,y,d,c=madder)=>at(x,y,tw*.14,d,()=>{
   for(let z=0;z<7;z++)at(0,0,z*T/7,1,()=>art('M0 1Q-10 -6 -1 -17Q9 -7 0 1Z',c,foil,1.2))
   dot(0,0,5.3,foil,K,.9);dot(0,0,2.6,lapis)
  })
  function stole(x,y,w,length,H,c,k,p,dir=1){
   const top=[],bot=[],thread=[],thread2=[]
   repeat(57,j=>{
    const u=j/56,s=H*S(u*5.4),r=u*length,h=u*6.6
    let X=x+r*dir,Y=y+s+H*(.63+.49*u)*S(h+tw*.92+p)*u+u*29*C(u*11+p+tw*1.19),unit=w*(.9+.25*S(h*1.3+tw+p))*(1-u**7)
    top.push(X,Y-unit);bot.unshift(X,Y+unit);thread.push(X,Y-.7*unit);thread2.push(X,Y+.62*unit)
   })
   poly([...top,...bot],c,K,1.4);line(thread,k,1.8);line(thread2,k,.89)
  }
  stole(-30,-301,6,364,56,madder,foil,.72)
  stole(14,-347,7,389,-39,lapis,azur,2.4)
  stole(-61,-291,4.5,335,64,jade,foil,1.9)
  let angle=.03*S(tw)-.036*react
  at(-25,-300,angle,1,()=>{
   dot(-35,-42,54,'#f5d26645',foil,2);dot(-35,-42,49,null,madder,4);dot(-35,-42,44,null,foil,1.8)
   ring(-35,-42,52,32,chalk,.07,.94)
   // Back arm and forearm turned upward.
   at(-9,4,.39*S(2.3*t)-wave*.38,1,()=>{
    art('M-9 -3Q-36 19 -66 21L-119 -14L-127 -15L-142 -24L-141 -19L-148 -21Q-151 -17 -141 -13L-132 -9L-146 -9Q-147 -4 -133 -4L-119 -3L-74 34Q-70 38 -54 35Q-29 34 4 20Z',flesh)
    ink('M-142 -18L-129 -12 M-123 -14L-130 -25',K,1.5)
    line([-114,-12,-119,-1],K,7);line([-114,-12,-119,-1],foil,4)
    line([-33,14,-26,30],madder,6);line([-33,14,-26,30],foil,2)
   })
   // Bending legs and softly waving lotus skirt.
   at(54,22,.12*S(tw+.6),1,()=>{
    art('M68 12Q135 17 164 -2L180 -45L189 -52Q199 -56 201 -66Q190 -64 185 -69L170 -57L158 -51Q154 -14 118 -20L74 -39Z',flesh)
    art('M48 2Q99 50 149 46Q175 46 199 37L223 40Q236 40 237 33L222 26L210 14Q200 12 190 21Q149 17 93 -22Z',flesh)
    line([161,-49,178,-42],K,6);line([161,-49,178,-42],foil,3.6)
    line([184,20,190,39],K,6);line([184,20,190,39],foil,3.6)
    ink('M172 -57Q181 -63 186 -57 M202 20Q214 22 221 33 M216 35L232 37 M216 32L231 34',K,1.2)
    art('M-33 -24Q96 -50 151 -51Q130 -10 166 14L136 49Q75 54 22 44Q-11 33 -33 -24Z',jade)
    let p='M-36 -29C8 16 78 -64 142 -63Q118 -31 168 -8Q119 7 168 42Q88 66 28 37Q-8 27 -36 -29Z'
    art(p,grad(0,-57,0,59,'#ed7734','#c54325','#a12821','#e67433'))
    ink('M-34 -27Q11 -9 65 -40T137 -61Q120 -25 162 -8Q120 11 157 41Q66 62 2 19',foil,2.4)
    ink('M-27 -21Q38 8 126 -47M-17 -10Q25 12 98 -13Q123 -20 148 -7M-19 -10Q13 24 85 12Q134 4 124 16M-11 7Q64 39 144 37',K,1.2)
    ink('M-9 8Q57 33 144 36 M7 4Q68 7 104 -5 M8 -13Q104 -38 113 -47',foil,1.35)
    repeat(5,j=>butterfly(16+21*j,-4+9*S(j*.9),.27,j%2?lapis:madder))
    for(let j=0;j<10;j++)dot(j*10+32,32+8*S(j*.23),1.46,foil)
   })
   art('M-36 -17L-4 -33Q-3 -19 14 -10C51 -13 50 -2 81 -10L81 40Q53 29 39 40Q19 53 -3 26Q-24 27 -23 9Z',flesh)
   art('M-16 -12Q-1 -7 7 -18Q30 -9 41 2Q12 9 9 38Q-14 43 -19 21Z',jade)
   ink('M-17 -7Q14 -6 12 2Q-4 7 0 34',foil,2)
   art('M43 -4L64 -6Q79 5 65 37L45 39Q58 18 43 -4Z',lapis)
   repeat(9,j=>dot(58+3*S(P*j/9),-3+5*j,2,foil))
   ink('M41 19q3 4 5 0',madder,1.35)
   // Tang updo, cheek paint and high arch brows.
   at(-35,-40,.18*S(tw*.6)-.25*wave,1,()=>{
    art('M-27 -11C-31 -34 6 -41 18 -33Q31 -28 25 -10Q26 4 8 18L-25 2Z','#211a1a')
    art('M-14 -31Q-32 -76 1 -75Q17 -69 9 -47Q24 -72 33 -53Q46 -24 14 -18Z','#191715')
    ink('M-4 -31Q-25 -76 -2 -68Q6 -66 1 -56M14 -35Q28 -66 27 -46M0 -35Q0 -49 -3 -55','#9f7655',1.4)
    art('M-23 -15Q-25 -4 -30 2L-27 5Q-21 22 -12 25Q4 24 13 7Q29 4 19 -5Q14 -9 11 -5Q2 -20 -6 -20Q-18 -12 -23 -15Z',grad(-23,0,18,0,'#e9b273','#ffdea5','#ca8850'))
    ink('M-25 -5Q-22 -8 -18 -5M-10 -8Q-5 -13 3 -7',K,2)
    ink('M-24 0Q-22 3 -18 1M-12 -1Q-6 4 1 -3 M-16 -2Q-17 4 -20 6L-15 7 M13 2Q18 -7 19 0',K,1.2)
    art('M-20 12Q-16 9 -12 11L-7 10Q-13 18 -20 12Z',madder,madder,.8)
    o(-5,7,6,3.2,'#cc412857');dot(-15,-10,2.1,madder)
    path('M-23 -19Q-9 -38 26 -28L20 -39Q-12 -52 -23 -19Z',madder,foil,1.5)
    butterfly(18,-25,.97);butterfly(5,-33,.65,lapis);butterfly(-10,-30,.6)
    line([16,6,24,33],foil,1.5);dot(17,7,3,foil);o(24,33,4.5,7,jade,foil,1.5)
   })
   repeat(13,j=>dot(-26+2.9*j,-17+21*S(j*.25),2.2,foil,madder,.7))
   butterfly(-9,8,.52)
  })
  // Anchor at (-123,-205), exactly matching earlyAction towing ribbon.
  art('M-28 -291Q-3 -299 2 -278Q-10 -235 -48 -219L-112 -207L-122 -198L-136 -202L-139 -210L-121 -217L-103 -220L-52 -235Q-25 -260 -28 -291Z',grad(-88,-242,-55,-215,chalk,flesh,'#d78e4b'))
  ink('M-132 -212L-128 -202M-125 -214L-121 -202 M-14 -270Q-21 -235 -53 -228',K,1.1)
  for(let x of [-106,-99]){line([x,-219,x+4,-209],K,5);line([x,-219,x+4,-209],foil,3)}
  line([-32,-263,-9,-249],K,7);line([-32,-263,-9,-249],madder,5);line([-32,-263,-9,-249],foil,2.5)
  butterfly(-19,-254,.51,lapis)
  const points=[]
  repeat(65,j=>{let u=j/64;points.push(-123+532*u,-209-221*u+50*S(2.66*P*u)+S(u*9+tw)*31*u)})
  line(points,K,13);line(points,madder,10);line(points,foil,2)
  butterfly(-108,-210,.52)
  return
 }
 if(i===6){
  const linen='#e5cb9b',moss='#687038',wool=['#a34028','#73733b','#395170','#b3782e']
  function stitch(p,c,a=0){
   art(p,c,K,3.2)
   clip(p,()=>{
    g.translate(0,-118);g.rotate(a)
    g.beginPath()
    for(let v=-146;v<180;v+=3.25){g.moveTo(-122,v);g.lineTo(122,v+4)}
    paint(null,'#ffdb9a80',1.15)
    g.beginPath()
    for(let v=-99;v<=110;v+=8.5){g.moveTo(v,-171);g.lineTo(v-12,180)}
    paint(null,'#150e173f',1)
   })
   g.save();g.setLineDash([3.4,3.7]);ink(p,'#e1b682',1.1);g.restore()
  }
  function infantry(q){
   let cloth=wool[q],stride=S(t*5.8+q*1.15),gesture=wave*S(tw+q)*1.03
   for(let z of [-1,1]){
    let v=z*(23+11*stride)
    let points=[z*11,-91,z*19,-56,v,-8]
    line(points,K,12);line(points,z<0?wool[(q+2)%4]:cloth,8)
    for(let m=0;m<8;m++){
     let u=m/8,b=mix(z*19,v,u),y=-55+47*u
     line([b-4,y,b+3,y+3],linen,1.4)
    }
    art('M'+(v+5)+' -10l-11 -2q-4 6 -14 6l-3 5h30Z',K)
   }
   at(0,-83,.04*S(t*2+q),1,()=>{
    g.translate(0,83)
    stitch('M-15 -194Q7 -201 18 -181L22 -130L37 -80Q3 -72 -35 -84L-19 -129Z',cloth,.6)
    line([-23,-120,24,-114],K,7);line([-23,-120,24,-114],foil,3)
    ink('M-32 -90Q6 -80 29 -87 M-15 -190Q-9 -179 11 -183',linen,3)
    if(q===2)for(let j=0;j<8;j++)for(let n=-2;n<=2;n++)ink('M'+(n*6-3)+' '+(-175+j*7)+'q3 6 7 0',linen,1)
    at(0,-212,.10*S(t+q)-.23*wave,1,()=>{
     art('M-19 -6L-24 5L-19 7L-15 17L-4 15L3 22L12 16L14 -10Z',linen)
     art('M-23 -8Q-8 -24 0 -39Q10 -26 16 -17L29 2L1 -1L-4 -8Z',wool[(q+2)%4])
     ink('M-19 -10L14 -7 M-2 -31Q-5 -19 -14 -12',foil,2)
     dot(-13,1,2.1,K);line([-18,9,-10,8],K,1.45)
     art('M-9 14L-6 23L-20 15Z',wool[(q+2)%4])
    })
    at(-2,-167,-.56+gesture*.31-.17*react,1,()=>{
     line([1,3,11,-16,-18,-44],K,15);line([1,3,11,-16,-18,-44],cloth,10)
     dot(-22,-45,6.7,linen,K,2.4)
     if(q===1||q===2){line([-54,6,-11,-77],K,4);poly([-14,-77,-3,-91,-9,-69],K)}
     else{ink('M-32 -85Q-63 -62 -36 -23L-19 -45Z',K,3);line([-87,-47,1,-45],K,2.2)}
    })
    at(-8,-163,-.45*wave+.21*stride,1,()=>{
     line([1,-4,-24,19,-57,-15],K,16);line([1,-4,-24,19,-57,-15],cloth,10)
     o(-61,-19,7,9,linen,K,2)
     if(q===3){stitch('M-58 -47Q-20 -51 -27 -15Q-30 14 -66 42Q-100 -37 -58 -47Z',madder,.16);star(-58,-9,19,linen,6,0,K,2);dot(-58,-9,8,moss,K,2)}
    })
   })
  }
  repeat(4,j=>at(-95+j*83,0,0,.86+.045*C(j),()=>infantry(j)))
  return
 }

 if(i===7){
  const c='#44352c',paper='#f3e8cb'
  const form=(p,v=1.5)=>art(p,paper,c,v)
  const thread=(p,v=1.05)=>ink(p,c,v)
  const q=groomMoment(),{bend,recoil,pinch,fall,impact,wince}=q
  alpha(.6*e(5.39,6.14,t),()=>{
   const w=147*e(5.39,6.14,t)
   o(112,4,w+9,6,'#49352145')
   for(let j=0;j<21;j++){
    const X=111+w*S(j*6.8),Y=5*C(22*j)
    line([X-6,Y+3,X+5+26*(1+C(j*3)),Y+1],'#3823227c',1.17)
   }
  })
  at(q.X,q.Y,q.fallAngle,1,()=>{
  for(let s of [1,-1])at(s*11,-79,.022*s+fall*(s<0?.56-1.14*e(6.14,6.67,t):-.51)+impact*(s<0?.31:.26),.9,()=>{
   form('M-14 -17Q-10 27 -7 69Q-4 74 -15 80Q-30 88 -18 89L8 89Q14 82 9 75L16 -7')
   thread('M-10 5L7 53 M-5 22L7 15 M9 72Q5 77 -7 74 M-16 82L8 85 M6 56L6 72',1)
   art('M-26 88Q-13 84 10 87L10 90H-23Z',c,c,1)
  })
  form('M-30 -242 Q-35 -226 -29 -187L-43 -82L-46 -67Q-17 -58 8 -66Q35 -58 52 -73Q35 -125 41 -203L36 -243',1.79)
  thread('M-31 -218Q-5 -224 33 -215 M-31 -214Q-6 -218 34 -211 M-29 -193Q1 -203 33 -195L38 -186Q-1 -194 -28 -184Z M-10 -190Q-15 -113 1 -79 M-24 -177L-33 -77 M-17 -175L-27 -119 M29 -182Q24 -119 44 -76 M5 -175Q9 -101 18 -91 M-42 -74Q-33 -68 -21 -72 M-38 -139L-27 -174')
  art('M-17 -178Q-21 -113 -30 -81L-24 -129Z M23 -176L28 -108L22 -138Z M-2 -123L0 -93L6 -79Z M36 -147L43 -91L33 -126Z',c,c,.6)
  at(0,-194,q.body,1,()=>{
   form('M-9 -134 Q-6 -118 -23 -115 Q-39 -110 -38 -82L-33 -14Q6 -10 39 0 Q31 -56 28 -99 L8 -129Z',1.75)
   thread('M-25 -112L6 -65L-18 -16 M-21 -114L9 -67L-13 -19 M24 -102L-11 -37 M27 -97L-6 -39 M-34 -102Q-31 -51 -21 -33 M-12 -33L-25 -28',1.38)
   at(13,-64,.11*S(t*3)*(1-fall)+.21*wince+.64*fall,1,()=>{
    form('M-2 -35Q41 -17 49 18Q21 32 -26 49 Q-39 33 -37 12Q-2 7 13 2Q7 -6 3 -17',1.8)
    thread('M-33 10Q-27 29 -23 36Q-18 29 -22 7 M-23 24Q-16 24 15 8 M-22 30Q10 20 35 17 M-26 34Q-2 24 28 20 M14 2Q29 -4 39 1 M25 4L34 5')
    form('M-29 12L-42 9L-49 13L-49 23L-42 25L-27 21Z')
    thread('M-44 12L-44 23 M-40 11L-40 22 M-36 13L-36 20 M-48 20Q-57 71 -35 66Q-18 61 -46 16 M-49 18Q-67 70 -37 73Q-11 68 -47 14',1)
   })
   at(-8,-134,q.head,1,()=>{
    form('M-18 -28Q-25 -20 -24 -8L-29 2L-25 4L-23 11Q-22 20 -13 19 L-9 25L10 19L9 10Q26 -12 10 -27Z',1.42)
    art('M-24 -20Q-28 -42 -9 -47C6 -54 27 -37 25 -19Q18 -9 9 4L5 -12Q-1 -13 -2 -5L-7 -5L-9 -23L-24 -18Z',c,c,1)
    form('M-19 -33Q-28 -64 4 -60Q20 -58 13 -32L12 -26Q-2 -35 -19 -29Z')
    thread('M-8 -56L-14 -35 M-2 -57L-4 -34 M3 -56L7 -35 M13 -31Q40 -42 48 -31M13 -29Q36 -29 45 -21 M11 -31Q25 -25 32 -18')
    thread('M-25 -12Q-19 -17 -13 -12 M-23 -8Q-16 -4 -14 -10 M-26 6L-17 6 M-21 11L-14 9 M3 -9Q9 -13 7 -5L5 0L1 0',1.36)
    dot(-20,-8,Math.max(.01,1.74*(1-wince)),c)
    alpha(wince,()=>{
     form('M-24 -14L-13 -13L-13 -3L-23 -4Z',0)
     thread('M-25 -15L-13 -11 M-24 -9L-16 -6L-23 -5 M-24 6Q-20 4 -16 9',2)
     thread('M-12 -13L-10 -10 M-16 -16L-13 -14 M-11 -8L-8 -5',1.1)
    })
    art('M-23 4L-18 3L-8 9L-18 6Z M-21 15Q-23 22 -11 35L-13 17Z',c,c,.72)
   })
   at(-12,-83,q.arm,q.reach,()=>{
    form('M-12 -17Q-32 -5 -43 13L-90 1Q-95 13 -98 29Q-94 51 -85 71Q-42 67 -18 49Q-5 38 14 0Q17 -23 -2 -25',1.84)
    thread('M-43 13L-19 28 M-54 11L-37 24 M-84 4Q-77 25 -90 59 M-82 9L-51 18 M-80 25Q-57 20 -28 30 M-81 55Q-45 46 -18 32 M-64 54Q-48 48 -21 41 M-27 16Q-17 18 -7 5 M-7 -14Q4 -21 11 -12',1.3)
    art('M-88 7L-81 12L-87 32Z M-28 36Q-56 46 -84 47Z M-35 15L-7 5L-25 15Z',c,c,.4)
    form('M-90 8L-106 3L-117 -5L-119 -1L-112 7L-136 1Q-140 5 -123 10Q-136 9 -135 13L-117 19L-93 21Z')
    thread('M-122 10L-114 11 M-123 14L-113 15 M-102 3L-106 16',1)
   },1-.13*pinch)
  })
  })
  return
 }
 if(i===9){
  const xuan='#30271f',inkgray='#726352',straw='#b69661',rice='#e0cfaa'
  const hook=pulse(1.21,2.91,t,.43),catchFish=pulse(4.18,6.45,t,.71)
  function brush(p,c,w=3){
   for(let n=-1;n<2;n++)at(n*1.4,n*.97,0,1,()=>ink(p,c+(n?'48':'b9'),w*(n?.74:1)))
  }
  at(31,-20,-.05*S(t*1.67)-.12*catchFish,.84,()=>{
   art('M11 -67 Q-74 -103 -101 -84 Q-125 -54 -112 5L-84 6L-67 -28Q-25 -8 6 7Q79 15 56 -32Z',xuan,xuan,3)
   brush('M-99 11Q-133 17 -129 9L-98 -38 M-69 -50Q-50 -43 2 -27',inkgray,5)
   brush('M-98 8L-144 12 M-19 -22Q-23 8 -58 8L-71 10',xuan,12)
   let tipX=-393+43*hook,tipY=-129-141*hook+17*S(t*2.75)
   brush('M-43 -56 Q-242 -203 '+tipX+' '+tipY,xuan,4.3)
   line([tipX,tipY,tipX+23+14*S(tw),59-120*hook],xuan,1.2)
   o(tipX+23+14*S(tw),60-120*hook,4.2,8,inkgray,xuan,2)
   alpha(1-hook,()=>{o(tipX+29,62,33,5,null,xuan+'81',1.3);o(tipX+23,63,52,8,null,xuan+'71',1.2)})
   art('M-31 -170Q-4 -177 25 -157Q73 -127 87 -33Q60 -19 -11 -24Q-31 -54 -55 -96Z',grad(-49,-148,69,-26,'#c6ae83','#796849','#372f2c'),xuan,3)
   for(let q=0;q<46;q++){
    let u=q/45,X=-41+69*u,Y=-44-25*C(q*7),z=-36+130*u
    ink('M'+X+' '+(-161+13*S(q*7))+'Q'+(z-3)+' -96 '+z+' '+Y,q%4===1?'#dbbe858e':'#241d179b',1+1.17*C(q*4)**2)
   }
   brush('M-39 -84Q18 -64 68 -85 M-32 -133Q-9 -111 36 -127',xuan,4)
   at(-18,-168,-.11*hook+.13*catchFish,1,()=>{
    art('M-26 -19L-38 6L-29 9L-26 25L-8 31L13 14L23 -13Z',rice,xuan,2)
    art('M-31 21Q-36 45 -24 60L11 16L15 -10L-8 14Z',inkgray,xuan,2)
    brush('M-31 -1L-17 0 M-27 15L-12 12 M-27 22L-30 58 M-16 17L-19 45 M8 -6L21 16',xuan,2.9)
    at(-1,-11,-.21,1,()=>{
     art('M-81 0L-12 -44L9 -41L83 1Q30 9 -81 0Z',grad(-72,-19,65,6,rice,straw,inkgray,xuan),xuan,2.3)
     repeat(23,j=>line([-11+j*.9,-41+4*C(j),-75+7*j,2+3*S(j)],xuan+'95',1.25))
     brush('M-85 2Q-3 12 84 3 M-34 -26Q-9 -19 41 -23',xuan,3)
    })
   })
   art('M-26 -121Q-52 -129 -65 -92L-99 -96L-126 -80Q-109 -28 -79 -33Q-6 -69 -9 -91Z',inkgray,xuan,3)
   brush('M-36 -114Q-40 -84 -81 -52 M-89 -86Q-95 -58 -73 -42 M-107 -85L-113 -50 M-61 -72L-66 -55',xuan,3)
   o(-117,-96,12,10,straw,xuan,2)
  })
 }
}


// The returning rein, nose and sleeve all follow the same joints.
function groomMoment(){
 const bend=pulse(2.48,4.86,t,.83),recoil=pulse(4.3,5.12,t,.23)
 const wince=e(4.18,4.49,t),pinch=pulse(4.4,5.91,t,.37)
 const d=cl((t-5.11)/.97),fall=d*d*(1.33-.33*d)
 const kick=cl((t-6.08)/.36),impact=S(P*kick),rest=1-e(5.48,6.09,t)
 const stagger=.16*e(4.77,5.31,t)+.07*pulse(4.61,5.16,t,.24)-.092*pulse(5.12,5.74,t,.28)
 const fallAngle=stagger+(1.665-.16)*fall-.092*impact
 const X=18*pulse(4.24,5.47,t,.42)-73*e(5.13,6.14,t)-20*e(6.08,6.48,t)
 const Y=-48*S(fallAngle)-8*impact
 const body=-.29*bend+.115*recoil-.143*pulse(5.16,5.96,t,.38)-.04*impact
 const head=(.13*S(2*t)-.24*bend+.16*recoil)*rest+.24*pulse(4.97,5.82,t,.44)+.082*fall-.15*impact
 const arm=mix(.14*S(t*2.2)+.52*bend-.31*recoil,1.22,pinch)-.89*e(5.72,6.19,t)-.8*e(6.11,6.51,t)+.13*impact
 const reach=1-.569*pinch
 function point(x,y){
  let a=x*C(body)-y*S(body),b=-194+x*S(body)+y*C(body)
  return [X+a*C(fallAngle)-b*S(fallAngle),Y+b*C(fallAngle)+a*S(fallAngle)]
 }
 const nose=point(-8-29*C(head),-134-29*S(head))
 const wrist=point(-12-130*reach*C(arm)-10*S(arm),-83-130*reach*S(arm)+10*C(arm))
 return {bend,recoil,wince,pinch,fall,fallAngle,impact,X,Y,body,head,arm,reach,nose,wrist}
}
