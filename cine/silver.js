// Damage belongs to the film gate. Each scratch persists for a short
// length of print, independently of the camera pan in the scene.
function projection(){
 const save=seed,k=Math.floor(t*30),f=t*30,dark='#181519',warm='#fff9e8'
 seed=(k+240)*12391
 const bleed=pulse(1.21,8.36,t,.69)
 g.save()
 for(let j=0;j<13;j++){
  let s=mod(.741*j+.09,1)*9.1-.13,life=.29+.84*mod(j*.71,1),u=cl((t-s)/life)
  if(u<=0||u>=1)continue
  const x=43+mod(491*j+104,1176)+.8*S(j*47+t*2.46)+.56*S(k*31),v=10*S(j*6.35+3*t)
  alpha(.09+.33*S(P*u)**.62,()=>{
   let y=-16
   for(let m=1;m<=33;m++){
    const X=x+.83*S(m*.72+4*t),L=r(.22,.95),b=m*23
    if(rand()>.08)line([X,y,X+.44*C(m*.72+4*t),b],j%4===0?dark:warm,L+.32)
    y=b
   }
   if(j%3===0)line([x+1.7,0,x+2.1,722],dark,.67)
  })
 }
 // Silver halide clumps sparkle at different sizes on adjacent frames.
 for(let j=0;j<61;j++){
  const x=r(0,1280),y=r(0,720),a=r(.26,1.9)
  alpha(r(.1,.68),()=>o(x,y,a*.87,a*r(.53,1.41),j%3===0?dark:warm,null,0,r(0,P)))
 }
 if(mod(k,11)==3||mod(k,17)==9){
  const x=r(55,1192),y=r(41,682)
  at(x,y,r(0,T),r(.46,1.06),()=>alpha(.59,()=>path('M-8 1 Q-2 -3 0 -1 T7 -3 L3 -1 L4 1 L-3 2Z',warm)))
 }
 if(t>5.77&&t<6.15)alpha(.44*S(P*cl((t-5.77)/.38)),()=>path('M1179 0q-18 17 -5 32 t6 31 q-13 21 -19 1',null,'#1a1613',1.34))
 // Thin rounded mask only once both edges of the print are on screen.
 alpha(bleed,()=>{
  g.beginPath();g.rect(-1,-1,1283,723);g.roundRect(10,7,1260,706,27)
  g.fillStyle='#100f10';g.fill('evenodd')
  rect(10,7,1260,706,null,'#2a262266',4,27)
  rect(12,8.5,1256,703,null,'#fff1ca36',1,25)
  rect(0,0,1280,720,rad(642,340,742,'#21191000','#10090400','#231a1404','#0f080433','#0403006b'))
 })
 g.restore()
 seed=save
 tone(world.data(),width,height,21,1,k)
}
