function middleBG(){
 g.save()
 const N=(n,fn)=>{for(let q=0;q<n;q++)fn(q)},deg=P/180,
 navy='#10182c',umber='#3c1c17',sun='#ffdb82',ivory='#fffad2',blue='#274377',frost='#e2ffff',jade='#1a625c'
 const lin=(y,h,...colors)=>grad(0,y,0,h,...colors), vert=(x,w,...colors)=>grad(x,0,x+w,0,...colors)
 const solid=(x,y,w,h,...colors)=>rect(x,y,w,h,vert(x,w,...colors))
 const glow=(x,y,d,c='#ffb456',a=.5,ratio=1)=>alpha(a,()=>at(x,y,0,1,()=>dot(0,0,d,rad(0,0,d,c,c+'68',c+'00')),ratio))
 const shaft=(x,y,w,dx,c,a=1,end=536)=>alpha(a,()=>{
  poly([x-w*.5,y,x+w*.5,y,x+dx+w*1.5,end,x+dx-w*1.5,end],lin(y,end,c+'d0',c+'00'))
  N(18,()=>{let m=r(-.54,.54),l=r(1,w*.22);poly([x+w*m,y,x+w*m+l,y,x+dx+3*w*m+l*2,end,x+dx+3*w*m,end],lin(y,end,c+'35',c+'00'))})
 })
 const arc=(x,y,R,s,a,c,w=1)=>{g.beginPath();g.arc(x,y,R,s,a);paint(null,c,w)}
 const clip=(p,f)=>{g.save();g.clip(new Path2D(p));f();g.restore()}
 function trim(x,y,w,h,c='#fabc56',shadow='#6c3421'){
  rect(x,y,w,h,lin(y,y+h,ivory,c,shadow,'#371c1a',c,shadow))
 }
 function goldspine(p,w,c='#ae6d38'){path(p,null,'#100d17',w+3);path(p,null,c,w);path(p,null,'#fff7be',w*.27);path(p,null,'#ffbc5c',w*.12)}
 function rosette(x,y,sz,n,c,k,m,kind=0){
  at(x,y,0,sz/100,()=>{
   dot(0,0,100,c,k,4);dot(0,0,94,null,m,3);ring(0,0,89,n*3,k,0,2)
   N(n,j=>at(0,0,j*T/n,1,()=>{
    path('M8 0 Q57 -26 85 0 Q57 26 8 0Z',j%2?c:m,k,2.5)
    path('M22 0 L66 -6 L78 0 L66 6Z',j%2?m:c,k,1.9);dot(69,0,2.5,ivory)
    at(0,0,P/n,1,()=>{dot(76,0,9,c,k,2);dot(76,0,5,m)})
   }))
   star(0,0,49,k,n,0,k,1,.68);dot(0,0,28,c,k,2);bloom(0,0,24,m,k,n);dot(0,0,9,ivory)
  })
 }
 function shaftColumn(x,y,w,h,hue){
  at(x,y,0,w/120,()=>{
   let H=h*120/w
   solid(-45,0,90,H,hue[1],hue[2],hue[1],hue[0],hue[0],hue[1])
   N(9,j=>{let a=-1.45+j*.356,xx=43*S(a),ww=C(a)*12;solid(xx-ww*.5,0,ww,H,'#37253c76','#edc77c1b','#fff4ce47','#140d3050')})
   for(let j of [0,H-75]){
    rect(-59,j,118,71,vert(-59,118,...hue,...hue))
    N(7,q=>{let xx=-48+q*16;o(xx,j+34,8,22,vert(xx-7,15,...hue),'#ffcb7477',1.2,.17)})
    for(let a of [0,8,57,64])trim(-66,j+a,132,a%2?6:8,hue[2],hue[0])
   }
  })
 }
 function floor(top,middle,edge,tint,xlight=410,wood=false,mirror=.4){
  const small=canvas(350,115),ch=small.getContext('2d')
  ch.drawImage(g.canvas,0,0,g.canvas.width,g.canvas.height,0,0,350,168)
  let y=488
  rect(0,y,1600,232,lin(y,720,top,middle,edge))
  alpha(mirror,()=>{g.save();g.translate(0,489);g.scale(1,-1);g.drawImage(small,0,-374,1600,374);g.restore()})
  glow(xlight,490,485,tint,.55,.42)
  for(let j=0;j<17;j++){let h=y+j*j*1.03+j*1.9;if(h>=720)break;line([0,h,1600,h],j%2?'#080a1f76':'#0907204d',.4+j*.08);line([0,h+1,1600,h+1],tint+'44',.4+j*.08)}
  if(!wood) for(let j=-24;j<=24;j++){let x=800+j*82;line([x,y,800+j*460,720],'#100b2135',1.5);line([x+1,y,803+j*460,720],tint+'49',.6)}
  N(6700,()=>{let x=r(0,1600),h=r(488,722),w=r(1,wood?128:64),strength=.84-.64*cl((h-485)/205)
   alpha(r(.02,.21)*strength,()=>line([x,h,x+w,h+r(-.6,.6)],pick([tint,'#0f0e1e','#150d05',ivory]),r(.4,2.6)))
  })
  N(1120,()=>{let h=r(0,1),x=xlight+r(-1,1)*rand()*(60+329*h),yy=490+230*h;alpha(r(.12,.65)*(1-h),()=>o(x,yy,r(2,39),r(.26,1.8),tint))})
  line([0,489,1600,489],tint+'6f',1.4)
 }
 function landscape(y,pal){
  pal.forEach((c,l)=>{
   let a=[-60,y+22]
   for(let x=-50;x<1660;x+=3){let s=x+1000*l;a.push(x,y-(1-l*.22)*(105+59*C(.012*s)+29*S(.021*s)+17*C(.042*s)+6*S(.16*s)+r(-3,4)))}
   a.push(1666,y+15);poly(a,c)
   rect(0,y-94,1600,100,lin(y-94,y+6,'#f8efce00','#ffedc461'))
  })
 }
 function leafy(x,y,d,c,k,sun,ct=1){
  for(let j=0;j<26*ct;j++){
   let a=r(0,T),dd=d*Q(rand()),cx=x+dd*C(a),cy=y+.68*dd*S(a),dd2=r(.09,.47)*d
   o(cx,cy,dd2,dd2*.8,pick([k,c,k]),null,0,r(-.4,.4))
   N(24,()=>{let an=r(-P,.33),dis=r(.4,1.08)*dd2,l=r(1,dd2*.41);o(cx+dis*C(an),cy+.77*dis*S(an),l,l*.55,pick([c,k,c,k,sun]),null,0,r(-.6,.6))})
  }
 }
 function sky(colors,sy){
  rect(0,0,1600,720,lin(0,sy,...colors))
  N(60,j=>{let x=r(-80,1710),y=r(15,sy*.83),d=r(27,198);N(14,()=>{let a=x+r(-1,1)*d;o(a,y+r(-.13,.08)*d,r(.2,1.22)*d,r(.05,.18)*d,ivory+'0d')})})
 }
 function glint(x,y,d,a=1){alpha(a,()=>{glow(x,y,d*1.7,sun,.8);star(x,y,d,ivory,4,0,null,1,.069);star(x,y,d*.39,white,4,.82,null,1,.093)})}
 const golden=['#1a1120','#b37546','#ffd780','#41202a','#211423'],silver=['#132240','#5482a4','#feffeb','#78929e','#223452']
 function stock(c='#f9eccb',d='#b58a56'){
  rect(0,0,1600,720,rad(720,330,943,c,c,d))
  N(147,j=>{let x=r(0,1600),y=r(0,720),w=r(6,94);glow(x,y,w,pick([d,'#964e19',ivory]),r(.02,.077),r(.44,1.18))})
  N(17553,j=>{let x=r(0,1600),y=r(0,720);line([x,y,x+r(-2,6),y+r(-1,2)],pick(['#3c20161a','#f6f6db55','#fafafa26']),r(.2,.88))})
  N(210,j=>{let x=r(0,1600),y=r(0,720),w=r(1,23);glow(x,y,w,'#763907',r(.03,.17))})
 }
 if(i===10){
  stock('#f7edcf','#d2b48b')
  const k='#492827',a='#ba425d',b='#28458c',au='#dbac41'
  function band(x,y,sz,u){
   at(x,y,u,1,()=>{
    for(let j=0;j<sz;j+=80){
     rect(j,-5,Math.min(sz-j,80),10,j%160?a:b,k,.9)
     for(let l=0;l<Math.min(sz-j,80);l+=8)path('M'+(j+l)+' 0 q2 -4 4 0 t4 0',null,'#f7e8cc91',.9)
     star(j,0,9,au,4,0,k,.7,.68);dot(j,0,2,ivory)
    }
   })
  }
  const vine=(x,y,d,flip=1)=>at(x,y,0,d,()=>{
   path('M0 0q23 70 89 33q44 -24 101 -7q76 31 68 1q-4 -17 -21 -10 M80 36q29 -27 8 -28q-13 0 -8 10 M156 20q39 39 75 29q28 -6 22 -28',null,k,1)
   for(let [X,Y] of [[13,23],[38,45],[108,25],[71,42],[240,49],[179,24],[144,17],[222,35]]){
    at(X,Y,r(-1,1),.69,()=>{line([0,0,1,20],k,1.3);path('M1 20q-12 -3 -9 9q-3 4 11 6q10 -4 9 -11q-3 -8 -11 -4',pick([a,au,b,au]),k,1);dot(0,27,3,sun)})
   }
  },d*flip)
  for(let x=0;x<1690;x+=172)vine(x,561,.84)
  for(let x=308;x<1214;x+=160)vine(x,221,.65)
  for(let y=49;y<555;y+=177)for(let x of [311,1288])at(x,y,P/2,.72,()=>vine(0,0,1,x===311?1:-1))
  band(311,22,542,P/2);band(1288,22,542,P/2);band(311,220,977,0);band(-19,561,1660,0)
  for(let x of [311,1288])for(let y of [25,220,561])star(x,y,14,au,4,0,k,.9,.72)
  rect(339,54,150,150,lin(55,207,'#e5ae40','#fff298','#c5822f'),b,4)
  rosette(414,129,66,12,a,k,'#3b78a3');rosette(414,129,42,10,b,a,sun);ring(414,129,61,18,sun,0,2)
  dot(414,129,31,b,au,3);txt('O',415,129,56,ivory,'DejaVu Serif')
  txt('In finem pro filiis chore psalmus David.',336,35,17,'#9b3527','DejaVu Serif','left',400)
  const words=['mnes gentes plaudite manibus','iubilate Deo in voce exsultationis','quoniam Dominus excelsus','terribilis Rex magnus super omnem','terram. Subiecit populos nobis et','gentes sub pedibus nostris. Elegit','nobis hereditatem suam speciem','Iacob quam dilexit. Ascendit Deus in iubilo et Dominus in voce','tubae. Psallite Deo nostro psallite, psallite regi nostro psallite.','Quoniam rex omnis terrae Deus, psallite sapienter. Regnavit Deus','super gentes, Deus sedet super sedem sanctam suam. Principes','populorum congregati sunt cum Deo Abraham quoniam Dei fortes','Psalmus cantici filiis Chore secunda sabbati.','agnus Dominus et laudabilis nimis in civitate Dei','monte sancto eius fundatur exsultatione universae terrae.']
  words.forEach((str,j)=>{
   let x=j<7?503:j===13?827:771,y=j<7?63+j*22:34+22*(j-7)
   txt(str,x,y,19,j===12?red:'#3d261f','DejaVu Serif','left',j<7?240:1261-x)
  })
  txt('M',794,177,47,b,'DejaVu Serif')
  for(let x of [710,1122]){let y=x===710?106:144;rect(x,y-6,744-x>0?31:124,11,a,k,.8);N(x===710?3:12,z=>dot(x+5+z*10,y,3,sun))}
  txt('pelicanus',424,307,17,red,'DejaVu Serif')
  at(191,394,-.2,1,()=>{
   path('M-72 8Q-61 -20 -44 2T-16 -9',null,'#315e38',6);o(-3,-12,23,14,'#55823b',k,2);dot(10,-39,13,b,k,2);dot(14,-41,4,ivory);path('M-11 -19 q-43 -37 -23 -47q28 20 23 47',a,k,2)
  })
  for(let x of [102,927,1360])at(x,638,.04,.9,()=>{
   path('M-45 6 q43 10 64 -14 q9 -27 31 -18 q-6 43 -45 49 q-27 6 -50 -17Z',ivory,k,1.2)
   line([1,19,-3,45,-12,47],k,2);line([13,19,18,45,34,47],k,2);dot(39,-18,3,k)
   poly([48,-26,72,-20,46,-14],au,k,1.3);star(37,-35,14,a,6,0,k,1)
  })
 }
 if(i===11){
  const ink='#163775',ash='#4c6794',light='#eef7f1'
  rect(0,0,1600,720,lin(0,720,'#463740','#6a5142','#231412'))
  N(828,j=>{let x=r(0,1600),y=r(0,720);line([x,y,x+r(12,262),y+r(-2,1)],pick(['#1c111333','#d9ac8333']),r(.5,2.1))})
  let X=780,Y=-528
  dot(X,Y,1262,rad(X,Y,1262,'#140f0e','#23181b','#795847','#271d18','#956f51'))
  for(let j=0;j<36;j++)line([X,Y,X+1262*C(j*T/36),Y+1262*S(j*T/36)],'#281d19',2)
  for(let l=0;l<7;l++)dot(X,Y+33+l*5,1197+l*3,'#150a0a27')
  dot(X,Y,1200,rad(X,Y,1200,'#dee2d8','#f3eee2','#edf2ea','#d7e7e8','#ebf1df','#bdd1dd'))
  for(let [r0,r1] of [[674,789],[1096,1193]]){
   for(let z=r0;z<r1;z+=.7)dot(X,Y,z,null,pick(['#0d2e5980','#304c7987','#16285448','#ffffec66']),r(.31,1.13))
   for(let rr of [r0-7,r0+1,r0+12,r1-16,r1-9,r1-1])dot(X,Y,rr,null,ink+'bc',r(.7,4.7))
   for(let k=0;k<371;k++)at(X,Y,.54+k*.006,1,()=>{
    for(let n=0;n<5;n++)line([r0+21+n*11,-3,r0+40+n*11,8],ink+'68',.9)
   })
  }
  for(let j=-7;j<=7;j++)at(X,Y,j*.275,1,()=>{fish(0,605,1.45,.05,'#a6b8c2');for(let l=0;l<8;l++)dot(r(-20,14),r(591,611),r(.7,3),ink)})
  for(let j=-7;j<=7;j++)at(X,Y,j*.29,1,()=>{
   let y=896+49*C(j*3)
   for(let b=0;b<3;b++)at(-27+b*31,y-r(0,15),.55,1,()=>path('M-15 9c-24 -15 1 -34 12 -23s0 19 -4 13 s5 -8 4 -4',null,ink,2.3))
   path('M-49 '+(y+4)+'q48 10 91 -6q37 -11 87 8q-38 -4 -68 -2q-84 15 -110 0Z',light,ink,2.4)
  })
  N(9431,()=>{let x=r(0,1600),y=r(0,710);if(Math.hypot(x-X,y-Y)<1199)line([x,y,x-3,y+4],ink+'19',r(.3,1))})
  glow(329,164,387,ivory,.47);glow(1067,369,411,'#d2e3eb',.56)
  dot(1332,628,88,rad(1294,564,149,ivory,'#d2dedd','#53636e'));dot(1332,628,64,rad(1310,594,83,'#283762','#081126',ink));o(1304,594,14,6,'#acc3ea85',null,0,-.61)
 }
 if(i===12){
  stock('#eddbb5','#a86a3e')
  let k='#4c2b1a',p='#985133'
  for(let x of [219,564,1321]){rect(x,0,9,720,vert(x,9,'#2a190709','#5927061f','#fffddd59','#f0d79800'))}
  for(let j=0;j<3;j++)dot(682+j*.75,372,202+j*1.7,null,k+'9d',.74)
  rect(514,230,337,331,null,k,1.3);line([479,373,902,373,682,174,682,595],k+'94',.74);line([481,561,866,561,536,196],k+'85',.74)
  line([858,233,927,233,927,562,870,562],k,.85)
  N(11,j=>line([917,233+32.9*j,935,233+32.9*j],k,.9))
  for(let [x,y,s] of [[673,161,'B'],[892,229,'D'],[950,230,'8'],[956,381,'d'],[865,468,'b'],[550,283,'a']])txt(s,x,y,13,k,'DejaVu Serif')
  function notes(x,y,d,n){
   const text=['Il moto del corpo si compone di due parti','e la forza del vento regge il suo peso.','Ogni parte si muove secondo la natura,','nel modo che fa il battimento delle ali.','La ruota disegna un cerchio nel tempo,','e il peso si porta da un lato all’altro.','Le proporzioni di questo uccello','somigliano a quelle d’una macchina.']
   at(x+d,y,0,-1,()=>{for(let l=0;l<n;l++)txt(text[l%text.length],0,18*l,15,k+'cd','DejaVu Serif','left',d)},1)
  }
  notes(114,36,298,8);notes(956,25,396,5);notes(440,607,482,6);notes(1155,563,272,5)
  at(831,99,-.084,1,()=>{
   path('M-37 -8 Q-206 -89 -389 -46 Q-305 -44 -260 -3 Q-161 -36 -39 8 M0 5 Q253 -53 391 12 Q229 7 50 49 M0 5 Q255 -28 374 13',null,k,1)
   for(let j=0;j<32;j++){let x=11*j,H=87-j*2.1;path('M'+x+' -2q'+(x*.1)+' '+H+' '+(x*.32+15)+' '+H+' Q'+(x+25)+' 0 '+x+' -2Z',null,k+'b9',.83)}
   path('M-33 -12q-49 6 -48 36q3 21 21 7l-4 21 q31 23 94 16l4 -71z M-61 30 q18 -33 77 9 M-80 29Q-95 29 -95 47L-76 35',null,k,2)
   N(43,j=>line([j*2-58,36,j*2-38,68],k+'80',.63))
  })
  at(1297,328,.04,.98,()=>{
   const head='M-74 190 Q-36 121 -93 118 Q-143 114 -113 87 L-124 75 L-111 58 L-150 49 L-116 -20 Q-96 -99 -14 -117 C97 -139 126 -31 72 41 Q26 84 59 183 M-111 -8 Q-86 -32 -50 1 Q-85 18 -111 -8 M-121 74 Q-91 57 -83 69 L-114 78 M-11 15 C56 -42 36 74 -1 59 Q-15 48 8 29'
   for(let j=0;j<3;j++)at(j*.75,-j*.28,0,1,()=>path(head,null,p+'bd',1))
   dot(-86,-4,8,p)
   for(let j=0;j<14;j++){let cx=r(-59,60),y=r(-78,-19);for(let n=0;n<4;n++)arc(cx,y,4+n*5,0,4+n*.48,p+'b4',.79)}
   N(91,j=>line([-10+j*.55,88+j*.83,39+j*.29,51+j*1.24],p+'7a',.74))
  })
  at(256,429,0,1,()=>{
   const horse='M-172 94L-137 1Q-179 -78 -125 -103 Q-58 -81 25 -112 Q70 -236 126 -151 L185 -119 L161 -97 L123 -115 Q94 -118 85 -42 L70 -6 L90 99 L77 101 L42 3 Q-40 11 -92 -2 L-153 98Z M-148 -91 Q-232 -57 -218 29 Q-176 22 -155 -21 M107 -171 L104 -191 L132 -150'
   for(let j=0;j<4;j++)at(j*.66,-j*.69,0,1,()=>path(horse,null,p+'a3',1))
   N(35,j=>line([-92+j*5,-53,-60+j*5,-2],p+'83',.85));dot(142,-140,3,p)
  })
  for(let j=0;j<25;j++)o(270+j*8,611,10,17,null,k,.68,-.3)
 }

 if(i===13){
  stock('#e2a844','#d7af68')
  for(let j=0;j<23;j++){
   let x=j*76,y=212-r(0,88),c=pick(['#cbbbe8','#94cdeb','#eac2ec','#f7c3b0'])
   for(let z=0;z<3;z++)o(x,y+z*31,42+z*22,56,rad(x-19,y,99,'#f7e7db',c,'#ac8595'),'#5a5167',1)
  }
  N(16,j=>{let x=j*117,y=r(71,105);path('M'+x+' '+y+'q22 -22 31 6 q-13 22 -28 3 t-33 -14q-28 2 -29 12q39 -7 58 6',ivory,blue,1)})
  rect(0,208,1600,512,lin(208,700,'#8fad63','#becc88','#9db46a'))
  N(1424,j=>{let x=r(0,1600),y=r(220,689);let c=pick(['#b41927','#f6f5d0','#e97019','#2d4f94']);line([x,y,x-6,y-8,x,y,x+4,y-12],jade,.96);o(x,y-10,3.4,5,c,umber,.54)})
  let p=[-22,563,464,563,687,373,911,373,1100,563,1632,563];line(p,'#7e8054',42);line(p,'#ffe2a6',40)
  rect(571,359,389,205,jade,sun,2);rect(581,371,369,182,lin(367,542,'#334c64','#496078','#4c7587'),ivory,2)
  for(let k=0;k<18;k++){let d='M585 '+(379+k*10);for(let n=0;n<12;n++)d+=' q7 -5 15 0t15 0';path(d,null,'#e3edb860',.7)}
  for(let k=0;k<5;k++)fish(r(600,911),r(386,531),.7,r(0,T),'#fa9c36')
  for(let x of [174,487,1164,1431]){rect(x-4,203,9,88,umber);o(x,151,19,123,jade,umber,1);N(183,j=>dot(x+r(-12,12),r(90,238),1.35,'#457b40'))}
  rect(1223,138,179,149,blue,cream,3)
  path('M1219 138Q1197 79 1312 49Q1421 79 1403 138Z',vert(1210,200,jade,'#6eced3',jade),umber,1)
  path('M1260 273V196L1310 152L1360 196V273Z',navy,sun,4)
  for(let z=0;z<12;z++)star(1233+14*z,141,7,sun,7,0,umber,.7,.68)
  for(let x=232;x<600;x+=96)at(x,177,0,x===424?1.17:.93,()=>{
   const c=pick([jade,'#a62225','#254277'])
   path('M-32 -40Q-2 -74 20 -42L38 54L-36 54Z',c,umber,1.2)
   for(let j=0;j<6;j++)bloom(-9,19-j*10,4,sun,umber,5)
   o(1,-68,17,25,'#f9d9a9',umber,1);path('M-12 -66Q-21 -45 1 -34Q17 -43 14 -59L5 -52Z',black)
   for(let j=0;j<3;j++)o(-2,-83-j*3,25-j*3,12,ivory,umber,.9,-.17*j)
   star(3,-89,7,sun,6,0,umber,1.4);line([-9,-71,-4,-70],umber,2);dot(11,-70,1.7,umber)
   line([-19,-26,-19,5,24,-17],umber,14);line([-19,-26,-19,5,24,-17],c,12);dot(25,-17,6,'#f8d2a9',umber,1)
   rect(-31,7,57,8,sun);o(-17,56,13,4,black);o(22,56,13,4,black)
  })
  for(let y of [21,693]){
   rect(0,y-17,1600,45,y>400?'#af241e':'#2354a5',ivory,6)
   for(let x=0;x<1600;x+=79){path('M'+x+' '+y+' q41 -17 59 6 t20 -6',null,sun,2);star(x,y,13,sun,6,0,umber,.68)}
  }
 }
 if(i==14){
  rect(0,0,1600,720,rad(416,177,940,'#b88650','#63471d','#241916','#0b0b13'))
  rect(225,-21,399,346,lin(0,326,'#acbab8','#e8d8af','#ffd37c'))
  for(let x of [226,336,519,622])solid(x-9,-4,23,343,...golden)
  trim(206,96,430,18);trim(182,311,485,33)
  for(let j=0;j<14;j++){
   let x=150+j*11,y=433-j*22
   path('M'+x+' 0 Q'+(x-111)+' 250 '+(x-113)+' '+y+' L0 390 V0Z',vert(x-89,117,'#1c1215','#902820','#48221f','#190f0c'))
  }
  rect(0,393,1600,121,lin(392,516,'#66382d','#ab623a','#281519'))
  let brass=vert(1030,290,...golden)
  function grape(x,y,d,p){
   o(x+15,y+d*.85,d*1.6,d*.41,'#160b0a8d')
   dot(x,y,d,rad(x-d*.43,y-d*.43,d*1.54,...p))
   o(x-d*.52,y-d*.55,d*.155,d*.082,'#fffcdcbe',null,0,-.61)
  }
  for(let x of [386,945]){
   path('M'+x+' 389 v-105 q-116 -23 -64 -175 h130 q47 167 -61 175 v105 l78 13 h-164Z',vert(x-82,164,'#fffedda1','#ffc96913','#fffbd054','#fffef103','#ffe099a8'),ivory+'aa',2.6)
   path('M'+(x-72)+' 182 q72 6 145 0 q-5 99 -73 99 q-66 -5 -72 -99',rad(x+18,237,86,'#ed4630','#710f18','#160814'))
   o(x,180,72,7,'#b0271f',sun+'91',2);o(x,110,65,7,null,ivory,3)
   o(x-55,141,8,22,ivory+'ef',null,0,.2);glint(x-53,146,21)
   o(x,399,76,8,null,ivory+'9b',2)
  }
  at(1301,430,0,1,()=>{
   let metal=vert(-146,292,'#252533','#94bcc5','#fff8d1','#89614a','#38251e','#614341','#171922','#f6cb7e')
   path('M92 -116 C284 -234 128 -296 62 -224',null,metal,24)
   path('M-86 0 Q-54 -17 -78 -34 C-248 -168 -31 -156 -101 -241 L-183 -278 L88 -278 Q36 -199 106 -154 Q178 -65 65 -28 L99 0Z',metal)
   o(-45,-277,136,16,navy,ivory,2);trim(-81,-215,149,14);trim(-112,-16,210,17)
   N(8,j=>arc(0,-162,70+4*j,.2,2.9,sun+'6d',1.5));glint(-88,-153,40)
  })
  const redfruit=['#ffdb95','#e85117','#7b1910','#2b1110','#d97326'],lemon=['#fffad4','#ffd446','#df8812','#6d3015','#e98622']
  for(let x of [77,1162,1472,846,491])grape(x,378,82,pick([redfruit,lemon]))
  for(let x of [221,750,1352]){
   let colors=x===750?['#e8fda1','#aeaf31','#495622','#151317','#674117']:['#d9838f','#5d2b4e','#140e1f','#090814','#522320']
   for(let d=0;d<5;d++)for(let j=-4+d;j<=4-d;j++)grape(x+j*41+r(-11,11),435-d*32+r(-7,7),r(21,32),colors)
  }
  for(let x of [414,1014]){
   grape(x,423,62,lemon);o(x-7,418,61,53,ivory)
   N(10,j=>at(x-7,418,j*.6283,1,()=>path('M4 0 L49 -15 Q61 1 48 15Z',lin(-18,19,'#ea8312','#ffd752','#efa827')),.92))
  }
  glow(341,119,477,'#ffdb84',.55);shaft(259,15,114,427,'#ffe1a1',.31)
  floor('#6b3c1f','#5e2918','#241112','#ffca71',364,true,.49)
 }
 if(i===15){
  rect(0,0,1600,720,rad(754,338,647,'#ffffbc','#ffc351','#d85c21','#69201c'))
  for(let x=100;x<1600;x+=245)line([x,32,x,562],'#60201b42',1)
  for(let j=0;j<4;j++)glow(820+j*51,159,68,'#bb3614',.21)
  let ink='#231013',och='#943415'
  rect(343,291,148,267,och,ink,5);rect(367,323,102,232,'#ffb635',ink,4)
  for(let y of [204,272])at(408,y,0,y<230?.73:1,()=>{
   rect(-96,-38,202,87,och,ink,5)
   path('M-151 -45 Q-118 2 -80 -25 H80 Q118 2 151 -45 Q117 -20 91 -68 H-91 Q-117 -20 -151 -45Z','#224928',ink,4)
   for(let x=-96;x<=96;x+=11){line([x,-63,x,-26],sun,2);dot(x,16,4,sun)}
   rect(-93,28,186,14,ink)
  })
  rect(386,314,54,83,ink,sun,1.2);txt('长',414,339,20,sun);txt('亭',414,373,20,sun)
  let wood=['#220606','#87351b','#391010','#220e0b']
  for(let x of [0,1297]){solid(x,0,306,630,...wood,...wood);N(16,j=>line([x+19*j,0,x+19*j,630],'#ffcc6a34',2))}
  for(let x of [255,1345]){
   rect(x-29,115,58,402,'#190a0d',sun,2)
   Array.from(x===255?'双手对舞百万兵':'一口道尽千古事').forEach((c,j)=>txt(c,x,158+j*52,31,sun))
  }
  rect(0,0,1600,95,lin(0,90,'#350e0b','#752614','#2c0c0c'))
  trim(0,85,1600,10)
  N(51,j=>{let x=32*j;line([x,7,x+21,7,x+21,22,x+7,22,x+7,14,x+13,14],sun,2);o(x,97,14,11,null,ink,4)})
  for(let x of [538,1060])path('M'+(x-161)+' 31q161 94 322 0',null,'#ad2417',16)
  rect(652,8,296,72,ink,sun,2);rect(657,13,286,62,null,sun,1);txt('灯 影 千 秋',800,43,40,sun)
  glow(748,319,370,ivory,.73)
  rect(0,560,1600,160,lin(560,720,'#511911','#270809','#09060b'))
  trim(0,560,1600,14);trim(0,610,1600,12)
  for(let x=0;x<1600;x+=41)path('M'+x+' 608q19 -62 39 0q-20 -30 -39 0',null,sun,1.2)
  for(let j=0;j<28;j++)at(j*61,667+r(-12,18),r(-.11,.12),r(.84,1.1),()=>{
   let c='#0e090b';path('M-58 80Q-56 27 -13 23L-12 9H12V22Q57 38 59 91Z',c,'#946641',1.3)
   o(0,0,26,32,c,'#744020',1);if(j%3===0)dot(2,-32,13,c);if(j%5===0)poly([-34,-14,0,-48,37,-11],c)
  })
 }
 if(i===16){
  sky(['#20395a','#4d7b99','#d9ac7d','#f7dcaf'],333)
  dot(780,192,122,'#fff4c8');glow(780,174,277,'#ffab61',.85)
  const fuji='M475 364 Q865 251 973 84 L1018 79 Q1220 282 1515 340Z'
  path(fuji,vert(569,795,'#fabd7a','#a38573','#4f5268','#242448','#212145'))
  clip(fuji,()=>{
   let a=[505,0,1485,0]
   for(let x=1482;x>=505;x-=9)a.push(x,150+pow(A(x-1006),1.16)*.57+r(-14,27))
   poly(a,lin(80,260,ivory,'#bda6a2','#6487a8'))
   N(840,j=>{let x=r(570,1460),y=r(140,347),sx=(x-1005)*.2;line([x,y,x+sx,y+r(16,71)],pick(['#0e16381e','#13184328','#e9d4ad54']),r(.5,4))})
  })
  rect(0,216,1600,167,lin(216,369,'#fac78500','#f2ab7099'))
  rect(0,317,1600,175,lin(317,491,'#315b79','#2a7898','#112553'))
  N(930,j=>{let x=r(0,1600),y=r(310,451);line([x,y,x+r(11,99),y],pick(['#edf1dd83','#1e2f665a','#42bfd789']),r(.6,3))})
  function great(x,y,d,flip=1){
   at(x,y,0,d*flip,()=>{
    let surf='M-663 0 C-258 -71 -300 -340 -92 -391 Q90 -454 153 -249 Q46 -311 -10 -206 C-58 -80 191 -116 527 0 Z'
    path(surf,lin(-391,-3,'#e9f7eb','#44b5bd','#115580','#14234b','#24395e'))
    clip(surf,()=>{
     for(let j=0;j<148;j++)path('M'+(-628+j*6)+' 29 C'+(-255+j*1.94)+' -78 '+(-287+j*.96)+' '+(-385+j*.71)+' '+(-73+j*.57)+' '+(-383+j*.43)+' Q74 -383 145 -244',null,pick(['#f8ebce9d','#1e306b95','#007596b7','#111e4c9d']),r(.7,5))
     rect(-640,-371,1324,380,lin(-371,-31,'#fbfddd57','#c5f1fa00','#13214990'))
    })
    for(let j=0;j<3;j++){
     N(37,z=>{let a=3.42+z*.077,b=159+13*S(z*.53)+j*8,x=-43+b*C(a),y=-195+b*S(a)
      path('M'+x+' '+y+' q25 9 31 35 q2 -42 -16 -56Z',j?ivory:'#9fcfd5')
     })
    }
    N(1700,j=>{let a=r(3.4,6.25),d=196+rand()**4*107+r(-16,11),xx=-28+d*C(a),yy=-202+d*S(a);dot(xx,yy,r(.25,j%3?3.3:9.7),pick(['#eff4e2','#faf2e1','#aad8db','#fff9df']))})
    N(76,z=>{let x=-413+z*11,y=-51+22*S(z*.22);N(21,()=>dot(x+r(-20,20),y+r(-14,29),r(.6,7),pick(['#fff4d2','#64b2c5','#b9e9ed'])))})
   },d)
  }
  great(1363,502,.48,-1);great(415,502,1.02)
  glow(620,154,392,'#fcbb6d',.49);glow(423,83,197,ivory,.41)
  floor('#3c5368','#26405a','#13203b','#ffddac',663,true,.61)
 }
 if(i===17){
  sky(['#82b1d4','#d4e4c8','#ffebbf'],280)
  rect(0,265,1600,205,lin(265,471,'#adbeac','#75acb2','#57a4b9','#206797'))
  for(let j=0;j<48;j++)leafy(j*36,227,r(25,62),'#729560','#57775a','#c8d466',.51)
  N(4700,()=>{let x=r(0,1600),y=r(265,477);o(x,y,r(2,15),r(.3,1.9),pick(['#5f96ac','#86bac1','#fff1b4','#91cabc','#c9d9ba']))})
  function sail(x,y,s){
   at(x,y,0,s,()=>{
    poly([-83,0,79,0,43,16,-54,16],umber)
    line([0,2,0,-171],navy,3)
    path('M-5 -160 Q-4 -66 -83 -13 L-6 -20Z',vert(-79,72,'#c57833',ivory,'#ffce82'))
    path('M6 -142 Q54 -81 66 -21 L7 -17Z',vert(0,62,'#d0835a','#e5d9b4',ivory))
    poly([0,-167,37,-158,0,-149],'#d74025')
    N(132,j=>{let x=r(-45,45),y=r(21,106);o(x,y,11,1.6,ivory+'8f')})
   })
  }
  sail(869,333,.8);sail(591,307,.52);sail(1293,307,.65)
  rect(0,428,1600,78,lin(422,495,'#a9b74d','#586e36'))
  for(let x of [36,324,497,1204,1456,1556]){
   let c=vert(x-41,85,'#ffd77e','#9a6836','#51423d','#25372f')
   path('M'+(x-46)+' 484 q58 -78 -16 -520 h84 q33 294 11 485Z',c)
   for(let j=0;j<5;j++)line([x,357-r(0,144),x+r(-169,163),37],c,15)
   for(let j=0;j<5;j++)leafy(x+r(-139,86),r(13,171),r(64,155),pick(['#507646','#77a836']),'#234d49','#e7da52',1.4)
  }
  N(4800,()=>{let x=r(0,1600),y=r(437,512);o(x,y,r(1,7),r(.4,3),pick(['#789e2c','#d3c543','#528434','#39574a','#ffbd32','#78a230','#32683f']),null,0,r(-2,.3))})
  glow(551,137,407,'#ffe178',.65);shaft(331,0,155,432,'#ffec92',.38)
  floor('#b99850','#938344','#49493a','#ffffb9',538,false,.26)
  for(let k=0;k<19;k++){let x=r(0,1600),y=r(519,707);o(x,y,r(21,301),r(5,48),'#18365246')}
  N(41348,()=>{let x=r(0,1600),y=r(0,720);o(x,y,r(1,4),r(1,4),pick(['#fffae333','#fdc25944','#10377c24','#065b903e','#3a919631']),null,0,r(-.4,.4))})
 }
 if(i===18){
  rect(0,0,1600,720,lin(0,415,'#060e3d','#132466','#166394','#46a7ab'))
  const colors=['#102057','#1768ab','#1c416f','#3c8bb7','#154c9f','#284b9c','#95d2d2','#2a609a','#539ba7']
  function brush(x,y,a,d,w,c){
   let x2=x+d*C(a),y2=y+d*S(a)
   line([x,y+2,x2,y2+2],'#09123885',w+1)
   line([x,y,x2,y2],c,w);line([x,y-w*.22,x2,y2-w*.22],'#fff5a450',w*.23)
  }
  N(12842,j=>{let x=r(0,1600),y=r(0,417),a=.35*C(x/95+y/51)+.41*S(x/47)+.11*S(y/16);brush(x,y,a,r(8,29),r(1.5,6),pick(colors))})
  function whirl(x,y,s,n){
   at(x,y,0,s,()=>{
    for(let k=0;k<n;k++){let a=k*.016,d=181-172*k/n+r(-28,27);brush(d*C(a),d*S(a),a+1.7,r(11,35),r(2,9),pick(['#bcdfd8','#58b2b7','#2375b0','#d3deb9','#004cad','#3d98be']))}
   },s*.59)
  }
  whirl(808,173,1.36,1422);whirl(340,239,.94,988)
  function astrum(x,y,d){
   glow(x,y,d*2,sun,.75);dot(x,y,d*.62,rad(x,y,d*.62,ivory,'#ffe97f','#f6bb36'))
   N(261,j=>{let a=r(0,T),l=r(.41,1.4)*d;brush(x+l*C(a),y+l*S(a),a+1.69,r(.06,.36)*d,r(.023,.117)*d,pick(['#dfbc60','#ffffb5','#d6d38a','#819f81','#dac341']))})
   dot(x,y,d*.35,ivory)
  }
  for(let [x,y,d] of [[331,97,47],[588,171,26],[826,45,21],[954,269,35],[1319,125,93],[1090,92,32],[1515,210,52],[76,164,39]])astrum(x,y,d)
  for(let j=0;j<4;j++){
   let pts=[0,508]
   for(let x=0;x<=1630;x+=10)pts.push(x,321+j*31+37*S(x/136+j)+26*S(x/77+j*4))
   pts.push(1640,512);poly(pts,['#3684b0','#1e527e','#173461','#0d1a39'][j])
  }
  for(let j=0;j<40;j++){
   let x=j*43,y=406+27*S(j*.46)+r(-21,21)
   solid(x,y,56,512-y,'#206886','#0b203d','#122552')
   poly([x-4,y,x+18,y-(j===21?167:29),x+64,y],navy)
   for(let n=0;n<3;n++){let xx=x+7+n*13;rect(xx,y+9,7,14,pick([sun,'#040921',ivory]));if(n%2)glow(xx,y+15,29,'#ffc83f',.5)}
  }
  for(let X of [254,1488])for(let j=0;j<116;j++){
   let x=X+r(-99,83),y=39+A(x-X)*3.9+r(-38,126)
   path('M'+x+' 508 Q'+(x-87)+' '+(y+121)+' '+x+' '+y+' Q'+(x-26)+' '+(y+101)+' '+(x+33)+' 505Z',pick(['#11162b','#091031','#11293e']),pick(['#1b5e63','#11243b','#173e66','#425539']),r(.9,3.5))
  }
  glow(553,153,358,'#67aefa',.33)
  floor('#1f5381','#0b234c','#060c25','#ffcf5d',423,true,.72)
 }
 if(i===19){
  rect(0,0,1600,720,lin(0,721,'#122e26','#42604a','#152921'))
  for(let x=0;x<1600;x+=52)line([x,0,x,720],black+'96',2)
  let k='#482519',ap='#ebc998',cy='#668265',pr='#af613c'
  function lettering(s,x,y,sz,c,w=560){
   for(let j of [-2,2])for(let q of [-2,2])txt(s,x+j,y+q,sz,k,'DejaVu Serif','center',w)
   txt(s,x,y,sz,c,'DejaVu Serif','center',w)
  }
  for(let x of [191,1409]){
   rect(x-150,50,300,552,x<800?'#c38765':'#ddb672',k,2)
   for(let y of [50,571])rect(x-149,y,298,31,'#b15e44')
   if(x<800){
    txt('VÉLODROME',x,132,33,k,'DejaVu Serif')
    rosette(x,283,128,16,ap,pr,cy)
    txt('BUFFALO',x,449,49,ap,'DejaVu Serif')
    txt('COURSES  ·  DIMANCHE',x,514,17,k,'DejaVu Serif')
   }else{
    txt('GRAND',x,164,52,k,'DejaVu Serif');lettering('BAL',x,278,103,pr,257)
    txt('DU VÉLO-CLUB',x,385,31,k,'DejaVu Serif')
    for(let j=-2;j<=2;j++)bloom(x+51*j,488,21,ivory,pr,5)
   }
  }
  rect(367,0,866,682,'#ecd4ad',k,4)
  rect(384,25,830,150,'#9caa88',k,2)
  rect(386,570,821,29,'#c98568',k,1)
  for(let x of [375,1199])for(let j=0;j<64;j++)for(let z=0;z<3;z++)rect(x+z*8,10+j*10,8,10,pick([ap,ivory,cy,sun,pr]),k,.6)
  for(let y of [9,656])for(let j=0;j<83;j++)for(let z=0;z<3;z++)rect(377+j*10,y+z*8,10,8,pick([ap,ivory,cy,sun,pr]),k,.6)
  for(let x of [390,1206])for(let y of [23,653])rosette(x,y,23,8,ap,k,pr)
  const cx=766,yy=357
  dot(cx,yy,222,'#d49a4f',k,3);ring(cx,yy,211,39,'#fff8c0',0,4)
  dot(cx,yy,198,pr,k,2);dot(cx,yy,178,'#95ad91',k,2)
  for(let q=0;q<16;q++)for(let j=0;j<5+6*q;j++)at(cx,yy,j*T/(5+6*q),1,()=>rect(q*10,-4,9,8,pick(['#cbceab','#8a9879','#e3dcc2','#a9b292','#c09864']),'#55473372',.8))
  for(let z of [-1,1])at(783,553,0,z,()=>{
   path('M319 8q-69 -69 -36 -217q50 -162 24 -158',null,cy,5)
   for(let j=0;j<7;j++)at(298+24*C(j),-51-j*42,-1.2+j*.18,1,()=>path('M0 0q-32 -35 -69 -19q21 19 69 19Z',cy,k,1.4))
   for(let q=0;q<5;q++)bloom(307+31*S(q),-324+61*C(q),34,'#fdf2dd',k,6,q)
  },1)
  lettering('CYCLES',800,54,44,ivory);lettering('PÉLICAN',800,125,87,sun)
  txt('鹈 鹕 牌 自 行 车  ·  质 保 六 千 年',800,626,27,k)
  for(let j=0;j<24;j++)star(424+32*j,584,9,sun,4,0,k,1)
  N(13124,j=>{let x=r(0,1600),y=r(0,720);dot(x,y,r(.41,1.63),pick(['#50221117','#fffeed36']))})
 }

 if(i===14){
  let p=[]
  for(let x=0;x<=1600;x+=5)p.push(x,454+8*S(.03*x)+14*S(.017*x))
  poly([...p,1600,720,0,720],lin(440,720,'#c7ae81','#fff2b8','#b59c6a','#947653'))
  for(let x=-140;x<1670;x+=54){
   let dx=44*S(x*.031)
   path('M'+x+' 456l'+dx+' 284',null,'#40201b0e',58)
   for(let n=0;n<15;n++)path('M'+(x+n)+' 464l'+dx+' 284',null,'#45272104',12)
  }
  N(330,j=>line([0,453+j,1600,453+j],'#34161019',.43))
 }
 if(i===16){
  at(255,94,0,1,()=>{
   rect(-57,-67,116,215,'#feefcacf',umber,1)
   rect(-53,-63,108,207,null,umber,.89)
   ;[...'鹈鹕三十六景'].forEach((a,j)=>txt(a,26,-45+j*33,24,umber))
   ;[...'神奈川冲浪里'].forEach((a,j)=>txt(a,-24,-46+j*33,19,umber))
  })
  for(let [X,Y,A,s] of [[361,392,-.53,1],[1196,576,.04,1.2]])at(X,Y,A,s,()=>{
   path('M-132 -29Q-27 8 146 -23Q103 23 -76 6Z','#c09868',navy,1.8)
   for(let j=-6;j<=5;j++){
    let x=j*15,y=-25
    o(x,y,8,15,'#75859a',navy,1,.5);dot(x+7,y-14,6,ivory,navy,1);line([x,y,x+43,y+55],navy,2)
   }
  })
 }
 if(i===17){
  rect(0,455,1600,265,lin(453,710,'#a9b620','#81a143','#395b35','#163e3c'))
  N(22620,j=>{let x=r(0,1600),y=r(440,719);dot(x,y,r(.7,3),pick(['#d1cc3879','#b5624480','#582faa5b','#ffe85a62','#38875885','#28517383']))})
  for(let x of [295,436,1030,1466]){
   o(x+67,502,97,11,'#14173845')
   poly([x-21,497,x-2,414,x+4,417,x+27,501],pick(['#533679','#c65d41','#ffdda0']))
   o(x,432,8,14,'#493764');line([x+4,430,x+10,445,x-7,438],navy,4);dot(x,414,7,'#f8bb76');o(x,409,13,3,navy);rect(x-7,398,14,12,navy)
  }
 }
 if(i===18){
  rect(0,499,1600,225,lin(499,720,'#8e7842','#bb9144','#18352d','#0e242b'))
  N(10553,j=>{let x=r(0,1600),y=r(477,720);line([x,y,x+(y<580?17:8),y+(y<580?2:-23)],pick(['#ffdb7559','#476aab71','#181641c9','#d5c67381','#588d598c']),r(.71,3.5))})
  rect(265,425,201,109,'#bbc8c0',navy,3)
  poly([245,443,284,365,415,359,481,439],'#a1934f',navy,3)
  for(let j=0;j<52;j++)line([287+j*2.4,367,258+j*4.1,438],pick([sun,navy,'#7a7345']),1.9)
  rect(303,462,69,57,sun,navy,5);rect(402,461,36,72,blue,navy,3)
  line([303,492,372,492],navy,4);line([338,463,338,519],navy,4)
 }
 rect(0,0,1600,720,rad(740,354,899,'#0c153100','#190c1c04','#090f246b'))
 rect(0,0,1600,720,lin(0,720,'#120d243d','#180e1600','#08203d00','#0b0d2376'))
 g.restore()
}
function middleSwirls(t){
 if(i===11){
  let x=510+142*S(t*1.8),y=285+70*C(t*3.6)
  alpha(pulse(.75,8.2,t,.83),()=>at(x,y,-1+.11*S(1.52*t),1,()=>{
   o(98,37,148,8,'#0b0d2732')
   path('M0 0Q17 -17 91 -17L91 17Q34 16 0 0Z',grad(0,0,84,0,'#0a1030','#293456','#ab9d83','#f1e1be'))
   rect(90,-15,603,30,grad(0,-15,0,15,'#472915','#b37d44','#f4cf73','#8a4b1c','#412817'))
   rect(84,-16,33,32,grad(0,-16,0,16,'#251b19','#945f31','#281614'))
   for(let y of [205,349,497])rect(y,-15,3,30,'#492312')
  }))
  return
 }
 g.save()
 for(let [x,y,s,dir] of [[808,173,1.36,1],[340,239,.94,-1]]){
  at(x,y,0,s,()=>{
   for(let j=0;j<195;j++){
    const rad=13+165*mod(.618033989*j,1),
      a=dir*(3.92699*t*.42-rad*.044)+j*2.0943951+.2*C(j*811.11)+.11*S(j*.71+t*2),
      z=rad*(1+.026*S(t*3+j)),w=3+2*C(j*2.166+t),
      b=a+.39*S(j*676)+1.5,L=13+11*C(j*1.26),X=z*C(a),Y=z*S(a)
    line([X,Y,X+L*C(b),Y+L*S(b)],['#f7e18fbf','#9ce3f5b0','#fff9dcbc','#133568d4','#357bbcbd'][j%5],w)
   }
  },s*.59)
 }
 g.restore()
}
