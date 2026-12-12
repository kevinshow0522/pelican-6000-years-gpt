function poseD(p){
 const hit=(x,d)=>pulse(x-d,x+d,t,d),hold=(x,y,d=.42)=>pulse(x,y,t,d)
 if(i===0){
  let follow=hold(5.16,6.37,.47),snap=hit(6.97,.23),throwUp=hit(6.41,.54),give=hit(7.45,.4)
  p.rot=.24*follow-.27*throwUp-.13*snap+.175*give-.1*hit(8.1,.37)
  p.dx=24*hold(5.87,7.29,.45)-13*give;p.dy=17*follow-26*throwUp+18*snap
  p.wing=.63*hold(6.21,7.38,.45)+.14*give
  p.squash=15*hit(7.17,.28)+7*hit(7.59,.17);p.blink=hit(6.98,.134)
  p.gy=-.68*throwUp+.74*follow
 }
 if(i===9){
  let dive=hold(2.2,3.99,.52),rise=hold(3.96,5.24,.42),nod=hit(6.53,.41)
  p.rot=.161*dive-.268*rise+.121*hit(5.65,.51)+.18*nod
  p.jaw=.91*hold(3.06,3.89,.25)+.96*hold(4.09,4.88,.25)
  p.dx=18*dive-23*rise;p.dy=21*dive-19*rise+19*nod
  p.wing=.37*dive+.59*hit(4.34,.52)+.15*nod
  p.squash=9*hit(3.8,.25);p.blink=hit(3.79,.142)+hit(6.55,.115)
 }
 if(i===18){
  let look=hold(1.8,3.16,.42),swat=hit(2.97,.254),follow=hold(3.1,4.46,.46),kick=hit(5.49,.35)
  p.dx=22*look-23*follow;p.dy=-17*look+16*follow-17*kick
  p.rot=-.114*look-.23*swat+.224*follow-.23*kick
  p.wing=.48*hit(3.22,.42)+.66*kick+.3*hit(6.08,.32)
  p.lean=-.04*swat;p.reach=21*look-17*follow;p.blink=hit(2.99,.13)+hit(5.5,.12)
  p.jaw=.6*hit(3.47,.39)+.48*hit(5.48,.22)
 }
 if(i===19){
  let read=hold(3.45,4.94,.46),tap=hit(4.43,.27),back=hold(4.64,6.74,.44)
  let shake=S((t-4.64)*12.4)*back
  p.dx=18*read-19*back+11*shake;p.dy=28*read+10*tap-10*back
  p.rot=.239*read+.105*tap-.086*back+.083*shake
  p.wing=.42*back+.18*shake;p.squash=-7*tap;p.blink=hit(4.47,.13)
  p.reach=26*read-26*back;p.jaw=back*(.17+.17*S((t-4.54)*12))
 }
 if(i===28){
  const greet=hit(2.21,.48),bow=hold(4.3,5.46,.31),yieldFish=hold(5.32,7.69,.69),salute=hold(8.25,10.67,.39)
  p.dx=-9*bow-28*yieldFish;p.dy=16*greet-13*bow+27*yieldFish
  p.rot=.105*greet+.008*bow+.265*yieldFish+.091*salute-.089*hit(11.17,.47)
  p.jaw=.4*hold(1.78,3.35,.32)*(.5+.5*C(17*t))+.32*hold(10.53,12.22,.36)*(.5+.5*C(17*t))
  p.wing=.36*greet+.26*bow+salute*(.53+.27*S((t-8.22)*7.48))
  p.blink=hit(5.39,.121)+hit(6.59,.2)+hit(9.42,.126)
  p.squash=-9*hit(5.48,.28)
 }
 if(i===29)orbitPose(p)
}
function greetD(r,front){
 if(!front)return
 const {tip,eye,wing,mouth,pan}=r
 function droplet(x,y,a,u,ink,shine){
  at(x,y,a,u,()=>{path('M0 -8 Q9 3 2 6 Q-5 7 -4 1Z',ink);o(.5,2,1.25,2,shine)})
 }
 function spray(center,when,ink,shine,size=1){
  for(let n=0;n<14;n++){
   let u=(t-when-.009*(n%4))/.73
   if(u<0||u>1)continue
   let a=n*2.39,v=75+55*S(n*17.91)
   alpha(S(P*u),()=>droplet(center.x+u*v*C(a),center.y-u*(116+S(a)*83)+247*u*u,2.3*u*C(a),size*(.53+.44*C(n*71)**2),ink,shine))
  }
 }
 if(i===0){
  spray(r.lower,6.83,'#843812','#fbdb98')
  // A twitch travels down the bag after the catch.
  alpha(pulse(7.07,7.86,t,.29),()=>{
   const a=e(7.01,7.74,t),q=r.head(138-68*a,35+8*S(8*a))
   at(q.x,q.y,r.tilt+r.turn,.57,()=>{
    path('M-35 2 Q-5 18 32 -3 M-26 11 Q-7 22 15 11',null,'#f9bf695e',3)
   })
  })
 }
 if(i===9){
  spray(r.lower,3.74,'#465147','#faf1dc',.73)
  if(t>5.7){
   const x=r.cx-106*r.cs,y=r.cy-22*r.cs
   alpha(e(5.72,5.93,t),()=>at(x-1,y+6,.1,.84,()=>{
    path('M-10 -1 Q-22 -11 -24 -25 Q-13 -24 -9 -21 Q-8 -34 -1 -38 Q4 -21 -1 -5Z',grad(0,0,0,-31,'#101719','#697969'),'#28251e',1.32)
    line([-11,1,-21,-19,-10,-13,-2,-32],'#d6cbb1',.88)
   },.84+.24*jitter()))
   function jitter(){return (1-e(5.81,6.88,t))*S(27*t)}
   if(t<6.47)for(let j=0;j<5;j++){
    const d=cl((t-5.77)/.69)
    alpha(S(P*d),()=>o(x+d*33*C(j*12),y-37*S(P*d)*(j*.19+.48),1.2,2.2,'#2e3330'))
   }
  }
 }
 if(i===18){
  const start={x:954-pan,y:269},wx=r.local(114,-68),q=e(2.02,2.89,t),w=e(3.03,3.99,t)
  alpha(pulse(2.05,4.21,t,.26),()=>{
   let X=mix(mix(start.x,tip.x,q),wx.x,w)+61*S(P*w),Y=mix(mix(start.y,tip.y,q),wx.y,w)-21*S(P*q)-31*S(P*w)
   dot(X,Y,70,rad(X,Y,68,'#fff688e7','#ffc3335b','#ffcd2700'))
   for(let j=0;j<22;j++){
    const b=t*3.8+j*2.39,d=15+j*.74
    line([X+d*C(b),Y+.8*d*S(b),X+(d+3)*C(b+.44),Y+.79*d*S(b+.44)],['#fcd236','#849573','#fffac0','#fee48d'][j%4],j%3+1.8)
   }
   dot(X,Y,14,rad(X-5,Y-6,20,'#fffef2','#fff6b7','#f3a813'))
  })
  // Short arcs of paint leave the spokes, travel up and resolve into the sky.
  for(let j=0;j<96;j++){
   let a=(t-3.84-j*.009)/1.78
   if(a<0||a>1)continue
   let b=j*2.4+13*a,d=(1-a)*62+a*136
   let x=mix(wx.x,812-pan,a)+d*C(b),y=mix(wx.y,161,a)+d*S(b)*.73
   alpha(S(a*P),()=>line([x,y,x-16*S(b),y+10*C(b)-3],['#ffe171','#8bb99c','#ecac17','#f9f1ad'][j%4],1+j%4))
  }
  const b=e(4.38,5.43,t),v=e(5.48,6.58,t)
  alpha(pulse(4.38,6.61,t,.19),()=>at(mix(349-pan,wing.x,b)+123*v,mix(435,wing.y,b)-33*S(P*b)-138*S(P*v)+49*v,9*t,.97,()=>{
   path('M-17 0 Q-3 -11 17 -1 Q-1 12 -17 0Z',grad(-17,0,17,1,'#d06f24','#ffd052','#fff388'),'#673911',1.3)
   line([-12,0,13,0],'#eb9923',1.3)
  }))
 }
}
