// Glazed turntable. All underglaze decoration shares a physical centre.
// The tyres touch the inner edge of the painted wave border.
const porcelainR=1048
function porcelainPosition(x,y,s,a){
 const R=porcelainR,d=119*s,h=71*s
 const rc=h+Q((R-h)**2-d*d)
 const u=pulse(1.26,8.34,t,1.09)
 const cx0=632-123*e(4.55,6.24,t)
 const lean=Math.asin(cl((cx0-x)/rc/2+.5)*2-1)
 a=mix(a,lean,u);y=mix(y,554-rc*(1-C(lean)),u)
 let x0=x+rc*S(a),y0=y-rc*C(a)
 return {x0:Math.max(0,Math.min(1280,x0)),y0,y,a}
}
function porcelainMount(){
 const k='#123872',blue='#214b88',w='#ecfbff',mist='#6696c2'
 const size=2440,zoom=1.36,root=g,old=seed,b=canvas(Math.ceil(size*zoom),Math.ceil(size*zoom))
 ctx(b,zoom);g.translate(size/2,size/2);seed=5050
 const rim=(r,c=k,l=1.5)=>dot(0,0,r,null,c,l)
 const each=(n,rad,f)=>{for(let j=0;j<n;j++)at(0,0,T*j/n,1,()=>{g.translate(0,rad);f(j)})}
 const stroke=(d,c=blue,l=2)=>path(d,null,c,l)
 dot(0,0,1207,rad(0,0,1207,'#231817','#644034','#c89969','#6e422c'))
 for(let j=0;j<54;j++)rim(1152+j,pick(['#c4956340','#260e0c65','#220d0749']),r(.5,2))
 each(28,1186,()=>line([0,-30,0,20],'#331e1ca1',1.8))
 rim(1193,'#efc28f8e',1.5);rim(1205,'#342121',5)
 for(let j=0;j<18;j++)rim(1158+j,'#23100b29',r(3,6))
 dot(0,0,1156,rad(0,0,1156,'#ccdfe8','#eaf3ec','#ebf2eb','#d3dee2','#e5eef4','#e1edf2'))
 rim(1154,'#174272',3);rim(1150,'#e7f6ff',6)
 for(const [a,p] of [[619,737],[1054,1144]]){
  for(let j=a;j<p;j++)rim(j,pick(['#274e8e1a','#5c87bb0e','#30437220','#cff3f539']),r(.6,2))
  for(const c of [a-4,a+2,p-2,p+4])rim(c,k,r(1.8,3.3))
 }
 rim(1048,blue,2.8);rim(1043,'#f9ffff',3)
 // Scroll waves on the lip.
 each(74,1099,j=>{
  path('M-47 -25 C-28 -25 -10 21 24 13 C45 9 27 -12 18 0 Q29 -6 26 5 Q19 16 6 -2 C-8 -20 -27 -35 -47 -25Z',k,blue,1)
  for(let n=0;n<9;n++)stroke('M-47 '+(-24+n*6)+' q18 1 31 13 Q11 38 46 '+(-24+n*6),blue,1.5)
  for(let n=0;n<8;n++)dot(2+3*n,12+.3*n*n,r(.5,2.1),k)
 })
 each(86,713,j=>{
  path('M-26 -23L-23 1Q-9 19 0 17Q9 19 23 1L26 -23Z',k)
  path('M-18 -20L-14 1Q-5 12 0 11Q5 12 14 1L18 -20Z',w)
  path('M0 5 Q-14 -5 0 -17 Q14 -5 0 5',blue)
 })
 rim(686,blue,2);rim(682,k,1.2)
 each(39,651,j=>{
  stroke('M-54 0 Q-33 -16 -13 -5 Q30 10 53 0')
  for(let n of [-1,1]){
   path('M'+(25*n)+' -1 q'+(4*n)+' -19 '+(19*n)+' -19 q0 14 '+(-19*n)+' 19Z',k)
   path('M'+(25*n)+' 2 q'+(8*n)+' 19 '+(19*n)+' 19 q0 -14 '+(-19*n)+' -19Z',blue)
  }
  bloom(0,0,25,blue,k,8);bloom(0,0,13,w,blue,8);dot(0,0,5,k)
 })
 // Koi and water plants circle the inner pool.
 each(11,544,j=>{
   for(let z=0;z<6;z++)at(-70-9*z,-81,.09*(z-2),1,()=>{
    const n=r(-15,15)
    stroke('M0 127 Q'+n+' 99 3 57 T-6 -31',blue,1.3)
    for(let f=2;f<6;f++)o(1,19*f,r(1,2.4),7,blue,null,0,(f%2?1:-1)*.53)
   })
   at(28,-17+19*C(j*2),-.21*S(j*7),.94,()=>{
    path('M38 1Q70 -6 95 -36 Q98 -6 73 3 Q94 15 88 32 Q65 11 38 10Z',mist,k,2)
    for(let f=0;f<7;f++)line([51,4,83,-19+7*f],blue,1.4)
    path('M-33 -26Q-9 -62 38 -32 L51 -10',mist,k,2)
    path('M-72 1 Q-27 -59 53 -7L60 6Q-17 53 -72 1Z',grad(0,-30,0,31,blue,mist,w),k,2.1)
    stroke('M-43 -21Q-28 -4 -47 16 M-61 -5Q-83 -7 -79 9 M-33 6Q-6 8 -2 30 Q-33 22 -33 6')
    dot(-52,-7,6,w,k,1.8);dot(-54,-7,3.4,k)
    for(let z=0;z<5;z++)for(let n=0;n<7-A(z-2);n++)at(-29+9*n+5*A(z-2),-17+8*z,0,1,()=>stroke('M0 -5q13 5 0 10',k,1.4))
    for(let z=0;z<4;z++)dot(-83-9*z,-17-8*z,2+z*.7,null,blue,1.3)
   })
   at(123,-9,.4,.9,()=>{
    o(0,0,42,20,'#7f9dc99f',blue,2)
    for(let n=0;n<18;n++)line([0,0,41*C(n*T/18),19*S(n*T/18)],blue,.84)
    stroke('M0 0q-24 19 0 61')
   })
 })
 // Asymmetric ruyi clouds make the direction of rotation readable.
 each(19,893,j=>at(0,-97+155*mod(j*.38197,1),0,.8+.21*C(3*j),()=>{
  path('M-88 0 Q-65 1 -25 -12 Q-22 -35 2 -25 Q17 -49 42 -25 Q70 -30 74 -7 Q82 6 61 10 Q46 9 37 6 Q16 16 1 7 Q-35 2 -88 0Z','#abc7d933',blue,2.6)
  stroke('M1 7Q-11 -13 7 -14Q22 -9 9 -2 M42 -25Q12 -23 27 -6Q45 -3 36 -14 M74 -7Q65 -19 55 -6 Q51 3 64 2 M-77 0Q-10 -6 -4 -11',k,2)
 }))
 for(let j=0;j<30000;j++){
  let a=r(0,T),z=r(402,1150)
  dot(z*C(a),z*S(a),r(.36,1.53),j%4?'#1a366914':'#fffde73a')
 }
 b.data();g=root;seed=old;return b
}
function porcelainBG(){
 rect(0,0,1600,720,grad(0,240,0,720,'#231b23','#543726','#211620'))
 for(let j=0;j<740;j++){
  let x=r(0,1600),y=r(0,720)
  line([x,y,x+r(12,310),y+r(-2,2)],pick(['#e6c58b22','#140d132d']),r(.4,2.4))
 }
}
function porcelainSpin(d,x,y,s,a,m){
 if(!porcelainSpin.dish)porcelainSpin.dish=porcelainMount()
 const {x0,y0}=d,ink='#153f78',turn=(m.walk-stations[11])/porcelainR+1.01*e(2.1,5.15,t)
 at(x0,y0,turn,1,()=>g.drawImage(porcelainSpin.dish,-1220,-1220,2440,2440))
 at(x0,y0,0,1,()=>{
  dot(0,0,1154,rad(0,0,1154,'#f8ffff00','#f8ffff00','#0d244c05','#2578890c','#163d7f02','#17356229','#fffefa16','#20457835','#fffede25'))
  g.save();g.clip()
  rect(-1200,-110,2400,1290,grad(-800,824,900,485,'#18357436','#fffdf20c','#fffff55a','#e6ffff08','#fffef94b','#06234d4e'))
  for(let u of [.99+.06*C(t),1.91+.09*S(t*.58)])for(let z of [1095,1144,708,620])at(0,0,u,1,()=>{
   for(let [w,spread,c] of [[45,.17,'#fffffa4a'],[9,.096,'#fffffc73'],[2,.085,'#ffffffd7']]){
    g.beginPath();g.arc(0,0,z,-spread,spread);g.strokeStyle=grad(z,-z*spread,z,z*spread,'#ffffff00',c,'#ffffff00');g.lineWidth=w;g.stroke()
   }
  })
  g.restore()
 })
 for(let side of [-1,1]){
  let X=x+119*s*side*C(a)+s*(71+side*9)*S(a),Y=y+119*s*side*S(a)-s*(71+side*9)*C(a)
  const A=Math.atan2(-(X-x0),Y-y0)
  at(x0-porcelainR*S(A),y0+porcelainR*C(A),A,1,()=>{
   o(0,0,38,6,grad(-38,0,38,0,'#12214d00','#0d2659aa','#12214d00'));o(0,-.4,10,2,'#0a2352cb')
  })
 }
 // Seal is painted into the ware, and turns with the kiln mark.
 const off=turn-((distanceAt(starts[11]+5.7)-stations[11])/porcelainR+1.01)+.438
 const X=x0-846*S(off),Y=y0+846*C(off)
 alpha(pulse(4.83,7.59,t,.37),()=>at(X,Y,off-.27,.88,()=>{
  o(0,0,65,79,'#edf6f5',ink,3);o(0,0,59,73,null,ink,1.1)
  for(let n=0;n<6;n++)alpha(e(4.88+.056*n,5.1+.056*n,t),()=>txt('鹈鹕外卖年制'[n],n<3?17:-17,n%3*31-31,28,ink))
  for(let h of [-1,1])bloom(0,h*58,9,ink,'#faffff',6)
 }))
 const paint=pulse(4.91,5.94,t,.21)
 alpha(paint,()=>at(X+32-59*e(4.76,5.48,t),Y-45+82*(.5+.5*S(t*10.4))*pulse(4.6,5.6,t,.33)-82*(1-paint),-1.29,.93,()=>{
  path('M0 0Q17 -17 91 -17L91 17Q34 16 0 0Z',grad(0,0,84,0,'#0a1030','#293456','#ab9d83','#f1e1be'))
  rect(90,-15,603,30,grad(0,-15,0,15,'#472915','#b37d44','#f4cf73','#8a4b1c','#412817'))
  rect(84,-16,33,32,grad(0,-16,0,16,'#251b19','#945f31','#281614'))
 }))
}
