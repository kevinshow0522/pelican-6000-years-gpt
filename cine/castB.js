function castB(){
if(i<15||i>27)return
const op=i===15,jp=i===16,fr=i===17,gd=i===18,nv=i===19,cu=i===20,cp=i===21,sr=i===22,sh=i===23,pp=i===24,sp=i===25,px=i===26,cy=i===27,lady=fr||nv||pp||cy;
const SW=cp?'#f7f4e7':'#fff8dd',rim=cp?'#f7f3e1':'#fff4b4', k=cp?'#171618':pp?'#190c25':'#28142a',Y=cp?'#e4e2d7':'#ffd36a',lo=cp?'#3b3939':'#7c3428',tone=cp?'#aaa9a6':'#f07345',red=cp?'#6a6765':'#a3212a',obs=pp?2.9:1.3;
const [bright,fab,mid,shadow,acc]=['ffecab e83c2c 8d181d 37082b 019884','87cbe3 265aa2 1b375e 10233e efd99e','ffd2e0 d583b7 865392 44234f 60143d','d0e78a 728635 2b4f44 14253d dea52f','fff2bf e6c171 a8663c 402041 24847c','ffe5a0 e28e49 9b3f27 381b2a 447b89','bcbcb2 59595b 343239 14121a eedabc','a4b9cd 3d485f 1c1c38 101127 962930','','86cef0 1286dd 0751a4 030b49 ff2330','ffffef d4d0bf 9a9a9b 454563 dc4627','62ffc2 049c76 04604b 130e41 ffc533','8aeaf6 286ca3 1a335e 151026 58fff1'][i-15].split(' ').map(z=>'#'+z)
const skin=cp?['#faf7e8','#d8d5c7','#aba9a2','#655f60','#4f4b4a']:op?['#ffe69c','#ec5528','#bf271f','#6b0c24','#460f21']:jp||gd?['#ffe29b','#e7a260','#c46241','#7b342d','#441831']:['#fff1cf','#ffc897','#f09570','#ab4742','#562237'];
const [hi,base,shade,tan,ink]=skin;
const [hh,hc,hd]=cp?['#888480','#292628','#110f15']:nv?['#ffd177','#b13618','#52121e']:pp?['#fff99b','#ffbd0a','#c04304']:gd?['#fff09b','#be5322','#6e1e1d']:cy?['#87359c','#48246f','#191133']:fr?['#e39469','#75253b','#320f28']:['#695160','#2b1a2a','#100b17']
const gaze=pulse(1.3,8.62,t,.66),sur=pulse(3.54,7.85,t,.43),turn=pulse(2.02,5.84,t,.72),bend=S(3.5*t)*1.4+S(2.21*t),wind=S(2.41*t),am=mod(t+i*.51,3.42),blink=Math.max(pulse(.21,.44,am,.1),pulse(4.26,4.51,t,.08)),react=pulse(4.24,8.1,t,.85);
const wall=(x,y,X,Y,a=1)=>grad(x,y,X,Y,bright,fab,mid,shadow),metal=(x,y,X,Y)=>grad(x,y,X,Y,lo,Ycolor(),SW,Ycolor(),lo,Ycolor()),Ycolor=()=>Y;
const silk=(x,y,z=38)=>rad(x,y,z,bright,fab,mid,shadow),hair=(x,y,z=51)=>rad(x,y,z,hh,hc,hd)
const paintSkin=(x,y,z=44)=>rad(x,y,z,hi,base,shade,tan),pl=(p,col,w=obs,st=k)=>path(p,col,st,w),stk=(p,col,w=1)=>path(p,null,col,w);
const gem=(x,y,s,col=acc)=>{dot(x,y,s+2,metal(x-s,y-s,x+s,y+s),lo,1);dot(x,y,s,rad(x+1,y+1,s,col,shadow),k,.7);dot(x-.32*s,y-.42*s,.22*s,white)}
const glint=(x,y,s,col=SW)=>{dot(x,y,s*1.8,rad(x,y,s*1.8,col+'90',col+'00'));star(x,y,s,col,4,-P/2,null,0,.14)}
function blossom(x,y,s,c=acc){for(let z=0;z<6;z++){let a=z*P/3,x1=x+S(a)*s*.47,y1=y+C(a)*s*.47;o(x1,y1,s*.59,s*.33,rad(x1-3,y1-4,s,SW,c,shadow),k,.55,P*.5-a)}gem(x,y,.21*s,Y)}
function curl(x,y,s,hairShade=hc){
 const GR=rad(x-.37*s,y-.54*s,s*1.64,hh,hairShade,hd)
 dot(x,y,s,GR,hd,.85)
 at(x,y,.35,s/12,()=>{stk('M-11 -3 Q-4 -17 8 -7 M-7 4 C-10 -9 9 -10 6 1 Q4 8 0 4',hh+'b1',1.2);stk('M-10 6 Q2 15 11 1 M-6 -2 Q-2 -9 6 -4',hd+'c1',1.5)})
}
function eye(x,y,w,f){
 at(x,y,f>0?-.035:-.025,w,()=>{
 const dl=1-blink
 o(0,-2,17,15,rad(0,-2,17,ink+'df',tan+'af',tan+'00'))
 let eyeS='M-14 0 Q-12 -17 2 -15 Q15 -14 17 -1 Q12 11 -1 11 Q-12 10 -14 0Z'
 if(dl>.07)at(0,.55,0,1,()=>{
  path(eyeS,rad(-3,2,19,white,SW,cp?'#807d76':'#967280'),ink,1.35)
  let u=-4-1.8*gaze,v=-1-S(t*1.9)*1.1
  dot(u,v,9.8,k);dot(u,v+.4,8.75,grad(0,-8,0,8,k,cp?'#474543':nv?'#027678':fr?'#64419d':cy?'#1ab2c7':'#85482a',cp?SW:nv||cy?'#79ffff':Y))
  dot(u-.5,v-.35,6.1,cp?'#101015':'#120c1a')
  dot(u-3,v-4.5,3.1,white);dot(u+3,v+4,1.39,white)
  stk('M-11 6 Q1 15 12 4',SW+'80',1.1)
  pl('M-15 2 C-16 -19 11 -23 17 -3 Q17 -9 22 -11 Q19 -5 17 1 C12 -20 -11 -17 -15 2Z',op?hd:k,.55)
  if(lady||op){path('M8 -14 Q19 -13 24 -20 Q22 -12 15 -8 Q21 -8 26 -12 Q21 -6 15 -5Z',hd);stk('M-12 -15 Q-1 -24 15 -14',tan,1)}
 },dl*(.92+.15*sur))
 if(blink>.55)stk('M-14 -2 Q-2 9 17 -3',k,3)
 at(-1,-22-5*sur+(gd||op||jp?3:0),f*(.055+.21*sur),1,()=>{
  if(op)path('M-16 3 Q-5 -10 20 -16 L15 -10 L24 -12 Q7 -3 -13 6Z',hd)
  else path(lady?'M-15 2 Q-3 -10 19 0 Q3 -4 -14 5Z':'M-16 5 Q-13 -11 0 -9 Q15 -7 20 4 L13 1 L15 5 Q0 -5 -16 5Z',pp?hd:hc,hd,.75)
 })
 })
}
function face(){
 if(lady)for(let j=0;j<7;j++)curl(17+32*C(j*.63),-36+18*j,20+3*S(j))
 let contour=lady?'M-56 -31 C-60 -61 -7 -82 24 -59 C61 -34 54 21 21 40 Q-5 64 -31 54 Q-52 37 -55 13 Q-61 -3 -56 -31Z':'M-52 -41 Q-42 -68 4 -65 Q52 -63 52 -12 L46 24 Q38 48 2 55 Q-38 67 -51 39 Q-65 12 -56 -7Z'
 pl(contour,rad(-39,-25,105,hi,base,shade,tan,ink))
 stk('M-53 -39 Q-58 -26 -57 -11 M-55 17 Q-50 40 -34 49',rim,2.2)
 path('M-55 -35 Q-39 -61 11 -57 L42 -25 Q-7 -38 -23 -31 Q-46 -24 -56 -15Z',ink+'40')
 if(op){pl('M-55 -16 Q-39 -54 -29 -18 L-35 11 Q-53 -6 -49 20 Q-59 -1 -55 -16Z',SW,2);pl('M-14 10 Q-18 -20 4 -37 Q16 -51 37 -38 L19 -26 L47 -36 Q17 4 -14 10Z',SW,2);pl('M-26 -8 Q-37 -51 -13 -52 Q-22 -40 -16 -24Z',k);gem(-23,-40,4,Y)}
 if(cu){poly([-31,-56,-16,-44,-23,-3,4,30,31,-38],acc+'af',k,1);poly([-24,14,-37,-11,-46,35,-18,29],Y+'8b',k);poly([1,8,35,-5,11,34,-7,38],fab+'ad',k)}
 if(cp||jp||gd||sr||op||cu)path('M-55 8 C-45 20 -28 33 -3 18 L43 1 Q50 53 -2 60 Q-52 64 -55 8',hd+'57')
 let x=40,y=1
 o(x,y,13,19,paintSkin(x-8,y-10,28),ink,1,.44);o(x+1,y+2,7,12,grad(x,y-9,x,y+15,ink,tan,shade),null,0,.49);stk('M37 7 Q50 -12 39 -7',base,1.8)
 if(lady||op){gem(39,16,4);line([39,18,40,28],Y,2);o(40,31,4,8,rad(39,28,8,white,acc,shadow),Y,.8)}
 for(let a of [-46,7])o(a,12,a<0?11:22,16,rad(a,11,21,cp?'#726e6a6b':'#e6233877','#d51d3f00'))
 if(fr||gd||nv)for(let a of [-48,-44,1,6,9,13,16])dot(a,12+3*S(a*2),1.15,ink+'84')
 if(pp){for(let m=-1;m<4;m++)for(let j=0;j<5;j++){let a=3+j*4+(m%2)*2;dot(a,11+m*3,1,'#cb1338')}}
 eye(-43,-5,.72,-1);eye(-3,-6,1,1)
 let nose=gd||cp||jp||cu?'M-27 -11 Q-33 3 -42 9 Q-56 24 -29 22 Q-13 24 -13 14 Q-14 8 -19 9':'M-26 -10 Q-28 2 -35 10 Q-40 16 -29 17 L-21 16 Q-13 13 -18 9'
 path(nose,rad(-32,7,17,hi,base,shade,tan))
 stk(gd||cp||jp||cu?'M-33 0 Q-54 16 -38 21 L-30 22 M-23 21 Q-17 17 -12 20':'M-32 6 Q-40 14 -30 17 M-25 17 Q-22 14 -18 15',ink,1.3)
 o(-32,10,2.9,1.8,hi)
 let smile=nv||fr||gd,hu=.52+.25*S(t*9)+.57*sur
 at(-23,32,-.08,lady?.9:1,()=>{
  if(lady)path('M-12 -2 Q-7 -10 0 -6 Q6 -11 16 -4 Q0 18 -12 -2',red,k,.7)
  if(pp||cy||op||!smile){o(0,1,8,8.3*hu,grad(0,-6,0,9,hd,k,red),ink,1.6);o(-1,4.4*hu,4.3,2.8*hu,cp?'#bbbbbb':'#ed6571')}
  else{pl('M-14 -3 Q0 1 20 -9 Q12 9 -2 9 Q-11 9 -14 -3Z',k,.8,ink);path('M-11 -2 Q3 1 16 -6 Q12 0 9 1 Q-7 4 -11 -2',white);o(2,6,5.8,2.2,'#e04a54')}
  stk('M-4 11 Q0 13 6 10',hi,1.5)
 })
 if(gd||op||jp||sr||cp||cu){
  if(gd||op||jp){
   pl(op?'M-53 12 Q-43 55 -16 44 L28 13 L42 6 C39 68 14 103 -23 124 L-19 97 L-40 115 C-59 72 -61 39 -53 12Z':gd?'M-53 12 Q-41 53 -19 45 Q12 38 34 3 L44 8 Q45 52 17 68 L-4 82 L-9 74 L-23 84 L-31 73 L-40 76 Q-59 58 -53 12Z':'M-47 27 Q-25 48 1 35 Q9 61 -29 71 Q-44 56 -47 27Z',hair(-38,43,80),.9)
   for(let l=0;l<15;l++){let w=l*3.75-44;stk('M'+w+' '+(42+4*S(.42*l))+' q9 7 '+(op?-3:-1)+' '+(op?42+14*S(l):16+4*S(l)),l%2?hh+'ab':hd+'88',1.3)}
  }
  at(-24,23,0,op?1.34:sr?.98:1,()=>{
   pl('M0 1 Q-12 -11 -26 3 Q-35 12 -42 0 Q-34 21 -10 11 L0 5 Q16 18 35 11 Q45 8 48 -4 Q44 5 32 3 Q11 -11 0 1Z',hair(-13,-7,42),1)
   stk('M-6 0 Q-20 -6 -31 8 M3 0 Q14 -5 30 6',hh,1.3)
  })
 }
}

function crown(){
 if(op){
  let gr=metal(-40,-100,10,-27)
  pl('M-58 -37 L-71 -74 L-52 -66 L-41 -100 L-26 -92 L-17 -118 L-4 -104 L16 -118 L22 -83 L54 -103 L55 -54 L75 -60 L61 -22 Q-13 -46 -58 -37Z',gr,2)
  for(let a of [-1,1])at(11+40*a,-80,.15*S(q()+a),a,()=>{
   let d='M0 0 Q78 -108 122 53 Q61 -81 0 15Z'
   path(d,grad(0,-43,0,22,'#326958','#301326','#fdbb47'),hd,.8)
   for(let n=0;n<16;n++){let s=n/16;at(156*s-34*s*s,-216*s+269*s*s,.44+1.32*s,.69,()=>o(0,0,3.3,8.6,n%2?Y:'#ec3b26',k,.85))}
  },1)
  for(let x=-2;x<=2;x++){let X=x*21-3,H=-58-13*C(x*1.24);bloom(X,H,21,x%2?acc:red,Y,8);gem(X,H,8,x%2?red:acc);glint(X-4,H-5,4)}
  for(let j=0;j<7;j++){let x=-55+j*17;dot(x,-40-6*S(P*j/6),5,rad(x-2,-45-6*S(P*j/6),8,SW,Y,lo),lo,1)}
  for(let j=0;j<2;j++){let x=56+j*12;for(let n=0;n<11;n++)dot(x+S(t*3+j)*n*.82,-36+n*8,4,rad(x-1+S(t*3+j)*n*.82,-39+n*8,8,SW,Y,red),lo,.6)}
  return
 }
 if(sp)return
 if(lady){
  let main=rad(-41,-72,117,hh,hc,hd,hc)
  pl('M-64 -7 C-85 -57 -53 -93 -21 -87 C10 -111 74 -78 66 -12 Q65 12 41 32 Q30 17 35 2 C32 -33 -10 -12 -26 -52 Q-56 -40 -64 -7Z',main,obs,hd)
  for(let j=0;j<11;j++){
   let u=j*2.83;
   stk('M'+(-30+u)+' '+(-56-2*j)+' c14 31 '+(69+u*.45)+' '+(8+u*.5)+' '+(74-u*.5)+' '+(56+u),j%2?hd+'bd':hh+'99',j%2?1.2:2.1)
  }
  for(let x=0;x<5;x++)stk('M-62 '+(-11-6*x)+' Q-58 '+(-40-7*x)+' -27 '+(-47-5*x),x%2?hc:hh,1.5)
  if(pp||nv||fr){for(let j=0;j<5;j++)curl(55+6*C(j*1.7),-21+22*j,17+2.5*S(j*4))}
  if(cy){for(let j=0;j<3;j++){let A=-1.08+j*.05;at(32,-15+j*8,A,1,()=>rect(-7,-4,25,4,acc,null,0,2))}stk('M-45 -51 Q-9 -123 32 -64 Q63 -34 47 -5',k,10);stk('M-45 -52 Q-10 -109 35 -61 Q53 -27 47 -6',acc,2.6)
   o(48,-.5,21,32,wall(22,-27,72,-1),k,2);o(54,-3,15,24,k,acc,2);line([58,-18,49,-1,60,-4,51,12],acc,3)
  }
  if(fr){at(-4,-69,.11,.95,()=>{
    o(0,0,98,17,rad(-42,-12,120,bright,fab,mid,shadow),k,2)
    pl('M-59 2 L-44 -40 Q-37 -53 30 -42 Q49 -35 56 0 Q-5 15 -59 2Z',wall(-48,-23,45,-8))
    pl('M-53 -18 Q0 -10 51 -20 L58 0 Q-4 11 -57 -1Z',acc)
    for(let j=0;j<5;j++)blossom(24+j*12,-14+8*S(j*1.8),14,j%2?cream:fab)
    pl('M48 -7 Q93 -79 117 -43 Q71 -40 48 -7Z',SW,.9)
   })}
  if(nv){
   for(let j=0;j<8;j++){let a=-2.62+j*.31,hx=75*C(a),hy=79*S(a)-3;blossom(hx,hy,14+6*S(j*1.51),j%3?acc:'#df4818')}
   for(let a=0;a<16;a++){let x=-55+a*7;dot(x,-50+21*S(a/4.8),2.25,Y,lo,.8)}
   gem(-22,-29,5,acc)
  }
  if(pp)blossom(43,-51,23,'#f5272a')
  return
 }
 path('M-57 -25 C-68 -66 -44 -76 11 -65 Q68 -71 52 -15 L34 12 L24 -24 L17 -14 L12 -25 Q-28 -46 -57 -25Z',hair(-22,-54,75),hd,1)
 if(gd||jp){
  if(jp)at(0,-46,0,1,()=>{
   o(-3,5,97,14,grad(0,-8,0,18,hd,lo,Y),k,2)
   pl('M-104 3 Q-39 -31 -7 -60 Q53 -23 100 0 Q14 -15 -104 3Z',grad(-35,-54,29,8,cream,'#ddb964','#ad6734','#693028'))
   for(let j=-17;j<=17;j++)line([-7+j*.4,-54,5.4*j,-7+.022*j*j],j%2?'#873f217e':'#ffde88a1',1.6)
   stk('M-103 3 Q4 -17 99 -1',Y,3);stk('M-58 -5 Q-20 13 37 1',SW,7)
  })
  if(gd)at(0,-50,.08,1,()=>{
   o(0,0,95,18,grad(0,-12,0,18,G,'#9d5722',lo),k,2)
   pl('M-52 0 Q-56 -66 -32 -62 L24 -57 Q46 -56 53 -2 Q24 7 -52 0',grad(-49,-46,50,-11,'#fff7bf','#f5b936','#a35624','#62231a'))
   for(let j=0;j<14;j++)stk('M-47 '+(-48+j*3.2)+' Q-7 '+(-44+j*3.2)+' 43 '+(-46+j*3.3),'#a3542f77',1)
   pl('M-51 -19 Q-8 -10 50 -22 L54 -2 Q16 8 -52 -1Z',mid);stk('M-89 5 Q-63 11 -29 12',rim,2)
  })
 }
 if(cp)at(1,-55,-.11,1,()=>{
  pl('M-59 11 Q-40 -81 8 -69 Q58 -58 55 8Z',silk(-25,-60,84))
  for(let j=-2;j<3;j++)stk('M4 -68 Q'+(j*16)+' -42 '+(j*26)+' 1',shadow,2)
  pl('M-59 1 Q1 -8 61 -2 Q61 11 44 12 Q-49 34 -85 16 Q-86 9 -59 1Z',wall(-38,4,-36,22))
  star(-13,-21,21,Y,8,0,k,2);gem(-13,-21,10,mid);star(-13,-21,7,SW)
 })
 if(sr)at(0,-39,.1,1,()=>{
  o(-6,0,86,13,grad(0,-13,0,12,'#7a8491',k,'#040821'),hd,2)
  pl('M-60 -2 C-69 -92 56 -87 53 0 Q-2 8 -60 -2Z',silk(-24,-66,90));stk('M-58 -9 Q-3 0 51 -11',mid,12)
  stk('M-76 0 L-37 -1',SW,1.4)
 })
 if(cu)at(0,-56,-.21,1,()=>{
  poly([-63,5,-75,-29,-10,-58,60,-46,78,-19,44,7],k,k,1.7);poly([-62,-30,-21,-52,38,-46,4,-23],hh)
  rect(-6,-62,5,8,k)
 })
}
function q(){return t*2.58}
function body(){
 if(nv||fr||pp){
 const f=nv?90:fr?112:71
 at(0,-154,0,f/100,()=>{
  let skirt='M-35 -15 Q-101 12 -111 128 Q-84 149 -3 145 Q69 150 101 131 Q85 23 37 -16Z'
  pl(skirt,grad(-101,16,84,62,bright,fab,mid,shadow));g.save();g.clip(new Path2D(skirt))
  for(let j=-5;j<=5;j++){
   let x=j*18;
   path('M'+(j*3)+' -8 Q'+x+' 60 '+(x-14)+' 151 L'+(x+16)+' 151 Q'+(x-10)+' 42 '+(j*3)+' -8',grad(x-8,101,x+16,102,shadow+'75',bright+'9c',shadow+'31'))
   if(nv||fr)for(let z=1;z<=4;z++){let X=j*(8+z*3),YY=18+z*24+5*S(j*1.6);bloom(X,YY,fr?6:9,acc,Y,5,.3)}
  }
  for(let j=0;j<3;j++)stk('M-117 '+(112+j*8)+' Q-48 '+(140+j*8)+' 110 '+(121+j*8),j==1?acc:rim,j===1?4:2)
  g.restore()
 },1.05)
 }
 const tunic=jp?'M-53 -225 Q-33 -242 2 -242 Q61 -242 61 -192 L71 -73 Q25 -54 -61 -67 L-54 -166Z':'M-48 -224 Q-22 -249 15 -239 Q67 -241 59 -183 Q47 -156 53 -117 Q-12 -96 -59 -119 Q-44 -169 -53 -178 Q-66 -218 -48 -224Z'
 pl(tunic,wall(-63,-212,57,-166))
 g.save();g.clip(new Path2D(tunic))
 for(let j=-5;j<=6;j++){
 let v=j*11
 path('M'+v+' -218 q-10 65 -5 106 l12 8 q-11 -70 -7 -114',j%2?bright+'46':shadow+'6b')
 }
 if(jp||op||cu||nv)for(let y=-212;y<-84;y+=20)for(let x=-53;x<59;x+=22){
  if(jp)stk('M'+x+' '+y+' q14 -14 25 0 m-21 0 q9 -8 17 0',SW+'be',1.4)
  if(op){o(x,y,11,9,metal(x,y-9,x,y+9),k,1);o(x,y,6,6,mid,Y,.8)}
  if(cu)poly([x,y,x+24,y-15,x+27,y+22],(x%3?acc:Y)+'99',hd,.6)
  if(nv)bloom(x,y,8,acc,Y,5)
 }
 if(pp)for(let j=0;j<20;j++)for(let m=0;m<13;m++)dot(-57+10*m+(j%2)*5,-214+j*5.5,1.44,mid)
 path('M-64 -219 L-31 -239 L28 -239 L-12 -166Z',SW,k,1.2)
 if(jp||gd||sr||cp||cu){pl('M-47 -244 L-66 -222 L-39 -204 L-51 -189 L-11 -135 L-20 -197Z',mid);pl('M28 -246 L45 -212 L13 -198 L23 -186 L-11 -135 L-9 -179Z',grad(9,-234,8,-168,fab,mid));pl('M-28 -216 L-7 -212 L-10 -201 L-3 -186 L-12 -166 L-23 -192 L-18 -201Z',acc,.6)}
 g.restore()
 if(gd||cy){pl('M-46 -244 Q-16 -247 24 -245 L60 -224 Q0 -218 -14 -185 L-56 -217Z',grad(0,-239,7,-193,acc,mid,shadow));stk('M-46 -229 Q-16 -198 18 -219',bright,3)}
 if(cy){rect(-43,-174,81,8,shadow,k,1,4);line([-44,-173,-24,-170,28,-173],acc,3);for(let x=-25;x<=28;x+=18)rect(x,-161,12,17,mid,acc,1,3)}
 if(fr||nv||pp){for(let j=0;j<17;j++){let x=j*4-48,y=-222+19*S(j*P/16);dot(x,y,2.7,rad(x-1,y-1,4,white,cream,lo),lo,.6)}gem(-16,-200,7,acc)}
 if(op){for(let x of [-1,1]){let X=x*52;at(X,-214,x*.43,1,()=>{pl('M-37 4 Q0 -60 37 4 Q3 24 -37 4',metal(-21,-24,24,18));bloom(0,-4,20,red,Y,7);gem(0,-4,6)})}}
 if(cp||op||jp||cy){pl('M-55 -144 Q-6 -130 55 -147 L55 -125 Q-4 -113 -56 -123Z',jp?base:k);rect(-25,-140,25,20,metal(-21,-140,-5,-118),lo,1,3);rect(-21,-136,17,12,shadow)}
 if(!lady&&!op)for(let j=0;j<3;j++)dot(-9,-176+17*j,3.9,metal(-9,-180+17*j,-9,-172+17*j),k,1)
}
function legs(){
 for(let j of [-1,1]){
  let x=j*38
  at(x,-8,0,j>0?1.05:.94,()=>{
   pl('M-22 -25 Q-18 -13 -44 -11 Q-63 1 -41 6 L20 6 L21 -23Z',grad(0,-32,0,4,'#55413b',k,'#0d0712'))
   stk('M-49 3 L16 3',hh,1.5);o(-36,-6,9,1.5,SW+'83',null,0,-.21)
  })
  at(x,-24,.15*j,1,()=>{
   pl('M-22 4 L-29 -108 L-22 -135 L26 -132 L23 -59 L28 -15 L19 5 Q0 17 -22 4Z',wall(-34,-42,29,-44))
   stk('M-8 -88 Q-6 -22 -16 0 M-23 -41 L6 -46 M-21 -41 L-1 -33',bright+'96',2.4)
   if(op||jp||cy){rect(-27,-43,52,43,wall(-27,-33,32,-27),k,2,6)
    for(let n=0;n<3;n++)line([-26,-41+12*n,24,-34+12*n],op?Y:bright,2)}
  })
 }
}

function sleeve(x,y,u,v,w,col,gloss){
 at(x,y,Math.atan2(v-y,u-x),1,()=>{
 let len=Math.hypot(v-y,u-x)
 line([0,0,len,0],k,w+3);line([0,0,len,0],grad(0,-w/2,0,w/2,bright,fab,mid,shadow),w);line([0,-w*.42,len,-w*.42],gloss||bright,2)
 for(let j=0;j<3;j++)line([len-4-5*j,-w*.4,len-j*5,w*.4],j==0?col:shadow+'66',j==0?5:1.6)
 })
}
function hand(x,y,open=false){
 at(x,y,0,1,()=>{
 let f=sp||cp?grad(-13,-13,11,15,white,SW,'#8c8b89'):paintSkin(-9,-4,28)
 o(0,0,14,15,f,ink,1.3)
 for(let j=0;j<4;j++){let u=j*6-12;if(open)o(u,-15-3*S(j),3.8,17-j,f,ink,.7,-.23+.14*j);else o(-9,-9+6*j,10,4.8,f,ink,.8,.06*j-.09)}
 o(open?-12:0,-4,6,12,f,ink,1,open?-.81:.95)
 })
}
function prop(x,y){
 if(fr){line([x-17,y+20,x,y,54,-407],lo,5);at(53,-354,.29,.79,()=>{
 pl('M-123 22 Q-108 -44 0 -71 Q94 -56 123 23 Q87 10 62 30 Q31 14 0 32 Q-28 18 -64 31 Q-86 11 -123 22Z',grad(-14,-68,15,22,bright,fab,mid,shadow))
 for(let j=-2;j<=2;j++){path('M0 -71 Q'+(j*51)+' -42 '+(j*59)+' 25 q35 -18 59 0 Q'+((j+1)*51)+' -43 0 -71',j%2?cream+'7e':fab+'29',SW,1.5);dot(j*60,26,3,Y)}
 line([0,-71,0,-87],lo,5)
 })}
 if(cy){at(x-1,y-.5,-.25,1,()=>{rect(-20,-61,40,75,k,acc,1.8,6);rect(-16,-55,32,58,grad(-13,-54,14,0,acc,fab,mid),null,0,4);for(let j=0;j<4;j++)rect(-13,-48+10*j,21+(j%2)*4,6,SW,null,0,3)
 dot(0,-28,64,rad(0,-28,64,acc+'80',acc+'00'))})}
 if(sr){at(x-16,y+72+13*sur,.25*S(4*t),1,()=>{
  line([16,-72,0,-57],Y,4);dot(0,-54,14,null,Y,5)
  at(0,0,.12*wind,1,()=>{
   path('M-42 0 Q-43 -47 0 -45 Q44 -41 44 -2 Q39 38 12 '+(46+55*sur)+' Q4 '+(54+55*sur)+' -12 '+(42+47*sur)+' Q-42 49 -42 0Z',grad(-44,-30,33,58,SW,bright,'#6897a5',mid),Y,5)
   for(let j=0;j<12;j++){let a=j*P/6;line([32*C(a),32*S(a)*(1+sur*cl(S(a))),37*C(a),37*S(a)*(1+sur*cl(S(a)))],k,2)}
   line([21*S(t*5),-27*C(t*5),0,0,-14,8+33*sur],k,3);dot(0,0,3,Y)
  })})}
 if(gd){let y1=57*react
 at(x+4,y,0,1,()=>{
  path('M6 41 Q-21 -198 -45 '+(-108+y1),null,'#7b883a',7)
  for(let j=0;j<3;j++)o(j%2?8:-24,-33-j*17,24,8,'#5e9a60','#244737',2,j%2?-.7:.77)
  at(-47,-102+y1,-.19-.89*react,1,()=>{
   for(let n=0;n<21;n++)at(0,0,n*T/21,1,()=>o(27,0,19,6.7,grad(13,-6,44,1,'#a04318','#f39c0a','#fff066'),'#71391b',1))
   dot(0,0,21,rad(-6,-9,32,'#ae571a','#511d23',k));for(let j=1;j<5;j++)ring(0,0,4*j,6*j,'#ffd558',j*2,.86)
  },1-.3*react)
 })}
 if(nv){at(x-34,y+35,.14*wind,1,()=>{line([34,-35,0,0],lo,2);rect(-42,0,84,51,cream,lo,2,8);dot(0,6,2,k);fish(0,25,.78,.1,acc)})}
 if(cu){line([x+19,y+22,x-26,y-76],lo,6);o(x-29,y-85,6,14,grad(x,-74,x,-98,red,Y,k),k,1,-.49)}
 if(jp){line([x+66,y+122,x-62,y-97],lo,9);line([x+64,y+122,x-60,y-97],Y,2);o(x+65,y+128,14,44,metal(x+40,y+120,x+78,y+116),lo,2,-.49)}
}
function monkey(){
 let n=pulse(2.74,7.26,t,.8)
 at(-79-35*n,-56-109*n-12*A(S(t*5)),.22*wind,.87,()=>{
  stk('M13 10 Q88 63 89 6 T62 -7 Q59 7 67 6','#55212c',9);o(0,10,24,39,rad(-13,4,40,'#eea76b','#702525','#30142a'),k,2)
  for(let j of [-1,1]){line([j*4,33,j*19,53,j*8,54],hc,10);line([j*15,0,j*24,-8,j<0?-52:-14,j<0?-52:-3],hc,9);dot(j*30,-31,14,tan,k,2);dot(j*30,-31,8,base)}
  dot(0,-37,32,rad(-6,-44,31,'#a95836','#582023',k),k,1)
  for(let j of [-1,1]){dot(j*12,-38,16,base);dot(j*12-3,-37,9,white);dot(j*12-6,-37,6,k);dot(j*12-8,-41,2,white)}
  o(-3,-21,19,11,base);o(-7,-26,6,4,k);o(-7,-18,5,3,k)
 })}
function prawn(x,y,d,sz,ind){
 at(x,y,d,sz,()=>{
  const w='#161c23',v='#19242765'
  for(let j of [-1,1]){let yy=j*35+16*S(q()*2+ind);if(!ind&&j>0){
   let r=rideRef,a=(r.tip.x-r.cx)/r.cs-x,b=(r.tip.y-r.cy)/r.cs-y,reach=pulse(2.17,4.36,t,.63),u=mix(-88,(a*C(d)+b*S(d))/sz,reach),h=mix(144,(b*C(d)-a*S(d))/sz,reach)
   stk('M-42 3 Q-123 '+(50+22*S(t*5))+' '+u+' '+h,w,2.2)
   line([-49,3,-122,yy-13],w,1.3);continue}stk('M-42 3 Q-137 '+yy+' -150 '+(90*j)+ ' Q-146 '+(139*j)+' -88 '+(144*j),w,1.6);line([-49,3,-122,yy-13],w,1.3)}
  for(let j=0;j<6;j++){let u=8+j*15,b=j*j*1.18+9*S(j*.62+t*4)
   o(u,b,24-j*1.7,17-j*.9,rad(u-3,b-9,24,'#e5e0cf88',v,'#1a1c20e7'),w,1.4,.13*j)
   line([u-4,b+7,u-11,b+26,u-32,b+44+7*S(q()+j)],w,1.6)}
  for(let j=-1;j<=1;j++)o(91+j*10,50-j*7,22,7,v,w,1.2,.8-j*.53)
  path('M-67 -9 Q-16 -35 23 3 Q-5 43 -42 11 L-81 4 L-44 -1Z',grad(-29,-22,-7,18,w,v,w),w,1.8);o(-18,-12,22,5,w,null,0,.2)
  for(let j of [-1,1]){dot(-48,j*11-6,11,cream,w,1.4);dot(-52,j*11-7,7,w);dot(-55,j*11-10,2.2,white)}
  for(let j=0;j<2;j++){let x=-116+24*j,b=35+36*j+12*S(t*6+j);line([-28,11,-53,b,x,b-6],w,4);line([x-22,b-2,x,b-6,x-22,b-22],w,3.8)}
 })
}
function astronaut(){
 rect(-42,-231,129,158,wall(-38,-191,85,-139),k,2,18);line([65,-218,72,-332],shadow,4);dot(72,-332,4,acc)
 for(let j of [-1,1]){rect(34*j-30,-133,62,106,wall(j*34-32,-65,j*34+24,-62),k,1.6,15);for(let n=0;n<5;n++)line([j*34-25,-84+n*11,j*34+27,-84+n*11],mid,4);rect(j*34-46,-36,80,34,wall(0,-31,0,0),k,2,12);rect(j*34-46,-13,80,11,k)}
 rect(-69,-245,129,142,wall(-68,-226,55,-177),k,2,32)
 rect(-65,-206,79,68,grad(-71,-220,8,-145,SW,mid),shadow,3,8)
 rect(-60,-193,60,17,k);for(let j=0;j<4;j++){dot(-53+14*j,-184,3.2,j%2?acc:Y);dot(-53+14*j,-161,5,metal(-53,-154,-52,-167),shadow,1)}
 stk('M-22 -149 Q-26 -51 50 -102 Q71 -124 57 -166',shadow,16);stk('M-22 -149 Q-26 -51 50 -102 Q71 -124 57 -166',bright,8)
 sleeve(36,-209,68,-147,46,acc);sleeve(71,-149,27,-155,38,shadow);hand(16,-155)
 at(-17,-296+3*wind,-.2*turn,1,()=>{
  o(2,4,84,85,rad(-55,-65,150,white,SW,mid,shadow),k,2);o(-26,0,69,69,k,bright,3);o(-26,-1,64,63,grad(7,-68,-7,59,'#63351b','#ffc362','#633811','#28142a','#e99114',Y),lo,3)
  g.save();g.clip(new Path2D('M-90 0 A64 62 0 1 1 38 0 A64 62 0 1 1 -90 0'))
  path('M-99 21 L-71 7 L-50 15 L-28 12 L-20 16 L21 9 L59 36 L-43 44Z',k)
  for(let j of [-1,1])dot(-34+j*17,17,11,null,Y,1.4)
  o(-49,-27,27,7,SW+'bc',null,0,-.54);glint(-66,-34,14,white);g.restore()
  o(58,2,18,30,wall(39,-5,72,4),k,2);dot(56,0,10,mid,shadow,2)
 })
}
function sprite(){
 const pb=['#171131','#fff7d4','#ffd450','#ed6127','#e83c61','#67e9fa','#456dff','#452393']
 const map=['      22      ','     2332     ','     2332     ','   55555555   ','  5666666665  ',' 567777666665 ',' 561115555565 ',' 561122222565 ','  11021101155 ','  11021101155 ','  1121111155  ','   1113111    ','   55555555   ','  5666226665  ','  5666336665  ','   77777777   ','   66222266   ','   555  555   ','   666  666   ','  7777  7777  ']
 at(-112-84*pulse(2.2,4.41,t,.93),-336-27*A(S(4*t))-83*pulse(2.99,4.49,t,.72),0,16,()=>{
 for(let l=0;l<2;l++)map.forEach((q,j)=>[...q].forEach((c,u)=>{if(c!==' ')rect(u-.28*(1-l),j-.28*(1-l),1+.56*(1-l),1+.56*(1-l),pb[l?(blink>.5&&j==8&&c==='0'?1:+c):0])}))
 rect(-2,12+wind,4,3,pb[2],k,.42);rect(11,13-wind,3,3,pb[2],k,.42)
 })
}
if(sh){for(let j=0;j<3;j++){let dx=react*74*C(j*3.6),dy=react*71*S(j*3.6);prawn((j-1)*43+15*S(t+j)+dx+(j?0:42*pulse(1.55,4.54,t,.83)),-316+j*94+18*S(q()+j)+dy+(j?0:24*pulse(1.55,4.42,t,.8)),.14*S(t*2+j)+.21*j-.2+react*.81*(j-1),.72+.13*C(4*j),j)}return}
if(px){sprite();return}
let fall=cp?pulse(4.85,8.53,t,.91):0
at(-108*fall,-7*fall,1.4*fall,1,()=>{
 let ax=-104-22*turn,ay=-181-41*sur+3*wind;
 if(sr)ay=-208-38*turn
 if(cp||sp)ay=-229-42*turn
 if(cy||pp)ax=-84
 if(gd)ax=-123
 if(op){ax=-102-55*gaze;ay=-186-62*sur}
 if(!sp&&!(fr||nv||pp))legs()
 at(3*S(q()*.48)+4*sur,bend-6*sur,-.028*wind+.048*sur,1,()=>{
  if(nv||fr||pp||cy){for(let n=0;n<7;n++)curl(52+7*S(2*n)+3*wind,-296+20*n,34-1.6*n)}
  if(!sp){sleeve(-34,-213,-81,-164,37,acc);sleeve(-81,-164,ax,ay,28,acc)}
  else{sleeve(-47,-211,-96,-198,43,acc);sleeve(-96,-198,ax,ay,41,shadow)}
  prop(ax,ay)
  hand(ax,ay,cp||op||sp||pp)
  if(sp){astronaut();return}
  body()
  pl('M-28 -254 L-24 -223 Q-8 -199 11 -227 L18 -274Z',grad(-23,-226,-11,-249,base,tan,ink),1)
  let sc=op?.86:lady?.91:.93
  let ang=-.035+.044*S(q()*.75)+.095*gaze+(pp||fr||cy?-.21:op?.25:-.14)*sur
  if(op){
   const pull=e(5.18,5.92,t),slot=e(5.62,6.36,t),snap=pulse(6.26,6.63,t,.13)
   // A brass turning peg is briefly visible as the puppeteer lifts the mask.
   if(t>5.2){rect(-15,-265,23,36,metal(-15,-247,8,-247),k,1.7,5);gem(-3,-240,6)}
   function silkLine(x,y,l){
    line([x+l,-990,x,y],k+'de',2.4)
    line([x+1+l,-990,x+1,y],Y+'af',.85)
    dot(x,y,6,k);dot(x,y,3.5,Y)
   }
   if(pull<1){
    let X=-10-5*turn+6*sur+pull*196,Yh=-281+1.8*S(q())-7*sur-540*pull+10*pulse(4.96,5.42,t,.19)
    silkLine(X+17,Yh-90,71)
    at(X,Yh,ang-.68*pull,sc,()=>{face();crown()})
   }
   if(slot>0){
    const bounce=6*snap+3*S(t*7),X=-8-83*(1-slot),Yh=-292-507*(1-slot)+bounce
    silkLine(X-10,Yh-57,-31)
    at(X,Yh,.26*(1-slot)+.046*wind-.14*snap,1,()=>{
     let brightGold='#fff3ac',umber='#4d1613',flame='#e43417'
     path('M-17 89 Q-24 49 -28 34 C-85 14 -50 -60 4 -54 Q42 -51 64 -68 L54 -46 Q82 -48 95 -32 Q63 -35 55 -22 Q89 -20 98 -4 Q65 -9 41 10 Q19 31 19 79 L0 91Z',grad(-49,-39,41,55,brightGold,'#ffca42','#dd5b1c',umber),k,3)
     stk('M15 -33 Q48 -49 68 -56 M25 -18 Q48 -36 77 -33 M24 -4 Q52 -20 78 -12',umber,2)
     path('M-25 -2 Q-102 -6 -193 19 Q-117 81 -66 68 Q-29 60 -25 -2Z',rad(-59,28,83,'#ffba37',flame,'#861312'),k,3)
     stk('M-41 16 Q-54 84 -164 31 M-52 23 Q-93 69 -150 34',brightGold,1.5)
     for(let j=0;j<9;j++)dot(-69-j*10,34+4*S(j*.67),2.3,brightGold,k,.7)
     at(-25,-4,.032+.13*pulse(6.59,7.24,t,.22),1,()=>{
      path('M0 0 Q-53 -8 -166 14 Q-185 18 -170 38 L-162 29 Q-69 23 -3 13Z',grad(0,0,0,30,brightGold,'#fd9623',flame),k,2.6)
      stk('M-10 7 Q-96 10 -163 21',umber,1.5);o(-35,4,7,1.8,k)
     })
     dot(-22,-16,23,flame,k,2)
     at(-22,-16,0,1,()=>{dot(0,0,18,SW,k,2);dot(-6,-1,13,acc,k,1.4);dot(-8,0,9,k);dot(-11,-5,4,white);dot(-5,3,1.9,white)},1-.91*pulse(6.76,6.99,t,.105))
     stk('M-38 -37 Q-30 -49 -11 -41',k,3.7)
     gem(16,11,9,acc);ring(16,11,15,10,brightGold,0,1.7)
     // The plume and a single jewel stay, identifying the general after the swap.
     path('M-12 -53 Q35 -125 85 -58 Q30 -88 -2 -42Z',grad(5,-90,11,-53,acc,k,red),k,1.8)
     for(let j=0;j<10;j++)o(3+7*j,-65-14*S(j*.3),2.6,6,j%2?Y:flame,k,.8,.7)
     blossom(-9,-54,20,flame,Y)
     gem(-5,66,7)
    })
    alpha(pulse(6.25,6.95,t,.21),()=>{for(let j=-1;j<=1;j++)at(X+87,Yh-35,.63*j,1,()=>path('M12 0 L49 -5 L45 5Z',Y,k,2))})
   }
  } else {
   at(-10-5*turn+6*sur,-281+1.8*S(q())-7*sur+(cy?11*(1-gaze):0),ang,sc,()=>{face();crown()})
  }
  let X=19+12*S(q()*.48),Y1=-149+7*wind-19*sur
  if(pp||cy||nv||fr){X-=(nv?9:fr?17:31)*sur;Y1-=sur*(nv?30:fr?46:63)}
  if(gd||jp)X-=27*turn
  sleeve(42,-207,69,-145,op?43:39,acc);sleeve(69,-145,X,Y1,33,acc)
  if(fr||nv)blossom(49,-212,19,acc)
  if(cp)star(44,-204,13,SW,6,0,k,1)
  if(op){bloom(54,-206,24,acc,Y,9);gem(55,-204,10,red)}
  hand(X-13,Y1-4,pp||cy||nv||fr)
  if(pp)alpha(sur,()=>{let y=-272+47*mod(t,.94);o(-10,y,4.5,9,'#75daff',k,1);dot(-11,y-2,2,white)})
 })
 if(fr)monkey()
})
}
