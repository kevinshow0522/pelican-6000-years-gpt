// Local gestures behind the rider. Sequences depend only on the scene clock.
function lateMotion(x,y,s,cx,cy,cs,pan,front){
 if(front||i<20||i>29)return
 const phi=j=>mod(.61803398875*j,1),bell=(start,end,d)=>pulse(start,end,t,d)
 if(i===20)at(884-pan,424,-.13,1,()=>{
   // Each guitar string resonates a little later than its neighbour.
   for(let j=0;j<6;j++){
     const z=-10+j*4,u=t-(t>4.52?4.87:3.8)-j*.017,a=u>0?22*S(u*37)*Math.exp(-4.1*u):0
     line([z,-382,z*1.6,43],'#664933b8',1.55)
     for(let b of [-.4,1]){
       let dx=rideRef.tip.x-(884-pan),dy=rideRef.tip.y-424,pluck=bell(3.39,4.04,.235)+bell(4.42,5.11,.235)
       const x1=mix(z*1.3+b*a,dx*C(.13)-dy*S(.13)+z*.8,pluck),y1=mix(-130,dy*C(.13)+dx*S(.13),pluck)
       g.beginPath();g.moveTo(z,-382);g.lineTo(x1,y1);g.lineTo(z*1.6,43)
       g.lineWidth=b===1?1.24:.73;g.strokeStyle=b===1?'#fff9da':'#fff8c893';g.stroke()
     }
   }
 })
 if(i===21){
   const sec=F(t*16)/16
   at(1013-pan,263,0,1,()=>{
     rect(-4,-6,29,7,'#b4ac9b','#302d28',2,2);rect(-4,161,29,7,'#9e9885','#262321',2,2)
     g.beginPath();g.rect(0,0,21,161);g.clip()
     rect(0,0,21,161,'#f7eedf')
     for(let k=-1;k<7;k++) {let v=k*29-mod(31*sec,29);line([-5,v+3,27,v-18],'#352f2c',11)}
     rect(0,0,21,161,grad(0,0,21,0,'#160e0cbf','#fef4e973','#f6efdf10','#1f181676'))
   })
   // Oblique glints on the two shop windows.
   for(let [X,w] of [[233,256],[670,164]])at(X-pan,282,0,1,()=>{
     g.beginPath();g.rect(0,0,w,163);g.clip()
     const a=mod(sec*42+X*.75,640)-140
     for(let l of [0,39])poly([a+l,0,a+l+29-l*.54,0,a+l-62-l*.54,163,a+l-91,163],'#fffbec24')
   })
 }
 if(i===22){
   const X=362-pan+.94*(91*C(.23)+219*S(.23)),Y=210+.94*(219*C(.23)-91*S(.23))
   const q=mod(t+.27,2.94),a=e(0,1.99,q)*e(2.79,2.66,q),u=cl((q-1.97)/.69)
   at(X,Y+8*a+u*u*(485-Y),0,a,()=>{
     path('M0 -13 Q11 3 0 6 Q-11 4 0 -13',grad(-6,0,6,0,'#53321c','#ffea93','#8e5f24'),'#562717',1)
     o(-2,-1,1.1,2,'#fffde6')
   })
   alpha(pulse(2.61,2.94,q,.09),()=>o(X,493,8+112*(q-2.61),3,null,'#f7d080',1.7))
   for(let j=0;j<25;j++){
     const a=.5+.5*S(3*t+j*2.5),X=631-pan+94*C(j*8)+17*S(t+j),Y=357+42*phi(j)
     line([X,Y,X+2+18*a,Y],'#fff5c396',.45+a)
   }
 }
 if(i===23){
   // A broken ellipse and a second rim in diluted ink where each tyre touches.
   for(let f of [-1,1])for(let j=0;j<3;j++){
     const u=mod(.51*t+j/3+.17*f,1)
     alpha(.75*S(P*u),()=>at(x+s*f*113-165*u,561+f*2,.025,1,()=>{
       for(let l=0;l<3;l++){
         g.beginPath();g.ellipse(0,0,7+134*u+l*5,1.4+15*u+l*2,0,l*2.1+j,l*2.1+j+1.64)
         g.strokeStyle=['#385e5d9b','#36565583','#496b7062'][l];g.lineWidth=1.6-.35*l;g.stroke()
       }
     }))
   }
   at(1330-pan-55*C(t*1.38)-45*e(3.94,6,t),301+18*C(t*2.25)-91*e(4.04,5.5,t),.14+.2*C(2*t),.81,()=>{
     for(let f of [-1,1])for(let j of [0,1]){
       let a=f*(.47+.24*C(t*32+j)+j*.53)
       o(18*C(a),18*S(a),18,3.2,'#fbf6e682','#2a302a93',.93,a)
     }
     line([-6,0,27,0,35,-2],'#a12d23',2.3);o(-3,0,7,3.5,'#762117')
     for(let d of [-1,1])dot(-10,d*2,2,'#27271b')
   })
 }
 if(i===24){
   for(let j=0;j<10;j++){
     const u=mod(1.39*t+phi(j),1),X=x-176*s-37-183*u,Y=y-29-19*j
     alpha(S(P*u),()=>poly([X,Y,X-65-42*C(j*23),Y-1,X,Y-4.7],j%3?'#170f20':'#fff1c1'))
   }
   for(let [X,Y,delay] of [[363,180,4.76],[1332,191,2.49]]){
     const u=e(delay,delay+.77,t)
     alpha(S(P*u),()=>at(X-pan,Y,X==363?-.23:.27,1,()=>{
       for(let j=0;j<15;j++)at(0,0,.16+j*T/15,1,()=>poly([188+31*u,-5,240+35*u,0,188+31*u,5],'#fff6d8','#211127',3))
     }))
   }
 }
 if(i===25){
   // Ballistic ejecta. No suspended atmospheric dust on the Moon.
   for(let k=0;k<4;k++){
     let age=t-1.3-k*P/1.16
     if(age<0||age>1.95)continue
     for(let j=0;j<58;j++){
       const f=phi(j+71*k),u=(age-.11*phi(j*13))/(.45+1.38*f)
       if(u<=0||u>=1)continue
       const X=x+(j%3?-113:113)*s-u*(72+212*phi(j*7)),Y=560-u*(1-u)*(39+316*f*f)
       alpha(.93*pulse(0,1,u,.11),()=>{
         const r=1+1.6*phi(j*18)
         o(X,Y,r,r*.68,j%4?'#e8e8df':'#27282d',null,1,u*11+j)
         if(j%5==0)o(X,561,r*2,.92,'#16151e91')
       })
     }
   }
 }
 if(i===26){
   const frame=F(t*12)
   for(let X of [291,784,1310]){
     const a=mod(F(frame*.7)+F(X/170),14)
     for(let j=0;j<3;j++)if(a>=j&&a-j<11)rect(X+4-pan,277+17*(a-j),32,10,['#fff4bb','#ffda78','#ffaa62'][j])
   }
   for(let j=0;j<67;j++){
     const X=24*j-pan,y0=mod(j+frame,21)
     if(y0<4)rect(X,502,11,11,['#e49b7d','#ffd486','#fff1aa','#fbc578'][y0])
   }
   for(let j=0;j<21;j++){
     const u=mod(.67*frame*.11+phi(j),1),n=F(3*S(P*u)),X=4*F((x-118*s-u*258)/4),Y=F(y/4)*4-4*F((3+12*phi(j*7))*S(P*u))
     rect(X,Y,n*4,n*4,j%2?'#ffe599':'#ff9963')
   }
 }
 if(i===28){
   for(let X of [187,486,993,1302])at(X-pan,21,0,1,()=>{
     for(let j=0;j<23;j++){
       const Y=mod(j*289.42+t*(7+11*phi(j)),446),a=9*S(j*1.82+t)+Y*(.44*phi(j*5)-.31)
       alpha(.81*S(P*Y/446)*(.71+.29*S(t*1.9+j)),()=>dot(a,Y,.61+1.21*phi(j*13),'#fff7d9'))
     }
     o(-44,563,86,9,grad(-84,0,17,0,'#fff8da00','#fff8da5a','#fff8da00'))
   })
   for(let X of [852,1382])alpha(.56+.42*C(t*2+X),()=>star(X-pan-5,434,5,'#fff7de',4,.24*t,null,1,.19))
 }
 if(i===29)thruster(x,y,s,front)
}
