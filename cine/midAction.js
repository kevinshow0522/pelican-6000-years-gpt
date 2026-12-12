function midAction(x,y,s,cx,cy,cs,pan,front){
 if(i<10||i>19||i===17)return
 const N=(n,f)=>{for(let j=0;j<n;j++)f(j)},sq=z=>z*z,st=(str,c,w)=>path(str,null,c,w),Aq=(p,a,b,c)=>grad(0,p,0,p+20,a,b,c)
 const milk='#fff2c0',sun='#ffd475',coffee='#441d1a',black='#140e17'
 const show=pulse(.56,8.65,t,.72), jump=(a,b)=>cl((t-a)/(b-a))
 const starburst=(x,y,d,c=sun)=>{dot(x,y,d*2.2,rad(x,y,2.2*d,c+'99',c+'00'));star(x,y,d,'#fffbd9',4,.09,null,0,.13)}
 if(i===10&&front){
  // The knight's palm, the gilded passenger, the satchel.
  const h=pulse(1.95,7.9,t,1.05),wx=cx-124*cs,wy=cy+(-148-21*h+7*S(4.7*t))*.93*cs
  const u=jump(3.36,4.89),j=S(u*P),k=e(7.33,8.28,t),f=sm(u)
  const seated=x-135*s
  const perch=rideRef.bill(200,-2)
  function trip(t0){
   const f=cl((t0-3.36)/.52),b=cl((t0-4.02)/.87)
   return [mix(mix(wx,perch.x,sm(f)),seated,sm(b)),mix(mix(wy,perch.y,sm(f))-53*S(P*f),y-154*s,sm(b))-193*S(P*b)]
  }
  let [X,Y]=trip(t);X-=154*k;Y+=93*k
  const speed=mix(cs*.91,s*1.03,f)
  alpha(pulse(3.36,5.43,t,.37),()=>{N(23,n=>{
   let a=cl(u-.02*n),[X1,Y1]=trip(3.36+a*1.53)
   if(a>0)dot(X1,Y1+5*S(9*n+t),1+2.2*(1-n/23),n%2?'#9c4220':'#ffdb52',coffee,.45)
  })})
  alpha(1-k,()=>at(X,Y,S(P*cl((t-4.02)/.87))*(u-.63)*1.36+.04*S(t*6),speed*(1-.13*e(4.02,4.46,t)*e(4.91,4.44,t)),()=>{
   o(2,0,43,5,'#3513246e')
   path('M-30 1 Q-64 4 -55 -32 Q-45 -57 -33 -41 Q-28 -38 -33 -22 Q-19 -8 20 -18 L54 -3 Q24 1 -30 1Z',grad(0,-39,0,3,'#f7ffe2','#e2b835','#cb591e','#732620'),coffee,1.83)
   for(let z of [-1,1]){
    let px=-45+z*9+3*S(t*7+z),py=-58+3*C(t*5+z)
    line([-43+z*3,-39,px,py],coffee,3.1);line([-43+z*3,-39,px,py],milk,1.15)
    dot(px,py,6.9,'#fffcd8',black,1.56);dot(px-2.3+2*f,py+1,3.8,black);dot(px-2.1,py,1.22,white)
   }
   st('M-52 -32 q7 6 13 -1',coffee,1.9)
   alpha(pulse(5.06,7.47,t,.3),()=>at(11,-59,.09*S(7*t),e(5.06,5.43,t),()=>{
    line([0,9,0,-71],'#5e351f',3);dot(0,-71,4,'#f6d265','#542319',1)
    at(0,-66,.08*S(13*t),1,()=>{
     path('M0 0 Q-22 6 -55 -1 L-41 13 L-55 28 Q-27 33 0 26Z','#ad2b20','#f4cc60',2)
     star(-22,15,10,'#ffda6b',6,.46,null,0,0)
    })
   }))
   at(5,-33,1.52*j+.03*S(t*5),1,()=>{
    dot(0,0,33,rad(-15,-18,46,'#fffab6','#f6bd2d','#b13b1e','#672630'),coffee,2.2)
    dot(0,0,30.7,null,sun,1.21);ring(0,0,28.1,24,'#ffea99',0,1.12)
    let p=[];N(85,n=>{let a=n*.187,r=25*(1-n/89);p.push(r*C(a),r*S(a))})
    line(p,'#581530',4.1);line(p,'#ed6d34',1.25);o(-14,-16,9,3,'#fffabb94',null,0,-.59)
   })
   N(9,n=>o(-31+n*8,-6+1.4*C(n),2.8,1.6,milk))
   alpha(pulse(4.87,5.65,t,.24),()=>starburst(-12,-55,15))
  },speed*(1-.19*pulse(4.79,5.19,t,.14))))
 }
 if(i===12&&!front){
  const k='#4e2617',q=pulse(1.29,6.36,t,.72),u=e(1.42,3.32,t)
  alpha(.67*q,()=>at(x,y-187*s,0,s,()=>{
   g.beginPath();g.arc(0,0,219,0,T*u);paint(null,k,1.19)
   g.setLineDash([7,8]);dot(0,0,231,null,k,.91)
   line([-248,0,248,0],k,1.11);line([0,-249,0,241],k,1.1);g.setLineDash([])
   N(72,n=>{if(n<72*u){let a=n*T/72,d=n%3?225:235;line([219*C(a),219*S(a),d*C(a),d*S(a)],k,1.24)}})
   N(4,n=>{let a=n*T/4;dot(219*C(a),219*S(a),3.1,k)})
  }))
  let z=t-6.07
  if(z>0)alpha(e(8.3,7.43,t),()=>{
   for(let sign of [-1,1]){
    let b=sign*109*s+x-62*z,m=e(0,.25,z)
    o(b,560,53*m,7.8*m,'#361607cc');o(b+23,561,28*m,4.3*m,'#623813')
    N(33,n=>{
     let l=cl(z/(.27+.41*sq(C(n*7)))),h=15+82*sq(C(n*8.17)),dx=102*l*S(n*42),X=b+dx,Y=560-h*(4*l*(1-l))+l*15*C(n*14)
     o(X,Y,(.6+3.21*sq(S(n*72)))*(1+.64*l),1.31+2*sq(S(n*315)),n%3?'#3d1a0ecc':'#26100f',null,0,1.56+S(n*4)+1.48*l)
    })
   }
  })
 }
 if(i===13){
  let a=pulse(2.02,7.65,t,.81),left=581-pan,top=371
  alpha(a,()=>{
    g.save();g.beginPath();g.rect(left+2,top+2,365,179);g.clip()
    for(let sign of [-1,1]){
      let X=x+114*sign*s,Y=Math.min(532,Math.max(388,y-3)),u=t*2.7+.48*sign
      if(!front){
        for(let j=0;j<4;j++){let a=mod(u*.36+j*.25,1)
          alpha((1-a)*.91,()=>{o(X-60*a,Y+13*a,18+84*a,5+17*a,null,'#ffdf8a',1.65);o(X-60*a,Y+12*a,14+78*a,3+16*a,null,'#e3fff4',1.26)})
        }
      }else{
        N(22,n=>{
         let k=mod(n*.7315+u*.93,1),xx=X-k*(15+53*sq(S(n*5)))+17*S(n),yy=Y+3+4*S(n*3)-(8+31*sq(C(n*2.5)))*k*(4-4*k)
         o(xx,yy,1+1.5*(1-k),1.7+2.7*(1-k),'#c5ffffdf',null,0,-.65+k)
        })
        o(X,Y,23,3,'#e8fff3b1')
      }
    }
    g.restore()
  })
 }
 if(i===14&&front){
  alpha(pulse(5.36,7.85,t,.45),()=>{txt('迟 到  5 , 6 0 0  年',661,148,29,'#fbe2ae')})
  alpha(pulse(1.8,7.73,t,.61),()=>{
   for(let j=0;j<4;j++){
    let f=1-pulse(3.81+.19*j,4.87+.17*j,t,.43),a=t*(4.1+.49*j)+2.12*j
    let X=mix(x+(186+j*11)*s,cx-133*cs,e(4.39,5.76,t))+(62+19*j)*f*S(a)+6*C(22*t+j),
        Y=mix(y-(297+j*5)*s,cy-300*cs,e(4.39,5.76,t))+(28+12*j)*f*C(a*1.7)-11*S(a*3)
    const settle=pulse(2.79+.2*j,4.11+.11*j,t,.32)
    const hold=rideRef.bill(189-39*j,-20)
    X=mix(X,hold.x,settle);Y=mix(Y,hold.y,settle)
    if(j==0){
     let fly=e(4.04,4.34,t),w=pulse(3.68,5.11,t,.32)
     X=mix(X,mix(hold.x,987-pan,fly)+78*e(4.34,4.9,t),w)
     Y=mix(Y,mix(hold.y,338,fly)-42*S(fly*P)-94*e(4.34,4.89,t),w)
    }
    at(X,Y,.57*S(a*2),1.15+.17*S(j*5),()=>{
      dot(0,0,19,rad(0,0,19,"#e6ffff55","#dcffea00"))
      for(let w of [-1,1]){
       line([1,2,-6*w,7,8*w,11],black,1.13)
       o(4*w,-5+S(a*14)*3,10.2,3.65,'#c5faffd8','#ffffff',.73,w*(.7+.64*S(a*17)))
       line([0,-2,9*w,-9],milk,.88)
      }
      o(0,0,7.5,4.45,rad(-3,-3,8,'#cce887','#1c745e','#090f18'),black,.91)
      dot(-6,-1,3.8,black);dot(-7,-2,1.6,'#d0512e');dot(-7.5,-3,.72,white)
    })
   }
  })
 }
 if(i===15&&front){
  for(let j of [0,1]){
   let a=j?4.14:1.76,b=j?7.03:4.12
   if(t<a||t>b)continue
   let X=j?x-20:cx-178,Y=j?158:148,spread=sm((t-a)*4)
   alpha(pulse(a,b,t,.24),()=>at(X,Y,.012*S(t*4),.8+.2*spread,()=>{
    let k='#4a1112',r='#8a1d19'
    path('M-109 0 L-96 -24 H-13 L0 -31 L13 -24 H96 L109 0 L95 24 H10 L0 31 L-10 24 H-95Z',grad(0,-25,0,26,'#913219',k,'#4d1012'),sun,2)
    path('M-90 -19 H90 L101 0 L90 19 H-90 L-101 0Z',null,'#e59a41',1)
    for(let w of [-1,1])bloom(85*w,0,10,r,sun,6)
    const chars=j?'送外卖的。':'来者何人！'
    N(5,n=>alpha(e(a+n*.068,a+.12+n*.068,t),()=>txt(chars[n],(n-2)*28,0,26,'#ffe293')))
   }))
  }
 }
 if(i===16&&!front){
  const a=cl((t-3.18)/2.25),u=S(P*a),tipx=rideRef.mouth.x,tipy=rideRef.mouth.y
  // Resolve only the ends against the moving mouth, leave the fish free in flight.
  const flight=m=>{
    let edge=1-pulse(0,1,m,.16)
    return [mix(714,805,m)*(1-edge)+edge*tipx+179*S(P*m)+18*S(T*m),
            mix(208,275,m)*(1-edge)+edge*tipy-148*4*m*(1-m)]
  }
  if(a>0&&a<1){
   // Slip the fish along the channel before and after the airborne arc.
   // Draw this pass behind both lips, including the instant of recapture.
   const d=Math.min(a,1-a),free=e(.048,.133,d)
   const berth=rideRef.head(162+123*e(0,.078,d),26-4*e(0,.072,d))
   const [px,py]=flight(a)
   const X=mix(berth.x,px,free),Y=mix(berth.y,py,free)
   const spin=mix(rideRef.tilt+rideRef.turn+(a>.5?T:0),2.25+2.97*a+.17*S(7*P*a),e(.051,.164,d))
   for(let j=0;j<21;j++){
    let d=mod(a*2.5+j*.412,1),m=cl(a-d*.14),[xx,y0]=flight(m),yy=y0+d*62
    alpha(.9*S(P*d)*pulse(0,1,a,.11),()=>o(xx+14*C(j*1.51),yy+9*S(j),2.21,3.91,'#eaffff','#29496c',.78,.56))
   }
   at(X,Y,spin,s*(.93+.48*sm(u*3)),()=>{
    crestFish()
   })
  }
  for(let j=0;j<2;j++){
   const d=t-(j?5.37:3.18)
   if(d>=0&&d<.55)alpha(1-d/.55,()=>N(14,n=>{
    let q=n*T/14,l=(22+91*d)*s
    dot((j?805:714)+l*C(q),(j?275:208)+l*S(q)+48*d*d,1.43+1.91*sq(C(n*5)),'#fff6d7','#21435d',.81)
   }))
  }
 }
 // The held sunflower and price label live in the portrait. Match the arm's local transform to their secondary motion.
 if(front&&i===19){
   let gust=S(2.41*t),rise=pulse(3.54,7.85,t,.43),turn=pulse(2.02,5.84,t,.72),bend=S(3.5*t)*1.4+S(2.21*t),wilt=pulse(4.24,8.1,t,.85)
   let tx=cx+cs*(3*S(t*2.58*.48)+4*rise),ty=cy+cs*(bend-6*rise)
   at(tx,ty,-.028*gust+.048*rise,cs,()=>{
    let xx=i===18?-123:-104-22*turn,yy=-181-41*rise+3*gust
    if(i===18){
      const X=xx-43,Y=yy-102+57*wilt,ink='#193464',vil='#8d3e0c'
      alpha(pulse(2.79,5.13,t,.59),()=>{
        for(let n=0;n<4;n++){
         let p=mod(t*1.72+n*.23,1)
         alpha(.85*S(P*p),()=>at(X-110+p*73,Y-32+n*10,0,1,()=>{
          st('M0 0 q24 -13 26 0 q0 8 -10 5',ink,4.15)
          st('M0 0 q24 -13 26 0 q0 8 -10 5','#c6be5d',2.73)
         }))
        }
      })
      for(let n=0;n<16;n++){
        let p=cl((t-4.42-n*.067)/2.34)
        if(p<=0||p>=1)continue
        let X1=X-76*p+35*S(n*3.01+p*10)+49*p*C(n*7.12),Y1=Y+(.75+.22*C(n*7))*343*p+15*C(n)
        alpha(pulse(0,1,p,.09),()=>at(X1,Y1,8*p+n,1,()=>{
         path('M-13 0 Q-2 -11 15 -1 Q1 9 -13 0Z',grad(-11,-3,11,5,'#a64714','#faa921','#fff776'),vil,1.28)
         line([-5,.3,10,-.4],milk,1.63)
        },.35+.65*sq(S(p*11+n))))
      }
    }else{
      const p=pulse(2.04,7.32,t,.62)
      const strike=Math.max(0,t-4.43),swing=.66*S(15.4*strike)*Math.exp(-2.68*strike)
      alpha(p,()=>at(xx-34+24*p,yy+35+12*p+5*swing,.14*gust+swing,.59+.32*p,()=>{
        // The miniature tag opens out like a paper fan.
        const teal='#204845',mahogany='#562e25',paper='#fff2c7'
        line([-19,-11,-2,-3],mahogany,1.83)
        let shape='M-96 8 Q-74 7 -66 -6 H65 Q75 7 96 8 L96 76 Q75 77 66 88 H-66 Q-73 77 -96 76Z'
        at(2,4,0,1,()=>path(shape,'#30172065'))
        path(shape,grad(-95,-5,80,83,paper,'#faf2d1','#e5ce8c'),mahogany,2.74)
        for(let z of [-1,1])at(86*z,41,-.07*z,z,()=>{
         st('M0 -29 Q-27 -8 -4 0 Q-26 11 0 27 M0 -17 Q-9 -7 -3 -5',teal,1.89)
         bloom(-5,0,8.11,'#b14c25',teal,5)
        },1)
        line([-59,3,57,3],mahogany,1.29)
        line([-58,80,60,80],mahogany,1.29)
        txt('P R I X',0,22,19,teal,'DejaVu Serif')
        txt('鱼 × 1',0,55,31,mahogany)
        const refuse=e(5.07,5.31,t)
        if(refuse)line([-57,73,-57+112*refuse,73-28*refuse],'#b93123',4)
        alpha(e(5.32,5.43,t),()=>at(61,63,-.30,1+1.3*(1-e(5.32,5.48,t)),()=>{
          rect(-35,-19,70,38,'#fff2c7','#ad281c',3,4)
          rect(-31,-15,62,30,'#b43520')
          txt('不卖',0,1,23,'#fff2c7')
        }))
        dot(0,-2,4.33,teal,mahogany,.75);dot(0,-2,1.86,milk)
        alpha(pulse(4.39,4.77,t,.13),()=>starburst(16,-5,18))
      }))
    }
   })
 }
}

// One woodblock for the fish in the pouch and in the airborne arc.
function crestFish(){
    let dam='#132c48',fin='#bd5933',gill='#738543',wh='#fff3c8'
    at(14,0,.35*S(t*21),1,()=>{
      path('M-3 -6 Q11 -19 29 -18 Q21 -4 24 0 Q30 4 35 13 Q17 16 -6 4Z',gill,dam,1.82)
      for(let n=0;n<6;n++)line([0,0,22,-14+5*n],wh,.81)
    })
    path('M-17 -11 Q-4 -25 10 -22 L10 -8 M-13 8 L2 22 L11 8Z',fin,dam,1.41)
    path('M-48 0 C-39 -16 -13 -23 3 -12 Q11 -5 20 -3 L20 3 C-11 19 -32 23 -48 0Z',grad(0,-16,0,17,'#264863','#719364','#9db898',wh,wh),dam,2.11)
    path('M-47 0 L-39 2 M-27 -13 Q-16 0 -27 12',null,dam,1.43)
    dot(-35,-3,5.15,wh,dam,1.31);dot(-34,-3,3.16,dam);dot(-35,-4,1.24,white)
    for(let n=0;n<12;n++)at(-16+n%4*6,F(n/4)*5-7,0,1,()=>path('M0 -2 q5 2 0 4',null,dam,.94))
    path('M-21 2 Q-2 -4 0 12 Q-14 11 -21 2Z',fin,dam,1.28)
}
