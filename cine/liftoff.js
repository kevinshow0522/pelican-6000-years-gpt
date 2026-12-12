// Continue the museum floor into the next gallery, tilt up through its
// retractable glass roof and keep the rider on the existing world trajectory.
function liftoff(x,y,s,sec,ground,slope,m,shift,pan){
 const time=t,oldSeed=seed
 let gallery=liftoff.gallery
 if(!gallery){
  const old=g
  setup(28);t=0
  gallery=liftoff.gallery=canvas(2400,1080)
  ctx(gallery,scale);modernBG();gallery.data()
  g=old;setup(29);t=time
  tileBank.set(29,material(28))
 }
 const h=1880*e(4.16,6.05,t)
 const orbit=e(5.26,6.18,t)
 const rise=e(4.4,5.95,t)
 seed=1223
 if(h>0){
  rect(-32,-4,1344,730,grad(0,0,0,750,'#03051a','#131334','#282559','#824674'))
  for(let j=0;j<820;j++){
   const X=r(-72,1360)-32*rise,Y=r(-112,760)+67*rise
   const d=r(.3,1.56)
   alpha(.45+.35*S(3*t+j),()=>dot(X,Y,d,j%3?'#ffead9':'#8ddcff'))
   if(!(j%75))star(X,Y,4.2,'#fff8df',4,.2)
  }
  deepSpace(t+5)
  let hy=308+362*e(5.52,7.61,t)
  at(358,hy+1221,0,1,()=>{
   dot(0,0,1311,rad(0,0,1310,'#40bbff00','#40bbff00','#44bdff00','#4bbfff00','#40bbff00','#4bbfff00','#4bbfff00','#42bcff00','#3cafffb7','#3189ff00'))
   dot(0,0,1221,grad(-450,-1190,231,-834,'#71cfff','#14589b','#15265c','#100d34'),'#cef9ff',4)
   g.save();g.clip()
   path('M-483 -1164 L-360 -1190 L-290 -1200 L-177 -1205 L-205 -1191 L-122 -1180 L-88 -1164 L-18 -1161 L-80 -1135 L-151 -1133 L-92 -1109 L-36 -1098 L-7 -1082 L41 -1080 L78 -1053 L142 -1046 L202 -1009 L155 -991 L112 -981 L70 -938 L9 -934 L-53 -893 L-86 -908 L-54 -966 L-108 -1012 L-178 -1037 L-215 -1061 L-281 -1087 L-348 -1101 L-426 -1126 Z M-87 -1210 L-19 -1233 L76 -1220 L115 -1205 L71 -1195 L36 -1179 L-42 -1197Z M306 -1198 L419 -1214 L776 -1090 L645 -1073 L547 -1102 L513 -1082 L441 -1093 L407 -1101 L390 -1121 L366 -1114 L342 -1135 L278 -1139 L309 -1158 L369 -1152 L324 -1181Z M310 -1124 L391 -1118 L419 -1083 L511 -1065 L578 -1037 L609 -990 L576 -948 L615 -930 L581 -901 L499 -888 L428 -941 L463 -980 L415 -1014 L353 -1031 L298 -1042 L266 -1082Z',grad(-380,-1209,495,-941,'#9cc7ae','#639667','#b89258','#23495a'),'#a6e7e066',2)
   for(let j=0;j<1030;j++){
    let px=r(-500,980),py=r(-1235,-716)
    if(S(.016*px+.038*py)+C(.061*py)+S(.036*px)>.55)o(px,py,r(14,69),r(1,6),'#f4fffe75',null,0,.37*S(.017*px))
    if(j%6==0)o(px,py,r(16,81),r(1,4),'#fffef442',null,0,.24*S(.023*py))
   }
   dot(0,0,1221,grad(-360,-1161,504,-991,'#00001700','#05082247','#06071caf'))
   g.restore()
  })
  alpha(1-orbit,()=>{
   rect(-32,-2,1344,724,grad(0,-177,0,836,'#0b347d','#3798d9','#92ddfa','#fff4ce'))
   dot(874,152,405,rad(874,152,405,'#fffaf5cf','#fffdd833','#ffeac000'))
   for(let j=0;j<17;j++){
    let X=r(-578,1477)-rise*(200+15*j),Y=r(-2321,-90)+h*(.55+j*.052)
    const w=r(.44,1.6)
    if(Y< -115||Y>933)continue
    at(X,Y,0,w,()=>{
      for(let k=0;k<21;k++){
       let xx=92*S(1.74*k),yy=21*C(k)-32*C(.013*xx),a=35+26*S(3.31*k)
       o(xx,yy,a*1.61,a,grad(xx,yy-a,xx,yy+a,'#fffcf7d3','#ebfcffe3','#97cefcab'))
      }
      o(0,3,175,14,'#e0efff73')
    })
   }
  })
  alpha(pulse(4.67,5.88,t,.26),()=>{
   for(let j=0;j<42;j++){
    let X=mod(j*347-280*rise,1280),Y=mod(j*119+h*1.44,890)
    line([X,Y,X+29,Y-78],'#ffffff54',1.3)
   }
  })
 }
 if(h<1060){
  at(0,h,0,1,()=>{
   const offset=186-pan
   at(offset,0,0,1,()=>{
    // A second bay uses the exhibition's existing framed studies and oak.
    for(let x0 of [-700,0,700,1400]){
     g.drawImage(gallery,0,0,1050,1080,x0,0,700.5,720)
     rect(x0-22,0,44,548,grad(x0-22,0,x0+22,0,'#beb5a4','#fffdf0','#ddd2bf'))
     rect(x0-30,517,60,30,'#c9bda9','#bba994',1)
    }
    // The next bay holds a moonlit mountain scroll.
    rect(775,49,522,313,grad(771,46,771,351,'#f5f2e7','#eeeade','#fff9e8'))
    rect(840,98,407,215,'#4733311c')
    rect(832,89,408,215,grad(832,0,1240,0,'#af8764','#fff2be','#75552b'))
    rect(840,97,392,199,'#fff7e1')
    rect(855,112,362,169,grad(855,108,855,281,'#162848','#476887','#d6e8ef'))
    dot(1128,156,24,'#ffe6a3')
    for(let k=0;k<5;k++){
      let ridge=[855,281]
      for(let a=0;a<=362;a+=2)ridge.push(855+a,201+15*k-15*C(a*.032+k*1.92)-7*S(.11*a+k)-3*S(.31*a+.31*k))
      poly([...ridge,1217,281],['#94b2c1','#7291aa','#486986','#335872','#21354d'][k])
    }
    for(let j=0;j<9;j++)line([951+j*12,157+5*C(j),954+j*12,158+5*C(j),958+j*12,155+5*C(j)],'#172535',1)
    for(let X of [345]){
     rect(X-44,409,88,137,grad(X-44,0,X+44,0,'#fffbf0','#cdc4b9'))
     rect(X-48,406,96,6,'#73604e')
     at(X,389,0,.66,()=>{
      for(let a of [1,-1])o(39*a,-54,18,32,null,'#553225',6)
      path('M-14 22 C-29 -9 -80 -50 -32 -79 Q-19 -83 -24 -112 H24 Q19 -83 32 -79 C80 -50 29 -9 14 22Z',grad(-48,0,54,0,'#632517','#d97641','#8b3117','#351922'),'#3f2217',3)
      rect(-47,-64,94,27,'#291921');rect(-29,-115,58,8,'#382021')
      for(let j=-36;j<36;j+=12)line([j,-44,j,-56,j+7,-56,j+7,-49],'#ecab70',2.2)
     })
    }
   })
   // Sloping glass panes open along the centre line.
   if(h>0){
    const gap=478*e(4.4,4.98,t)
    for(let d of [-1,1])at(596+d*gap,0,0,d,()=>{
      rect(0,-279,900,279,grad(0,-320,0,0,'#dcfaff34','#e7f8ffab'),'#576d81',6)
      for(let k=0;k<10;k++)line([k*107,-2,15+k*126,-275],'#536e82',6)
      for(let k=0;k<3;k++)line([0,-97*k,905,-97*k],'#50627b',6)
      for(let k=0;k<6;k++)line([k*211,-22,51+k*211,-149],'#fffdfb63',9)
    },1)
    rect(-32,-13,1344,17,'#847c72')
    rect(-32,-18,1344,7,'#fffbeb')
   }
   pave(29,m,shift)
   tireShadows(x,y,s,sec,ground,slope,m,shift)
  })
 }
 seed=oldSeed
}
