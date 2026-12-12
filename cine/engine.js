// Camera, motion and actor staging. Scene-local time and global drivetrain.
const scale=1.5, width=1920,height=1080,frame=canvas(width,height),world=canvas(width,height),actors=canvas(width,height),aux=canvas(width,height)
const backplates=new Map(), tone=require('./tone.node').process
const roles=[[765,475,.77],[978,560,.91],[1035,546,.95],[1022,555,.77],[999,558,.75],[1018,420,.76],[965,555,.83],[924,560,.78],null,[990,542,.53],[905,560,.79],[981,559,.79],[990,560,.74],[1001,559,.82],[952,564,.81],[922,557,.84],[1004,547,.74],[999,557,.89],[963,563,.9],[897,552,.91],[970,548,.77],[955,552,.85],[963,558,.83],[845,515,1],[962,557,1.13],[961,546,.88],[951,559,.63],null,[858,367,.60],null]
function bgFor(n){
 if(backplates.has(n))return backplates.get(n)
 const bg=canvas(2400,1080);ctx(bg,scale);setup(n);t=0;seed=100+i
 if(n<10)ancientBG();else if(n===11)porcelainBG();else if(n<20)middleBG();else if(n===21)cinemaLot();else modernBG()
 bg.data()
 if(n==8){
  const tmp=canvas(480,1080);ctx(tmp)
  g.drawImage(bg,0,0,480,1080,0,0,480,1080);g.globalCompositeOperation='destination-in'
  rect(0,0,480,1080,grad(0,0,480,0,'#ffffff00','#ffffffff'))
  ctx(bg);g.drawImage(tmp,1920,0);bg.data();g.drawImage(bg,1920,0,480,1080,0,0,480,1080);bg.data()
 }
 if(backplates.size>=2)backplates.delete(backplates.keys().next().value)
 backplates.set(n,bg);return bg
}
function pos(n,m=camera(starts[n]+t),raw=false){
 const envelope=pulse(.78,8.8,t,1.52),u=pulse(2.15,7.76,t,1.18),wind=pulse(1.3,8.47,t,1.31)
 let x=546+envelope*(13*S((t-2)*1.04)+31*S(i*41)+12*C(t*.56)),y=560,s=.769,turn=0,cam=0,fade=1,
 [cx,cy,cs]=roles[n]||[1999,520,0],pan=cl((t+2.64)/14.4)*320,act=u,rev=0,move=1
 cx+=360*e(2.83,-.39,t)+(.08-.023*t)*160
 if([1,3,4,6,7,10,13,14,15,16,17,18,19,20,21,22,25,26].includes(i))cx-=91*e(6.83,10.58,t)
 if(i==0){
  pan=8+296*e(0,15,t);x=546-903*pow(cl((6.7-t)/2.04),1.9)
  cx=439-pan-720*e(4.00,4.95,t);cy=531;cs=1.09;act=pulse(5,7.45,t,.48)
  s+=.02*pulse(4,10,t,1.2)
 }
 if(i==1){x+=31*wind;cx-=43*u}
 if(i==2){cx-=40*u;x+=44*wind}
 if(i==3){s-=.07*envelope;cx+=115*pulse(1.04,3.34,t,.58)+518*e(6.59,8.67,t);x+=93*pulse(1,6.4,t,1.9)-25*pulse(5.2,8.65,t,1.34)}
 if(i==4){cx=1274-pan;cy=431;cs=.647;x+=98*pulse(4.6,8.68,t,1.3);y-=29*pulse(4.2,5.09,t,.43)}
 if(i==5){y-=wind*(43+19*S(t*2));cy+=19*S(t*1.86);turn=.043*C(t*2.06)*wind;cx-=78*wind;x+=126*pulse(4.1,8.7,t,2.1)}
 if(i==6){x+=67*u}
 if(i==7){cx-=67*u;x+=49*wind;cam=0;cy=551}
 if(i==8){
  let v=pulse(1.5,8.16,t,1.26);pan=mod(pan+1400*e(1.9,7.92,t),1280)
  s=mix(s,.189,v);y=mix(y,498,v);x+=v*44*S(1.81*t)
 }
 if(i==9){x+=87*u;cx-=26*wind;cy+=4*S(t*2.75);turn=.22*pulse(2.68,4.96,t,.79);y-=turn*69}
 if(i==10){
  cx-=18*pulse(1.4,5.09,t,.7);cs-=.11*wind
  const crash=pulse(4.98,8.7,t,1.38);cx=mix(cx,414-pan,crash);cy=mix(cy,171,crash)
  cs-=.35*crash;cam=-T*crash; x+=70*wind
 }
 if(i==11){rev=1.25*e(2.1,5.15,t);x+=158*pulse(5.15,7.29,t,.91)}
 if(i==12){let flight=e(3.37,5.33,t)*e(6.14,5.49,t);y-=flight*142;turn+=(-.18*pulse(3.02,5.24,t,1)+.15*pulse(5.12,6.31,t,.5));x+=113*pulse(3.3,8.4,t,1.94);y-=12*pulse(6.16,6.6,t,.22)}
 if(i==13){let v=pulse(1.91,7.97,t,1.34);x=mix(x,762-pan+62*S((t-4)*1.3),v);y-=v*112;turn-=.285*pulse(1.73,3.59,t,.79);turn+=.2*pulse(6.4,8.41,t,.74)}
 if(i==14){x+=59*wind;cx=992-pan;cy=558;cs=.81}
 if(i==15){x+=120*pulse(3.11,7,t,1.57);cx+=59*wind+684*e(6.61,8.41,t)}
 if(i==16){y+=12*S(t*3)*envelope;turn=.073*C(t*3)*envelope;x+=82*pulse(3.17,7.6,t,1.68)}
 if(i==17){x=546+113*e(1.16,3.47,t)-42*e(3.47,3.86,t)-71*e(6,8.53,t);turn=.093*pulse(3.4,4.53,t,.28)}
 if(i==18){x+=58*u;cx-=45*wind}
 if(i==19){cx=966-pan;cs=.83;x=mix(x,675-pan,wind);y+=4*wind}
 if(i==20){turn=.028*C(t*11)*wind}
 if(i==21){x+=82*pulse(1.38,5.58,t,1.35)-53*pulse(4.4,7.46,t,.8)}
 if(i==22){x+=64*wind}
 if(i==23){cx=845+194*e(4.17,5.49,t);cs=.93;cy-=52*e(4,6,t);x+=38*wind}
 if(i==24){x-=83*wind;cs+=.15*u;cy+=82*u;cx+=720*e(6.92,8.17,t)-25*wind}
 if(i==25){cx+=74*wind;y-=99*wind*A(S((t-1.3)*1.16));turn=-.15*wind*C((t-1.3)*1.16);cy-=21*A(S(t*1.72))}
 if(i==26){let d=cl((t-3.54)/1.12);y-=380*d*(1-d);x+=116*wind;turn=.12*S(T*d-P/2)*S(P*d)}
 if(i==27)pan=160
 if(i==28){
  let l=pulse(3.2,7.68,t,1.45),hold=pulse(1.27,12.8,t,1.47)
  act=l;pan=84+88*e(-2.55,3.63,t)+145*e(9.6,15.5,t)
  x=546+19*hold+13*l;cy=383+6*l-4*A(S(10*t))*l;cs=.61
  cx=1044-pan-53*l;turn=-.206*l;y=560-17*l
  rev=-(cl((t-2.31)/8.4)*7);fade=1
 }
 if(i===29) {
  pan=100+82*e(-2.5,2.7,t)
  act=0
 }
 const edge=m.surge,carry=m.match*(m.tracking-x)
 // Small changes of pace keep the silhouettes moving through the encounters.
 const mid=[0,8,15,24,27,28,29].includes(n)?0:pulse(2.27,6.82,t,1.18)
 const approach=mid*(t-4.42)*36
 x=m.tracking+(x+approach-566)*(1-m.match)
 s=mix(s,.769,edge)
 y=mix(y,560,edge)
 turn=mix(turn,0,edge)
 if(!raw&&i>0&&i<27){
  const dx=followOffset(i,t)
  x=m.tracking+dx
  if(i!==8)pan-=dx
  else pan=mod(pan-dx,1280)
 }
 if(i===0&&t>9.6)x=m.tracking-20*(1-m.match)
 if(i===28){
  x=m.tracking
  pan-=x-578
 }
 if(i===27){
  const q=mapTravel(t)
  x=mix(m.tracking,q.X+q.scroll,q.v);y=mix(y,q.Y+24,q.v);s=mix(s,.104,q.v)
 }
 if(i===29&&t>1.6){
  const pt=flightPath(t)
  x=mix(m.tracking,pt.x,e(1.61,2.87,t));y=pt.y;s=pt.s;turn=pt.turn
 }
 act*=1-edge
 return {x,y,s,cx,cy,cs,turn,cam,pan,fade,act,rev,carry,edge}
}
function bikeDust(x,y,s,phase){
 let foam=i==16||i==9||i==13,light=i==18||i==25
 let c=foam?W:light?G:i==0?'#ffd795':i==1?'#bdd2f7':B
 for(let j=0;j<25;j++){
  let f=mod(phase*(.83+1.1*mod(j*.785,1))+j*.313,1),px=x-s*(110+f*(93+mod(j*81.21,180))),py=y+2-4*f*(1-f)*(7+27*mod(j*7.17,1))
  alpha((foam?.87:.57)*(1-f),()=>o(px,py,(1.6+2.5*mod(j*.415,1))*s,1.8*s,c,null,0,-.28+.54*f))
 }
}
function damp(z){return cl(1-z*z)}
function stock(id,front,...args){
 let act=id<10?typeof earlyAction=='function'&&earlyAction:id<20?typeof midAction=='function'&&midAction:typeof lateAction=='function'&&lateAction
 if(act&&id>0&&id<27){g.save();act(...args,front);g.restore()}
}

function bubble(x,y,str,size,k=0){
 let w=str.length*size+40
 at(x,y,0,1,()=>{
  rect(-w/2,-size,w,size*2,'#4a373433',null,0,25)
  rect(-w/2,-size-4,w,size*2,'#fffef7','#47392b42',1,25)
  poly([k-12,size-8,k+14,size+13,k+11,size-8],'#fffef7')
  txt(str,0,-5,size,'#2c2430','Thin')
 })
}
function orderCard(v,head,sub,info,ok=false){
 alpha(v,()=>at(640,102-211*(1-v),0,1,()=>{
  const color=ok?'#28ad72':'#ffc531'
  rect(-261,-61,526,129,'#1a121c36',null,0,20)
  rect(-261,-66,522,126,'#fffefa','#6b402a3a',1,20)
  rect(-236,-36,62,62,color,null,0,19)
  if(ok)line([-223,-6,-209,9,-185,-19],white,7)
  else{g.save();const b=I;I='#251c25';fish(-205,-5,.59,0,'#251c25');I=b;g.restore()}
  txt(head,-152,-33,24,'#20191b','Hei','left')
  txt(sub,-152,1,18,'#353134','Thin','left',393)
  txt(info,-152,29,17,'#84766b','Thin','left',391)
 }))
}
function titleType(x,y,s,color){
 let str='鹈鹕骑车六千年'
 for(let n=0;n<7;n++)txt(str[n],x+(n-3)*s*1.12,y+s*.024*C(n*6.89),s,color,'Song')
}
function orderBones(){
   poly([-57,-2,-31,-18,-19,-13,-22,15,-36,11],'#d2b189','#563620',2.8)
   poly([32,0,56,-19,53,17],'#ae8d65','#563620',2.8)
   line([-26,0,37,0],'#6a3921',7);line([-24,-1,36,-1],'#ffe9be',3.6)
   dot(-36,-5,4,'#42201a')
   for(let j=-18;j<28;j+=10)line([j+6,-14,j,0,j+5,14],'#69341b',3.9)
}
function passFish(cx,cy,cs,wrist){
 const v=e(5.475,5.98,t),wx=cx+wrist[0]*cs,wy=cy+wrist[1]*cs
 const origin=rideRef.head(158+148*e(5.30,5.54,t),24)
 const heading=rideRef.tilt+rideRef.turn
 at(mix(origin.x,wx-18,v),mix(origin.y,wy-12,v)-8*S(v*P),mix(heading,-.27,v),mix(rideRef.s*.95,.94,v),()=>{
  orderBones()
  // For a beat the six original brushstrokes register on the delivered fossil.
  const memory=pulse(6.01,7.85,t,.33)
  if(memory>0)alpha(memory,()=>at(0,0,0,.715,()=>{
   const progress=cl((t-6.02)/1.03)
   g.shadowColor='#ffcb62';g.shadowBlur=7
   for(let n=0;n<caveMarks.length;n++){
    const a=caveMarks[n],u=cl((progress-.111*n)/(.6-.041*n))
    if(!u)continue
    const dots=a.points.slice(0,1+Math.ceil((a.points.length-1)*u)).flat()
    line(dots,'#833722',a.width+1.8)
    line(dots,'#ffea97',a.width)
   }
  }))
 })
}
function museum(x,y,s,cx,cy,cs,pan,wrist){
 if(t>=5.8)passFish(cx,cy,cs,wrist)
 alpha(pulse(1.59,3.93,t,.37),()=>bubble(480,167,'您好，您的外卖到了！',23,59))
 for(let j=0;j<4;j++){
  let v=e(8.32+j*.6,8.56+j*.6,t)
  if(v)at(1114+55*j-pan,227+7*C(j*2.2),.08*S(j*3)-.54*(1-v),v+S(v*P)*.28,()=>{
   star(0,0,25,'#7d3019',5,-P/2,'#692016',1.9)
   star(0,0,19,null,5,-P/2,'#eda567',1.2)
  })
 }
 alpha(pulse(8.17,11.82,t,.32),()=>{
  rect(403,582,474,104,'#251c18e3',null,0,17)
  for(let j=0;j<5;j++)star(562+39*j,610,16,t>=8.4+j*.6&&j<4?gold:'#736861')
  alpha(e(9.91,10.35,t),()=>txt('“鱼有点不新鲜。”',650,654,26,white))
 })
 alpha(pulse(10.36,12.41,t,.3),()=>bubble(461,191,'下次一定准时！',22,68))
 orderCard(pulse(11.73,14.02,t,.41),'订单已送达','鱼 × 1     ·     配送用时 6026 年','收货地址   国家博物馆 · 岩画展厅',true)
}
function notifs(pan){
 if(i===0){
  at(115,0,0,1,()=>orderCard(pulse(2.82,5.11,t,.4),'叮！您有新的订单','鱼 × 1      ·      撒哈拉，某块岩石上','详细地址暂缺     预计送达   30 分钟'))
  alpha(pulse(10.22,13.11,t,.64),()=>{
   titleType(640,114,89,'#752714')
   txt('一 份 迟 到 了 六 千 年 的 外 卖',640,193,24,'#772511')
  })
 }
 if(i==27){
  let v=e(2.16,2.61,t)*e(8.96,8.08,t),v2=e(4.11,4.55,t)*e(8.96,8.08,t)
  alpha(v,()=>at(1130,482+(1-v)*28,0,1,()=>{rect(-66,-21,114,41,gold,null,0,13);txt('到哪了？',-10,0,19,I,'Hei')}))
  alpha(v2,()=>at(1010,572+(1-v2)*22,0,1,()=>{rect(-74,-25,150,45,white,'#e4e4de',1.2,12);txt('在路上了',0,-4,20,I,'Hei')}))

 }
 if(i===29)nextOrder()
}

function scatterRide(x,y,s,a,act,sec,v){
 // The chassis, feet, frame, spokes, passenger and fish occupy the same mask.
 // Keep each dot tied to its own sample coordinate as the source shape changes.
 const visible=1-pulse(4.54,5.61,t,.34)
 if(visible<=0)return
 const old=g;ctx(aux);g.clearRect(0,0,590,522)
 at(290,460,0,1,()=>novelBird(a,act,sec))
 const data=aux.data();g=old
 const dust=e(0,.174,v)
 at(x,y,rideRef.turn,s,()=>{
  if(dust<1)alpha(1-dust,()=>novelBird(a,act,sec))
  const wind=v*(.87+.13*S(3*t))
  alpha(visible*dust,()=>{
   for(let Y=4;Y<480;Y+=5)for(let X=4;X<574;X+=5){
    const ix=4*(Y*width+X)
    if(data[ix+3]<64)continue
    const id=Y*575+X
    const l=mod(S(23.47*id)*5918.276,1),k=mod(S(53.31*id)*5812.749,1)
    const angle=T*l+t*1.71,span=42+145*k
    const u=X-290+v*(C(angle)*span+108+31*S(Y/54+3*t))+68*wind
    const b=Y-460+v*(.66*S(angle)*span-69+26*C(X/53+2*t))
    const col='rgb('+data[ix]+','+data[ix+1]+','+data[ix+2]+')'
    dot(u,b,(3.93-(1.7-.84*l)*v)*(.43+.57*visible),col)
   }
  })
 })
}
function specialScreen(n){
 let tv=n==25?pulse(2.53,6.98,t,.59):0,war=n==24?pulse(2.49,3.76,t,.41):0
 if(!(tv||war))return
 ctx(aux);g.drawImage(world,0,0);aux.data()
 ctx(world,scale)
 if(tv){
  rect(0,0,1280,720,grad(0,0,0,720,'#332622','#865432','#512c19','#26191a'))
  for(let j=0;j<230;j++)line([0,j*3.2,1280,j*3.2+3*S(j)],j%2?'#f4b2760d':'#00000015',1)
  for(let j=0;j<15;j++)rect(20+j*8,142,5,426,'#21181a','#9c7752',.8,3)
  rect(1117,39,140,626,'#372e29','#b7906e',2,19)
  for(let z of [139,323]){
   dot(1187,z,59,grad(1141,z-61,1241,z+61,'#100a08','#ab9780','#100a08','#dec5a8','#130e0e'))
   dot(1187,z,54,'#131212')
   for(let l=0;l<12;l++)at(1187,z,l*P/6,1,()=>{rect(-1,-49,2,6,'#dbc4a5');txt(''+(l+1),0,-38,9,cream,'Thin')})
   dot(1187,z,29,grad(1162,z-15,1212,z+28,'#080809','#998b79','#282625','#060608'))
   at(1187,z,z==139?.3:-1.08,1,()=>{rect(-6,-31,12,57,grad(-7,0,7,0,'#dbd6c3','#19191b','#302824'),null,0,3)})
  }
  for(let l=0;l<4;l++)dot(1158+56*(l%2),450+66*F(l/2),19,rad(1153+56*(l%2),441+66*F(l/2),21,cream,'#564d47','#130e0f'),'#c6b297')
  txt('A U R O R A',1187,604,16,'#bfa77f','Song')
  let x=160*tv,y=37*tv,w=1280-346*tv,h=720-74*tv
  rect(x-22,y-22,w+44,h+44,grad(x,0,x+w,h,'#181317','#6c6660','#19171b','#514037'),'#0c090a',5,75*tv)
  g.save();rect(x,y,w,h,'#000000','#19181a',12,61*tv);g.clip();g.drawImage(aux,x,y,w,h)
  alpha(tv,()=>{
   rect(0,0,1280,720,rad(588,343,554,'#ffffff00','#ffffff01','#12112213','#050508c0'))
  for(let j=0;j<180;j++)rect(0,j*4,1280,1.5,'#06070c51')
  })
  alpha(tv,()=>txt('●   LIVE    月面直播    1969. 07. 20',197,91,18,'#f7f7f7','Thin','left'))
  g.restore()
 }else{
  alpha(war,()=>{
   for(let l=0;l<4;l++){
    let x=640*(l%2),y=360*F(l/2)
    g.drawImage(aux,x,y,640,360)
    g.save();g.globalCompositeOperation='color';rect(x,y,640,360,['#36a8fa','#fb3059','#ffc114','#46ff8c'][l]);g.restore()
    rect(x,y,640,360,null,'#160c1a',8)
   }
  })
 }
}
function scene(n,sec,m){
 const bg=bgFor(n)
 setup(n);t=sec-starts[n];seed=1000+i
 if(n===21)return nickelShot(sec,m,bg)
 let {x,y,s,cx,cy,cs,turn,cam,pan,act,rev,carry,edge}=pos(n,m)
 if(i===29&&t>1.92){
  const u=cl((t-1.92)/.96)
  m=camera(288+1.92+.96*(u-u*u*.5))
 }
 const shift=positionOnStrip(n,m)
 x-=shift
 if(i===27)x+=shift*mapTravel(t).v
 const terrainX=m.camX+x+shift
 const r0=terrain(terrainX-s*114),r1=terrain(terrainX+s*114)
 const slope=Math.atan2(r1-r0,s*228),ground=(r0+r1)*.5
 const load= (i===0?e(3.25,4.58,t):i===29?e(3.08,2.42,t):i===27?1-pulse(1.5,8.1,t,.62):i===8?1-pulse(1.45,8.13,t,.88):1)
 y+=(ground-560)*load
 turn+=load*slope
 const dish=i===11?porcelainPosition(x,y,s,turn):null
 if(dish){y=dish.y;turn=dish.a}
 const pedalDistance=i===27?m.walk:terrainX
 let a=T*(.29*(sec-deliveryWait(sec))/1.2+.71*pedalDistance/327+(i===28?0:rev))
 if(i===29&&t>1.92){
  const u=cl((t-1.92)/.96)
  const clock=1.92+.96*(u-u*u*.5)
  const rot=6.4*e(8.19,14.91,t)
  a=T*(.29*(288+clock-deliveryWait(sec))/1.2+.71*(m.camX+x+shift)/327+rot)
 }
 rideRef=staging({x,y,s,cx,cy,cs,pan,turn,a,act,cam,carry,edge,terrainX,m},sec)
 if(i===29&&t>2.65)rideRef.roll+=e(8.2,14.91,t)*38
 x=rideRef.x;y=rideRef.y;turn=rideRef.turn
 const args=[x,y,s,cx,cy,cs,pan]
 ctx(world,scale);g.translate(shift,0)
 if(i===3)amphora();else g.drawImage(bg,-pan,0,1600,720)
 if(i===27){
  const q=mapTravel(t);at(q.scroll,0,0,1,()=>worldMap(q));mapRibbon(q,shift)
  mapPanel(pan)
 }
 if(i==8)g.drawImage(bg,0,0,1920,1080,1280-pan,0,1280,720)
 if(i==11)porcelainSpin(dish,x,y,s,turn,m);if(i==18)at(-pan,0,0,1,()=>middleSwirls(t))
 if(i==0)caveOpening(...args)
 if(i==8)alpha(.49*pulse(1.1,8.5,t,1.55),()=>dot(x,y-28,69,rad(x,y-28,69,'#fff4bf','#ffee9e00')))
 if(i===29){
  const clock=t;t=clock-5
  liftoff(x,y,s,sec,ground,slope,m,shift,pan)
  t=clock
 }
 else if(i!==11){pave(i,m,shift);tireShadows(x,y,s,sec,ground,slope,m,shift)}
 if(cs>0&&[2,3,7,10,13,15,17,21,25,26].includes(n)&&(i!==10||cy>=559))o(cx,cy,122*cs,9*cs,grad(cx-111*cs,cy,cx+111*cs,cy,'#180c1000','#160b1859','#13061700'))
 const details=i<10?earlyMotion:i<20?midMotion:lateMotion
 if([7,8,9,23].includes(i))paintWeather(...args,false)
 g.save();details(...args,false);g.restore()
 interact(false)
 stock(i,false,...args)
 if([0,1,3,4,6,9,13,14,16,18,20,21,24,25,26].includes(i))bikeDust(x,y,s,sec)
 let wrist
 if(cs&&cx>-440&&cx<1740)at(cx,cy,cam,cs,()=>{
  switch(i){
   case 0:at(0,0,0,-1,()=>rockCast(),1);break
   case 1:case 28:wrist=rockCast();break
   case 2:case 3:case 4:antiqueCast();break
   case 5:case 6:case 7:case 9:silkCast();break
   case 10:case 13:case 15:manuscriptCast();break
   case 16:case 17:case 19:printsCast();break
   case 21:case 24:case 25:screenCast();break
   case 23:case 26:castB();break
  }
 })
 if(i===11)alpha(pulse(1.93,6.24,t,.55),()=>studioMotif(x,y,s,pan,cx,cy,cs));else if([12,14,18,20].includes(i))studioMotif(x,y,s,pan,cx,cy,cs)
 if(i===2&&!rideRef.caught)unloadTilapia(rideRef)
 if(i===28&&t>=5.3&&t<5.8)passFish(cx,cy,cs,wrist)
 if(i===27){const q=mapTravel(t);at(q.scroll,0,0,1,()=>trackingRing(q))}
 ctx(actors,scale);g.clearRect(0,0,1280,720)
 const bounce=cycleBounce(rideRef.roll)
 const scatter=i===17?pulse(3.29,6.91,t,1.31):0
 if(i===27&&mapTravel(t).west)at(x+shift,y,turn,-s,()=>novelBird(a,act,sec),s)
 else if(scatter>0)scatterRide(x+shift,y,s,a,act,sec,scatter)
 else if(x+shift>-290&&x+shift<1590)at(x+shift,y+bounce*s,turn,s,()=>novelBird(a,act,sec))
 if(x+shift>-290&&x+shift<1590)riderSurface(i,x+shift,y,turn,s)
 ctx(world,scale)
 if([9,13,14,16,22,23,28].includes(i))alpha(i==28?.065:.15,()=>{
  g.save();g.beginPath();g.rect(0,y,1280,i==13?99:166);g.clip()
  at(0,y,0,1,()=>g.drawImage(actors,0,-y,1280,720),-.41);g.restore()
 })
 if(!(i===29&&faceCut()))g.drawImage(actors,0,0,1280,720)
 g.translate(shift,0)
 g.save();details(...args,true);g.restore()
 interact(true)
 if(i!=26)stock(i,true,...args)
 if(i==28)museum(...args,wrist)
 if([7,8,9,23].includes(i))paintWeather(...args,true)
 if(i===27)at(mapPanelShift(),0,0,1,()=>notifs(pan))
 ctx(world,scale)
 if(i===21)projection()
 if([7,8,9,23].includes(i))tone(world.data(),width,height,n,1,0)
 if([6,15].includes(i))for(let k=0;k<260;k++)line([0,k*2.83,1280,k*2.83],'#27091b1e',.66)
 if([1,17,18,26].includes(n))tone(world.data(),width,height,n,1)
 if(i==26){g.save();g.translate(shift,0);stock(i,true,...args);g.restore()}
 if(i==28){
  // A slow push-in follows the fish, then releases the camera as the order is completed.
  let zoom=.207*pulse(2.1,8.16,t,1.8)+.055*pulse(4.36,7.12,t,.91)
  if(zoom>0){
   ctx(aux);g.drawImage(world,0,0);aux.data()
   ctx(world,scale);g.drawImage(aux,-718*zoom,-304*zoom,1280*(1+zoom),720*(1+zoom))
  }
 }
 if(i===29)reactionCamera()
 if(i==24||i==25)specialScreen(i)
 if(n==0||n==29)notifs(pan)
}

const places=['撒哈拉 · 阿杰尔高原岩画','美索不达米亚 · 乌尔军旗','底比斯 · 古埃及墓室壁画','雅典 · 黑绘双耳瓶','庞贝 · 湿壁画','敦煌 · 莫高窟','诺曼底 · 贝叶挂毯','北宋 · 白描《五马图》','北宋 · 千里江山图','南宋 · 寒江独钓','巴黎 · 哥特泥金手抄本','景德镇 · 明代青花','米兰 · 达·芬奇手稿','波斯 · 萨法维细密画','代尔夫特 · 荷兰静物画','清代 · 华县皮影戏','江户 · 神奈川冲浪里','巴黎 · 大碗岛的星期天','圣雷米 · 星月夜','巴黎 · 新艺术招贴','巴黎 · 分析立体主义','好莱坞 · 黑白默片','菲格雷斯 · 超现实主义','北平 · 水墨写意','纽约 · 波普艺术','月球 · 静海基地','像素世界 · 八位机','地球 · 外卖地图','国家博物馆 · 岩画展厅','火星 · 新订单']
const subtitles=['TASSILI N’AJJER   /   ROCK ART','UR   /   SHELL MOSAIC','THEBES   /   TOMB PAINTING','ATHENS   /   BLACK FIGURE','POMPEII   /   FRESCO','DUNHUANG   /   MOGAO CAVES','BAYEUX   /   TAPESTRY','BIANLIANG   /   LINE DRAWING','A THOUSAND LI OF RIVERS','LIN’AN   /   INK WASH','PARIS   /   ILLUMINATION','JINGDEZHEN   /   PORCELAIN','MILANO   /   CODEX','ISFAHAN   /   MINIATURE','DELFT   /   STILL LIFE','HUAXIAN   /   SHADOW PLAY','KANAGAWA   /   UKIYO-E','PARIS   /   POINTILLISM','SAINT-RÉMY   /   STARRY NIGHT','PARIS   /   ART NOUVEAU','PARIS   /   CUBISM','HOLLYWOOD   /   SILENT FILM','FIGUERES   /   SURREALISM','BEIPING   /   INK PAINTING','NEW YORK   /   POP ART','APOLLO 11   /   LIVE','STAGE 1987   /   8-BIT','EARTH   /   DELIVERY','BEIJING   /   NATIONAL MUSEUM','MARS']
function label(n,v,shift){
 setup(n)
 if(n===21)return titleCoal(v)
 let age=n==0?v-6.39:v
 let light=[2,6,7,8,9,10,11,12,13,19,22,23,27,28].includes(i)
 let a=n==29||n==27?0:n==0?pulse(.21,4.1,age,.61):pulse(1.88,4.78,age,.55),col=light?'#271d1a':'#fff8eb'
 if(a>0)alpha(a,()=>at(39+shift.drift,548+10*(1-a),0,1,()=>{
  let w=Math.max(298,places[n].length*23+54),year=meta[n][0].match(/\d+/)[0],pre=n<4?'公元前':'公元',l=n<4?92:70
  rect(0,0,w,144,light?'#fff2dcd6':'#170f15b5',light?'#4e260f33':'#fff3c937',1,14)
  txt(pre,20,50,18,col,'Song','left');txt(year,l,38,51,col,'Song','left');txt('年',l+year.length*30+10,50,17,col,'Song','left')
  rect(20,74,w-40,.8,light?'#3d23194e':'#fff0dc5f')
  txt(places[n],21,96,22,col,'Song','left',w-41)
  alpha(.79,()=>txt(subtitles[n].split('').join(' '),22,124,11,col,'Thin','left',w-40))
 }))
 let vis=(n==0?e(6.9,7.35,v):n==29?0:n==28?e(8.09,7.23,v):1)
 alpha(vis*shift.opacity,()=>{
  let f=n==26&&v>=4.28&&v<7.75?"1.5":meta[i][3],fresh=+f,fc=light?'#fffdf2db':'#140f15a1'
  rect(1021,25,216,40,fc,light?'#38231132':'#fff3ca3a',1,20)
  let old=I;I=col;fish(1050,45,.48,0,light?'#327ea1':'#87cae2',i==28);I=old
  txt('鱼的新鲜度',1078,44,16,col,'Thin','left')
  txt(f+(i==28?'':'%'),1221,44,17,fresh<=7?(light?'#b92a1e':'#ffac80'):col,'Hei','right')
  for(let j=0;j<30;j++)dot(874+12*j,668,j==i?4.1:2.1,j==i?G:col+(j<i?'ac':'54'))
 })
}
function draw(f){
 const sec=f/30,m=camera(sec),n=m.place
 const split=Math.round(m.post*scale)
 if(split<=0||split>=width){
  scene(n,sec,m);ctx(frame);g.drawImage(world,0,0)
 }else{
  const right=m.k
  // Both drawings are evaluated at the same instant. An integer pixel can
  // belong to just one painting, including the wheels and their shadows.
  if(split>0){
   scene(right-1,sec,m);ctx(frame)
   g.drawImage(world,0,0,split,height,0,0,split,height)
   frame.data()
  }
  if(split<width){
   scene(right,sec,m);ctx(frame)
   g.drawImage(world,split,0,width-split,height,split,0,width-split,height)
  }
 }
 ctx(frame,scale)
 label(n,sec-starts[n],{drift:n?24*e(1.36,.25,sec-starts[n]):0,opacity:1})
 if(sec>303.5||sec<.86)alpha(sec<1?e(.86,0,sec):e(303.5,304.17,sec),()=>rect(0,0,1280,720,'#090810'))
}

async function run(){
const [mode,a,b]=process.argv.slice(2)
if(mode=='snap'){for(let f of a.split(',')){draw(Math.round(+f*30));fs.writeFileSync('shot'+f+'.jpg',frame.toBuffer('image/jpeg',93))}}
if(mode=='grid'){let cc=canvas(1600,1800)
for(let j=0;j<30;j++){draw(Math.round((starts[j]+Number(a))*30));ctx(cc);g.drawImage(frame,j%4*400,F(j/4)*225,400,225);cc.data()}
fs.writeFileSync('grid'+a+'.jpg',cc.toBuffer('image/jpeg',93))}
if(mode=='render'){for(let f=+a;f<+b;f++){
draw(f);let buf=frame.data();if(!process.stdout.write(buf))await new Promise(ok=>process.stdout.once("drain",ok))
if(f%90===0){console.error(f,Math.round(process.memoryUsage().rss/1e6),new Date().toTimeString().slice(0,8));if(global.gc)global.gc()}}}}
run()
