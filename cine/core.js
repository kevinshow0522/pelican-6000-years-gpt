const {createCanvas,GlobalFonts,Path2D}=require('@napi-rs/canvas'),fs=require("fs")
for(let [f,n] of [['SerifBold','Song'],['SansBold','Hei'],['SansRegular','Thin']])GlobalFonts.registerFromPath(__dirname+'/../fonts/'+f+'.otf',n)
const {sin:S,cos:C,PI:P,abs:A,sqrt:Q,floor:F,pow}=Math,T=2*P,cl=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t,mod=(x,y)=>(x%y+y)%y,sm=v=>(v=cl(v),v*v*(3-2*v)),e=(a,b,v)=>sm((v-a)/(b-a)),pulse=(a,b,t,d=.35)=>e(a,a+d,t)*e(b,b-d,t),starts=[0,...Array.from({length:28},(_,j)=>14.4+j*9.6),288,304.2]
let seed=7,rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296),r=(a,b)=>mix(a,b,rand()),pick=a=>a[F(rand()*a.length)]
const meta=`约公元前 4000 年|撒哈拉岩画|TASSILI|100|d88e4e f6cf85 532518 8d3320 ffdda2 f8c265 562419
公元前 2600 年|乌尔军旗镶嵌画|UR|97|18315c 3d6780 171c29 f2e2ba c25836 f3ca82 6699a0|你的轮子，怎么是空的？|凿过头了。
公元前 1250 年|埃及墓室壁画|THEBES|91|ddb46b ffe8ad 292126 fff1cf c84228 f9b835 188c92|真理之羽称重：超重|再加一根，正好。
公元前 520 年|古希腊黑绘陶|ATHENS|84|ad4725 f39449 241817 241817 301c17 f6bc79 7d291b|桂冠属于最快的选手。|等等，有轮子？成绩无效！
公元 79 年|庞贝湿壁画|POMPEII|80|963025 e88d54 381e21 f7e2c5 e95932 eab456 447370|维苏威火山，正在喷发。|烟熏风味 ＋1
公元 750 年|敦煌莫高窟|DUNHUANG|76|225957 83b497 382629 f9e2ba c94a2f f4b84a 5e9f98|汝既能飞，何故骑车？|骑手守则，须骑行配送。
公元 1066 年|贝叶挂毯|BAYEUX|68|d3b781 eedbb0 3d3329 e9d598 983724 d8a342 2f6163|小心，箭雨！|喉囊今日兼收快递。
公元 1085 年|北宋白描|BIANLIANG|64|e3cda6 f5e6c6 382b23 f7e9cb ebd5ac f7e9cb 85694e|《五马图》怎么多了一匹？|第六匹 · 鹈鹕骢
公元 1113 年|青绿山水|千里江山图|60|c1c592 fbe0a1 193e3d f6e3b1 df6536 ebbb50 198485|这座亭子，似曾相识。|第三次经过此亭。
约公元 1200 年|南宋水墨|LIN’AN|58|d4d3c0 fff9e7 192c2b fdf7e3 957e60 e5c89a 6e8479|寒江独钓，半日无鱼。|这条，算我请的。
公元 1320 年|哥特泥金手抄本|PARIS|55|dbc394 fff1cb 3d241f fff3d6 a8242f e9b74a 1d4a83|骑士让开了路。|蜗牛搭上了顺风车。
公元 1420 年|明代青花瓷|JINGDEZHEN|52|bfd6df fdfefa 11357b f4fcff 2964af 9cbcdf 4883be|拉坯转盘越转越快。|怎么还在原地？
约公元 1490 年|达·芬奇手稿|MILANO|49|c09662 f1d49c 4a2a1c e7c591 9b5331 e9be7f 825236|试作：维特鲁威鹈鹕|试飞记录：离地三尺。
公元 1590 年|波斯细密画|ISFAHAN|46|21467d 76c1ba 221e32 fff2d3 e84b3b f5c457 149590|画师把路竖着画了。|只好骑到水面上。
公元 1650 年|荷兰静物画|DELFT|43|151a19 543828 150f12 eacc97 b2451d f5ae39 657658|苍蝇也来入画了。|迟到五千六百年。
公元 1780 年|清代皮影戏|HUAXIAN|40|b44720 ffdf88 42171a f3ad47 c42818 ffe88f 25635a|来者何人！|送外卖的。
公元 1831 年|浮世绘|KANAGAWA|37|98acb4 f9e8be 172e50 fff3d6 c45733 ed9843 2d6088|鱼以为自己到家了。|地址上可没写大海！
公元 1884 年|新印象派点彩|PARIS|24|85b9c6 f8df98 253456 fff7ce f05136 ffbd42 477d56|急刹车！|颜料点没刹住。
公元 1889 年|星月夜|SAINT-RÉMY|21|132562 327da4 101b41 fff3a4 f5822c ffcb38 348fab|车轮带动了整个夜空。|向日葵却被熏蔫了。
公元 1896 年|新艺术招贴|PARIS|18|8eaf94 f5ddb3 47332c ffeccd c75232 ecb14d 377069|这辆车，只卖一条鱼。|不行，这是客人的。
公元 1912 年|分析立体主义|PARIS|13|7d7460 e4ce9e 28252a eadbbd b25133 dfae55 556456|从另一个角度看……|车轮是方的。
公元 1925 年|黑白默片|HOLLYWOOD|9|747475 ded8c8 19191d f2ebd7 86837b f3e8ca 4b4b4b|警察示意他靠边停车。|鱼，已经开始有味道了。
公元 1931 年|超现实主义|FIGUERES|8|1a6191 ffdb8b 352027 f8eaca e55a2b f6b341 538da0|怀表也等化了。|超时 5,906 年
公元 1935 年|写意花鸟|北京|7|ede5d4 fffdf2 201f1b fbf6e8 b54928 cba879 827c6c|群虾前来围观。|虾亦嫌其臭
公元 1963 年|波普漫画|NEW YORK|6|ffce28 fff3ae 14101f fffdf4 f52832 ffc62c 0878cc|你的鱼……好臭！|这是六千年的味道！
公元 1969 年|登月电视直播|TRANQUILITY BASE|3|08090b 282b31 101115 e5e6e4 97989c fcfcfc 666971|最优路线，途经月球。|一小步……一小圈。
公元 1987 年|像素游戏|8-BIT|1|3644ac 83d7ee 171243 fcfad9 ff4f35 ffda2c 22b67a|发现道具：空气清新剂|新鲜度 ＋0.5%
公元 2025 年|外卖地图|ON THE WAY|0.01|dde9d7 fcf6e6 172837 fffdfa f76c29 ffc538 139d89|到哪了？|在路上了。
公元 2026 年|国家博物馆|BEIJING|已化石|8da6ab ece6d7 152436 fffefa f36c32 ffc73c 227d83
公元 2126 年|火星新订单|MARS|—|090f29 383262 101327 fdf6ee f7642b ffc944 419fb7`.split('\n').map(a=>a.split('|'))
let g,i,t,h,D,B,I,W,R,G,J,pal
function setup(n){i=n;pal=meta[i][4].split(' ').map(x=>'#'+x);[D,B,I,W,R,G,J]=pal}
const cream='#fff1cf',gold='#ffcd62',black='#171929',red='#b43020',white='#ffffff',no=null,alpha=(a,f)=>{if(a<=0)return;g.save();g.globalAlpha*=cl(a);f();g.restore()}
function at(x,y,a,s,f,sy=s){g.save();g.translate(x,y);g.rotate(a);g.scale(s,sy);f();g.restore()}
function grad(x,y,X,Y,...cs){let l=g.createLinearGradient(x,y,X,Y);cs.forEach((c,j)=>l.addColorStop(j/(cs.length-1),c));return l}
function rad(x,y,d,...cs){let l=g.createRadialGradient(x,y,0,x,y,d);cs.forEach((c,j)=>l.addColorStop(j/(cs.length-1),c));return l}
function paint(c,k,w,p){if(c){g.fillStyle=c;p?g.fill(p):g.fill()}if(k&&w>0){g.strokeStyle=k;g.lineWidth=w;p?g.stroke(p):g.stroke()}}
function rect(x,y,w,h,c,k,l=1,d=0){if(!d&&!k){g.fillStyle=c;g.fillRect(x,y,w,h);return}g.beginPath();if(d)g.roundRect(x,y,w,h,d);else g.rect(x,y,w,h);paint(c,k,l)}
function o(x,y,a,b,c,k,w=1,angle=0){g.beginPath();g.ellipse(x,y,a,b,angle,0,T);paint(c,k,w)}
function dot(x,y,a,c,k,w){o(x,y,a,a,c,k,w)}
function poly(arr,c,k,w=1,z=true){g.beginPath();g.moveTo(arr[0],arr[1]);for(let j=2;j<arr.length;j+=2)g.lineTo(arr[j],arr[j+1]);if(z)g.closePath();paint(c,k,w)}
const line=(a,c,w=1)=>poly(a,null,c,w,false),path=(p,c,k,w=1)=>paint(c,k,w,new Path2D(p))
function txt(str,x,y,s,c,font='Song',a='center',max=1250){g.font=s+'px '+font;g.textAlign=a;g.textBaseline='middle';g.fillStyle=c;g.fillText(str,x,y,max)}
function ring(x,y,d,n,c,a=0,size=2){for(let j=0;j<n;j++)dot(x+d*C(a+j*T/n),y+d*S(a+j*T/n),size,c)}
function star(x,y,d,c,n=5,a=-P/2,k,w=1,inner=.46){let pts=[];for(let j=0;j<2*n;j++){let b=a+j*P/n,q=d*(j%2?inner:1);pts.push(x+q*C(b),y+q*S(b))}poly(pts,c,k,w)}
function bloom(x,y,d,c,k,n=8,a=0){for(let j=0;j<n;j++){let b=a+j*T/n;o(x+.57*d*C(b),y+.57*d*S(b),d*.49,d*.19,c,k,1,b)}dot(x,y,.23*d,k)}
function fish(x,y,s,a=0,c=J,bone=false){at(x,y,a,s,()=>{path('M-38 0 Q-12 -24 19 -4 L39 -15 L35 0 L39 15 L19 4 Q-12 24 -38 0Z',bone?null:c,I,2)
if(bone){line([-32,0,22,0],I,3);for(let j=-15;j<19;j+=7)line([j+4,-9,j,0,j+4,9],I,2)}else{path('M-15 -9 Q-8 0 -15 9',null,I,1.6);line([20,0,32,-4],I,1.6);line([20,0,32,4],I,1.6)}
dot(-24,-2,4,cream);dot(-23,-2,2,I)})}
function canvas(w,h){let c=createCanvas(w,h);return c}
function ctx(c,s=1){g=c.getContext('2d');g.setTransform(s,0,0,s,0,0);g.lineCap='round';g.lineJoin='round'}
