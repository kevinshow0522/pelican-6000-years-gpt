function modernBG(){
 g.save()
 seed=19033*i
 const col=(c,a)=>c+Math.round(cl(a)*255).toString(16).padStart(2,'0'),sky=(...p)=>rect(0,0,1600,720,grad(0,0,0,525,...p)),bands=(x,y,w,h,...p)=>rect(x,y,w,h,grad(x,y,x+w,y,...p))
 function glow(x,y,d,c,amt=1,w=1){at(x,y,0,w,()=>dot(0,0,d,rad(0,0,d,col(c,amt),col(c,amt*.28),col(c,amt*.05),col(c,0))),1)}
 function beam(x,y,dx,dy,sz,c,amt=.2){
 const l=Math.hypot(dx,dy),a=Math.atan2(dy,dx)
 at(x,y,a,1,()=>{for(let j=0;j<12;j++){let f=(j+1)/12;poly([-1,-1,l,-sz*f,l,sz*f,-1,1],grad(0,0,l,0,col(c,amt/10),col(c,amt/16),col(c,0)))}})}
 function shafts(x,y,d,c,amt=1){for(let j=0;j<19;j++)beam(x+r(-7,7),y,r(-300,1120),d,r(8,120),c,r(.04,.26)*amt)}
 function rough(x1,x2,y,m,period=1,step=2){let p=[],a=r(0,T),b=r(0,T),c=r(0,T);for(let x=x1;x<=x2+step;x+=step){let q=x/period;let v=.56*S(a+.011*q)+.26*S(.031*q+b)+.12*C(.057*q+c)+.04*S(q*.183+b)+.018*C(q*.485+a)+.028*rand();p.push(x,y+m*v)}return p}
 function texture(n,colors,x=0,y=0,w=1600,h=720,sw=5,sh=1){for(let j=0;j<n;j++){let X=r(x,x+w),Y=r(y,y+h);rect(X,Y,rand()*sw,rand()*sh,pick(colors))}}
 function haze(y,c,d=155){rect(0,y-d,1600,d,grad(0,y-d,0,y,col(c,0),col(c,.25),c))}
 function ground(y,c1,c2,c3,tiles=true){rect(0,y,1600,720-y,grad(0,y,0,720,c1,c2,c3))
 if(tiles){for(let j=0;j<9;j++){let yy=y+Math.pow(j,1.72)*7;if(yy>720)break;line([0,yy,1600,yy],'#0003106e',j*.51+.4);line([0,yy+1+j*.22,1600,yy+1+j*.22],'#fffceb4a',1)}
 for(let j=-10;j<11;j++){let a=752+135*j;line([a,y,752+460*j,750],'#00031169',2.6);line([a+2,y,756+460*j,750],'#fffceb4a',1.3)}}
 texture(16000,['#fffced1b','#07002016','#ffffff0f'],0,y,1600,720-y,11,2)
 }
 function refl(x,y,c,d,w=1,amt=1){
 for(let n=0;n<650;n++){let z=rand(),a=amt*r(.05,.36)*(1-z*.73),h=r(.4,2.8)*(z+.55),sw=r(4,60)*(z+.82)*w;let xx=x+(rand()+rand()+rand()-1.5)*(.15+z)*202*w;o(xx,y+d*z,sw,h,col(c,a))}
 }
 function spire(x,y,w,h,day,night,lit,sc=.75){let cols=F(w/(5*sc));rect(x,y,w*.78,h,grad(x,y,x,y+h,day,night));rect(x+w*.78,y,w*.22,h,night)
 for(let j=0;j<cols;j++){let xx=x+(j+.5)*w/cols;line([xx,y,xx,y+h],j%2?'#08092153':'#ffffec17',sc*1.1);for(let b=0;b<h-sc*6;b+=8*sc)if(rand()<.32)rect(xx,y+b+4,sc*r(.8,2.7),sc*r(1,4),col(lit,r(.22,.89)))}}
 function stars(n,c='#ecfaff'){for(let j=0;j<n;j++){let x=r(0,1600),y=r(0,480),d=rand()**7*1.29+.18;dot(x,y,d,col(c,r(.24,1)));if(j%54===0){glow(x,y,29,c,.4);star(x,y,r(3,8),c,4,0,null,1,.11)}}}
 function sun(x,y,d,c='#fff7c5'){glow(x,y,d*5,c,.93);dot(x,y,d,c)}
 function dunes(y,t,h,col1,col2,hi){let p=rough(-30,1630,y,t,h,3);poly([...p,1650,765,-60,765],grad(0,y-t,0,y+t,col1,col2));if(hi)line(p,hi,1.3);return p}
 function shadowEdge(){rect(0,540,1600,180,grad(0,540,0,720,'#04081a00','#0405189e'));rect(0,0,1600,720,rad(796,325,990,'#07071800','#07071800','#07071815','#060c2097'))}
 if(i===20){
 sky('#48382b','#998466','#6e6955','#322721')
 const paper=['#907451','#cdb389','#8b8974','#d2c6a1','#463b33','#7c6044','#9d875e','#3a352d','#a89573','#51483f','#beaa7c']
 for(let n=0;n<150;n++){let x=r(-96,1650),y=r(0,701),a=r(-216,255),b=r(-255,131),k=pick(paper),m=pick(paper)
 poly([x,y,x+a,y+b,x+a-190,y+b+47,x-144,y+266],grad(x,y,x+a,y+b,m,k),col('#150d09',.24),1.8)
 if(n%6===0)for(let j=1;j<22;j++)line([x-j*5,y+3*j,x+a-j*5,y+b+3*j],'#2d23184d',1)}
 for(let [x,y,a] of [[90,147,.12],[1291,61,-.086],[341,43,-.23]])at(x,y,a,1,()=>{
 let p=rough(0,271,0,14,.23,2);poly([...p,267,170,165,157,121,187,0,174],grad(0,0,245,176,'#ebdebc','#a58e6a'))
 txt('LE JOURNAL',134,37,36,'#382c23','DejaVu Serif');line([7,61,259,61],'#3a2518',3)
 txt('鹈鹕仍在路上',133,86,26,'#35271e')
 for(let j=0;j<11;j++)for(let z=0;z<3;z++)line([14+85*z,111+j*4,14+85*z+r(50,76),111+j*4],'#574832',1.5)
 })
 at(299,364,.077,1,()=>{
 path('M-37 126 L-37 -23 Q-37 -50 -13 -67 V-185 H12 V-69 Q37 -42 37 -12 V126Z',grad(-42,0,42,0,'#211e19','#637359','#50533a','#989b81','#272718'),'#29211a',3)
 rect(-18,-183,34,10,'#42432c','#36261a',2);rect(-35,-11,70,65,'#d6c29c');txt('RHUM',0,19,22,'#2c1e15','DejaVu Serif');line([20,-32,20,-14],'#faf2da64',6)})
 txt('6000',1129,397,76,'#392715ad','DejaVu Serif')
 txt('BAL',596,316,82,'#f2e5c08b','DejaVu Serif')
 at(1094,163,-.18,1,()=>{
 rect(-24,90,48,273,'#654b31');dot(0,0,138,'#929487','#24170f',6)
 for(let j=0;j<15;j++)at(0,0,j*T/15,1,()=>{poly([0,0,122,-28,122,26],pick(paper)+'8c');line([0,0,130,0],j%3?'#ece4cb83':'#21150e',2)})
 for(let j=0;j<5;j++)dot(0,0,135-j*4,null,['#39261c','#d7bd8c','#976433','#b28655','#372515'][j],4)
 dot(0,0,7,'#392216')
 })
 at(884,424,-.13,1,()=>{
 let k='#382216',a='M-45 -78 L-61 -126 L-45 -170 L14 -179 L58 -137 L53 -81 L101 -11 L64 73 L-21 108 L-90 74 L-106 -2Z'
 at(13,9,0,1,()=>path(a,'#3b2218',k,5));path(a,grad(-100,0,99,0,'#755136','#ddb274','#b28954','#f0c283'),k,4)
 poly([-102,-4,-21,106,61,73,-43,-82],'#ecce9780')
 rect(-18,-342,36,206,'#604129',k,2)
 rect(-29,-393,58,78,'#af8352',k,3)
 for(let z=0;z<3;z++)for(let j of [-1,1])dot(25*j,-382+22*z,6,'#38261d','#ffdb88',.9)
 for(let z=0;z<13;z++)line([-18,-303+14*z,18,-303+14*z],'#e2c59d',1)
 dot(0,-102,35,'#342217','#6d4625',12);dot(0,-102,38,null,'#ffdf9b',2)
 rect(-28,37,56,10,k)
 for(let z=-10;z<=10;z+=4)line([z,-382,z*1.6,43],'#fef5e7',1.1)})
 texture(29000,['#fffddd28','#08020824'],0,0,1600,711,4,3)
 rect(0,554,1600,104,grad(0,554,0,657,'#b19571','#714829','#835733'),'#2f1912',4)
 for(let j=0;j<31;j++)line(rough(-5,1610,559+j*3,9,1.4,6),'#31190479',r(.5,2))
 for(let x of [165,588,1039,1390])dot(x,603,10,rad(x-5,598,17,'#f8eec9','#694621','#201412'))
 glow(759,220,641,'#f1d094',.43)
 }
 if(i===21){
 sky('#292525','#75716b','#dad0bc','#5d5550')
 for(let [a,w,n,c] of [[-164,351,'HOTEL','#3c3734'],[187,437,'FISH MARKET','#4b4440'],[624,345,'CAFÉ','#74695e'],[969,389,'BARBER','#453e39'],[1358,378,'CINEMA','#675d51']]){
 at(a,0,0,1,()=>{
 rect(0,0,w,486,c)
 for(let j=0;j<44;j++)for(let k=0;k<w-8;k+=24)rect(k+j%2*12,j*10,23,9,pick(['#eee1ba1c','#261f1f37','#14121525','#fffde515']),'#0e080611',.84)
 for(let z of [12,w-13])bands(z-12,0,24,490,'#1e1b18','#b5a893','#7a7265','#302c28')
 for(let j=0;j<3;j++){
 let x=69+j*(w-138)/2
 rect(x-38,39,76,124,'#27241f','#bdae94',5);rect(x-34,43,68,118,'#100e10')
 if((j+a)%2===0){poly([x-34,45,x-13,45,x-27,117,x-34,152],'#efe4c3');poly([x+34,45,x+13,45,x+27,117,x+34,152],'#efe4c3')}else rect(x-34,44,68,r(10,67),'#d6c8ad')
 for(let z of [32,158])rect(x-44,z,88,9,'#e6d6b9')
 line([x,42,x,158],'#e4d6ba',4);line([x-36,98,x+36,98],'#e4d6ba',4)}
 let inv=n=='CAFÉ'
 rect(22,181,w-44,74,inv?'#f5ead6':'#141112','#b9a689',3)
 txt([...n].join(' '),w/2,217,31,inv?'#161413':'#fff4dd','DejaVu Serif','center',w-67)
 rect(25,256,w-50,227,'#211e1b')
 rect(46,282,w-181,163,grad(37,251,w-152,410,'#262523','#110e0c','#37332e'),'#e4dac4',8)
 line([w*.4,284,w*.4,444],'#d3c4ac',4)
 rect(w-121,274,80,202,'#120f11','#7a6d5b',3);rect(w-115,303,67,70,'#524940')
 dot(w-54,386,4,'#f3f2d9')
 txt(n=='BARBER'?'SHAVE  •  15¢':n=='FISH MARKET'?'F R E S H   D A I L Y':n=='CAFÉ'?'L U N C H':'OPEN',(w-84)/2,416,16,'#e8dbbd','DejaVu Serif','center',w-209)
 if(n=='FISH MARKET')for(let j=0;j<8;j++)fish(59+j*31,353,.71,P/2,'#c0b49d')
 if(n==='BARBER'){rect(44,263,21,161,'#e1d9c6');for(let y=288;y<420;y+=29)line([44,y,65,y-14],'#352f2c',11)}
 else for(let j=0;j<15;j++){let x=28+j*(w-56)/15,ww=(w-56)/15;poly([x,260,x+ww+.5,260,x+ww+8,316,x+8,316],grad(0,260,0,316,...(j%2?['#3c3934','#141313']:['#b9ad91','#fff9eb'])));o(x+8+ww/2,316,ww/2,7,j%2?'#161313':'#ece2cd')}
 })}
 ground(485,'#c2b39c','#76716b','#302c2b');ground(553,'#382f29','#19181a','#070606',false)
 for(let y of [559,654])rect(0,y,1600,5,'#988b7b')
 for(let x of [390,1365]){
 let y=260
 bands(x-6,y,12,540-y,'#090b0d','#6a6867','#111011');for(let l of [y,y+8,501,532])rect(x-11,l,22,7,'#17171b')
 poly([x-22,y-63,x+22,y-63,x+12,y,x-12,y],'#fffdef','#171819',5);poly([x-30,y-63,x,y-93,x+30,y-63],'#171819');glow(x,y-33,123,'#fffdec',.81)
 }
 glow(627,160,681,'#fff2df',.24);shafts(432,-172,801,'#ffe8c7',.29)
 }

 if(i===22){
 sky('#40617b','#88a6ac','#f4d5a1','#d9a370')
 for(let j=0;j<183;j++){let x=r(0,1600),y=r(50,348);o(x,y,r(30,350),r(.4,2),col('#fff0c6',r(.015,.123)))}
 sun(504,310,44,'#fff3a6')
 rect(0,354,1600,100,grad(0,354,0,425,'#fee6ad','#65a4a4','#b8bca6'))
 texture(2700,['#fff7e54a','#ffffee33','#21425545'],0,354,1600,75,45,1.3)
 for(let j=0;j<55;j++){
 let x=r(890,1635),w=r(18,174),y=365-r(32,201)*(x-758)/826
 poly([x-w,370,x-w*.26,y,x+18,y+12,x+w,369],grad(x-w*.6,y,x+w*.24,y,'#fff6d7','#f09c39','#a54726','#35172a'));line([x-w,370,x-w*.26,y,x+18,y+12],'#feca72',2)}
 ground(406,'#e2b47b','#99643c','#43291a',false)
 for(let j=0;j<7;j++){let h=r(451,732);poly([0,h,690,h+3,0,h+r(14,78)],'#4f1b2988')}
 poly([195,479,1700,614,1688,640,278,501],'#32172590')
 path('M142 497 Q189 392 207 281 Q222 95 93 87 Q217 61 227 219 Q284 162 447 198 Q319 195 243 251 Q220 355 255 482Z',grad(156,0,250,0,'#311725','#ae5927','#efb356','#4c1b1c'))
 function melt(x,y,rho,sc){at(x,y,rho,sc,()=>{
 let outline='M-94 1 C-108 -75 13 -68 88 -35 Q119 -22 118 36 Q117 78 139 108 Q188 204 91 219 Q6 224 21 99 Q33 52 -22 48 Q-97 48 -94 1Z'
 path(outline,grad(-98,-12,121,198,'#193856','#efd581','#593317','#fef6bf','#593012'),'#512114',11)
 path(outline,grad(0,-38,33,183,'#fcf5ce','#afcdd3','#5285a3','#295176','#7e99ae'),'#ffd56a',5)
 let contour='M-74 -4 C-88 -49 17 -43 80 -19 Q98 -6 97 37 Q96 82 120 128 Q152 191 91 199 Q22 206 39 103 Q51 32 -20 29 Q-72 32 -74 -4Z'
 g.setLineDash([2,8]);path(contour,null,'#55231b',2.8);g.setLineDash([])
 for(let j=0;j<12;j++){let a=T*j/12;let [xx,yy]=[[0,-25],[42,-19],[75,0],[81,40],[90,85],[110,138],[88,179],[58,143],[58,101],[50,53],[20,18],[-36,4]][j];at(xx,yy,0,1,()=>txt(String(j||12),0,0,16,'#261120','DejaVu Serif'))}
 path('M9 11 Q108 14 81 159 M9 11 L-36 -26',null,'#281122',5);dot(9,11,9,'#ffd466','#281122',3)
 },sc)}
 melt(362,210,-.23,.94);melt(1437,440,-1.5,.43)
 glow(417,299,395,'#ffd687',.47)
 }

 if(i===23){
 sky('#e9debf','#f7ecd8','#fff6e5','#efe3cb')
 for(let z=0;z<550;z++)o(r(0,1600),r(0,720),r(10,144),r(1,85),pick(['#59341804','#d2bc820d','#ffffff0a']),null,0,r(-2,2))
 for(let x of [117,285,1412,1522]){
 at(x,548,r(-.07,.07),r(.53,1.14),()=>{
 for(let a=0;a<12;a++)at(r(-12,12),6,r(-.43,.5),r(.31,1.03),()=>{path('M0 0 Q-10 -172 13 -240 Q-7 -141 3 0','#25191792');path('M0 -76 Q39 -145 86 -103 Q47 -135 0 -76','#312b1d85')})
 path('M-234 14 Q-24 2 178 9 L-34 11Z','#241817a6')
 for(let j=0;j<31;j++)o(r(-155,154),r(-3,20),r(.3,2),r(.3,1),pick(['#3e3225c3','#3e322573']))
 })}
 lotusShore()
 texture(48000,['#fffce735','#1a110613'],0,0,1600,720,2,1)
 }
 if(i===24){
 sky('#196de0','#ee3672','#ffc52d','#ffbc41')
 for(let j=0;j<56;j++){let a=j*T/56;poly([660,300,660+1357*C(a),300+1357*S(a),660+1357*C(a+.06),300+1357*S(a+.06)],grad(660,300,326,-94,'#ffe133','#ef3938','#f9315d'))}
 for(let j=0;j<3;j++){for(let x=-16;x<1600;){
 let w=r(75,148),h=r(160,461)*(1-.53*Math.exp(-((x-638)**2)/114367)),y=512-h
 let c=pick(['#db2943','#2bbced','#b52c6b','#fff052']),d='#231236'
 at(x,513,(x-662)*.00033,1,()=>{
 rect(0,-h,w,h+112,c,d,6);poly([w,-h,w+55,-h+43,w+55,127,w,127],grad(0,-h,w,0,d,'#3c276a'),d,5)
 for(let a=0;a<w-31;a+=26)for(let b=-h+14;b<88;b+=39){let k=rand();rect(11+a,b,18,26,k<.6?d:k<.76?'#47d5fb':'#ffe746',d,2);line([12+a,b+5,26+a,b+5],'#fffdeaa0',2)}
 rect(-6,-h-13,w+11,11,'#fffee5',d,4)
 for(let z=0;z<12;z++)line([w+4,-h+13+28*z,w+49,-h+48+28*z],'#7873ad63',6)
 })
 x+=w+29}
 if(j<2)haze(487,j?'#e74676':'#f77844',359)}
 for(let [x,y,c,a] of [[363,180,'#fff534',-.23],[1332,191,'#ff3647',.27]]){
 at(x,y,a,1,()=>{star(0,0,186,'#ffefe7',15,.16,'#191430',7,.52);star(0,0,147,c,15,.19,'#191430',5,.5)
 txt('!',5,16,166,'#231333','Hei');txt('!',0,5,166,'#fffcf1','Hei')})}
 ground(489,'#ffe343','#e44331','#492e72',true);glow(750,300,550,'#fd5748',.54)
 for(let y=0;y<721;y+=8)for(let x=y%16/2;x<1603;x+=8)dot(x,y,1.15+1.2*S(x*.006+y*.003)**2,'#12093673')
 }
 if(i===25||i===29){
 const moon=i===25
 sky(...(moon?['#030406','#040507','#0b0d13','#181b21']:['#020523','#141539','#302563','#e16875']))
 for(let j=0;j<553;j++){let x=r(0,1600),y=moon?r(10,401):189+.21*(x-700)+r(-113,99)+46*S(x*.013);glow(x,y,r(12,141),moon?'#afb5c6':pick(['#2834c7','#bc81ff','#d94190','#e088a3']),moon?.012:r(.02,.11))}
 stars(moon?1270:3470)
 let tx=moon?448:1020,ty=moon?177:202,d=moon?126:274
 glow(tx,ty,d*1.55,moon?'#effbff':'#f8441d',.62)
 at(tx,ty,moon?-.29:.21,d/200,()=>{
 g.save();g.beginPath();g.arc(0,0,200,0,T);g.clip()
 dot(0,0,204,rad(-129,-153,347,...(moon?['#fffeef','#b7c3c5','#5c646d','#303a46']:['#ffdb86','#ef7840','#c63824','#861529'])))
 if(moon){
 path('M-104 -105 L-11 -148 L94 -117 L159 -48 L109 -52 L74 -18 L83 9 L25 66 L-11 46 L-44 -14 L-91 -23 L-75 -34 L-139 -28 L-164 -72Z M57 87 L118 57 L126 83 L149 101 L87 138 L75 119 L39 132Z M-115 48 L-52 57 L-76 88 L-81 136 L-146 73Z','#e4e6e8')
 }
 for(let j=0;j<90;j++){let x=r(-234,208),y=r(-206,199),w=r(32,149),h=r(4,35)
 let p=rough(x,x+w,y,h,.22,2),p2=rough(-x-w,-x,y+h*.47,h,.22,2).map((v,k)=>k%2?v:-v)
 poly([...p,...p2],pick(moon?['#ebeff26b','#fbf9ef99','#74959361','#d4d4d47f']:['#87132b76','#e9b16175','#ffb2517b','#7615074c']))}
 for(let j=0;j<140;j++){
 let x=r(-200,160),y=r(-200,200),w=r(45,168),h=r(2,19)
 at(x,y,r(-.4,.32),1,()=>{
 path('M0 0 q'+w*.44+' '+h+' '+w+' 0 q'+(-w*.43)+' '+h*1.47+' '+(-w)+' 0',moon?'#fbf9eba8':'#ffb9824d')
 })}
 texture(9500,moon?['#efefde66','#050d163f']:['#ffce692d','#43032245'],-201,-201,402,402,5,2)
 dot(0,0,201,rad(-132,-163,374,'#ffce9900','#ffddcc00',moon?'#020614de':'#390620dc',moon?'#000108':'#0c0b2c'))
 dot(0,0,203,rad(0,0,203,'#ffffff00','#ffffff00','#ffffff00',moon?'#ffffff2f':'#ee372320'))
 g.restore();dot(0,0,200,null,moon?'#eaf4ff88':'#ff927f88',2);path('M-199 0 Q-189 -194 0 -200',null,moon?'#fff9ed':'#ffffbb',3)
 })
 let rock=moon?['#eceadd','#5b5e67','#151621']:['#ed8050','#592143','#140c31']
 for(let l=0;l<5;l++){
 let y=353+l*37,m=54+l*3,p=dunes(y,m,r(.52,1.15),...rock.slice(0,2),rock[0])
 for(let j=2;j<p.length-2;j+=2){let x=p[j],yy=p[j+1],dx=p[j-2],dy=p[j-1];poly([x,yy,dx,dy,x+r(-63,34),yy+r(39,75)],(yy>dy?rock[2]:rock[0])+'3d')}
 }
 if(moon){
 ground(467,'#999c9e','#5a5c65','#272937',false)
 for(let z=0;z<212;z++){let x=r(0,1600),y=r(449,741),d=r(1,35)*(y-381)/253
 o(x,y,d*1.1,d*.21,'#34343b');o(x+3,y-2,d,d*.17,grad(x-d,y,x+d,y,'#050715','#efedda'))}
 texture(25000,['#07030867','#eeeede88'],0,454,1600,266,2.8,1.7)
 at(1361,380,-.013,1.6,()=>{
 for(let a of [-1,1]){line([a*20,12,a*71,61,a*85,61],'#d4d4cd',2.1);line([a*44,34,a*75,34,a*85,59],'#aaaabe',3)}
 rect(-59,4,117,42,'#171a20');for(let j=0;j<76;j++){let x=r(-59,54),y=r(4,37);poly([x,y,x+6,y-r(1,8),x+12,y+7,x,y+9],pick(['#adada6','#313138','#707076','#ddddde']))}
 poly([-43,0,-47,-42,-36,-74,19,-79,48,-56,53,0],grad(-48,-46,45,-77,'#f2f1e7','#767980','#121523'))
 poly([-38,-39,0,-70,25,-23,-22,-16],'#10121a','#e9e8db',2)
 line([0,-71,0,-113],'#d0d0cf',3);o(0,-117,20,8,'#efefef','#777777',2,-.82)
 })
 glow(219,301,362,'#fffefb',.39)
 for(let y=0;y<720;y+=3)rect(0,y,1600,1,'#00010845')
 }else{
 for(let X of [117,295,1373,1500]){
 let start=r(-130,235)
 for(let a=0;a<2;a++)bands(X+a*76,start,13,531-start,'#140a29','#803954','#ea937b')
 for(let y=start;y<508;y+=69){for(let a of [0,1])line([X+5+76*a,y,X+80-76*a,y+70],'#1e122e',5)
 rect(X-13,y,121,13,'#281333');rect(X-12,y,118,1,'#ff9169');dot(X+95,y+4,3,'#ffcc9a');glow(X+95,y+4,46,'#ff5528',1)}
 }
 ground(497,'#754358','#282240','#080e2c')
 for(let y of [491,512,672]){
 rect(0,y,1600,11,'#0c1022')
 for(let x=0;x<1650;x+=116){rect(x,y,72,4,'#ffb971');glow(x+31,y,59,'#ff581a',.64,1.5)}
 }
 refl(973,502,'#ed6f38',222,2)
 sun(352,417,34);glow(352,399,218,'#ffaf54',.83);beam(352,412,1211,1,21,'#ffdf95',1)
 }
 }

 if(i===26){
 sky('#140d37','#54265e','#f16940','#f5ae67')
 for(let k=0;k<99;k++){let x=F(rand()*400)*4,y=F(rand()*64)*4;rect(x,y,4,4,'#fffffb');if(k%4==0){rect(x-8,y,20,4,'#fce398');rect(x,y-8,4,20,'#fffdc1');glow(x,y,44,'#fff2c3',.39)}}
 for(let x of [896]){let d=94;glow(x,331,d*2.7,'#ffbc76',.8)
 for(let j=0;j<2*d;j+=5){let w=F(Q(d*d-(j-d)**2)/5)*5;rect(x-w,331-d+j,w*2,5,j<d*1.2?'#ffe7a6':'#ffc887')}}
 for(let j=0;j<24;j++){let x=F(r(0,307))*5,y=F(r(22,69))*5
 for(let n=0;n<3;n++){let a=F(r(7,29))*5;rect(x+n*70,y+n*10,a,10,n==0?'#ffba98':'#ffdec7');rect(x+n*70+20,y+n*10+10,a*.7,10,'#cf72dd')}}
 for(let l=0;l<4;l++){for(let x=0;x<1600;x+=8){
 let y=8*F(53+l*6-(5+6*C(.006*x+l*3))*S(.013*x+l*2)-4*S(.034*x+l*.75)-2*C(.047*x))
 rect(x,y,8,226,['#9956b6','#623bb4','#253399','#12205e'][l]);rect(x,y,8,12,['#f2bedf','#df91ff','#54d2e6','#25adc9'][l])
 }haze(478,'#62d2dd',147-26*l)}
 for(let n=0;n<3;n++)rect(0,357+n*20,1600,19,['#ec8883','#bb6478','#664378'][n])
 for(let n=0;n<130;n++){let x=F(r(0,390))*4,y=F(r(89,103))*4;rect(x,y,4*F(r(1,26)),4,pick(['#ffbb84','#fb924b','#fdc369']))}
 for(let n=0;n<2;n++){for(let x=-12;x<1600;x+=4){
 let h=4*F((558+r(-3,3)-65*A(S(x*.012+n))-49*A(S(x*.018+n)))/4)
 if(h<488)rect(x,h,4,488-h,n?'#48235e':'#472c51')}}
 for(let z=0;z<2;z++)for(let x=0;x<1600;){let y=4*F(r(77+11*z,108)),w=8*F(r(5,12))
 rect(x,y,w,550-y,z?'#201848':'#452653');rect(x+w-8,y,8,537-y,z?'#3a2458':'#633361')
 rect(x-4,y,w+8,8,'#171938')
 if(rand()<.5){for(let n=0;n<w/8;n++)rect(x+n*4,y-4*n,w-n*8,4,'#151239')}
 for(let j=0;j<w/16-1;j++)for(let a=0;a<(519-y)/21;a++)rect(x+4+j*16,y+14+a*21,8,12,pick(['#43326b','#382258','#ffe385','#744068','#e28769']))
 x+=w+8*F(r(0,6))}
 for(let x of [291,784,1310]){
 rect(x,257,40,234,'#231945');rect(x+6,263,28,212,'#661f4a')
 rect(x-4,254,48,16,'#131433')
 for(let n=0;n<8;n++)rect(x-4+n*3,253-4*n,48-6*n,4,'#311d45')
 for(let n=0;n<11;n++)rect(x+4,277+17*n,32,10,n%2?'#c05a52':'#f4aa84')
 rect(x+12,235,15,20,'#ffe6ab');glow(x+16,240,51,'#ffca8d',.66)
 }
 at(1155,459,0,1,()=>{
 for(let x of [10,156])rect(x,-5,12,109,'#44202d')
 rect(-8,-46,195,76,'#613643','#20132c',6);rect(2,-36,175,54,'#8c5a41','#ffb154',3)
 txt('DELIVERY',91,-22,19,'#ffdb97','DejaVu Sans Mono');txt('CHECKPOINT',91,1,18,'#ffdb97','DejaVu Sans Mono')})
 rect(0,489,1600,231,grad(0,488,0,720,'#524771','#3a2f5b','#1a1533'))
 for(let y=490;y<725;y+=42)for(let x=-49;x<1600;x+=67){
 let X=x+(y%4)*11;rect(X,y,66,41,'#221f40');rect(X+3,y+3,61,36,grad(0,y,0,y+48,'#75659f','#554278','#2e2756'));rect(X+3,y+3,56,3,'#817dc1');rect(X+6,y+6,4,22,'#745ca3')}
 rect(0,566,1600,7,'#16121f')
 for(let x=0;x<1600;x+=31){rect(x,572,29,12,'#b87048');rect(x,572,29,4,'#ffaf57')}
 rect(0,484,1600,13,'#413857');rect(0,497,1600,9,'#987cad');rect(0,506,1600,8,'#585474')
 for(let x=0;x<1600;x+=24)rect(x,502,11,11,'#ada6bb')
 glow(492,167,394,'#ffe5a2',.51)
 }
 if(i===27)neighborhood()
 if(i===28){
 sky('#fcf9eb','#ede9df','#fff9e8','#f5eee1')
 for(let x of [187,486,993,1302]){rect(x-32,0,64,17,'#313238');rect(x-28,17,56,5,'#fffce0');beam(x,20,-42,495,216,'#fffdf8',1)}
 for(let X of [235,483]){
 rect(X-111,122,230,178,'#5541252b')
 rect(X-114,114,230,178,grad(X-112,114,X+125,296,'#895c36','#e6be70','#a67a49'),'#ab8b52',2)
 rect(X-104,124,210,158,'#fff9e9')
 if(X===235)for(let z=0;z<1980;z++){
 let y=r(129,271);dot(r(X-98,X+95),y,r(.5,3),pick(y<206?['#8bb3c8','#bacada','#f5d095','#fff9cd']:['#738949','#acc35b','#d9cf9a','#374f50']))}
 else{rect(X-92,137,186,132,'#efddba');path('M411 267 Q368 161 459 150 Q505 147 519 181 Q429 159 470 221 Q489 251 575 244 V268Z','#194066')}
 txt(X==235?'大碗岛（局部）':'神奈川冲浪里',X,311,16,'#716653','Song')
 }
 at(-88,-13,0,1.08,()=>{
 let p=[850,95,924,72,1033,62,1148,83,1344,64,1429,111,1448,170,1416,229,1434,329,1372,417,1215,425,1147,405,989,421,876,384,844,308,852,212,832,161]
 for(let j=0;j<18;j++)at(5,8,0,1,()=>poly(p,'#56321e10','#4328130b',2*j))
 poly(p,rad(1014,143,517,'#ffdc9c','#d89362','#ae7048','#814e2c'),'#956238',6)
 g.save();g.clip()
 for(let j=0;j<962;j++){let x=r(810,1496),y=r(60,434);o(x,y,r(6,59),r(2,11),pick(['#fffebc0f','#42241c0f','#1f00110a']),null,0,r(-.77,.56))}
 for(let j=0;j<105;j++){let x=r(811,1427),y=r(88,406);for(let z=0;z<4;z++){let a=x+r(-21,16),b=y+r(-4,33);line([x,y,a,b],'#51221755',r(.2,1.6));x=a;y=b}}
 for(let j=0;j<2;j++)at(1269+90*j,336+43*S(j*2),r(-.28,.1),r(.74,1.03),()=>{
 let c='#6c2617';o(0,0,40,13,c);o(45,-34,11,7,c,null,0,.39);line([25,-3,42,-32],c,9);path('M42 -37 Q16 -44 2 -77 M49 -36 Q18 -58 25 -85',null,c,3)
 for(let a of [-1,1]){line([a*21,4,a*32,25,a*53,44],c,4);line([a*32,1,a*39,24,a*32,43],c,3)}
 })
 at(1229,151,-.14,-1.77,()=>{let c='#8a321e';path('M-62 0 Q-18 -41 28 -6 L54 -25 L54 27 L28 8 Q-19 38 -62 0Z',null,c,3.5)
 dot(-43,-1,3,c);for(let n=-27;n<19;n+=6){line([n,-13,n+6,10],c,.82);line([n,13,n+5,-11],c,.82)}},1.77)
 texture(18138,['#2b0a1438','#fff4d54f'],813,53,635,380,3,2)
 g.restore()
 })
 ground(547,'#aa8056','#d9b881','#b89667',false)
 for(let j=0;j<8;j++){let y=551+j*15+j*j*1.4;line([0,y,1600,y],'#69422377',1);for(let x=0;x<1600;x+=213)line([x+j%2*97,y,x+j%2*97,y+18+j*2],'#6743257e',1)}
 for(let x of [852,1382]){
 bands(x-6,440,12,147,'#7f4d22','#f1cc71','#784921');dot(x,440,12,rad(x-5,434,19,'#feeea6','#ac7632','#743d18'));o(x,587,32,7,'#996937')
 }
 path('M852 456 Q1117 546 1382 456',null,'#92252a',8)
 }

 if(![27,28,23].includes(i))shadowEdge()
 texture(29800,['#ffffff10','#02001012','#d2b79910'],0,0,1600,720,2.3,1.8)
 g.restore()
}

// The map controls and order slide in once the road has retracted. Send the
// entire panel offscreen before returning to the street on the museum side.
function mapPanelShift(){
 return 500*(1-e(1.94,2.36,t)*e(5.66,5.12,t))
}
function mapPanel(pan){
 const shift=mapPanelShift()
 if(shift>=500)return
 at(shift-pan,0,0,1,()=>{
 for(let j=0;j<2;j++){rect(985,533+40*j,43,40,'#ffffff','#a9aebd7a',1,6);txt(j?'−':'+',1006,551+41*j,24,'#25212d','Hei')}
 let ink='#1c1a1c'
 at(1069,74,0,.945,()=>{
 for(let n=1;n<18;n++)rect(-n,5-n,317+n*2,610+n*2,'#16212b03',null,0,42+n)
 rect(-2,0,321,613,ink,null,0,46);rect(6,9,305,595,grad(0,9,0,605,'#fff7df','#f4f3f2','#fafafc'),null,0,39)
 rect(117,15,84,23,ink,null,0,20)
 txt('20:25',45,28,13,ink,'Hei');txt('5G',253,28,13,ink,'Hei');rect(267,24,16,8,ink,null,0,1.5);rect(284,26,2,4,ink)
 txt('‹    订单 #000001    鱼 × 1',24,67,16,ink,'Hei','left');txt('···',278,65,19,ink,'Hei')
 rect(20,96,276,77,grad(19,94,299,172,'#f05a4d','#fb696e'),null,0,14)
 txt('已超时',32,126,15,white,'Hei','left');txt('6025',131,121,31,white,'Hei');txt('年 2 个月',178,125,15,white,'Hei','left')
 txt('已为你优先催单 3 万次',32,154,12,white,'Thin','left')
 line([48,204,151,204],'#ffc932',4);line([151,204,258,204],'#bbbbbb',4)
 for(let j=0;j<3;j++){dot(48+j*105,204,12,[ink,'#ffd12e',white][j],ink,1);txt(['已接单','配送中','已送达'][j],48+j*105,231,13,ink,'Hei')}
 rect(20,261,277,62,white,null,0,12);dot(51,292,22,'#ffc735');fish(51,292,.45,0,white)
 txt('鹈鹕师傅',83,280,15,ink,'Hei','left');txt('★ 4.9  ·  准时率 0%',82,302,12,'#77574d','Hei','left')
 txt('公元前 4000 年',158,385,13,'#949197','Thin')
 txt('2025 年',158,490,13,'#949197','Thin')
 rect(29,561,258,25,white,null,0,14);dot(271,572,15,'#ffca26');txt('›',272,571,25,ink,'Hei')
 rect(104,592,112,4,ink,null,0,2)
 })
 })
}
