// The zipper draws the new layers onto the real courier. Head, neck,
// legs and feathers share joints on both sides of the transformation.
const navy='#152640',creamShell='#fffdf1',cobalt='#2984b1',foil='#faa235',signal='#67ffff'
function weave(y,h){
 return grad(0,y,0,y+h,'#f8c49c','#fffdf6','#e4ebf2','#afbace','#6c82a3','#2c4769')
}
function lightZip(y,w){
 rect(-w,y-38,2*w,63,grad(0,y-38,0,y+25,'#2ac5ff00','#7eeaff4f','#fff4c491','#2fdfff00'))
 line([-w,y,w,y],signal,2.6)
 for(let j=0;j<51;j++){
  const a=S(j*21)*w,b=y+9*C(j*29+t*23)+12*C(11*j)
  if(j%7)line([a,b,a+1,b+7*S(21*j)],'#fcffffcf',1.2)
  else star(a,b,6+3*C(j*18+t*12),creamShell,4,.15)
 }
}
function suitUp(q){
 const z=e(5.94,6.35,t),v=e(6.35,6.73,t)
 function gear(id){
  const save=i;i=id
  paint5({...q,a:q.roll},'cycle');i=save
 }
 function boots(far){
  if(v<1){
   g.save()
   g.beginPath();g.rect(-277,-510,550,520-v*220);g.clip()
   i=28;legs(q,far);i=29;g.restore()
  }
  if(v>0){
   g.save();g.beginPath();g.rect(-277,10-220*v,550,320);g.clip()
   legs(q,far)
   const a=q.a+(far?P:0),x=36*C(a),y=-79+36*S(a)
   at(x,y-3.4,.109*S(a+.4),1,()=>{
    path('M-22 -3 L-20 -24 L-3 -24 L3 -12 L20 -10 L25 -3 L24 1 L-21 2Z',far?'#495d7d':weave(-26,26),navy,2)
    line([-18,-15,-3,-15],foil,4)
    line([-19,0,22,0],navy,4)
   })
   g.restore()
  }
 }
 boots(true)
 if(z<1){
  g.save();g.beginPath();g.rect(-265,-260,521*(1-z),297);g.clip()
  gear(28);g.restore()
 }
 if(z>0){
  g.save();g.beginPath();g.rect(256-521*z,-270,592,300);g.clip()
  gear(29);g.restore()
  at(-154,-206,0,.997,()=>{
   rect(-49,18,98,11,navy,creamShell,1.5,3)
   line([-37,22,37,22],signal,2)
   parcel()
  })
 }
 if(z>0&&z<1)at(255-520*z,-125,1.571,1,()=>lightZip(0,138))
 boots(false)
 if(v>0&&v<1)lightZip(7-v*220,93)
 paint5(q,'bird')
 if(t>7&&t<8.55)alpha(.65*pulse(7,8.55,t,.29),()=>{
  for(let j=0;j<30;j++){
   let p=mod((t-7)*1.31+j*.617,1),a=11*j+.75*t
   let x=(148+45*p)*C(a),y=-193-p*267
   alpha(S(p*P),()=>star(x,y,1.3+j%4,creamShell,4,t))
  }
 })
}
function spaceCoat(q){
 const z=e(6.65,7.13,t)
 if(!z)return
 const {hx,hy}=q
 g.save()
 if(z<1){g.beginPath();g.rect(-240,-164-263*z,506,287);g.clip()}
 path('M-150 -221 Q-136 -284 -79 -297 L-47 -304 Q-9 -297 15 -271 Q56 -231 6 -192 Q-45 -158 -121 -200Z',weave(-304,133),navy,3)
 // Far glove on the grip.
 path('M-17 -273 Q3 -288 32 -269 L72 -233 L109 -221 Q119 -216 117 -202 L98 -198 Q59 -201 23 -211 L-9 -229Z',weave(-282,83),navy,2.2)
 path('M81 -231 L77 -204 L84 -201 L92 -227Z',foil,navy,2)
 for(let j=0;j<5;j++)path('M'+(25+j*6)+' '+(-265+j*5)+' q-3 11 -14 23',null,'#405976',1.8)
 path('M-31 -230 Q-10 -230 18 -253 Q39 -247 35 -222 Q30 -195 -13 -191Z',navy,'#fff3d7',2)
 line([-13,-216,18,-232],signal,3);line([-11,-207,7,-215],foil,2)
 for(let j=0;j<3;j++)dot(14+5*j,-216-2*j,1.65,creamShell)
 // The flexible pressure collar is aligned to the neck under the helmet.
 let X=hx-27,Y=hy+32
 path('M-89 -273 Q-63 -303 '+(X-29)+' '+(Y-6)+' L'+(X+33)+' '+(Y-1)+' Q-20 -306 22 -265 L5 -235 Q-34 -230 -89 -273Z',grad(-77,-262,14,-285,'#405473','#d5e1ed',creamShell,'#879db9'),navy,2.6)
 for(let j=0;j<6;j++){
  const f=j/6,x=mix(X,-33,f),y=mix(Y,-255,f)
  at(x,y,.1*S(f*P),1,()=>{
   o(0,0,34+5*f,12,weave(-8,21),navy,1.52)
   path('M-19 4 Q0 9 15 4',null,'#fffce4',2)
  })
 }
 at(X,Y,.065,1,()=>{
  rect(-46,-15,94,30,weave(-16,33),navy,3,9)
  rect(-45,-11,92,6,foil,navy,1,2)
  line([-37,8,34,8],navy,4);line([-22,8,4,8],signal,2)
 })
 if(z<1)lightZip(-164-263*z,137)
 g.restore()
}
function flightSleeve(){
 const v=e(7.08,7.58,t)
 if(!v)return
 g.save();g.beginPath();g.rect(32-v*203,-86,228,171);g.clip()
 path('M8 -31 Q-31 -46 -75 -21 L-128 -13 L-112 29 Q-50 46 -11 31 Q27 21 16 -11Z',weave(-39,84),navy,2.45)
 for(let j=0;j<7;j++){
  let x=-109+j*9,y=-17-j*.79
  path('M'+x+' '+y+' q-6 23 14 '+(45+j*1.16),null,'#657990',3)
  path('M'+(x+3)+' '+y+' q-6 23 14 '+(45+j*1.16),null,creamShell,2.5)
 }
 path('M-127 -12 L-113 -16 L-96 31 L-112 31Z',foil,navy,1.6)
 dot(-20,-4,32,weave(-31,61),navy,2.85)
 dot(-20,-4,24,navy,'#aeccde',2.4);dot(-20,-4,19,'#273e64',foil,2)
 path('M-37 -3 Q-26 -13 -16 -7 L-8 -12 L-9 -3 L-7 5 L-16 1 Q-26 7 -37 -3Z',creamShell)
 dot(-31,-4,1.5,navy)
 path('M-36 9 Q-19 9 -4 -12',null,foil,1.5)
 if(v<1)at(32-v*203,0,1.57,1,()=>lightZip(0,48))
 g.restore()
}
function glassHelmet(q){
 const v=e(7.53,8.16,t)
 if(!v)return
 const settle=pulse(8.14,8.34,t,.088)
 at(-28*(1-v),-283*(1-v)+5*settle,-.12*(1-v),1,()=>{
  const glass='M-48 46 C-104 14 -84 -77 -18 -84 C47 -95 87 -50 110 -38 C135 -25 216 -32 246 5 C280 50 210 89 143 99 C98 106 60 98 32 83 Q-7 63 -48 46Z'
  path(glass,grad(-20,-74,5,107,'#b8fcff98','#92eeff15','#abc7ef0d','#2674bc42','#0358989a'),navy,4.1)
  path(glass,null,'#bffbff',1.46)
  g.save();g.clip(new Path2D(glass))
  path('M-64 -24 Q-35 -103 36 -68 L60 -57 Q-17 -68 -64 -24 M58 -55 Q77 -54 121 -30 L160 -28 L161 -24 Q94 -26 58 -55','#fffdf5ba')
  path('M122 -37 L73 105 L93 105 L152 -33Z M162 -37 L107 105 L115 105 L171 -39Z','#e3ffff2b')
  path('M46 80 C104 101 214 90 245 34 Q231 90 114 101 L86 100Z','#53ebff7d')
  path('M169 -20 Q226 -16 239 5 L229 1 Q213 -13 169 -16Z','#fff4d9ce')
  g.restore()
  const rim='M-29 57 Q-91 34 -92 -10 Q-88 -75 -44 -87 Q3 -107 47 -73 L43 -63 C-13 -86 -61 -49 -57 3 Q-51 29 -17 43Z'
  path(rim,weave(-92,156),navy,3.12)
  path('M-68 -14 Q-62 -74 11 -74 Q-8 -82 -40 -71 L-61 -53Z',foil)
  path('M-28 43 Q-50 26 -50 12 M-49 -28 Q-29 -64 24 -59',null,signal,2.2)
  rect(-107,-25,32,52,weave(-29,60),navy,2,9)
  for(let j=0;j<4;j++)line([-101,-16+j*8,-89,-16+j*8],navy,3.67)
  dot(-71,3,33,weave(-32,68),navy,3.5)
  dot(-71,3,24,'#526884',navy,2.9)
  dot(-71,3,18,navy,foil,3)
  ring(-71,3,13,13,signal,0,1.25)
  star(-71,3,10,creamShell,4,.17)
  path('M-63 48 L-50 32 L-10 44 L5 60 L-7 74 L-42 64Z',weave(34,42),navy,2.5)
  line([-46,49,-20,58],navy,7)
  line([-46,49,-20,58],signal,3)
  for(let j=0;j<4;j++)o(46+j*7,74+j*2,2,1.45,signal)
  alpha(e(8.12,8.36,t),()=>{
   dot(-94,-59,11,rad(-94,-59,11,'#ffffeb','#00c5f986','#00ceff00'))
   line([-84,-31,-94,-58],navy,3);dot(-94,-59,4,signal)
  })
 })
}
