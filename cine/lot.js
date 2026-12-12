function cinemaLot(){
 const restore=seed
 seed=19250728
 g.save()
 const ink='#242222',deep='#181819',chalk='#e8e1d2',fog='#c4bfb3',sun='#fff9eb'
 const lum=(v,a=1)=>'rgba('+F(v*1.018)+','+F(v)+','+F(v*.961)+','+a+')'
 const V=(y,h,...c)=>grad(0,y,0,y+h,...c),H=(x,w,...c)=>grad(x,0,x+w,0,...c)
 function letters(str,x,y,size,col,max,face='DejaVu Serif',w='bold'){
  g.font=w+' '+size+'px "'+face+'"';g.textAlign='center';g.textBaseline='middle'
  g.fillStyle=col;g.fillText(str,x,y,max)
 }
 function mask(s,f){g.save();g.clip(new Path2D(s));f();g.restore()}
 function strokes(x,y,w,h,n,a){
  for(let j=0;j<n;j++){
   const u=r(x,x+w),v=r(y,y+h),l=r(1,16)
   o(u,v,l,r(.3,1.8),lum(j%3?20:250,r(.015,a)),null,0,r(-.27,.31))
  }
 }
 // Hazy backlot, looking down the cross street.
 rect(0,0,1600,720,V(0,497,'#746f69','#b8b1a7','#eee8da','#bdb8ae'))
 dot(880,251,492,rad(880,251,492,'#fffcf0c4','#fff8de00'))
 for(let j=0;j<67;j++){
  const u=r(418,1240),v=r(22,227)
  o(u,v,r(23,178),r(4,31),rad(u,v,124,'#fefbeb24','#feffea00'),null,0,-.08)
 }
 for(let j=0;j<27;j++){
  const x=426+j*32,w=r(32,88),y=r(234,366),c=r(152,188)
  rect(x,y,w,409-y,lum(c));rect(x+5,y-3,w*.64,4,lum(c-14))
  rect(x+10,y-26,6,25,lum(c));rect(x+9,y-28,8,4,lum(c))
  for(let a=x+4;a<x+w;a+=7)for(let b=y+6;b<400;b+=14)rect(a,b,3.1,6.6,lum(r(110,178)))
 }
 // Los Angeles commercial towers. Small cupola, cornices and flagpole.
 function tower(x,y,w,n,k){
  const height=411-y
  rect(x,y,w,height,H(x,w,lum(k+11),lum(k+23),lum(k+15)))
  rect(x-27,y,27,height,lum(k-23))
  for(let b=y+18;b<392;b+=22){
   for(let j=0;j<n;j++){
    let u=x+5+j*(w-8)/n
    rect(u,b,w/n-5,14,lum(r(k-47,k-12)));rect(u,b+9,w/n-5,1,lum(k+6));line([u,b,u,b+12],lum(k+44),1)
   }
   for(let a=x-24;a<x-4;a+=8)rect(a,b,4,13,lum(k-51))
  }
  for(let b of [0,7,85,167]){rect(x-31,y+b,w+35,6,lum(k-17));rect(x-32,y+b-1,w+37,2,lum(k+32))}
  rect(x-20,y-14,w*.83,14,lum(k+2));rect(x-22,y-17,w*.83+5,4,lum(k-12))
 }
 tower(682,172,110,7,144);tower(1120,132,112,8,135)
 tower(970,168,69,5,161)
 at(994,151,0,1,()=>{
  rect(-19,-39,38,39,'#bcb4a5');rect(-26,-39,9,39,'#8e887e')
  for(let a=-19;a<=11;a+=8){rect(a+1,-32,5,26,'#8a847d');rect(a,-33,1,27,'#dcd7c9')}
  rect(-29,-44,51,6,'#a8a298');rect(-29,-45,51,2,'#ddd8cb')
  poly([-25,-45,-9,-73,2,-73,18,-45],'#736f69')
  poly([-9,-73,2,-73,18,-45,-2,-45],'#a6a097')
  line([-4,-71,-4,-115],'#69665f',1.3)
  path('M-4 -114 Q8 -121 18 -114 T43 -116 L43 -104 Q33 -98 16 -103 T-4 -101Z','#766f66')
 })
 rect(425,221,875,207,V(221,207,'#f5edda00','#e8dfce9b','#d9d2bf'))
 // Receding shopfronts in forced perspective, with light falling down the alley.
 for(let dir of [-1,1])at(864,390,0,dir,()=>{
  let list=dir<0?[366,226,159,98,64,39]:[424,274,188,115,67,42]
  for(let j=list.length-2;j>=0;j--){
   let u=list[j],v=list[j+1],a=[1.12,.81,.96,.65,.83][j],l=111+13*j+(dir>0?19:0)
   poly([u,-u*a,v,-v*a,v,v*.29,u,u*.29],H(v,u-v,lum(l+14),lum(l)))
   rect(v-19,-v*a,19,v*(a+.29),lum(l+19))
   for(let d of [-a,-a+.048,-.29,.233])line([v,d*v,u,d*u],lum(l-27),u*.022)
   for(let d of [-a-.01,-a+.04,-.31,.22])line([v,d*v,u,d*u],lum(l+25),u*.009)
   for(let k=0;k<7;k++){
    let z=mix(v,u,(k+.31)/7),ww=.045*z
    for(let y=-a+.098;y<-.38;y+=.22){
     poly([z,y*z,z+ww,y*(z+ww),z+ww,(y+.16)*(z+ww),z,(y+.16)*z],lum(r(l-40,l-16)))
     line([z,y*z,z,(y+.16)*z],lum(l+28),1.1)
     line([z,(y+.09)*z,z+ww,(y+.09)*(z+ww)],lum(l+5),1)
    }
    rect(z,-.18*z,ww,.38*z,lum(l-25))
   }
   poly([u,-u*.21,v,-v*.21,v-10,-v*.12,u-17,-u*.12],lum(l+20))
   line([v-10,-v*.12,u-17,-u*.12],lum(l-39),5)
  }
 },1)
 rect(0,390,1600,330,V(390,150,'#bbb4a7','#d1cabb','#928d83','#878178'))
 for(let h of [-1,1])for(let v of [173,262,394]){
  const a=853+h*v
  line([853,390,a,510],lum(76,.28),2.6);line([855,390,a+3,510],lum(230,.53),1.7)
 }
 rect(436,137,848,360,V(137,360,'#e9e4d500','#e7dfcf80','#f5ead5ae','#d2c8b724'))
 // Utility wires and distant street lamps
 for(let j of [0,1,2])path('M471 '+(34+15*j)+' Q798 '+(200+46*j)+' 1272 '+(47+j*5),null,'#4c454071',j?1:1.8)
 function lamp(x,y,h){
  at(x,y,0,h,()=>{
   o(7,1,39,4,'#211e1d55')
   rect(-6,-224,12,224,H(-6,12,ink,'#777268','#332f2b',ink))
   path('M-16 0 L-15 -13 Q-9 -23 -10 -64 L-5 -91 L6 -91 L10 -64 Q8 -23 15 -13 L16 0Z',H(-16,32,deep,'#716b61','#393633',deep),ink,2)
   for(let [v,w] of [[0,38],[-12,32],[-63,21],[-77,18],[-208,25],[-216,20]]){rect(-w*.5,v-3,w,6,ink);rect(-w*.5+2,v-3,w*.56,1.4,fog)}
   for(let a of [-1,1])at(0,-206,0,a,()=>{
    path('M2 29 Q12 10 31 10 Q50 10 40 -6 M9 16 C6 -4 26 0 22 7 Q20 10 17 6',null,ink,3.3)
    rect(29,-8,20,6,ink)
    dot(39,-21,14,rad(34,-27,18,'#fdf8e8',fog,'#7e7971'),ink,1.8)
   },1)
   rect(-11,-231,22,12,ink);dot(0,-247,21,rad(-7,-254,27,sun,'#ded9cd','#877f74'),ink,2.4)
   path('M-18 -258 Q0 -273 18 -258 L6 -268 L0 -276 L-5 -268Z',ink)
  })
 }
 for(let d of [1,-1])for(let z of [.22,.37,.65,1])alpha(.12+.22*z,()=>lamp(860+d*274*z,391+68*z,.71*z))
 // Selective halation allows the foreground silhouettes to read.
 dot(832,328,350,rad(832,328,350,'#ede7d78a','#ece6d51e','#ede6da00'))
 function brick(x,w,y,h,m){
  rect(x,y,w,h,lum(m+20))
  for(let j=y-5;j<y+h;j+=11)for(let k=x-(j%2)*15;k<x+w;k+=31){
   rect(k,j,30.3,10.2,lum(r(m-16,m+11)),null,1,.8)
   line([k+1,j+1,k+27,j+.8],lum(18,.32),1.4)
   if(rand()<.5)line([k+4,j+8,k+r(9,29),j+8],lum(217,.19),.7)
  }
  strokes(x,y,w,h,F(w*1.7),.13)
 }
 function molding(x,y,w,s){
  at(x,y,0,1,()=>{
   rect(0,2,w,25,V(2,25,'#101012c4','#12121200'))
   rect(-5,-11,w+10,18,V(-11,18,'#d1c8b9','#6f685f','#292625','#48443f',ink))
   for(let j=6;j<w-5;j+=14)rect(j,-4,8,10,V(-4,10,'#998f82','#4d4944'),ink,.8)
   rect(-3,6,w+6,4,'#7d776d');rect(-3,6,w+6,1,'#c2bcae')
  },s)
 }
 function arch(x,y,s,balcony){
  at(x,y,0,s,()=>{
   const archway='M-49 117 V0 A49 49 0 0 1 49 0 V117Z'
   path(archway,null,'#211f1ebd',32)
   path(archway,null,'#b0a798',23)
   for(let j=0;j<15;j++)at(0,0,P*(j+.5)/15,1,()=>{
    let l=j===7?-70:-61
    poly([l,6,l,-6,-49,-4.5,-49,4.5],lum(j===7?211:r(114,169)),'#54504a',.8)
    line([l,4,l,-6,-52,-4.5],'#ccc5b6',1.2)
   })
   path(archway,V(-53,165,'#161617','#58534d','#171717','#2e2b2a'),ink,5)
   mask(archway,()=>{
    for(let a of [-1,1])at(0,0,0,a,()=>{
     path('M-50 5 H-11 Q-21 47 -39 69 L-25 117 H-50Z',H(-49,34,'#4d4843','#bfb7a6','#787267','#bab3a3','#6c665c'))
     for(let j=1;j<=4;j++)path('M'+(-49+j*7)+' 7 Q-32 61 -41 72 L'+(-48+j*4)+' 117',null,'#201e1d54',1.3)
    },1)
    poly([-40,38,32,-30,61,-12,-48,92],'#f7edda19')
    for(let j=1;j<6;j++)line([0,0,-51*C(j*P/6),-51*S(j*P/6)],'#877e70',2.5)
    for(let z of [0,53,108]){rect(-53,z,106,6,'#302d29');rect(-53,z,106,1.5,'#bab2a3')}
    rect(-3,3,6,110,'#504b44');rect(-3,3,1.6,110,'#b3a895')
   })
   if(balcony){
    for(let j=-3;j<=3;j++)at(j*19,80,0,1,()=>{
     path('M-9 -13 V29 M-9 9 C-8 -15 10 -15 7 -2 C4 5 -6 0 0 -4 M-9 11 C-9 27 8 29 7 18 C7 12 -3 13 1 19',null,deep,2.4)
     dot(-9,-16,2.8,ink)
    })
    for(let z of [66,71,107]){rect(-74,z,148,4,deep);rect(-72,z,140,.9,'#aca699')}
   }
   molding(-71,120,142,.74)
  })
 }
 brick(-30,551,-16,505,76)
 rect(0,0,538,485,H(0,542,'#1513147d','#332c2600','#39302c10','#1a17175d'))
 for(let x of [101,282,461])arch(x,15,1.01,true)
 molding(-12,150,554,1.3)
 // Fishmonger's painted signboard.
 rect(-15,162,547,328,deep)
 rect(19,164,502,69,V(164,69,'#161514','#302e29','#171717'),'#bcb39f',2)
 rect(24,168,492,61,null,'#938b7e',.9,5)
 function cod(x,y,s,c,b){
  at(x,y,0,s,()=>{
   path('M-50 2 Q-41 -10 -16 -12 L-8 -19 L5 -13 L17 -16 L27 -9 L35 -6 L56 -16 Q49 -3 56 14 L34 5 L19 10 L17 15 L2 11 Q-24 18 -50 2Z',c,b,1.2)
   path('M-47 4 L-38 3 M-22 -10 Q-12 2 -25 10 M-16 -2 L2 0 L-7 7 L-14 3 M-13 -7 Q0 -2 36 -2 M36 1 L48 5 M36 0 L48 -6',null,b,1.4)
   dot(-34,-2,3,b);dot(-35,-3,1,c)
   for(let j=0;j<9;j++)line([j*3+3,-8,j*3-1,-6],b,.75)
  })
 }
 cod(94,201,.83,'#d8d0be',ink)
 letters('FISH MARKET',326,197,46,'#0e0d0d',344)
 letters('FISH MARKET',324,195,46,'#ece3cc',344)
 letters('•   F R E S H    F R O M    T H E    H A R B O R   •',323,221,10,'#cec6b4',301,'DejaVu Sans')
 for(let y of [158,232])rect(0,y,541,5,V(y,5,fog,'#504b44',deep))
 for(let x of [18,386,514]){
  rect(x-11,237,26,252,H(x-11,26,ink,'#817a6e','#302e29',deep))
  for(let y of [311,456,468])rect(x-12,y,29,7,V(y,7,'#878278',ink))
 }
 for(let a of [33,201,408]){
  let w=a===408?92:158
  rect(a,273,w,201,V(273,201,deep,'#5e5a53','#272626',deep),ink,5)
  for(let j=0;j<6;j++){let X=a+r(3,w-15);rect(X,302,13,r(10,55),lum(r(98,178),.31))}
  if(w>100){
   for(let j=0;j<4;j++)at(a+22+j*37,345+6*S(j*a),1.88,.64,()=>{
    line([-58,-10,40,0],fog,1);cod(0,0,.85,H(-50,100,'#3e3b39','#b4ae9f','#7b766f'),ink)
   })
   for(let j=0;j<65;j++)dot(a+r(3,w-3),r(387,402),r(1,4),lum(r(115,201)))
   for(let j=0;j<3;j++)cod(a+28+51*j,384+r(-2,3),.49,fog,ink)
   rect(a,399,w,17,ink);letters(a===33?'OYSTERS':'LOBSTERS',a+w*.5,408,10,fog,136)
   rect(a,419,w,54,'#373430','#6e675d',1.6);rect(a+6,425,w-12,41,null,deep,3)
  }else{
   rect(a+8,278,w-16,122,null,'#9b9281',2)
   line([a+18,357,a+47,329,a+70,357],ink,1)
   at(a+46,356,-.07,1,()=>{rect(-28,-11,56,22,chalk,ink,1.7);letters('OPEN',0,0,13,ink,49)})
   rect(a+9,411,w-19,53,ink,'#776e61',2)
   dot(a+10,396,6,rad(a+8,393,7,chalk,'#524e48'))
  }
  poly([a,320,a+67,277,a+w,302,a+w,317,a,388],'#fffae417')
  rect(a,295,w,47,V(295,47,'#0b0a0ac0','#0c0b0a00'))
 }
 for(let j=0;j<20;j++){
  let u=j*27-5,x=u-11+j*1.1
  let co=j%2?['#908976','#d6cfba','#b4ad9a']:['#292826','#605c55','#282623']
  poly([u,237,u+28,237,x+29,287,x,287],V(237,50,...co))
  path('M'+x+' 287 h28 v10 q-14 18 -28 0Z',V(286,22,co[1],co[2]),ink,.6)
 }
 rect(0,475,545,15,V(475,15,'#776f62',ink,deep))
 // Sunlit corner with a painted advertisement for block ice.
 brick(1274,360,-16,506,114)
 rect(1274,0,332,486,H(1274,338,'#e3d6bf69','#a3988600','#120e0d65'))
 for(let z of [1372,1548])arch(z,17,1,true)
 molding(1271,154,352,1)
 rect(1304,183,243,236,V(183,236,'#bdb5a3','#d9d3c3','#ada692'),ink,4)
 rect(1310,189,231,224,null,'#504c45',1.6)
 letters('P A C I F I C',1425,211,22,'#393632',200)
 letters('ICE',1429,279,124,sun,206)
 letters('ICE',1426,276,124,'#423e39',206)
 for(let h of [-1,1])for(let n=0;n<3;n++)line([1426+h*47,344+n*6,1426+h*(103-n*8),344+n*6],ink,2)
 letters('5¢',1426,349,39,ink,77)
 letters('PER BLOCK',1425,376,15,ink,158)
 strokes(1308,188,230,219,487,.22)
 for(let y=188;y<415;y+=11)line([1305,y,1545,y],'#362f2632',.96)
 for(let x of [1277,1567]){rect(x-9,0,17,479,H(x-9,17,ink,'#aeaa9e','#433f3b',ink));for(let y=0;y<478;y+=105)rect(x-11,y,22,6,'#443f39')}
 rect(1270,454,337,36,V(454,36,'#686057','#3e3934',ink))
 poly([1232,0,1600,0,1600,333,1387,83],'#0d0c0b49')
 // Sidewalk and curb
 rect(0,490,1600,39,V(490,39,'#9a9387','#bdb6aa','#aaa496'))
 for(let x=-26;x<1600;x+=129){
  const d=(x-850)*.05
  line([x,490,x+d,529],'#4640397b',1.5)
  line([x+2,490,x+d+2,529],'#efe7db58',1)
 }
 rect(0,529,1600,12,V(529,12,'#ded6c7','#797064','#4d4945','#48423d'))
 rect(0,541,1600,179,V(541,179,'#393734','#807971','#443f3c'))
 strokes(0,490,1600,142,3204,.14)
 poly([0,489,531,489,596,528,0,528],'#1e191866')
 poly([1274,488,1600,488,1600,529,1330,529],'#18161375')
 lamp(530,508,1.59)
 // Timber crates by the delivery entrance.
 for(let j=0;j<3;j++){
  let x=[1391,1493,1486][j],y=j===2?391:447
  at(x,y,0,1,()=>{
   for(let m=0;m<4;m++){
    rect(0,14*m,101,14,lum(r(92,125)),ink,1.7)
    rect(0,14*m,100,1,'#d5c8af')
   }
   for(let k of [0,89]){
    rect(k,0,12,56,'#716756',ink,1)
    for(let z of [5,49])dot(k+6,z,2,ink)
   }
   letters('ICE',50,28,22,'#25211e',55)
   strokes(4,2,94,51,62,.2)
  })
 }
 rect(0,0,1600,720,rad(826,295,917,'#fcf5e400','#fff7e600','#100f0e6d'))
 strokes(0,0,1600,527,2740,.058)
 g.restore()
 seed=restore
}
