// Staged reactions / visual punch lines for the last seven historical panels.
function lateAction(x,y,s,cx,cy,cs,pan,front){
 if(i<20||i>26||t<.12||t>8.68)return
 const tipX=rideRef.mouth.x, tipY=rideRef.mouth.y, K='#1c1422', pale='#fff5d7'
 const mist=(X,Y,sz,c,n=3,sp=.95)=>{
   for(let j=0;j<n;j++){
    const u=mod(t*sp+j*.313,1),z=X+(j-n*.5)*20*sz,dy=Y-u*70*sz
    alpha(.74*S(u*P),()=>at(z,dy,0,sz,()=>{
      let pts=[]
      for(let r=0;r<25;r++)pts.push(8*S(6*t+j*1.7+r*.38)+.018*r*r,-r*2.65)
      line(pts,c,1.8);line(pts.slice(6,30),c,3.7)
    }))
   }
 }
 const band=(a,b,r=.35)=>pulse(a,b,t,r)
 if(i===20){
  if(!front){
   // Wood splinters kicked up by the square wheels, separate for each contact.
   for(let l of [-1,1])alpha(band(1.8,7.9,.75),()=>{
    for(let j=0;j<14;j++){
     let q=mod(t*1.84+j*.144+l*.33,1),bx=x+l*114*s-q*(90+44*C(j*5)),by=563-27*S(P*q)*A(S(j*57))
     alpha(1-q,()=>at(bx,by,7*q+j,1,()=>poly([-5,0,0,-3,8,1,1,3],j%2?'#edca7b':'#401b0f')))
    }
   })
   return
  }
  // An angular, folded fragment torn from the paper on the wall.
  let entry=e(2.1,3.48,t),exit=e(5.82,7.06,t)
  alpha(band(2.08,7.17,.33),()=>at(644+847*(1-entry)-953*exit,121+135*(1-entry)+69*exit+4*S(t*4),-.089+(1-entry)*1.33-exit*1.06,.85+.15*entry,()=>{
   const K='#30211b',corners=[-185,-79,-127,-76,-113,-80,-91,-79,-89,-76,-23,-81,6,-77,16,-79,146,-75,179,-79,177,-39,185,16,171,39,175,51,161,68,106,77,6,70,-39,80,-103,70,-122,78,-178,65,-176,58,-181,48,-174,29]
   at(7,10,0,1,()=>poly(corners,'#0a061a65'))
   poly(corners,grad(-173,-43,165,-14,'#a38a65','#ead8ae','#d8c39c','#fff1c3','#bc9968'),K,1)
   line([-166,-65,163,-65],K,2);line([-166,-38,163,-38],K,1)
   txt('PARIS',-131,-51,14,K,'DejaVu Serif')
   txt('LE JOURNAL',0,-51,21,K,'DejaVu Serif')
   txt('1912',129,-51,16,K,'DejaVu Serif')
   txt('号外   车轮有了四个角！',0,-10,30,K,'Song','center',332)
   line([-166,13,157,13],K,3)
   for(let j=0;j<8;j++)for(let n=0;n<4;n++){let dx=-166+82*n;line([dx,21+5*j,dx+67+8*C(j*63+n),21+5*j],'#483924ca',1.95)}
   poly([35,-78,57,72,107,77],'#40291535');line([35,-78,56,72],'#fff4d677',1.5)
   // Newspaper corner springs off the column rules on the two plucks.
   const flutter=[3.8,4.87].reduce((v,h)=>{let u=Math.max(0,t-h);return v+S(31*u)*Math.exp(-5*u)},0)
   poly([123-17*flutter,74,173,40-22*flutter,139,45,108,53+13*flutter],'#38281e58')
   poly([123-12*flutter,74,173,40-22*flutter,139,45+6*flutter],'#ecdfa9',K,.65)
  }))
 }
 if(i===21&&front){
  // Silver-gelatin intertitle. Timing leaves the officer's faint unobstructed.
  const c='#fff5d8',dark='#130f15'
  alpha(band(2.05,4.63,.18),()=>at(620+.8*C(F(t*14)*7),116+.7*S(73*t),0,1,()=>{
   rect(-257,-84,514,168,dark,c,1)
   for(let n of [0,6])rect(-247+n,-75+n,494-2*n,150-2*n,null,c,n?.75:2.1,14)
   for(let a of [-1,1])for(let b of [-1,1])at(a*216,b*46,0,a,()=>{
    path('M17 14 Q-24 18 -42 10 Q-18 14 -10 3 Q2 -16 2 -29 Q7 -10 -2 3 Q-8 13 -15 13 Q-2 12 6 0 Q13 -9 5 -14 Q-3 -17 -3 -8 Q-2 -2 2 -6',null,c,1.55)
    dot(11,8,3.5,c)
   },b)
   for(let d of [-1,1]){line([63*d,-44,139*d,-44],c,1.2);star(d*149,-44,6,c,4)}
   txt('第 二 十 二 幕',0,-44,14,c);txt('“ 鱼，已经开始有味道了。”',0,1,32,c,'Song','center',417)
   txt('—  THE FISH IS RIPE.  —',0,41,17,c,'DejaVu Serif')
  }))
  alpha(band(4.15,5.34,.23),()=>{for(let j=0;j<4;j++){
   let q=mod(t*1.2+j*.23,1)
   alpha(S(P*q),()=>at(mix(tipX,cx-19*cs,q),mix(tipY,cy-294*cs,q)-29*S(q*P)+7*S(j*3),-.5,1,()=>{
    path('M-16 -6 Q-3 -21 5 -3 T24 4',null,dark,5);path('M-16 -6 Q-3 -21 5 -3 T24 4',null,c,2)
   }))
  }})
  // The officer drops the nickel whistle. Its cord catches once at the cuff.
  if(t>4.23&&t<7.9){
   const step=F(t*16)/16,d=e(4.24,5.13,step),a=cl((step-5.01)/.68),b=cl((step-5.69)/.38),h=cl((step-6.07)/.23)
   const X=cx+cs*(-58-46*d-46*a-20*b-10*h)
   const Y=cy+cs*(-307+99*d+200*a*a-4*57*b*(1-b)-4*18*h*(1-h))
   alpha(band(4.23,7.9,.17),()=>{
    if(a<.35)path('M'+X+' '+Y+' Q'+(X+23)+' '+(Y+58*(1-a))+' '+(cx-18*cs)+' '+(cy-235*cs),null,c,1.65)
    o(X+1,cy+1,9+8*a,3,'#100f10bf')
    at(X,Y,.25+2*d+6*a+3.5*b+1.2*h,cs,()=>{
     rect(-3,-4,22,8,c,dark,2,2)
     dot(-4,0,9,grad(-4,-8,-4,8,c,'#857d74',c),dark,2)
     dot(-5,0,3,dark);line([4,-3,8,-3],dark,3)
    })
   })
  }
  alpha(band(5.9,7.67,.25),()=>{let X=cx+239*cs,Y=cy-105*cs
   o(X,Y,48,11,null,c,2)
   for(let j=0;j<4;j++){let q=t*4+j*P/2;star(X+49*C(q),Y+11*S(q),8+3*S(q),c,5,q,dark,1)}
  })
 }
 if(i===22&&front){
  const ink='#221c1a'
  alpha(band(2.35,7.79,.4),()=>{
   // A procession of ants climbs from the road up the fork and along the bill.
   let trail=[[x+374,566],[x+172*s,561],[x+137*s,y-85*s],[x+108*s,y-158*s],[x+94*s,y-208*s],[rideRef.pouch.x,rideRef.pouch.y+1],Object.values(rideRef.throat(120,58)),Object.values(rideRef.throat(187,23)),[tipX-6,tipY-6]]
   for(let j=0;j<19;j++){
    let u=(t-2.33)*2.55-.51*j
    if(u<0||u>=8||j>9)continue
    let q=F(u),[a,b]=trail[q],[d,f]=trail[q+1],w=u-q,X=mix(a,d,w),Y=mix(b,f,w)+2*S(j*7+t*8)
    at(X,Y,Math.atan2(f-b,d-a),.91+.12*S(j*3),()=>{
     if(q<1)o(5,5,12,2,'#2b10267e')
     for(let m=-1;m<=1;m++)for(let l of [-1,1]){
      const foot=2*S(34*t+l*2+m*3)
      line([m*3,0,m*6+foot,l*5,m*9+foot,l*8],ink,1.45)
      if(m==0)line([8,0,13,l*2,15,l*5],ink,1.25)
     }
     o(-6,0,5.8,4.1,ink,'#fdd48db0',.86);dot(1,0,3.4,ink);dot(7,0,3.3,ink,'#fdd48d98',.78);o(-8,-2,2,.8,'#e8b06d')
    })
   }
  })
  // A dislodged ant sets off with a tiny melting dial on its back.
  const walk=e(6.33,7.98,t)
  if(walk)alpha(band(6.33,7.98,.18),()=>at(tipX+41+157*walk,550+1.7*S(64*t),0,1,()=>{
    for(let j=-1;j<=1;j++){
     let f=4*C(t*29+j*2)
     line([j*6,1,j*7-3,-3,j*9+f,9],ink,1.8)
    }
    o(-8,0,8,5,ink);dot(2,0,4,ink);dot(9,-1,4,ink)
    at(-2,-14,.3*S(t*15),1,()=>{
     path('M-16 -1 Q-19 -11 -4 -13 C9 -17 25 -2 14 1 Q5 0 3 9 Q-1 20 -4 5 Q-6 0 -16 -1Z','#ffc85c',ink,1.65)
     o(-1,-5,11,6,'#fff4cc',ink,1)
     line([-6,-9,-2,-4,6,-5],ink,1.4)
    })
  }))
  alpha(band(4.2,7.33,.42),()=>at(617,110,-.032,1,()=>{
   const s=e(5.15,6.98,t)
   let lines=['超','时',' ','5',',','9','0','6',' ','年'],xx=[-125,-92,-72,-42,-25,-9,15,39,65,90]
   for(let j=0;j<10;j++)if(lines[j]!=' '){
    let q=s*(.6+.4*S(7*j))
    at(xx[j],14*q,-.03+.09*q,1,()=>{
      txt(lines[j],2,2,34,'#293a48');txt(lines[j],0,0,34,'#fff2c0')
    },1+1.4*q)
   }
  }))
 }
 if(i===23&&front){
  alpha(band(1.9,7.9,.45),()=>mist(tipX-25,tipY-14,.96,'#302f2aa6'))
  alpha(band(4.15,6.2,.33),()=>{let q=e(4.15,6.04,t)
   for(let j=0;j<25;j++){let a=j*2.399,r=15+26*(1+C(j*15))+117*q,X=cx-101+1.33*r*C(a),Y=cy-226+.73*r*S(a)
    o(X,Y,(1-q)*(2+2*A(S(j*4))),(1-q)*(1.1+5*A(C(j*5))),'#1c2728a6',null,0,a+1.57)}
  })
  alpha(band(4.13,7.98,.33),()=>{
   const x=321
   ;[...'虾亦嫌其臭'].forEach((z,j)=>alpha(e(4.09+j*.23,4.39+j*.23,t),()=>at(x+2*S(j*5.5),100+j*46,.066*S(j*7),1,()=>txt(z,0,0,41+j%2*2,'#31271d'))))
   alpha(e(5.41,5.67,t),()=>at(x-41,281,-.063,1,()=>{
    rect(-19,-19,38,38,'#a82414');rect(-16.7,-16.7,33.4,33.4,null,'#f5d497',1)
    ;[...'鹈鹕老人'].forEach((z,j)=>txt(z,7.5-15*F(j/2),j%2?7.6:-7.6,14,'#fae1bc'))
   }))
  })
 }
 if(i===24&&front){
  const c='#180f27',ivory='#fff9dc',red='#ea162a',lemon='#ffea2b'
  // Keep each tail pointed at the character speaking, independent of camera motion.
  const say=(q,X,Y,tipU,tipV,l1,l2,answer)=>{
   if(q<=0)return
   alpha(q,()=>at(X,Y,0,.84+.16*q,()=>{
    const col=answer?lemon:ivory
    let dx=Math.max(-110,Math.min(110,tipU-X)),p=[dx-34,53,tipU-X,Math.min(125,tipV-Y),dx+7,45]
    o(7,8,181,77,c);poly(p,col,c,5);o(0,0,181,77,col,c,5);poly(p,col)
    txt(l1,0,-24,29,c,'Hei')
    txt(l2,2,21,43,c,'Hei');txt(l2,0,18,43,red,'Hei')
   }))
  }
  // The reply strikes the vertical gutter. Each knock pops a halftone wedge.
  for(let n=0;n<3;n++){
   const a=cl((t-5.38-n*.76)/.33)
   if(a>0&&a<1)at(cx-155*cs,tipY+6,.11*(n-1),S(P*a),()=>{
    poly([0,0,-21,-67,-9,-49,16,-86,9,-27,44,-41,17,1,49,25,12,20,6,64,-7,37,-31,51,-17,13,-41,-2],lemon,c,5)
    poly([-6,-10,9,-41,6,-5,28,9,3,8,-8,29],red,c,2)
    for(let j=0;j<5;j++)dot(-10+5*j,-4+3*j,2.2,c)
   })
  }
  say(band(2.52,4.82,.19),Math.min(cx-128,774),137,cx-46*cs,cy-284*cs,'你的鱼……','好臭！',false)
  say(band(4.77,7.46,.18),x+58,131,tipX-60,tipY+3,'这是六千年的','味道！',true)
  alpha(band(2.53,4.7,.25),()=>{for(let m=0;m<3;m++){
   let X=tipX+10,Y=tipY-13+m*8,dx=cx-51*cs-X,dy=cy-234*cs-Y
   let d='M'+X+' '+Y+' q'+dx*.47+' '+(-73+16*m+7*C(t*6+m))+' '+dx+' '+dy
   path(d,null,c,6);path(d,null,'#b2de37',2.8)
  }})
 }
 if(i===25){
  if(!front){
   // Boot sole tread next to a much longer tyre track.
   const z=e(2.45,6.42,t)
   alpha(band(2.45,7.96,.42),()=>{
    for(let j=0;j<11;j++){
     let X=137+j*63-19*t,Y=592+14*(j%2)
     if(X>cx-83||X>150+z*777)continue
     at(X,Y,.13*S(j*4),1,()=>{
      o(0,0,20,7,'#171717',white+'82',1.4)
      for(let n=-3;n<=3;n++)line([n*4,-5,n*4,5],'#bcc1c4',1.2)
     })
    }
    for(let j=0;j<80;j++){let X=x+89*s-10*j-mod(87*t,10)
     if(X<120)break
     line([X+6,572,X,575,X+6,578],'#17161d',3);line([X+7,574,X+2,577,X+7,580],'#efefdf',1.6)
    }
   })
   return
  }
  let q=band(1.43,4.9,.29)
  alpha(q,()=>{
   at(658,106,0,1,()=>{
    rect(-222,-48,444,96,'#08090ccf','#f7f4ed',1.6,3)
    poly([-201,18,-178,-27,-154,18,-178,8],white)
    txt('已为您规划最优路线',30,-15,24,white,'Hei')
    txt('途 经 月 球',30,18,29,white,'Hei')
   })
  })
  alpha(band(5.18,7.8,.28),()=>{txt('一小步……一小圈。',687,106,31,'#16161b');txt('一小步……一小圈。',685,104,31,white)})
 }
 if(i===26&&front){
  const night='#100e30',mint='#6effcb',banana='#ffdd53',hot='#f34449',ivory='#fff4cf'
  const release=e(3.93,4.22,t),U=tipX+10+207*(1-e(1.79,4.09,t)),V=mix(211+8*S(t*6),rideRef.tip.y-21,e(3.41,3.96,t))+35*release
  const px=(x,y,w,h,c)=>rect(4*F(x/4),4*F(y/4),w*4,h*4,c)
  alpha(band(1.69,4.22,.24),()=>at(U,V-release*53,0,1,()=>{
   for(let j=0;j<6;j++){const a=t*2+j*T/6;px(59*C(a),52*S(a),2,2,banana)}
   px(-29,-27,15,17,night);px(-24,-22,13,14,'#057e91');px(-20,-18,11,12,mint)
   px(-19,-40,10,4,night);px(-15,-36,7,3,banana)
   px(-7,-54,8,4,night);px(-3,-50,6,2,hot);px(-8,-43,4,2,night)
   px(-16,4,9,2,ivory);px(-3,-11,2,9,ivory)
   px(30,-51,3,1,ivory);px(38,-59,2,1,ivory);px(38,-43,2,1,ivory)
  }))
  alpha(band(4.0,5.27,.18),()=>{
   for(let j=0;j<24;j++){let z=e(3.99,5.35,t),a=j*2.399,X=tipX+z*(59+85*A(S(j)))*C(a),Y=215+z*117*S(a)+44*z*z
    px(X,Y,2,2,[banana,mint,ivory][j%3]);if(j%3==0){px(X-4,Y+2,4,1,ivory);px(X+2,Y-4,1,4,ivory)}
   }
  })
  const win=(X,Y,W,H)=>{
   rect(X-6,Y-6,W+12,H+12,night);rect(X-2,Y-2,W+4,H+4,ivory);rect(X+2,Y+2,W-4,H-4,'#18345e');rect(X+6,Y+6,W-12,4,'#55739a')
  }
  // The courier gets a life icon in return. Its origin follows the sprite.
  const rescue=cl((t-5.16)/1.16)
  if(rescue>0)alpha(band(5.16,7.49,.26),()=>{
   let u=e(0,1,rescue),X=mix(cx,rideRef.eye.x-3,u),Y=mix(cy-259*cs,rideRef.eye.y-91,u)-62*S(P*u)
   const beat=1+F(.45+A(S(t*8))*.84)
   const rows=[' 11 11 ','1223221','1222221','1222221',' 12221 ','  121  ','   1   ']
   rows.forEach((row,j)=>[...row].forEach((n,l)=>{
    if(n!==' ')px(X+(l-3)*beat*4,Y+(j-3)*beat*4,beat,beat,n==='1'?night:n==='2'?hot:ivory)
   }))
  })
  alpha(band(4.38,6.36,.19),()=>{
   win(425,57,435,109);txt('获得：空气清新剂',642,97,28,ivory,'Hei')
   txt('鱼的新鲜度  + 0.5%',642,134,25,mint,'Hei')
  })
  alpha(band(6.42,8.05,.23),()=>{let X=638,Y=108+4*S(t*9)
   win(X-238,Y-39,476,78)
   txt('STAGE 1987 CLEAR!',X+3,Y+6,38,hot,'DejaVu Sans Mono')
   txt('STAGE 1987 CLEAR!',X,Y+2,38,banana,'DejaVu Sans Mono')
  })
 }
}
