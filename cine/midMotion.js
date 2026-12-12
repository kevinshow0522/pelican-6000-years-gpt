// Extra hand-animated details. All ornamental anchors are in the coordinates of their own painting.
function midMotion(x,y,s,cx,cy,cs,pan,front){
 if(i<10||i>19)return
 const bx=x+pan, amber='#fffabc',foam='#fff2d2'
 const gleam=(X,Y,f)=>alpha(f,()=>{
  dot(X,Y,23,rad(X,Y,23,'#fff7adbe','#ffe39500'))
  star(X,Y,2+12*f,amber,4,.18,null,0,.17)
 })
 at(-pan,0,0,1,()=>{
 if(i===11&&front&&t>4.32&&t<7.6){
  let u=cl((t-4.32)/.94),c='#193b82',X=bx+112*s
  if(u<1)o(mix(rideRef.tip.x+pan,X,u),mix(rideRef.tip.y,y,u)-89*S(P*u),4,8,c)
  for(let a=0;a<3;a++){
   let q=t-.14*a
   alpha(pulse(5.22,7.22,q,.38),()=>at(X-34*e(5.24,7.2,q)-a*41,y-3,-.03,.86-.13*a,()=>{
    path('M10 0 Q-26 -4 -40 -24 C-62 -56 -92 -22 -66 -12 C-59 -9 -53 -20 -64 -22 Q-52 -30 -43 -11 Q-32 0 10 0Z','#f4f5ec',c,2)
    path('M-17 -3 Q-33 -6 -47 -26 Q-57 -38 -67 -33',null,c,2)
   }))
  }
 }
 if(i===12&&!front)alpha(pulse(3.62,6.1,t,.56),()=>{
  let X=bx+161*s,c='#693c28'
  line([X-11,y,X+11,y,X,y,X,557,X-12,557,X+12,557],c,1.4)
  for(let n=1;n*11<557-y;n++){
   line([X-3,557-n*11,X+(n%3?4:11),557-n*11],c,.96)
   if(!(n%3))txt('I'.repeat(n/3),X+26,557-n*11,12,c)
  }
 })
 if(i===14&&!front)alpha(pulse(5.36,8.14,t,.56),()=>{
   let u=e(5.36,6.65,t)
   at(1171,568,0,u+.001,()=>{
    path('M0 -4 Q-53 4 -137 -2 T-268 1 Q-278 6 -224 4 Q-202 9 -86 5 L0 6Z','#6c2024')
    path('M-172 1 Q-120 3 -82 1 M-247 1 L-219 1',null,'#f4a35c',1.3)
    for(let n=0;n<5;n++)o(-280-n*9,3+S(13*n)*6,5-n*.7,2,'#702729')
   },1)
 })
 if(i===15&&front)alpha(pulse(5.48,6.84,t,.23),()=>at(cx+pan-101*cs,cy-242*cs,-.82+1.14*e(5.53,5.97,t),cs,()=>{
  line([0,14,0,-61],'#4a2413',5)
  path('M0 -41 L-23 -54 L-22 -94 L0 -108 L22 -94 L23 -54Z','#a53016','#412316',3)
  rect(-17,-93,34,39,'#813017','#e9b14a',2,6)
  txt('行',0,-74,28,'#ffe089')
  for(let z of [-1,1])for(let n=0;n<3;n++)dot(19*z,-83+9*n,1.7,'#ffdd85')
 }))
 if(i===16&&!front)for(let n=0;n<2;n++){
   let q=t-.32*n,u=cl((q-3.44)/2.56)
   alpha(pulse(3.44,6,q,.34),()=>at(1260-362*S(P*u)+pan*.3,91+105*S(P*u)+n*43,.28*C(T*u),.91-.29*n,()=>{
    for(let j of [-1,1])at(0,0,j*(.49*S(11*q)-.14),j,()=>path('M0 0 Q20 -27 47 -16 Q21 -16 3 5Z','#fff3ce','#193854',2),1)
   }))
 }
 if(i===17&&front)alpha(pulse(3.33,5.11,t,.36),()=>{
  let j=S(P*cl((t-2.7)/1.88)),X=cx+pan+(-139-48*j)*cs,Y=cy+(-31-211*j)*cs
  for(let n=0;n<44;n++){
   let r=25+19*S(n*7)+13*(t-3.3),a=n*4+t*3
   dot(X+C(a)*r,Y+S(a)*r,2+n%3,['#ffcc35','#2d5987','#ece6a2','#db6941'][n%4])
  }
 })
 if(i===18&&!front)alpha(pulse(4.17,7.85,t,.69),()=>{
  for(let n=0;n<62*e(4.17,6.05,t);n++){
    let X=bx+112*s-8*n,Y=y+3+3*S(n*.45+t*6)
    for(let j=0;j<3;j++)o(X-5*j,Y+6*j*S(n*.15),6-j,2.4,['#facc47','#f5ed98','#db8627'][j],null,0,.16*C(n*.3))
  }
 })
 if(i===10&&!front){
  // Gold leaf catches the light first on the initial and then along the baseline.
  g.save();g.beginPath();g.arc(414,129,65,0,T);g.clip()
  let u=414+163*S(t*1.35)
  rect(345,60,140,140,grad(u-37,111,u+37,147,'#fffbc400','#ffe68b33','#fff7d47d','#ffd87720','#fffbc400'))
  g.restore()
  for(let j=0;j<20;j++){
   let X=j*80-19
   gleam(X,561,cl(1-A(X-bx-87)/56)*.85)
   if(j<13)gleam(311+j*80,220,cl(1-A(j-mod(t*3,18)+2))* .78)
  }
  for(let j=0;j<7;j++)gleam(1288,22+j*80,cl(1-A(j-mod(t*3+5,18)+1))*.71)
 }
 if(i===12&&!front){
  // A technical drawing of the airflow and vortices behind the wing.
  for(let j=0;j<4;j++){
   const k=t-j*.22
   alpha(.76*pulse(3.16,6.7,k,.62),()=>{
    let X=bx-87,Y=y-149+j*12
    g.beginPath()
    for(let n=0;n<=63;n++){
     let u=n/63*e(3.1,4.57,k),a=11*cl((u-.54)/.46),r=(36+j*3)*(1-a/12)
     let px=X-298*Math.min(.54,u)-r*S(a),py=Y+51*u+j*6*u-12*S(5*u)+r*C(a)-36
     if(n===0)g.moveTo(px,py);else g.lineTo(px,py)
    }
    g.strokeStyle='#5b2c19';g.lineWidth=j===1?1.5:.83;g.stroke()
    for(let n=1;n<=9*e(4.25,5.33,k);n++)line([X-13*n,Y-5+n*.45,X-13*n-5,Y-1+n*.45],'#5b2c19',.71)
   })
  }
 }
 if(i===13&&!front){
  // Replace the painted pool interior, retaining its tiled rim and the actor's own concentric ripples.
  g.save();g.beginPath();g.rect(582,372,367,180);g.clip()
  rect(582,372,367,180,grad(0,367,0,542,'#334c64','#496078','#4c7587'))
  for(let k=0;k<5;k++){
   let a=t*(.59+k*.04)+k*2.47, X=766+140*C(a),Y=462+S(a)*(45+5*k)
   let jump=pulse(1.91,7.97,t,1.34)*cl(1-A(bx-X)/235)
   Y+=jump*(k%2?-22:21)
   let spook=pulse(5.12+.034*k,7.1,t,.51)*cl(1-A(X-896)/305)
   X-=66*spook;Y+=spook*(Y<448?-16:16)
   let dir=Math.atan2(-C(a)*(45+5*k),140*S(a)),swim=S(8*t+1.37*k)
   at(X,Y,dir+.06*swim,1,()=>{
    o(2,6,18,5,'#172f4a70')
    let c=k%2?'#ed9553':'#f2c954'
    at(9,0,.46*swim,1,()=>path('M-3 0 Q5 -5 12 -6 L9 0 L12 6 Q5 5 -3 0Z',c,'#382526',.6))
    path('M-16 0 Q-7 -10 11 0 Q-7 10 -16 0Z',c,'#332529',.88)
    path('M-8 -4 Q-3 0 -8 4 M-5 -3 Q1 -1 5 0',null,'#fff8cf',1)
    dot(-11,-.4,1.2,'#231524')
   })
  }
  for(let k=0;k<18;k++){
   let d='M'+(548+6*S(t*2+k))+' '+(379+k*10+S(k+t*2.4))
   path(d+' q7 -5 15 0t15 0'.repeat(14),null,'#e3edb866',.78)
  }
  g.restore()
 }
 if(i===14&&!front){
  let drift=21*S(.87*t)
  for(let n of [0,1,2]){
   let X=[226,336,519][n]+drift,w=[110,183,103][n]
   poly([X,72,X+w-12,72,X+w+350,526,X+350,526],grad(X,72,X+300,530,'#fce5a20b','#ffdaad15','#ecc69a00'))
   o(X+w*.5+365,524,w*.86,33,grad(0,491,0,557,'#f4c88a00','#ffda9e20','#f6d68600'),null,0,.04)
  }
  for(let X of [386,945]){
   let v=S(3*t+.01*X),u=X-30+5*v
   o(X,181,39,4,'#ba582323','#f0b97866',.97,.03*v)
   o(u,175,3.2,24,'#fff4d78b',null,0,.13);o(u+6,168,1,14,'#fee9b5a6',null,0,.13)
   gleam(u-1,186,Math.pow(.5+.5*v,5)*.55)
  }
 }
 if(i===15&&!front){
  for(let [X,H,z] of [[555,60,1],[1193,72,-1]]){
   let a=.11*S(2.2*t+X)+.043*S(3.2*t),l=.89+.064*C(7*t)+.038*C(13*t+X)
   at(X,95,a*z,.9,()=>{
    line([0,0,0,H],'#561e16',2)
    alpha(l,()=>dot(0,H,116,rad(0,H,116,'#ffeb78c9','#ffb35055','#ffab4500')))
    at(0,H,0,1,()=>{
     o(0,0,33,24,rad(2,4,31,'#ffde49','#ea671f','#942315'),'#612117',1.8)
     for(let k of [-2,-1,0,1,2])path('M'+k*4+' -23 Q'+k*17+' 0 '+k*4+' 23',null,'#852318',1.18)
     for(let j of [-1,1])rect(-11,22*j-3,22,6,'#73311c','#562215',1,1)
     at(0,25,.12*S(t*3.2+X)-a,1,()=>{
      dot(0,5,4,'#ad3519','#662315',1)
      for(let j=-2;j<=2;j++)line([0,9,j*1.5,26,2*j+2*S(t*3.2+X),36],'#9a3017',1.4)
     })
    })
   })
  }
 }
 if(i===16){
  if(!front){
   for(let j=0;j<18;j++){
    let f=mod(t*.85+j*.391,1),X=398+j*6+95*f,Y=141+j*4-58*S(P*f)+130*f*f
    alpha(.92*S(P*f),()=>at(X,Y,f*2-.74,.47+.46*C(5*j)**2,()=>{
     path('M-28 0 Q-7 -3 0 -1 Q8 0 6 6 Q5 9 3 7 Q5 2 0 2 Z',foam,'#265880',.64)
     dot(-5,-6,2,foam)
    }))
   }
  }else{
   let turn=.073*C(t*3)*pulse(.78,8.8,t,1.52)
   for(let z of [-1,1])for(let j=0;j<6;j++){
    let f=mod(t*1.78+.163*j,1),X=bx+114*s*z-9-66*f,Y=y+z*114*s*turn-24*S(P*f)+16*f
    alpha(.96*S(P*f),()=>at(X,Y,-.7+f*1.64,.61+.28*S(j*42),()=>{
     path('M-22 6 Q-2 -13 9 -8 Q14 -5 11 0 Q10 -5 6 -3 Q-4 -2 -22 6Z',foam,'#254975',1)
     dot(9,-13,2.2,foam)
    }))
   }
  }
 }
 if(i===17&&!front){
  // Reflections broken into points of colour matching the river and its boats.
  for(let n=0;n<3;n++)for(let j=0;j<49;j++){
   let X=[869,591,1293][n],Y=n===0?333:307,u=mod(j*.618,1),q=7*j+t*2.5
   let a=X+S(41*j)*(17+37*u)+9*S(q),b=Y+6+u*81+2*S(q*1.22)
   o(a,b,3.2+2*C(q),1.68,['#fff2cba9','#fee88ea8','#225782a9','#fffcdaac'][j%4],null,0,.08*S(q))
  }
  for(let X of [324,497,1204])for(let j=0;j<53;j++){
   let f=S(.88*t+X*.081+j*.041)
   o(X+19*f+S(j*241)*93,492+41*C(j*8)+6*f,5+1.5*f,2.7,j%3?'#364d7644':'#ffde704c',null,0,-.15)
  }
 }
 if(i===18&&!front){
  for(let j=0;j<169;j++){
   let X=j*9.6,Y=620+65*C(j*41.5)+16*S(j*92),f=S(3*t+.029*X)
   let bend=8+8*f+7*C(.123*X+t)+19*cl(1-A(bx-108-X)/112)
   let h=18+8*S(j*4.2)
   g.beginPath();g.moveTo(X,Y);g.quadraticCurveTo(X-6,Y-h*.71,X-bend,Y-h)
   g.lineWidth=2.6+j%3;g.strokeStyle=['#ffca4ac4','#dd931fbb','#143173cc','#41698dcc','#ffe887d7'][j%5];g.stroke()
  }
 }
 if(i===19&&!front){
  for(let j=0;j<39;j++){
   let a=T*j/39
   gleam(766+211*C(a),357+211*S(a),Math.pow(.5+.5*C(a*2+2.73*t),27)*.81)
  }
  for(let z of [-1,1])at(783,553,0,z,()=>{
   let u=.5+.5*S(1.44*t+.7*z)
   for(let k=0;k<3;k++){
    let X=354+k*19,Y=-179-k*21,drift=8*u
    g.beginPath();g.moveTo(319,4);g.bezierCurveTo(X+drift,-75,X-44+drift,Y+27,X,Y)
    for(let n=0;n<39;n++){
     let a=7*n/38,r=24*(1-.88*n/38)
     g.lineTo(X+r*S(a),Y+24-r*C(a))
    }
    g.strokeStyle=k==1?'#775227':'#f3cf7a';g.lineWidth=k==1?2.1:1.6;g.stroke()
    at(X,Y,.18*u+.23*k,.8+.15*u,()=>path('M0 0 Q-15 -12 6 -40 Q13 -18 0 0Z','#d4b466','#6f4423',1))
   }
  },1)
 }
 })
}
