// Handmade backdrop plates, prepainted once per chapter
function ancientBG(){
const warm='#fff3c5',ink='#1c1722',brass='#f1ac4b',fire='#f17a30',fog='#ffdec0',maroon='#74253a',jade='#205d65',bay='#204968',blue='#194972',mint='#5ab3af',sunset='#fff9de',bone='#f7deba'
const V=(y,Y,...a)=>grad(0,y,0,Y,...a),H=(x,X,...a)=>grad(x,0,X,0,...a),fill=(...a)=>rect(0,0,1600,720,V(0,516,...a))
const over=(c,f)=>{g.save();g.globalCompositeOperation=c;f();g.restore()},crop=(d,f)=>{g.save();g.clip(new Path2D(d));f();g.restore()},glow=(x,y,d,c,k=1)=>at(x,y,0,1,()=>dot(0,0,d,rad(0,0,d,c,c.slice(0,7)+'00')),k),haze=(x,y,w,h,c)=>at(x,y,0,1,()=>rect(-w,-h,w*2,h*2,rad(0,0,w,c,c.slice(0,7)+'00')),h/w)
const gilt=(y,h)=>V(y,y+h,'#ffdd93','#ffd689','#b76f25','#f9ce82','#573732','#80433d'),bronze=(x,w)=>H(x,x+w,'#9b5832','#fce68e','#ffc169','#b66e31','#5d3027','#2e2430','#b66e42')
let tex=new Float32Array(256*256);for(let j=0;j<65536;j++)tex[j]=rand()-.5
function noise(x,y){let a=F(x),b=F(y),dx=x-a,dy=y-b;dx*=dx*(3-2*dx);dy*=dy*(3-2*dy);let k=(b&255)*256,l=((b+1)&255)*256,u=a&255,v=(a+1)&255;return mix(mix(tex[k+u],tex[k+v],dx),mix(tex[l+u],tex[l+v],dx),dy)}
const fb=(x,y)=>noise(x,y)+.5*noise(x*2.13,y*2.13)+.25*noise(x*4.6,y*4.6)+.12*noise(x*9.2,y*9.2)+.064*noise(x*19,y*19)
function clouds(c,edge,cloudY=90){
for(let j=0;j<31;j++){let x=r(0,1660),y=r(cloudY-141,cloudY+145);let n=r(110,240)
for(let b=0;b<40;b++){let a=r(-1,1),s=(1-a*a)*r(.3,1),d=117*s;haze(x+n*a,y+7*noise(x*.03+a,y),d+36,35*s+6,c)}
for(let b=0;b<13;b++)haze(r(x-n,x+n),y+r(3,18),r(23,102),r(.5,3),edge)
}}
function sun(x,y,d,col='#ffad54'){
over('screen',()=>{glow(x,y,d*9,col+'76');glow(x,y,d*3,col+'df');glow(x,y,d*1.38,'#ffe991cd')})
dot(x,y,d,V(y-d,y+d,'#fffeee','#fffaab'))
}
function beams(x,y,w,angle,c='#ffdb9d',alpha1=.2){
over('screen',()=>{for(let n=0;n<86;n++){let a=r(-w,w),l=r(18,100),dx=r(-.1,.1)
alpha(r(.024,alpha1),()=>poly([x+a,y,x+a+l*.21,y,x+a+l+angle+dx*120,530,x+a+angle,530],V(y,530,c+'c9',c+'55',c+'00')))}})}
function ridge(base,x,height,radius,c,k,rough=1){
let pts=[],fn=j=>base-(1-Math.min(1,Math.abs(x-j)/radius)**1.62)*height-rough*height*.34*fb(j*.007,base+j*.001)
for(let j=0;j<=1600;j+=2)pts.push(j,fn(j))
poly([...pts,1600,535,0,535],V(base-height,base+13,c,k))
for(let j=x-radius;j<x+radius;j+=4){let y=fn(j);line([j,y,j+r(-24,16),y+height*.24],warm+'14',r(1,4))}
}
function palm(x,y,s,c){at(x,y,r(-.18,.18),s,()=>{
path('M-8 0 Q2 -117 35 -183 L42 -183 Q12 -118 10 0Z',c)
for(let j=0;j<18;j++){let y=-j*10,x=.001*y*y;line([x-4,y,x+9,y-2],bone+'38',1.7)}
for(let u=0;u<19;u++){let a=r(-1.13,.4),len=r(42,109),dx=u%2?-1:1
at(38,-175,0,dx,()=>{at(0,0,a,1,()=>{let ly=r(0,17);for(let j=0;j<len;j+=2.7){let y=.008*j*j-.55*j;line([j,y,j+9,y+6+r(.74,1.21)*ly*S(j/len*P)],c,r(1.9,3.4))}path('M0 0 Q'+len*.5+' '+(-.275*len)+' '+len+' '+(.008*len*len-.55*len),null,c,2.5)})},1)}
})}
function pennant(x,y,w,h,c,k=brass){at(x,y,0,1,()=>{
rect(-w*.5-5,-6,w+10,6,gilt(-6,6));let d='M'+(-w/2)+' 0 h'+w+' v'+h+' l'+(-w/2)+' '+w*.28+' l'+(-w/2)+' '+(-w*.28)+'Z'
path(d,c,k,1.3);line([-w*.41,0,-w*.41,h*.95,0,h+w*.1,w*.41,h*.95,w*.41,0],k,1.2)
star(0,h*.52,w*.34,k,8);dot(0,h*.52,w*.17,c,k,1);dot(0,h*.52,w*.115,k)
path(d,H(-w/2,w/2,'#0603179a','#ffefcd21','#07012130','#ffecce20','#1309206b'))
})}
function column(x,y,w,h,f){
at(x,y,0,w/100,()=>{
let n=h*100/w
let c=f==1?['#957658','#fff0b8','#e3b987','#805343','#56414a','#493137','#795348']:f==2?['#5d3323','#ffd585','#eb9a59','#aa5140','#4c222a','#301521','#a54c36']:['#a46434','#fff299','#e8a050','#97513a','#1d303e','#242437','#7a4a39']
for(let z=0;z<5;z++){let m=79-z*5;rect(-m,-11-z*11,m*2,13,H(-m,m,...c));line([-m,-11-z*11,m,-11-z*11],ink+'b6',2)}
rect(-51,-n,102,n-51,H(-51,51,...c))
if(f==1){for(let j=0;j<14;j++){let a=51*C(j*P/14),b=51*C((j+1)*P/14);rect(b,-n,a-b,n-55,H(b,a,ink+'45','#fbefcf22',ink+'42',warm+'48'))}}
else {
for(let z=73;z<n;z+=76)rect(-51,-z,102,1,ink+'8b')
for(let j of [0,1]){let v=j? -n+46:-213;rect(-51,v,102,154,H(-51,51,'#d7aa62','#3a929d','#104b62','#182237','#130e1b'))
for(let b=0;b<4;b++)rect(-51,v+(b<2?8*b:144+8*(b-2)),102,5,bronze(-51,102))
for(let b=0;b<6;b++){let x=b*18-45;poly([x-9,v+20,x,v+92,x+9,v+20],brass);poly([x-9,v+135,x,v+69,x+9,v+135],R);dot(x,v+111,4,gold)}}
}
rect(-51,-n,102,n*.32,V(-n,-.68*n,ink+'d8',ink+'00'))
for(let j=0;j<6;j++){let m=51+j*6;rect(-m,-n-11*j,m*2,13,H(-m,m,...c));line([-m,-n-11*j,m,-n-11*j],ink+'a6',2)}
})}
function people(x,y,n,s,colors){for(let j=0;j<n;j++){
let u=r(x-110*s,x+110*s),d=s*r(.65,1.25),c=pick(colors)
at(u,y+r(-5,3)*s,r(-.18,.18),d,()=>{
o(0,1,14,1.7,ink+'a5')
for(let a of [-1,1])line([a, -12,2*a,0],ink,1.9)
path('M-6 -24 Q-3 -26 4 -25 L7 -3 Q0 -1 -7 -3Z',H(-7,7,c,ink),c,.6)
o(0,-29,3.4,4,ink,c,.75);line([-4,-23,-8,-17,-10,-22+12*C(j)],c,2)
line([4,-23,9,-15,15,-27+10*S(j)],ink,2)
})
}}
function ground(near,far,highlight,mode=0,source=407) {
let base=485
rect(0,base,1600,270,V(base,728,far,near))
for(let j=0;j<450;j++) {
 let x=r(-30,1630),y=r(483,650),d=1+r(0,16);let c=pick([ink,warm,highlight])
 haze(x,y,d*6,d*.9,c+'13')
}
for(let j=0;j<5300;j++){
let x=r(-10,1600),y=486+234*rand()**1.6,d=1.1+(y-base)*.085;let c=pick([ink+'50',warm+'34',highlight+'23'])
line([x,y,x+r(2,7)*d,y+r(-.3,.3)*d],c,r(.3,1.7))}
if(mode==1){
for(let j=-9;j<14;j++){
let x=source+j*93;line([x,base,source+j*258,720],ink+'a8',2);line([x+1,base,source+j*258+3,720],warm+'77',1.1)}
for(let y=489;y<720;y+=10+(y-489)*.48){line([0,y,1600,y],ink+'b7',2);line([0,y+1.5,1600,y+1.5],warm+'85',1.1)}
}
if(mode==2){
for(let j=0;j<1700;j++){let x=r(-24,1620),y=r(484,720),d=.4+((y-483)/220)**1.7*3.5;o(x,y,r(2,7)*d,.4*d,ink+'4a');o(x,y-1,1.8*d,d*.62,pick([highlight+'7e',far,ink+'66',near]))}
}
if(mode==3){
for(let j=0;j<18;j++){let x=j*106-80;poly([x,488,x+85,488,x+141,720,x-13,720],H(x,x+100,ink+'40',warm+'18',ink+'44'));line([x,488,x-12,720],ink,2)}
}
over('screen',()=>{haze(source,586,365,162,highlight+'89')
for(let j=0;j<900;j++){let y=r(486,720),x=source+(.5+1.99*rand())*r(-77,77);o(x,y,r(3,41),r(.4,1.5),highlight+pick(['35','67','1a','0b']))}})
rect(0,484,1600,53,V(484,537,ink+'86',ink+'00'))
rect(0,572,1600,149,V(572,721,ink+'00',ink+'89'))
}
function scatter(y,d,colors,num=2000){
for(let j=0;j<num;j++) {
let x=r(-10,1610),w=r(2,12),h=r(.4,3)
o(x,r(y-d,y+d),w,h,pick(colors),null,0,r(-.5,.5))
}}
function shine(x,y,d=8){at(x,y,0,d/10,()=>{star(0,0,13,warm,4,0,null,0,.11);glow(0,0,36,'#fffddd92')})}

if(i===0){
rect(0,0,1600,720,rad(752,379,900,'#ffbf77','#ae6032','#693626'))
let edge='M-51 -50 H1660 V762 H-51Z'
crop(edge,()=>{for(let j=0;j<600;j++){
let x=r(-50,1620),y=r(0,735),d=r(15,141);o(x,y,d,r(3,32),pick(['#531b1621','#f68f4333','#ffb5691a','#24203b24']),null,0,-.34+.26*noise(x*.003,y*.003))}
for(let j=0;j<43;j++){let x=r(0,1630),y=r(-30,450)
for(let k=0;k<8;k++){let a=x+r(-17,27),b=y+r(0,58)
line([x,y,a,b],ink+'4d',r(.45,3));line([x-2,y,a-1,b],warm+'53',r(.4,1.7));x=a;y=b}}
for(let j=0;j<0;j++){let x=r(0,1670),y=r(-90,30);poly([x,y,x+90,y-39,x+48,y+88,x+29,y+130],V(y,y+125,'#34101caa','#1b122400'))}
})
const umber='#641c13d8'
for(let j=0;j<8;j++)at(169+177*j,625+19*S(j),r(-.2,.2),.78,()=>{
path('M-71 -20 Q-21 -47 23 -31 L49 -53 Q77 -64 76 -43 L53 -42 L29 -14 L58 14 L55 18 L13 -9 L-36 -6 L-73 24 L-60 -3 L-91 16 L-61 -12Z',umber)
path('M59 -48 Q45 -97 -28 -89 M55 -45 Q38 -83 -38 -80',null,umber,3.5)
for(let q=0;q<9;q++)line([q*8-44,-21,q*8-52,-12],bone,1.9)
})
for(let j=0;j<12;j++)at(340+119*j,662+29*C(j),r(-.39,.21),r(.65,.95),()=>{
o(0,-37,6,9,umber);line([0,-33,0,4,22,23,27,45],umber,5);line([0,0,-13,21,-32,30],umber,6);line([-22,-45,-20,-23,0,-20,19,-11,27,-28],umber,4);line([23,-60,32,12],umber,2)
})

for(let j=0;j<5;j++)at(196+j*55,484+33*S(j),0,.64,()=>{
o(0,0,30,14,umber);line([7,7,11,47,18,79],umber,3);line([-3,8,-9,43,-4,74],umber,3);path('M19 -4 Q49 -61 41 -68 L54 -65',null,umber,5);dot(43,-68,6,umber)})
for(let j=0;j<90;j++)o(r(0,1600),r(0,720),r(10,57),r(9,33),pick([ink+'0f','#f8a04414']),null,0,r(-.61,.17))
}
if(i===1){
const dark='#090d1f',clay='#e7d4ae',blues=['#233c83','#122462','#192960','#193679','#1a2a58','#18235b','#101c49','#192e6a','#122358']
fill('#101531','#07091d')
let rows=[];for(let j=-1;j<64;j++){let row=[];for(let k=-1;k<140;k++)row.push([k*12+r(-4,4),j*12+r(-4,4)]);rows.push(row)}
for(let j=0;j<62;j++)for(let k=0;k<137;k++){
let a=rows[j][k],b=rows[j][k+1],c=rows[j+1][k+1],d=rows[j+1][k];poly([...a,...b,...c,...d],pick(blues),dark,1.4);line([a[0]+1,a[1]+1,b[0],b[1]+1],'#729afc55',.8)
}
glow(614,388,650,'#3446af72');rect(0,556,1600,166,'#00000f41')
for(let y of [173,562]){
rect(0,y,1600,25,'#07080a')
for(let x=0;x<1600;x+=13)rect(x+2,y+5,11,15,x%26?clay:pick([maroon,'#702722',blue]),ink,.87)
for(let k of [0,23])line([0,y+k,1600,y+k],clay,3)
}
function scribe(x,y,s,pose){at(x,y,0,s,()=>{
let k='#20182a',v=V(-186,0,'#fff3df','#d8bf95','#ece3c8')
if(pose===1){
rect(-24,-54,61,13,clay,k,2)
for(let n=0;n<3;n++)rect(-22+n*24,-40,8,41,clay,k,1.9)}
path('M-14 -114 Q-22 -85 -8 -65 L24 -65 Q35 -99 17 -123 L15 -137 L-15 -136Z',v,k,2)
path('M-19 -151 Q-9 -181 17 -167 Q33 -161 25 -137 Q21 -123 3 -123 L-10 -127 L-17 -133 L-28 -133Z',v,k,2)
dot(-10,-147,4,k);dot(-9,-148,1,white);o(12,-143,4,6,null,k,1)
if(pose===0)path('M-22 -131 Q-1 -132 6 -139 L9 -110 L-10 -87 L-18 -93Z',dark)
if(pose===1)path('M0 -66 L-45 -66 L-46 -10 L-57 -1 L-32 -1 L-30 -44 L6 -42Z',v,k,2)
else for(let j of [-1,1])at(j*14,0,0,1,()=>path('M-6 -65 L6 -64 L7 0 L-17 0 L-17 -5 L-8 -10Z',v,k,2))
let r0=pose===1?-42:-28,r1=pose===1?-64:-26
poly([-13,-83,24,-83,29,r0,r1,r0,-17,-73],v,k,2)
for(let l=0;l<11;l++)line([-14+l*3.5,-76,r1+l*(29-r1)/10,r0-3],k,1.1)
for(let z=0;z<2;z++){let l=pose===2?-114:-90;line([7,-112,-11,-81+8*z,-47,l+7*z],k,11);line([7,-112,-11,-81+8*z,-47,l+7*z],clay,8)}
path('M-55 -97 L-37 -97 L-42 -86 L-51 -86Z',clay,k,1)
})}
for(let j=0;j<22;j++){scribe(39+j*79,171,.98,j%3);scribe(30+j*93,755,.96,j%3)}
}
if(i===2){
fill('#dbb783','#eddab1','#ebd0a6','#d3ad7a')
let k='#3f2d21',cyan='#19657b',rust='#ae3824',emerald='#307447'
for(let j=0;j<85;j++)haze(r(0,1600),r(0,709),r(10,104),r(14,93),pick(['#96541d1e','#fff7d023']))
for(let x=0;x<1610;x+=21){let c=[cyan,emerald,rust][F(x/21)%3];at(x,0,0,1,()=>{path('M-4 26 Q-13 21 0 -3 Q13 21 4 26 L4 40 H-4Z',c,k,1.6);line([-7,26,7,26],brass,2);rect(-9,44,17,10,c,k,1);rect(-9,562,17,12,c,k,1)})}
function glyph(a,b,m){at(a,b,0,.89,()=>{
let c=pick([cyan,rust,emerald,brass])
switch(m){
case 0:path('M-18 0 Q0 -14 19 -3 Q0 12 -18 0 M-20 -12 L18 -15 M4 5 q4 21 14 4',null,k,2.7);dot(0,0,5,k);break
case 1:o(0,-7,6,10,null,c,4);line([-12,1,12,1],c,4);line([0,0,0,17],c,4);break
case 2:path('M-17 4 L-4 -2 Q0 -19 13 -11 L19 -7 L7 -7 Q5 7 -3 7 L-8 14 L4 14',c,k,2);break
case 3:dot(0,0,11,c,k,1);line([-14,15,14,15],k,2);break
case 4:path('M-12 -15 L12 -15 L5 -3 L12 15 L-12 15 L-5 -3Z',c,k,1.5);break
case 5:path('M-7 15 L-7 -5 Q-9 -18 1 -15 Q16 -11 2 4 L-1 13 L12 13',null,c,3.5);break
case 6:for(let a=0;a<3;a++)line([-12,a*6-7,13,a*6-7],c,3);break
default:poly([-12,12,0,-13,12,12],c,k,1);line([-7,5,6,5],k,2)
}
})}
for(let x=0;x<1620;x+=40){let n=x==400||x==440||x==480||x==1290?5:3;line([x,60,x,60+41*n],k,1)
for(let z=0;z<n;z++)glyph(x+20,80+41*z,F(rand()*8));glyph(x+20,600,F(rand()*8))}
for(let y of [42,58,183,560,576,621])line([0,y,1600,y],k,2)
for(let x of [310,1396]){
rect(x-74,419,148,11,gilt(419,11),k,2);rect(x-8,430,16,130,bronze(x-8,16),k,2)
for(let a=-2;a<=2;a++){let y=299+13*C(a*3);line([x+9*a,417,x+a*29,y+11],emerald,3);o(x+a*29,y,10,18,a%2?cyan:bone,k,1.9);o(x+a*19,376,7,19,emerald,k,1,a*.17)}
o(x,409,53,11,brass,k,1.5)
}
rect(0,627,1600,100,'#c48766')
for(let j=0;j<6200;j++)dot(r(0,1600),r(628,724),r(.1,1.9),pick([bone,k,rust,maroon]))
}
if(i===3){
let c='#1b1113',red3='#c45f2b',s='#e6965d'
fill('#0e0d11','#332024','#141114')
for(let edge of [0,1600])haze(edge,376,372,374,'#e48a50ea')
for(let z of [-1,1])at(804,0,0,z,()=>path('M310 152 Q414 -130 398 167',null,'#100d11',16),1)
let d='M561 -8 L1039 -8 L1046 91 Q1355 166 1382 206 Q1432 495 1373 574 Q1259 702 1101 737 H478 Q351 714 231 591 Q151 451 215 215 Q266 165 553 89Z'
path(d,H(162,1420,'#c56634','#bd502a','#e5854b','#cd6933','#b3532d','#b6582c'),c,5)
crop(d,()=>{
for(let y of [92,183,222,531,559,602])line([100,y,1493,y],c,y===602?41:8)
for(let x=150;x<1440;x+=41){line([x,215,x+34,215,x+34,190,x+7,190,x+7,207,x+24,207,x+24,198,x+16,198],c,3)
poly([x,615,x+33,615,x+30,754],c)}
for(let x=204;x<1400;x+=59)o(x,142,23,46,c,null,0,.53*(x-800)/300)
for(let x=522;x<1098;x+=42)for(let a=-2;a<=2;a++)o(x+a*6,66,4,15,c,null,0,a*.55)
for(let j=0;j<4;j++)at(290+j*76,526,.08,.87+j*.06,()=>{
let q=1.24*j
o(24,-196,15,19,c);path('M19 -185 Q-23 -181 -10 -114 L-15 -93 L12 -90 L23 -144 L42 -168Z',c)
for(let z of [-1,1]){let h=z*C(q);line([0,-104,13+h*38,-50,-15+74*h,-3,-1+74*h,-3],c,14);line([10,-168,13+45*h,-138,23+46*h,-169],c,10)}
dot(30,-199,2,G);path('M-8 -173 Q-7 -143 8 -148 M-7 -140 L-3 -112 M-5 -111 L10 -101',null,s,1.35)
})
txt('Π Ε Λ Ε Κ Α Ν Ο Σ',855,255,22,c,'DejaVu Serif')
rect(133,0,1339,720,H(140,1440,'#00000029','#00000000','#00000000','#1207082d'))
haze(525,354,92,603,'#ffe6ce68')
})
}
if(i===4){
fill('#e4d9ba','#b39b7e')
rect(0,111,1600,449,H(0,1600,'#541621','#982b1d','#ad3e24','#6d2022'))
for(let y of [109,132,455,551])rect(0,y,1600,16,gilt(y,15))
for(let x of [298,571,1104,1388]){rect(x,131,72,325,H(x,x+72,ink,'#49312b',ink),brass,4)
line([x+36,142,x+36,438],brass,2)
for(let y of [176,283,398]){star(x+36,y,22,brass,7);dot(x+36,y,9,ink,brass,1.3)}
pennant(x+36,9,44,73,'#b33122')}
rect(0,470,1600,76,'#291719')
for(let x=0;x<1600;x+=220){rect(x,483,130,52,gilt(480,135),brass,2);bloom(x+171,508,23,bone,brass)}
for(let x of [451,1274]){rect(x-73,155,149,283,null,brass,2);rect(x-68,162,137,271,null,bone,1);dot(x,295,56,V(241,341,'#acc1b7','#846c49'),brass,4);palm(x-12,338,.44,'#3a5246')}
rect(661,141,424,302,'#251920',brass,3)
rect(671,153,404,272,V(160,415,'#7b6e65','#f2ae78','#f1d3ae'),brass,3)
poly([667,418,873,191,907,191,1076,418],V(191,418,'#d97042','#7d6138','#434627'))
for(let j=0;j<74;j++){let x=885+r(-12,12),y=191,z=r(-8,8);for(let k=0;k<17;k++){let xx=x+z,yy=y+r(5,13);line([x,y,xx,yy],pick(['#ffbf59a2','#fb3c2794','#903d2794']),r(.4,2.2));x=xx;y=yy}}
for(let j=0;j<103;j++){let y=r(1,191),d=(221-y)*.31,x=891+S(y*.04)*d*1.29+r(-d,d);dot(x,y,d,rad(x-d*.4,y-d*.56,d*1.5,'#d2b59b','#79564f','#472d28'))}
glow(881,186,171,'#ff5a18d2');glow(883,186,56,'#fff183ed')
for(let j=0;j<480;j++){let x=r(631,1160),y=r(41,296);line([x,y,x-r(1,8),y+4],pick(['#ff3a1382','#ffe87b88','#ffbe74a2']),r(.5,2.9))}
for(let j=0;j<62;j++){let y=r(195,297),x=730+r(-.4,.4)*(334-y);dot(x,y,10,rad(x-2,y-2,12,'#bf6770','#381a3d'),ink,1)}
rect(0,566,1600,166,bone);for(let x=13;x<1600;x+=32)for(let y=588;y<706;y+=28){line([x-5,y,x+5,y],ink,4);line([x,y-5,x,y+5],ink,4)}
for(let x of [239,791,1335]){rect(x-151,571,302,137,bone,ink,5);rect(x-143,578,286,121,null,ink,2)
at(x,641,0,.87,()=>{path('M-72 -34 L-85 -66 L-98 -43 L-130 -32 L-130 -18 L-102 -16 L-69 7 L-127 29 L-124 34 L-42 15 L38 9 L76 33 L102 35 L71 22 L59 5 L99 19 L130 9 L87 9 L68 -39 Q114 -64 123 -29 Q139 -81 66 -47 Q27 -25 -72 -34Z',ink)
dot(-96,-36,3,bone);line([-76,-38,-94,-7],maroon,10)})
txt('C A V E   C A N E M',x,684,18,ink,'DejaVu Serif')}
for(let x=0;x<1600;x+=5)line([x,567,x,720],'#4c3c2e91',.88)
for(let y=567;y<720;y+=5)line([0,y,1600,y],'#4c3c2e91',.9)
}
if(i===5){
fill('#09293a','#157b85','#5baba1','#edbc77')
const mandala=(x,y,d)=>at(x,y,0,d/100,()=>{
for(let j=0;j<5;j++)dot(0,0,101-j*2,j==0?jade:null,j%2?brass:maroon,.9)
for(let j=0;j<32;j++)at(0,0,j*P/16,1,()=>{
path('M25 0 Q67 -15 91 0 Q67 15 25 0Z',j%2?'#bb5436':jade,brass,.9)
path('M40 0 Q75 -7 87 0 Q75 7 40 0Z',j%2?gold:R,warm,.51)
dot(78,0,2,blue);dot(95,0,1.8,gold)
})
dot(0,0,59,rad(-18,-10,84,'#ffeb96','#ee7735','#8e3031'),brass,1.7)
ring(0,0,56,70,warm,0,.8)
})
for(let x of [21,1460])mandala(x,108,181)
for(let j=0;j<3;j++){
let y=270+j*88
for(let z of [-1,1]){path('M-32 '+y+' C348 '+(y-310*z)+' 600 '+(y+410*z)+' 883 '+y+' S1324 '+(y-217*z)+' 1720 '+y,null,V(y-200,y+160,R,G,W),10);path('M-29 '+(y-8)+' C348 '+(y-310*z)+' 600 '+(y+410*z)+' 883 '+(y-8)+' S1324 '+(y-217*z)+' 1720 '+y,null,D,2)}
}
at(339,252,0,.96,()=>{
mandala(0,-12,194)
path('M-62 42 Q-37 108 -97 112 Q-160 132 -148 247 L146 248 Q153 125 91 112 Q32 100 47 42Z',H(-151,151,'#613428','#e98842','#f0bf74','#ae4625','#371f28'))
for(let z of [-1,1]){o(z*61,7,13,37,bronze(z*61-13,26));o(z*60,55,10,17,null,brass,5)}
path('M-64 -28 C-61 25 -41 85 0 87 Q52 75 64 -28 L32 -67 L-41 -67Z',rad(-19,-19,95,'#ffe694','#dd924d','#75311f'))
for(let j=0;j<7;j++)for(let a=-7+j;a<=7-j;a++)dot(a*9,-31-j*10+.21*a*a,10,rad(a*9-5,-34-j*10+.21*a*a,13,'#56868b','#102438'))
dot(0,-103,18,bronze(-18,36))
for(let z of [-1,1])at(0,0,0,z,()=>{path('M8 6 Q18 -6 44 3 Q21 -11 8 6 M11 15 Q27 22 44 12 Q31 28 11 15Z','#61241f');path('M11 17 Q29 28 44 15',null,warm,1)},1)
path('M-4 18 L-10 42 Q-1 49 12 40 L2 3',bronze(-10,22));dot(0,-4,4,brass,warm,1)
path('M-18 56 Q-1 61 18 56 Q1 73 -18 56Z','#a83b1c')
for(let n=0;n<12;n++)path('M-78 '+(103+n*4)+' Q-25 '+(241+n*3)+' 102 104',null,n%2?blue:G,4)
for(let m=0;m<34;m++){let a=m*P/33;dot(95*C(a),118+55*S(a),4,gold,jade,1)}
})
for(let n=0;n<41;n++){let x=r(-50,1650),y=r(475,561),d=r(.32,1.21);at(x,y,r(-.16,.16),d,()=>{
path('M-146 24 Q-82 16 -78 -5 Q-78 -34 -43 -27 Q-36 -73 15 -60 Q46 -54 45 -22 Q76 -36 80 -1 Q87 14 153 21 Q97 35 34 24 Q-9 21 -49 26 Q-119 37 -146 24Z',V(-63,32,'#ffebbd','#ebb075','#ae5036','#7e3228'),brass,2.1)
path('M-125 23 Q-80 23 -70 1 Q-66 -21 -52 -16 Q-36 -15 -46 -2 Q-54 4 -56 -4 M-5 6 Q-52 -10 -17 -43 Q18 -61 26 -24 Q23 -1 2 -6 Q-12 -17 2 -26 Q8 -27 10 -21 M14 13 Q39 15 48 -5 Q64 -22 71 3 Q72 13 58 11 M46 14 Q82 22 114 21',null,warm,2.1)
})}

for(let j=0;j<91;j++)bloom(r(320,1440),r(118,517),r(2,8),pick([R,brass,B]),brass,5)
rect(0,0,1600,90,'#742922')
for(let y of [1,43,85])line([0,y,1600,y],brass,2)
for(let x=0;x<1600;x+=53)for(let y of [20,62]){star(x,y,22,J,5,-1.57,brass,1,.65);dot(x,y,7,G)}
rect(0,560,1600,160,V(560,721,'#6f2f21','#b8603c','#75371e'))
line([0,560,1600,560],brass,3)
for(let x=0;x<1630;x+=57)poly([x,589,x+28,568,x+56,589,x+28,610],null,brass+'72',1)
at(1115,165,-.21,.73,()=>{
path('M-14 -12 Q-69 -82 -190 -20 T-482 -46 M-24 18 Q-76 92 -233 23 T-672 14',null,R,9)
path('M-14 -12 Q-69 -82 -190 -20 T-482 -46 M-24 18 Q-76 92 -233 23 T-672 14',null,G,2)
dot(0,0,52,'#ffd5785a',G,3)
path('M-7 15 Q-56 49 -212 8 Q-163 87 -22 58 Q18 39 -7 15Z',R,ink,2)
path('M-42 24 L-71 -9 L-152 -14 L-76 -19 L-29 1Z',bone,ink,2)
dot(0,0,25,bone,ink,2);path('M-24 -6 Q-11 -44 22 -22 Q48 8 9 31 L5 -6Z',ink);dot(22,-26,16,ink);bloom(14,-19,13,R,G)
dot(-15,2,3,ink);line([-13,15,-6,12],R,2)
})
glow(290,45,306,'#ffcd8278');beams(180,-50,82,416,warm,.18)
}
if(i===6){
let rust='#a13928',mustard='#c9974c',blue6='#456181',k='#342425'
fill('#deca99','#edddba','#d6bd93')
for(let y of [9,86,554,601,693])line([0,y,1600,y],k,3)
txt('·   F R A N C I   ·   H I C   ·   P E L I C A N V S   ·   P I S C E M   ·   P O R T A T   ·   E T   ·   A N G L I   ·',810,128,34,k,'DejaVu Serif')
for(let x=0;x<1600;x+=118)for(let y of [49,649])at(x,y,0,.66,()=>{
line([-91,46,-56,-51],k,6);line([-98,46,-63,-51],rust,5)
path('M-60 -15 Q-18 -75 12 -22 L37 -21 L60 -55 L49 -13 L19 9 L46 31 L18 32 L-6 16 L-30 16 L-55 41 L-69 32 L-54 -3 L-77 0 L-81 -12Z',pick([J,blue6,mustard,rust]),k,3);dot(-56,-15,4,warm)
for(let j=-37;j<=23;j+=6)line([j,-15,j-6,7],bone,2)})
for(let x of [235,1372])at(x,552,0,1,()=>{
path('M-161 -31 Q-97 -36 -116 -94 Q-130 -136 -65 -114 L43 -117 L95 -182 L126 -182 L168 -130 L161 -115 L100 -139 L73 -76 L124 -33 L110 -5 L96 -4 L92 -42 L38 -61 L3 -8 L-29 -5 L-37 -14 L-12 -20 L-15 -62 L-77 -15 L-123 -11 L-115 -22 L-82 -58 L-87 -83 L-95 -52 L-146 -22Z',blue6,k,3)
for(let j=0;j<27;j++)line([-89+j*5,-106,-86+j*5,-77],warm+'98',1.2)
path('M124 -167 L89 -108 L-30 -153',null,rust,4);dot(129,-156,4,k)
path('M-32 -218 L21 -219 L45 -130 L1 -119 L40 -43 L19 -33 L-45 -111Z',mustard,k,4)
o(-6,-242,21,28,rust,k,3);dot(5,-240,3,k);line([1,-239,9,-234,2,-232],k,1.5);line([3,-227,10,-227],k,1.7);poly([-38,-243,-12,-276,25,-239],J,k,2)
line([-14,-191,38,-170,61,-197],k,13);line([-14,-191,38,-170,61,-197],mustard,9)
line([-81,-140,187,-257],k,4);poly([189,-257,158,-242,120,-254,155,-266],rust,k,3)
o(-34,-163,33,59,rust,k,4);star(-34,-163,23,G,5);dot(-34,-163,9,k)
})
for(let j=0;j<34;j++){let x=r(0,1600);for(let d=-3;d<4;d++)line([x,554,x+d*3,532+r(1,14)],jade,1.9)}
}
if(i>=7){
let ink7='#493b33',pale=i==7?'#f0ddaf':i==8?'#efc478':'#e2e4df'
function roof(x,y,s,c,k,p){at(x,y,0,s,()=>{
for(let a of [-76,-46,51,76]){rect(a,-60,8,62,H(a,a+8,p,c,k),k,.85);rect(a-2,-6,12,6,k)}
rect(-96,-8,192,10,p,k,1.4)
for(let z of [0,1])at(0,-57*z,0,1-.27*z,()=>{
path('M-135 -94 Q-60 -58 -11 -143 L0 -167 L12 -143 Q68 -60 135 -94 L103 -71 L86 -53 L-86 -53 L-103 -71Z',V(-146,-55,p,c,k),k,2)
for(let j=-17;j<18;j++)path('M0 -138 Q'+j*3.5+' -78 '+j*7+' '+(-64-.073*j*j),null,p,1.18)
path('M-119 -80 Q0 -39 119 -80',null,k,3)
for(let j=-7;j<=7;j++){rect(j*12-5,-53,10,7,k);line([j*12,-48,j*12,-40],c,3)}
})
for(let z of [-1,1]){rect(z*71-3,-32,6,28,p,k,1);rect(z*41-3,-32,6,28,p,k,1);o(z*87,-38,6,9,R,k,1);line([z*87,-31,z*87,-21],k,1)}
line([-96,-26,96,-26],k,3)
})}
function mountain(x,y,w,h,k,c,b){
let a=[],fn=z=>y-h*(1-Math.min(1,(A(z-x)/w)**1.87))**2.13*(1+.29*fb(z*.013,y*.036))
for(let z=x-w;z<=x+w;z+=2)a.push(z,fn(z))
poly(a,V(y-h,y,k,c,b),k,1.55)
for(let j=0;j<175;j++){let X=r(x-w,x+w),Y=fn(X),v=Y
for(let l=0;l<12;l++){let d=X+noise(X*.07,l*.18)*17+5*(X-x)/w,u=v+(y-Y)*.079
line([X,v,d,u],pick([k+'30',k+'2a',b+'25']),r(.25,3.2));X=d;v=u}}
for(let j=0;j<177;j++){let u=r(x-w,x+w),v=fn(u);o(u,v,r(.6,3.7),r(.8,4.9),k+'b7',null,0,r(-.7,.7))}
}
function pine(x,y,s,c,k){at(x,y,0,s,()=>{
path('M-12 2 Q-16 -77 32 -99 Q75 -125 39 -167 Q106 -135 54 -92 Q10 -64 12 0Z',H(-4,42,c,k,c),k,2)
for(let j=0;j<11;j++){
path('M'+r(-9,9)+' 0 q-5 -68 '+r(24,41)+' -110',null,k+'64',1.6)
let a=r(-1,1),xx=39+a*105,yy=r(-190,-96)
path('M42 -103 Q'+(32+a*76)+' -111 '+xx+' '+yy,null,k,4)
for(let n=0;n<90;n++){let dx=r(-42,42),dy=r(-16,5)+.004*dx*dx;o(xx+dx,yy+dy,r(2,11),r(1,4),pick([k,c,k+'8a']),null,0,r(-.29,.32))}
}
})}
if(i==7){
fill('#e4d4ac','#f6edcf','#f6edcf','#ece1c3')
for(let x of [277,906,1343]){
let w=x==277?'青花骢':x==906?'鹈鹕骢':'好头赤'
rect(x,71,45,151,null,ink7,1)
for(let j=0;j<3;j++)txt(w[j],x+22,100+j*42,31,ink7)
for(let j=0;j<13;j++)txt('元祐元年十二月進大宋龍廄記'[j],x-25,87+j*16,12,ink7)
rect(x,599,41,44,null,red,2);txt('印',x+21,619,29,red)
}
for(let x of [228,845,1284])line([x,0,x,720],ink7+'35',1)
for(let z=0;z<2;z++)at(315+1010*z,561,0,1.13,()=>{
for(let a of [-1,1])for(let b of [-1,1])at(a*79+14*b,-132,0,1,()=>{
path('M-20 -19 Q-25 9 -12 37 L-19 65 L-8 114 L-17 129 L5 129 L3 111 L-2 56 L8 22 L26 -14Z',b==1?'#fff2d9':'#c4a986',ink7,2)
path('M-8 112 L3 111 L4 129 L-17 129Z',ink7)
})
path('M-99 -169 Q-148 -194 -144 -108 T-169 -46 Q-113 -27 -118 -100 T-91 -138Z',ink7)
path('M-107 -110 C-139 -161 -119 -216 -51 -201 Q28 -179 68 -222 C110 -273 147 -307 175 -284 L200 -303 L191 -274 L216 -229 Q224 -211 209 -202 Q201 -193 183 -216 L146 -230 Q128 -226 121 -166 Q121 -98 79 -108 C45 -103 -14 -88 -50 -114',V(-260,-111,'#f1e2c3','#f4e9cb','#eee0b7'),ink7,2.3)
path('M-18 -190 Q49 -175 113 -251 Q137 -292 178 -279 L162 -307 L160 -288 Q125 -319 92 -282 T-18 -190Z',ink7)
for(let j=0;j<31;j++){let x=14+j*4,y=-188-87*sm(j/28);path('M'+x+' '+y+' q-11 -13 -24 -13',null,ink7,1)}
o(182,-257,4.3,3.4,ink7);dot(183,-258,1.1,pale);o(210,-220,3,4,ink7)
path('M180 -285 L157 -226 Q89 -170 2 -202 M200 -246 L182 -212 M157 -227 L180 -236 L188 -221',null,ink7,3)
path('M-67 -190 L36 -206 L30 -139 L-42 -129Z',pale,ink7,3)
for(let j=0;j<3;j++)bloom(-32+j*21,-171-j*2,10,pale,ink7,8)
path('M56 -158 Q90 -149 95 -175 M143 -247 Q113 -233 103 -180 M-63 -127 Q-23 -154 -6 -127',null,ink7,1.1)
})
}
else if(i===8){
let deep='#123e55',stone='#268267',mist='#e3c384'
fill('#d3ad72','#eedba0','#ddb671')
for(let h of [0,1,2]){
for(let j=0;j<11;j++){let x=173*j+r(-51,51),ht=h==0?r(245,353):h==1?r(155,258):r(80,166)
alpha(.68+h*.16,()=>mountain(x,374+45*h,r(126,228),ht,h==2?'#004366':'#0d5b88',h==0?'#56a3b2':'#1c927c',mist))}
for(let j=0;j<36;j++)haze(r(0,1600),340+h*41,r(71,280),r(18,56),mist+'ab')
}
for(let j=0;j<23;j++)pine(r(0,1600),480,r(.12,.26),stone,deep)
for(let x of [347,876,1405]){
roof(x,492,.65,'#38746e',deep,'#fed18c');pine(x-88,482,.61,stone,deep)
roof(x+202,490,.47,'#983926',deep,'#fbd085')
}
rect(0,490,1600,240,V(490,720,mist,'#ceb87e','#82957b'))
for(let j=0;j<1553;j++){let x=r(0,1600),y=r(491,720);line([x,y,x+r(9,61),y],pick([stone+'5d',mist+'c6']),r(.4,1.3))}
for(let x of [117,503,887,1201,1482])at(x,618,0,.36,()=>{
path('M-103 -18 Q-66 5 118 -16 L93 7 L-64 10Z',deep)
line([3,0,3,-112],deep,3);path('M0 -108 Q-55 -65 -50 -21 L16 -19 L16 -86Z',mist,deep,2)
})
blueIsles()
for(let x of [230,1320]){rect(x,46,34,69,'#94351d');txt('千',x+17,66,20,bone);txt('里',x+17,93,20,bone)}
}
else{
let k='#332c28',paper='#e0c799'
fill('#dac398','#f0dfbb','#efdbb1','#eedbb9')
for(let j=0;j<73;j++)haze(r(0,1600),r(0,535),r(46,280),r(33,167),pick(['#fffae916','#76532811']))
winterBanks(fb)
for(let j=0;j<833;j++){let x=r(0,1610),y=pick([r(554,720),r(366,388)]);line([x,y,x+r(4,64),y+r(-1,1)],k+'30',r(.34,1.3))}
for(let n=0;n<226;n++){
let x=r(177,1485),h=r(6,33)
if(S(.064*x)<0)continue
path('M'+x+' 559 q4 -24 '+r(-18,31)+' '+(-h),null,k+'83',r(.5,1.3))}
for(let j=0;j<17;j++){let x=r(0,529),y=563+r(0,28),d=(577-x)*.19
inkPool(x,y,d,d*.34,k,j,.51)
for(let l=0;l<19;l++)o(x+r(-d,d),y+r(0,45),r(3,25),r(.2,1),k+'23')}
at(1262,461,0,.85,()=>{
path('M-106 -18 Q-64 7 116 -23 Q77 16 -60 7Z',k)
line([-30,-12,-131,-53,-127,6],k,1);path('M-36 -16 L-21 -56 L-7 -51 L-4 -17Z',k);poly([-46,-51,-18,-72,6,-51],k)
})
}
}
const bw=g.canvas.width,bh=g.canvas.height
let out=g.getImageData(0,0,bw,bh),px=out.data
const rock=i==0
for(let Y=0,q=0;Y<bh;Y++)for(let X=0;X<bw;X++,q+=4){
let x=1600*X/bw,y=720*Y/bh,a=fb(x*.017,y*.039),n=rand()-.5,bright=9*n+a*12
if(rock){
let z=fb(x*.027+a*.36,y*.047+x*.019+a*.44)
bright+=z*26+22*n+15*noise(x*1.17,y*1.42)
let f=noise(x*.086,y*.225+x*.07+2.84*z)
bright+=f*21
if(f>.37)bright-=19
}
if(i==17){let t=mod(y,11),u=mod(x+11*F(y/11),23);if(t<1.3||u<1.3)bright-=15;else if(t<2||u<2)bright+=12}
if(i==6)bright+=9*C(4*x+S(y*2))+9*S(4*y)+3*C(2*y+x)
if(i==2||i==3||i==5)bright+=a*11+noise(x*.15,y*.16)*17+n*10
if(i==7||i==8||i==9)bright+=noise(.25*x,.92*y)*8
let v=1-.26*((x-790)/819)**4-.16*((y-368)/408)**4
for(let k=q;k<q+3;k++)px[k]=v*px[k]+bright
}
g.save();g.resetTransform();g.putImageData(out,0,0);g.restore()
}
