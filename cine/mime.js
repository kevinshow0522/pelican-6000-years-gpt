// One two-reeler scene. All its cues run on the same 9.6 second clock.
const cue=(v,c,w)=>pulse(c-w,c+w,v,w)
const lampblack='#111114',chalk='#fcfaf2',dove='#c5c2bb'
function policeCap(){
 const k=lampblack,s=dove,w=chalk
 path('M-47 -21 Q-73 -39 -54 -46 Q-19 -57 -3 -64 Q15 -69 47 -53 C64 -44 51 -26 37 -17 L31 -4 L-41 -2 Z',grad(-43,-63,27,-17,'#95969b','#39373a','#242529',k,'#4d4a48'),k,2)
 path('M-55 -41 Q-11 -44 36 -38 L38 -6 Q-6 -17 -41 -5Z',grad(-40,-25,31,-16,'#252528','#4e4f54',k,'#1c1c20'),k,1.6)
 path('M-42 -19 Q-8 -29 33 -22 L33 -9 Q-1 -14 -40 -6Z',grad(-5,-21,-3,-8,k,'#434347',k),k,1.3)
 path('M-40 -9 Q-4 -19 29 -14 Q-11 10 -62 3 Q-78 -2 -40 -9Z',grad(-12,-11,-11,6,'#777879','#343436','#161617',k),k,1.5)
 path('M-60 1 Q-24 5 9 -7 M-49 -41 Q-27 -46 1 -41 M-14 -57 Q-8 -60 -3 -60 M-41 -16 Q-10 -25 32 -19',null,'#dddcd7',1.1)
 dot(30,-17,4,s,k,1.2);dot(28,-18,1.7,w)
 at(-20,-31,-.09,1,()=>{
  path('M-12 -9 L-5 -10 L0 -14 L6 -11 L12 -10 Q15 6 0 15 Q-14 8 -12 -9Z',grad(-11,-12,7,11,w,s,'#585452',w),k,1.4)
  dot(0,0,8,'#39373c',s,1.2);star(0,0,7,w,6)
 })
}
function bobbyHead(v,fall,shock,sniff){
 const k=lampblack,w=chalk,m='#59585a'
 const blink=cue(v,2.13,.1)+cue(v,4.44,.104)+cue(v,4.87,.1)+fall
 const wince=cue(v,5.16,.18),gasp=e(5.17,5.29,v)*e(6.04,5.85,v)
 const close=cl(blink+wince),brow=10*shock-3*sniff
 // Temples, rounded cheek, and the shadow under the brim.
 path('M-41 -34 Q-59 -24 -50 -5 L-53 18 Q-52 42 -32 44 Q-19 60 15 44 L37 24 Q50 -9 27 -42 Z',rad(-31,0,76,'#fff8e7','#ece7dc','#bab4ab','#605c59','#302d30'),k,1.9)
 path('M-46 -32 Q-2 -55 40 -31 L31 -4 L14 11 L4 8 Q2 -19 -44 -14Z',grad(-26,-38,-19,7,'#221f20','#383538','#27242759'))
 path('M8 -24 Q23 -8 12 7 Q24 19 33 21 Q51 -12 34 -38Z',grad(19,-36,35,12,k,'#4b4b4e',k),k,1)
 for(let j=0;j<6;j++)line([18+j*2,-20,22+2*j,-3+j],j%2?'#474549':'#121217',1.3)
 o(29,6,10,15,grad(22,0,38,3,'#c9bfb4','#fff7e8','#90897f'),m,1.5,.23)
 path('M25 0 Q33 -5 33 2 Q23 6 29 11 M10 16 Q6 33 -8 37 M-40 38 Q-22 44 -12 40',null,'#5e5149',1.25)
 for(const [X,Y,sc] of [[-46,-5,.65],[-19,-5,1]]){
  at(X,Y,0,sc,()=>{
   o(0,-1,16,13,rad(0,0,16,'#17151b','#705e51c0','#aa988300'))
   const opening=1-close
   at(0,.7,0,1,()=>{
    path('M-13 0 Q-5 -14 7 -8 Q14 -3 11 3 Q-3 11 -13 0Z',grad(0,-8,0,6,'#aba29c',w,w),k,1.35)
    let x=-5+4*shock,y=-.4+1.7*sniff-2.4*shock
    dot(x,y,5.85,m,k,1);dot(x,y,4,k);dot(x-1.5,y-1.9,1.84,w)
   },.02+opening*(.78+shock*.45))
   path('M-13 3 Q-1 11 10 5 M-6 10 Q1 12 8 8',null,'#4c3d36',.91)
   if(close>.6)path('M-13 0 Q-4 4 10 0',null,k,2.9)
   at(-1,-11-brow,.33*shock-.31,1,()=>path('M-11 -2 Q0 -9 16 -3 L11 -1 L17 0 L2 0 L-8 4Z',k))
  })
 }
 // Hooked profile, obliging little twitch on the two inhalations.
 at(-41,3-3*sniff,.15*sniff,1,()=>{
  path('M-1 -11 Q-5 -1 -16 4 C-25 11 -11 18 -4 14 Q12 19 13 6',grad(-6,0,-3,15,'#eaded0',w,'#d4c9bb','#75675f'),m,1.3)
  o(2,11,5,2,k,null,0,-.24);o(-12,7,3,1.4,w)
 })
 at(-30,28+gasp*3,0,1,()=>{
  o(0,0,12-4*gasp,3+7*gasp,k,'#80695d',1.2)
  if(gasp>.2)o(0,5,4,1.6,'#b7a397')
 })
 for(let j of [-1,1])at(-36,17-3*sniff,-.1+.27*sniff*j,j===-1?-.61:1,()=>{
  path('M-1 0 Q5 -6 15 -3 C29 -1 30 11 43 0 Q42 17 19 10 Q10 6 5 9 L1 5 L-1 7Z',grad(0,-3,0,11,'#4e4640','#1e1c1d',k),k,1.2)
  for(let a=0;a<4;a++)path('M4 '+(a-1)+' q9 -4 18 4 q10 6 16 1',null,a%2?'#8f837486':k,.7)
 },1)
 // The cap springs straight up in the double take, then slips off.
 if(v<5.665)at(-3,-26-17*shock-.54*S(v*21),-.07+.16*shock,1,policeCap)
}
function bobbyGlove(x,y,rot,hand,mirror){
 const k=lampblack,w=chalk
 at(x,y,rot,mirror,()=>{
  const stop=hand==='stop',point=hand==='point',pinch=hand==='pinch'
  rect(-12,-2,25,17,grad(-10,3,13,3,'#898582',w,'#b0aca6'),k,1.35,2)
  path('M-11 1 Q-18 -20 -11 -24 Q-5 -29 11 -24 Q18 -21 11 2Z',grad(-13,-13,10,-20,'#adaaa4',w,'#e5e3df'),k,1.3)
  for(let j=3;j>=0;j--){
   const len=stop?[21,26,23,16][j]:point&&!j?31:pinch&&j<2?13:4
   at(-10+j*6.5,-20,(j-1.2)*(stop?.138:.13),1,()=>{
    path('M-3.3 2 L-3.4 '+(-len)+' q2 -6 6.5 -1 l.7 '+(len+4),grad(-4,-1,4,-1,'#b8b8b7',w,w,'#cfccc6'),k,1.05)
   })
  }
  path(pinch?'M-6 -5 C-27 -16 -14 -38 -7 -31 L-5 -22 L1 -15':'M-9 -3 Q-20 -10 -25 -21 Q-23 -28 -17 -22 L-8 -16 L0 -12',grad(-17,-17,-4,-9,w,'#d4d3ce'),k,1.35)
  path('M-7 -10 Q-4 -11 7 -7 M-8 4 L9 4',null,'#aaa7a2',1)
 },1)
}
function suitTube(ax,ay,bx,by,w,h,sleeve=false){
 const length=Math.hypot(by-ay,bx-ax)
 at(ax,ay,Math.atan2(ax-bx,by-ay),1,()=>{
  let L=length,k=lampblack
  path('M'+(-w)+' -1 Q0 '+(-w*1.35)+' '+w+' -1 L'+(h+1)+' '+(L*.54)+' l-2 4 L'+h+' '+L+' q'+(-h)+' '+(h*.85)+' '+(-2*h)+' 0 L'+(-h-3)+' '+(L*.76)+' l4 -3Z',grad(-w,0,w,0,'#151419','#35363b','#4e4e52','#232429','#121319'),k,1.7)
  line([-w+3,2,-h+3,L*.7,-h-1,.78*L,-h+6,.8*L,-h+4,L-5],'#e7e4d972',1.54)
  path('M'+(-h+1)+' '+(L*.68)+' l'+(h+5)+' 6 l-9 -1',null,k,1.4)
  if(sleeve)for(let y of [L-19,L-14])line([-h,y,h,y-1],'#cecbbe',2)
 })
}
function inspectFish(v,X,Y){
 const k=lampblack,w=chalk,m='#767679',silver='#c2c0bb'
 const stop=pulse(1.29,3.72,v,.31),speak=pulse(1.95,3.98,v,.26),peer=pulse(3.65,5.34,v,.56)
 const sniff=cue(v,4.47,.22)+cue(v,4.88,.18),shock=pulse(5.09,5.74,v,.14),hold=pulse(5.05,5.98,v,.17)
 const slip=e(5.52,6.24,v),fall=slip**1.6,thud=cue(v,6.35,.125)
 const step=1-e(1.06,1.65,v),lurch=cue(v,5.68,.24),dizzy=cue(v,5.47,.18)
 const foot=cl((v-5.54)/.7)
 const lift=9*step*A(S(8*v)),breathe=1.3*S(v*7.25)
 const px=-7*stop+8*peer+18*lurch+43*slip,py=-174+143*fall-13*thud+7*lurch-lift
 const tilt=-.11*stop-.224*peer-.078*sniff+.195*shock-.16*dizzy+.36*lurch+1.535*fall-.095*thud
 const arm=(a,b,d,h,r,j,m=1)=>{
  suitTube(a[0],a[1],b[0],b[1],18,15)
  suitTube(b[0],b[1],d[0],d[1]+9,15,11,true)
  bobbyGlove(d[0],d[1],h,j,m)
 }
 at(X,Y-74*e(5.5,6.22,v),0,1-.128*e(5.5,6.22,v),()=>{
  const shadow=43+135*fall
  o(6+57*fall,0,shadow*1.4,12,grad(-shadow,0,80+shadow,0,'#00000000','#0909099c','#0808081a'))
  for(let j of [1,-1]){
   const swing=step*S(v*8.35)*j
   const kick=cue(v,6.18+(j+1)*.14,.41)
   const rest=e(6.18+(1-j)*.10,6.64+(1-j)*.103,v),bounce=cue(v,6.73,.11)
   const ax=px+18*j,ay=py+3*j
   const mx=15*j+20*swing-9-36*S(foot*P)-19*fall,my=(py-15)*.5-7-8*swing-46*slip-12*kick+rest*(j>0?44:18)-3*bounce
   const ex=24*j+31*swing-(105+12*j)*slip-12*rest,ey=-12-20*step*cl(j*C(v*8.35))-8*slip-18*(1-j)*slip-53*kick+rest*(j>0?8:41)-bounce*9
   suitTube(ax,ay,mx,my,22,16);suitTube(mx,my,ex,ey,16,12)
   at(ex,ey,.19*swing+1.22*slip+.27*kick,1,()=>{
    path('M-13 -14 L12 -14 L15 9 L2 11 L-6 9 Q-39 15 -46 7 Q-48 -1 -39 -4 L-26 -4 Q-15 -5 -13 -14Z',grad(0,-10,0,10,'#60605f',k,k),k,1.8)
    path('M-43 3 Q-23 6 -13 0 M-18 -6 L-10 -5 M-15 -10 L-6 -9 M1 8 L13 8',null,'#bdbbb5',1)
    o(-34,-1,7,1.4,w)
   })
  }
  at(px,py,tilt,1,()=>{
   let point=speak*(1-hold),ext=stop*(1-point),wild=cl(lurch+shock*.4)
   arm([-22,-94],[-44-38*ext-34*point-54*wild,-36-22*ext-32*point-67*wild],[-38-74*ext-67*point-76*wild+17*fall,-10-87*ext-73*point-143*wild-99*fall],-.41*ext-1.39*point-.52*wild+.12,0,point>.5?'point':ext>.4||wild>.4?'stop':'fist',1)
   path('M-36 -109 L-17 -124 L15 -125 L40 -108 Q47 -93 39 -63 L34 -27 L44 17 Q13 25 -46 19 L-42 -34 C-55 -61 -52 -96 -36 -109Z',grad(-54,-56,44,-76,'#16171b','#323438','#1d1d22','#47474b',k),k,2)
   path('M-31 -115 L-14 -88 L6 -125 L-16 -131Z',w,k,2)
   path('M-14 -88 L-16 16 M-40 -45 L-28 -31 M-24 -39 L-22 -86 M-43 8 L-35 -19 M18 -78 L18 -28',null,'#757277',1.25)
   path('M-15 -88 L-32 -100 L-30 -115 L-19 -126 L-11 -104 L11 -125 L26 -116 L3 -92Z','#27272a',k,2)
   path('M-43 -33 Q-7 -26 37 -36 L37 -22 Q-14 -14 -43 -19Z',k,'#7d7c7b',1.4)
   rect(-26,-32,23,14,k,silver,2.6,2);line([-26,-26,-15,-26],w,2)
   for(let j=0;j<4;j++)for(let h of [-1,1])dot(-13+h*11,-84+15*j,3.34,rad(-14+h*11,-85+15*j,5,w,silver,m,k),k,.8)
   star(14,-88,13,w,7,-1.6,k,1);dot(14,-88,6,dove,k,1);txt('22',14,-88,7,k,'Hei')
   at(-5-5*peer,-151+breathe-2*shock+sniff*4,.13*peer+.09*shock+.18*fall,1,()=>bobbyHead(v,fall,shock,sniff))
   const touch=cl(hold+sniff*.25),swing=cue(v,5.84,.28)
   let handX=27-21*fall-71*touch-45*speak-31*peer+21*swing,handY=-5-116*touch-58*speak-48*peer-164*swing-51*fall
   arm([32,-100],[55+29*touch+20*wild-34*fall,-39-38*touch-49*swing-17*fall],[handX,handY],-1.10*touch-.69*speak-.35*peer-.15,1,touch>.57?'pinch':swing>.2?'stop':'fist',-1)
  })
  // Hat travels tangent to the fall, turns on the brim and rocks to a stop.
  if(v>=5.665){
   const u=cl((v-5.665)/.57),z=cl((v-6.235)/.55),b=cl((v-6.785)/.26)
   const X1=px+178*S(tilt),Y1=py-178*C(tilt)
   const hx=mix(X1,259,u)+14*z-2*b,hy=mix(Y1,-26,u)-199*S(P*u)-59*S(P*z)-16*S(P*b)
   if(v>6.15)o(hx,-1,43,4.8,"#14121440");at(hx,hy,tilt*(1-u)+u*5.43+.99*z-.14*b,.75,()=>at(0,23,0,1,policeCap))
  }
 })
}
function mimePose(p,v){
 const brake=cue(v,2.07,.29),bow=cue(v,3.8,.22),ask=pulse(3.86,5.68,v,.35)
 const startle=cue(v,5.65,.29),look=pulse(6.25,7.17,v,.425),shy=pulse(7.26,7.94,v,.21)
 p.lean=.094*brake-.032*startle
 p.dx=34*brake+18*ask+9*look-24*startle-18*shy
 p.dy=13*brake+17*bow+13*look-12*startle
 p.rot=-.24*brake+.24*bow-.145*ask-.18*startle+.32*look-.12*shy
 p.gx=-2.55*shy;p.gy=look-ask
 p.blink=cue(v,2.07,.106)+cue(v,3.84,.115)+cue(v,5.69,.12)+cue(v,7.46,.11)
 p.wing=.67*brake+.38*bow+.08*ask+1.10*startle+.44*look+.36*shy
 p.jaw=ask;p.squash=-10*ask
}
function silentTitle(){
 const ink='#100f12',hot='#fcf6dd',soft='#b4ada0'
 rect(0,0,1280,720,rad(636,338,758,'#27262a','#141519',ink,'#070609'))
 function cornice(x,y,mx,my){
  at(x,y,0,mx,()=>{
   path('M0 141 V4 Q0 0 4 0 H196 M8 148 V49 Q48 43 49 8 H225 M14 161 V57 Q55 50 56 14 H175',null,hot,1.45)
   path('M6 9 Q40 4 36 13 Q28 36 8 36 Z',soft,hot,1)
   path('M8 10 Q43 6 17 19 Q12 29 8 10',ink)
   path('M25 115 C23 34 126 99 101 44 C91 23 52 35 68 52 C73 60 89 50 80 43 Q98 50 80 60 Q53 65 55 43 M26 98 Q42 61 115 69 Q144 85 170 27 Q147 100 109 77 Q65 48 26 98',null,soft,1.8)
   path('M36 69 Q40 45 74 33 Q54 46 56 57 Q57 67 36 69 M80 24 Q168 14 133 56 Q145 24 80 24 M40 84 Q22 97 33 147 Q43 100 50 95 Q63 82 40 84',hot)
   for(let j=0;j<4;j++)dot(65+j*8,23,2.3-j*.3,hot)
  },my)
 }
 for(let x of [-1,1])for(let y of [-1,1])cornice(640+414*x,360+292*y,-x,-y)
 for(let k of [0,8,14]){
  line([304,68+k,974,68+k],k?soft:hot,k?1:2.1)
  line([304,652-k,974,652-k],k?soft:hot,k?1:2.1)
  for(let j of [-1,1])line([640+j*(414-k),205,640+j*(414-k),515],k?soft:hot,k?1:2.1)
 }
 for(let sign of [-1,1]){
  at(640,177,0,sign,()=>{
   path('M52 -3 H182 L198 0 L182 3 H52 M260 -3 L223 0 L260 3',soft)
   star(211,0,11,hot,4)
   path('M70 345 Q169 332 220 345 Q139 340 70 345',hot)
  },1)
 }
 at(640,178,0,1.1,()=>{
  path('M-34 0 Q-12 -20 13 -5 L32 -13 L27 0 L32 13 L13 5 Q-12 20 -34 0Z',null,hot,1.8)
  dot(-24,0,2,hot);path('M-17 -7 Q-10 0 -17 7 M-5 -7 L-1 0 L-5 7 M5 -4 L9 0 L5 4',null,hot,1.2)
 })
 function pen(str,x,y,sz,font,max=770){
  txt(str,x+1.5,y+1.7,sz,'#727069',font,'center',max)
  txt(str,x,y,sz,hot,font,'center',max)
 }
 pen('先 生，请 张 嘴！',651,320,74,'Song',660)
 g.font='italic 52px "DejaVu Serif"';g.textAlign='center';g.textBaseline='middle';g.fillStyle=hot
 g.fillText('“Open wide, sir!”',640,429,660)
 pen('XXII',640,522,21,'DejaVu Serif')
 txt('好 莱 坞     ·     1 9 2 5',640,577,21,soft,'Song')
}
function titleCoal(t){
 // Silent-film era information is printed on the insert instead of on top of the eyes.
 if(t<1.48||t>8.03){
  const val=1-e(.48,1.48,t)+e(8.03,8.85,t)
  alpha(val,()=>{
   rect(1021,25,216,40,'#140f15a1','#fff3c937',1,20)
   let save=I;I=chalk;fish(1050,45,.48,0,'#dad8d0');I=save
   txt('鱼的新鲜度',1078,44,16,chalk,'Thin','left');txt('9%',1221,44,17,chalk,'Hei','right')
   for(let j=0;j<30;j++)dot(874+12*j,668,j==21?4.1:2.1,j==21?chalk:j<21?'#fff8ebaa':'#fff8eb56')
  })
 }
}
// The iris closes around the courier's look to camera.
function nickelGate(v,mask,iris,focus){
 const margin=162*mask
 if(mask>.00001){
  const irisX=640+iris*(focus.x-640),irisY=360+iris*(focus.y-360)
  const outer=913-536*iris
  g.save()
  g.beginPath();g.rect(-4,-4,1288,728)
  g.roundRect(margin,10*mask,1280-2*margin,720-20*mask,25*mask)
  g.fillStyle='#080709';g.fill('evenodd')
  if(iris>.001){
   const radius=921-526*iris
   rect(0,0,1280,720,rad(irisX,irisY,radius,'#0a090900','#0a090900','#0a090900','#09090900','#0c0b0b13','#090909ce','#080709'))
  }
  rect(margin+1,10*mask+1,1278-2*margin,718-20*mask,null,'#d8cdad47',1,24)
  g.restore()
 }
}
// Working in stage coordinates lets the lens cut between a master and a close two-shot.
function nickelShot(sec,m,bg,solo=false){
 const shift=solo?0:positionOnStrip(21,m),s=.769,age=t
 const v=mix(t,Math.floor(t*20+.0001)/20,pulse(1.5,8.11,t,.42)*.85)
 const curtain=solo?1:e(1.58,2.22,v)*e(7.83,7.31,v)
 const hold=e(1.78,2.18,v)*(age<7.73332?1:0)
 const insert=age>=2.36665&&age<3.59999
 const tight=age>=3.59999&&age<5.53332
 const reaction=age>=6.96665&&age<7.73332
 const stand=age<3.59999?616:567
 const X=mix(m.tracking,stand,hold),U=X-shift
 const brakeEnd=starts[21]+2.05,launch=starts[21]+7.97
 // Integrated ease. Travel and both hubs coast to rest and stay locked until the iris reopens.
 const bendS=(f,w)=>f<=-w?0:f>=w?f:(f+w)*(f+w)/(4*w)
 const freeze=age<4?brakeEnd:launch
 const fclock=age<4?brakeEnd-bendS(brakeEnd-sec,.19):launch+bendS(sec-launch,.21)
 const travel=distanceAt(fclock)
 const pan0=cl((age+2.64)/14.4)*320
 const pan=mix(pan0,age<2.37?106:153,hold)
 const CX=v<2.37?939+336*e(2.10,-.12,v):885-107*e(7.7,9.8,v)
 const CY=559
 const road=travel-X
 const y0=terrain(travel-114*s),y1=terrain(travel+114*s)
 const Y=(y0+y1)/2,slope=Math.atan2(y1-y0,228*s)
 const distance=distanceAt(brakeEnd)+travel-distanceAt(freeze)
 const cranktime=brakeEnd+(fclock-freeze)
 const kinetic=T*(.29*cranktime/1.2+.71*distance/327)
 const wheel=distance/(136*.769)
 const q={x:U,y:Y,s,cx:CX,cy:CY,cs:1,pan,turn:slope,a:kinetic,act:pulse(1.58,7.91,v,.48),cam:0,carry:0,edge:m.surge,terrainX:travel,m}
 rideRef=staging(q,sec)
 rideRef.roll=wheel
 ctx(world,scale);g.save()
 const impact=cue(v,6.24,.103)
 const zoom=tight?2.05:reaction?2.46:1+.065*curtain
 const midX=tight?746:reaction?596:640+64*curtain
 const midY=tight?291:reaction?262:360+11*curtain
 g.translate(640,360+impact*4.2);g.scale(zoom,zoom);g.translate(-midX,-midY)
 if(!insert){
  g.translate(shift,0)
  g.drawImage(bg,-pan,0,1600,720)
  pave(21,{...m,camX:road},shift)
  tireShadows(U,Y,s,sec,Y,slope,m,shift)
  inspectFish(v,CX,CY)
  // A trace of dust, only while the back tyre actually moves.
  alpha(.6*(1-hold),()=>bikeDust(U,Y,s,sec))
  at(U,rideRef.y,rideRef.turn,s,()=>novelBird(kinetic,q.act,sec))
 }
 g.restore()
 if(insert)silentTitle()
 projection()
 ctx(world,scale)
 nickelGate(v,curtain,Number(reaction),{x:577,y:349})
 if(solo){
  const u=cl(Math.min(age/.48,(9.6-age)/.57))
  if(u<1){
   const size=925*sm(u)
   g.save();g.beginPath();g.rect(-1,-1,1282,722)
   g.moveTo(556+size,338);g.arc(556,338,Math.max(.01,size),0,T)
   g.fillStyle='#070709';g.fill('evenodd');g.restore()
  }
 }
}
