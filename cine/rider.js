// The shared contact points are the hips, ankles, pedals, wing joint and bill.
// Each painter supplies completely separate bird and machine geometry.
// A fish lying in the pouch. Local coordinates start at the lower mandible's
// own hinge. The lip and the hook are painted in front of the fish.
function tailFin(r,dark,light,edge){
 const open=cl(r.opening)
 const life=i<16?.11:i<24?.068:.025
 const beat=life*S(7.4*r.phase)+.037*S(12.5*r.phase)
 // Keep the load inside while catching a second fish for the fisherman.
 const tuck=i===9?pulse(3.13,4.94,t,.39):0
 const x=214-41*open-59*tuck,y=12.5-14*open-4.1*S(P*open)+12*tuck
 function engrave(d,c,w,body){
  path(d,c)
  g.save()
  g.clip(new Path2D(d))
  ;(i<16?rayCarvingA:rayCarvingB)(i,dark,light,edge,body)
  g.restore()
  path(d,null,edge,w)
 }
 const flat=[0,1,2,3,6,7,9,11,12,15,20,23,24,26,27].includes(i)
 g.save()
 // The inside edge of the upper bill bounds the whole fin, including its rays.
 const limit=u=>8.7-(u-9)*Math.tan(.097*open)
 poly([55,limit(55),222,limit(222),271,-12,271,90,55,90])
 g.clip()
 if(i===2){
  poly([65,-30,272,-30,272,71,227,71,224,19+34*open,65,9+10*open]);g.clip()
  at(202-40*open,14+12*open,0,.95,nileTilapia)
  g.restore();return
 }
 if(i===28){
  poly([65,-30,272,-30,272,71,227,71,224,19+34*open,65,9+10*open]);g.clip()
  at(201-43*open,14+10*open,0,.95,orderBones)
  g.restore();return
 }
 if(i===16){
  poly([75,-30,272,-30,272,73,227,73,224,19+34*open,75,11+10*open]);g.clip()
  at(202-40*open,16+10*open,0,.93,()=>crestFish())
  g.restore();return
 }
 at(10,3,.161*open,1,()=>at(x,y,0,1,()=>{
  // Narrow peduncle, supported by the rim of the pouch, never suspended from the hook.
  {
   const style=flat?dark:grad(-14,-10,-12,11,edge,dark,light,dark)
   engrave('M-78 10 Q-54 -13 -25 -8 Q-12 -4 2 -3 L2 3 Q-19 6 -31 14 L-69 18Z',style,1.76,true)
  }
  const wag=beat+.098-.158*open
  at(0,0,wag,1,()=>{
   if(i===26){
    poly([-4,-4,8,-4,8,-10,22,-10,22,-16,34,-16,34,-5,26,-5,26,5,34,5,34,16,21,16,21,10,9,10,9,5,-4,5],dark,edge,4)
    rect(11,-4,9,8,light)
   }else{
    const c=flat?dark:grad(10,-18,8,18,light,dark,edge,dark,light)
    engrave('M-4 -3 C7 -4 16 -17 36 -18 Q34 -8 21 0 Q33 4 38 16 C17 19 9 4 -4 3Z',c,2.1,false)
   }
  },.72+.28*open)
 }))
 g.restore()
}
function cycleBounce(a){
 if(i!==20)return 0
 return (1-e(7.70,8.25,t))*e(1.35,1.90,t)*(57.5-48*(A(S(2*a))+A(C(2*a))))
}
function eraPainter(){
 return [typeof paint0=='function'&&paint0,typeof paint1=='function'&&paint1,typeof paint2=='function'&&paint2,typeof paint3=='function'&&paint3,typeof paint4=='function'&&paint4,typeof paint5=='function'&&paint5][F(i/5)]
}
const pedalSets=[
'672312 8f331a d6833d','121b2c e9d5af ffeabd','391f1b b74727 f1ac4e','170f13 271413 d2783b','41212c c96639 fcdb93',
'442220 bc4034 f0bf71','382e27 9b492c f4da99','47341f e5c793 fceed2','243634 ab7a40 f6db91','1d2925 6e7163 d4caa4',
'462527 b34d29 f6cf65','0b285c 2861a7 f3f5ff','4b301a a46a31 f2d993','252040 e26346 f5bc4b','361b16 b24d1e ffea96',
'58170e 952517 fccd37','13253b bd5a36 fce59a','323645 c36125 f9de78','0d1841 e9a01a fff284','4e2721 ac562c efd493',
'221b17 b58145 e2c298','131419 777777 f6f5f2','392337 d98124 ffde8f','1c201d 696961 c2bb9f','10121a ee251e ffec29',
'1a1920 85888c eceefb','1b1232 fa5a3b fffe9d','3b244d f18228 ffeb91','392026 d8742e fce298','131637 487197 75f7ff'].map(v=>v.split(' ').map(c=>'#'+c))
function legs(r,far){
 const [k,c,l]=pedalSets[i],a=r.a+(far?P:0),x=36*C(a),y=-79+36*S(a)
 const u=x-11,v=y-14,X=-47,Y=-195+r.bob,dx=u-X,dy=v-Y,d=Math.hypot(dx,dy),b=Q(Math.max(1,82*82-d*d/4))/d
 const m=(u+X)/2+dy*b,n=(v+Y)/2-dx*b
 const heavy=[20,24,25,26,27,29].includes(i),mon=[0,3,7,9,12,23].includes(i),back=far?k:c
 const w=heavy?17:mon?9:13
 let ink=i===3||i===0?k:back
 function limb(A,B,U,V,width){
  const a=Math.atan2(V-B,U-A),L=Math.hypot(U-A,V-B)
  at(A,B,a,1,()=>{
   if(i==20||i===26){poly([0,-width*.6,L+3,-width*.33,L,width*.33,0,width*.57],back,k,2.2);return}
   line([0,0,L,0],k,width+2)
   line([0,0,L,0],ink,width-1)
   if(!far&&i!==0)line([0,-width*.23,L,-width*.23],l,width*.16)
   if(i==6||i==12||i==25||i==29||i==15)for(let j=0;j<7;j++)line([j*L/8+3,-width*.46,j*L/8-1,width*.46],i==6||i==15?l:k,1.4)
  })
 }
 line([0,-79,x,y],k,7);line([0,-79,x,y],far?c:l,2.5)
 dot(0,-79,6.5,k);dot(0,-79,3.25,l)
 rect(x-14,y-3.6,28,7.2,k,null,1,2);line([x-11,y,x+9,y],l,1.75)
 limb(X,Y,m,n,w*1.24);limb(m,n,u,v,w*.8)
 dot(m,n,w*.57,far?k:c,k,1.5);if(!far)dot(m-1.7,n-1.6,w*.24,l)
 at(x,y-3.4,.109*S(a+.4),1,()=>{
  if([25,29,26].includes(i))path('M-21 0V-20L-4 -19 L1 -12 L20 -10 L24 -3L23 0Z',far?k:l,k,2.4)
  else path('M-17 -13 Q-23 -8 -18 0 Q-1 3 26 -1 Q32 -4 15 -6 L22 -10 Q14 -12 3 -10 Q13 -16 7 -16 L-9 -13Z',far?k:ink,k,mon?1.34:1.9)
  if(!far)line([-14,-10,1,-6,16,-5],l,1.5)
 })
}
function chassis(r){
 legs(r,true)
 const painter=eraPainter()
 if(painter){g.save();painter({...r,a:r.roll??r.a},'cycle');g.restore()}
 legs(r,false)
}
function novelBird(a,act,phase){
 if(i===29)return suitUp(rideRef)
 const r=rideRef
 chassis(r)
 const painter=eraPainter()
 if(!painter)throw Error('No era painter for '+i)
 g.save();painter(r,'bird');g.restore()
}

// Work in the clipped outline of the caudal peduncle or the fan.
// The carving is registered to the fish so no mark swims across its skin.
function rayCarvingA(i,dark,light,edge,body){
 const ink=(d,c=light,w=1.5)=>path(d,null,c,w)
 const glint=body?'M-55 -4 Q-36 -11 -9 -2':'M4 -2 Q15 -5 32 -15 M6 2 Q17 5 33 13'
 const rays='M0 0 Q15 -1 29 -10 M0 0 Q9 1 31 11'
 switch(i){
 case 0: // Ochre cross marks repeat the marks on the cave fish.
  ink(body?'M-58 5 L-48 -7 L-39 6 L-33 -6 L-26 5 L-18 -4 L-11 3 L-4 -1':'M2 0 L30 -12 L19 -2 L32 13 L2 0',light,2.1)
  dot(body?-44:12,0,1.4,light)
  break
 case 1: // Irregular pieces of pale shell with lapis mortar.
  if(body)for(let j=0;j<5;j++){
   const x=-58+j*11
   poly([x,-6,x+8,-7,x+11,1,x+5,7,x-2,5],j%2?'#dccba6':light,edge,1.7)
   line([x+1,-4,x+3,2],'#fffcdf',1.5)
  }else{
   poly([0,-1,13,-6,19,0,10,5],light,edge,1.4)
   for(const a of [-1,1]){
    poly([15,6*a,36,18*a,25,4*a,21,3*a],light,edge,1.7)
    line([23,8*a,31,14*a],'#fff8db',1.7)
   }
  }
  break
 case 3: // Clay showing through incised black slip.
  ink(body?'M-60 1 Q-44 -12 -6 0 M-54 7 L-46 -3 L-38 7 L-29 -3 L-21 5 L-12 -1':rays,'#e9a164',1.65)
  ink(body?'M-10 -5 L-13 4 M-6 -4 L-9 5':'M11 -7 Q19 0 11 7',light,1.4)
  break
 case 4: // Fresco, pale broken edge.
  ink(glint,light,2.6)
  ink(body?'M-50 1 L-30 -2 M-26 -1 L-7 0':rays,'#eaa278',1.36)
  for(let j=0;j<7;j++)dot(body?-53+j*6:14+j*3,body?3*C(j*4):(-1)**j*(3+j*1.4),j%2?.86:1.25,j%3?light:edge)
  break
 case 5:case 8: // Gilded cloud curls and azurite washes.
  ink(glint,'#ffe393',1.85)
  ink(body?'M-53 3 C-51 -8 -33 -8 -36 0 Q-39 5 -43 1 Q-46 -4 -40 -2 M-33 0 Q-22 -7 -9 1':rays,i===5?'#f7b146':'#76dbc3',2)
  dot(body?-21:13,0,2.1,light)
  break
 case 6: // Stem stitches across a wool fill.
  if(body){
   for(let j=0;j<10;j++)line([-59+j*5,-8,-53+j*5,6],j%2?light:'#cd9046',1.65)
   ink('M-61 1 Q-47 -5 -27 0 L-3 0',edge,1.9)
  }else for(const a of [-1,1]){
   for(let j=0;j<5;j++)line([9+5*j,a*(3+j*3),17+j*4,a*(1+j*2.1)],light,1.95)
   line([4,0,34,15*a],'#cf8c47',1.5)
  }
  break
 case 7: // Fine unbroken contour and reserved paper.
  if(body){
   path('M-64 0 Q-41 -12 -5 0 Q-40 13 -64 0',light)
   for(let j=0;j<6;j++)ink('M'+(-53+j*7)+' -6 q9 3 0 10',edge,1.12)
  }else{
   ink(glint,light,2.6)
   ink(rays,light,1.18)
  }
  break
 case 9: // Two tapered dry brush strokes.
  path(body?'M-60 1 Q-40 -10 -10 0 Q-35 -5 -60 1':'M1 -1 Q19 -9 33 -14 Q18 -4 1 -1 M2 0 Q18 4 34 14 Q15 7 2 0',light)
  ink(body?'M-40 0 L-18 1 M-14 1 L-4 0':rays,light,1.05)
  break
 case 10:case 13: // Gold leaf over blue, or a vermilion and gold rosette.
  ink(glint,'#ffdd6d',1.96)
  for(let j=0;j<(body?4:1);j++){
   const x=body?-50+12*j:13
   poly([x-6,0,x,-5,x+6,0,x,5],i===10?'#dfb654':'#df532b','#fff0a4',1.32)
   dot(x,0,1.7,i===10?dark:light)
  }
  if(!body)for(let a of [-1,1])dot(24,8*a,2.3,light)
  break
 case 11: // White reserves and cobalt curls beneath the glaze.
  ink(body?'M-63 3 Q-36 -13 -6 1 M-53 0 Q-45 10 -37 -1 Q-30 7 -23 0 Q-17 6 -10 0':'M1 0 Q13 -2 22 -10 C33 -19 33 -9 26 -8 Q22 -8 26 -12 M1 1 Q13 1 23 10 C33 17 33 8 26 7 Q22 7 26 11','#f1fcff',1.95)
  ink(glint,'#84b6df',1.04)
  break
 case 12: // Sepia hatching.
  ink(body?'M-56 4 Q-39 -12 0 2':rays,light,1.9)
  for(let j=0;j<8;j++){
   const x=body?-56+6*j:10+3*j
   line([x,-13,x+6,13],light,1.03)
  }
  break
 case 14: // Window reflection on an oiled, iridescent back.
  ink(glint,'#f8d997',2.15)
  ink(body?'M-41 -2 Q-34 -4 -15 0':rays,'#709f9b',2.3)
  for(let j=0;j<5;j++)dot(body?-50+j*6:12+4*j,body?-4+2*C(j):4-j*4,j===2?2:1.2,'#fffbe1')
  break
 case 15: // Backlit cutwork in dyed hide.
  if(body)for(let j=0;j<5;j++){
   const x=-54+j*10
   poly([x-4,-6,x+4,-6,x+1,5,x-3,1],'#ffcd67',edge,1.3)
  }else for(const a of [-1,1]){
   path('M7 0 Q15 '+7*a+' 32 '+14*a+' Q22 '+3*a+' 7 0','#ffdc72')
   dot(20,7*a,1.65,'#b4311e')
  }
  dot(body?-7:5,0,2.6,'#ffd96d',edge,1.14)
  break
 }
}

// Each mark stays in the coordinates of the fish as the bill opens and shuts.
function rayCarvingB(i,dark,light,edge,body){
 const ink=(d,c,w)=>path(d,null,c,w)
 if(i===17){
  // Broken complementary dabs, interrupted by the ground colour.
  const c=['#fffbc9','#e7ac4a',light,'#957e9d',edge]
  for(let n=0;n<9;n++){
   const u=n%3,v=F(n/3)
   const x=body?-44+u*12+v*2:12+u*9+v
   const y=body?-5+v*4.5+S(n*3.7):3+u*3+(v-1)*3.6
   o(x,y,2.85,1.87,c[(n*2+v)%5],null,0,.6*S(n*11))
   if(!body)o(x-1,-y,2.54,1.67,c[(n+1)%5],null,0,-.58)
  }
 }else if(i===18){
  const flow=body?'M-57 2 Q-30 -13 -7 -1 M-44 4 Q-27 -5 -13 3':'M4 -1 Q24 -7 33 -16 M6 2 Q20 13 35 11'
  ink(flow,edge,5.8);ink(flow,'#faca34',3.5)
  ink(body?'M-40 -4 Q-29 -7 -18 -4 M-32 2 L-23 1':'M16 -6 L26 -11 M19 10 L30 12',light,1.6)
 }else if(i===19){
  const vine=body?'M-57 1 Q-36 -13 -24 -2 C-19 5 -32 7 -30 0 Q-29 -3 -26 0 M-21 -3 Q-12 3 -1 0':'M0 0 C17 1 19 -17 32 -13 C31 -6 21 -6 25 -11 M8 1 C18 2 25 14 34 12 C28 6 18 8 22 11'
  ink(vine,edge,4.7);ink(vine,'#edb969',2.4)
  dot(body?-38:15,body?-4:-2,2.3,light,edge,.9)
 }else if(i===20){
  poly(body?[-59,7,-32,-9,-11,6,-31,0]:[5,0,35,-20,22,-2,38,17],light)
  poly(body?[-26,-7,-7,-1,-13,5]:[4,1,16,-4,29,14],'#bb772e')
  for(let n=0;n<4;n++){
   const x=(body?-44:20)+n*3.2
   line([x,-10,x+5,8],edge,1.28)
  }
 }else if(i===21){
  const gleam=body?'M-56 -1 Q-34 -9 -9 -1 M-46 5 Q-21 0 -9 2':'M6 -1 Q25 -5 33 -15 M9 2 Q23 13 33 13'
  ink(gleam,edge,4.5);ink(gleam,'#f7f4e8',2.15)
  dot(body?-37:26,body?-2:-9,1.66,'#f7f4e8')
 }else if(i===22){
  const drip=body?'M-53 -5 C-26 -12 -39 12 -29 6 Q-23 2 -25 -6 Q-19 1 -4 0':'M1 -1 Q13 0 27 -12 C22 -3 13 2 25 6 Q36 11 34 15'
  ink(drip,edge,5);ink(drip,'#f7bd57',2.9)
  dot(body?-30:27,6,1.64,'#fff8d0')
 }else if(i===23){
  path(body?'M-63 3 Q-40 -12 -11 -2 Q-37 -5 -63 3Z':'M3 0 Q20 -8 37 -19 Q28 -8 3 0Z M9 4 Q34 9 36 17Z',light)
  ink(body?'M-49 1 L-36 -2 M-31 -1 L-24 1':'M15 -2 L26 -6 M13 6 L21 10','#fbf6e4',1.3)
 }else if(i===24){
  // Halftone dots set in staggered rows of solid blue.
  for(let j=0;j<4;j++){
   const x=(body?-44:13)+j*6
   const y=body?-4:3+j*2.4
   dot(x,y,2,light);dot(x+2.8,body?1:-y,2,light)
  }
  ink(body?'M-60 2 L-46 -8':'M10 -1 L32 -16',edge,2.75)
 }else if(i===25){
  for(let n=-4;n<5;n++)line([body?-56:5,n*3,body?-6:36,n*3],(n%2)?'#f9fbff9b':'#0b111a99',1.3)
  ink(body?'M-44 4 L-26 -8 M-23 3 L-17 -4':'M9 0 L30 -13 M13 3 L31 12',light,1.9)
 }else if(i===26){
  for(let j=0;j<3;j++){
   rect((body?-46:13)+j*6,(body?-5:-6)-j*(body?0:4),6,4,light)
   rect((body?-40:13)+j*6,(body?1:3)+j*(body?0:3),6,4,edge)
  }
 }else if(i===27){
  ink(body?'M-52 2 Q-29 -10 -9 -1':'M10 0 L29 -11 M10 0 L29 10',light,3.2)
  dot(body?-28:11,body?-4:0,2.75,'#ffca25',edge,1.4)
 }
}

// The tilapia is a single painted object. The scales and the handled
// feather use the same pivot as the coins on the pans.
function nileTilapia(){
 const k='#252123',blue='#20466e',teal='#318579',reed='#e0ad48',paper='#f8eaca',red='#b44829'
 at(23,1,.105*S(t*11),1,()=>{
  path('M-5 -6 Q10 -8 26 -19 L23 -2 L27 17 L-5 5Z',teal,k,2.4)
  path('M2 -3 L21 -14 L12 0 L22 11 L1 3Z',blue,reed,1.5)
  line([5,0,17,-7,14,0,19,7,5,0],paper,1.16)
 })
 path('M-26 -10 Q-17 -24 11 -20 L22 -8 L7 -8 M0 10 L19 20 L17 6Z',red,k,1.9)
 for(let z=0;z<6;z++)line([-15+5*z,-18,-19+5*z,-10],reed,1.6)
 path('M-50 1 Q-38 -19 -13 -17 Q4 -18 25 -4 L24 5 Q-1 18 -18 16 Q-38 15 -50 1Z',teal,k,2.2)
 path('M-46 2 Q-14 12 21 3 Q-12 26 -46 2Z',paper)
 path('M-47 -1 Q-27 -23 -4 -12 Q13 -9 20 -3 Q-9 -6 -23 -4Z',blue)
 for(let j=0;j<3;j++)for(let n=0;n<4;n++){
  const x=-18+8*n+3*(j%2),y=-8+5.2*j
  path('M'+x+' '+y+' q4 6 8 0',null,j?reed:paper,1.3)
 }
 path('M-29 -12 Q-19 -2 -27 11 M-47 2 L-40 3',null,k,2)
 path('M-18 1 Q-7 0 2 11 L-12 9Z',red,k,1.6)
 dot(-36,-3,4.7,reed,k,1.35);dot(-36,-3,2.7,k);dot(-37,-4,.92,paper)
}
function nileLoad(){
 const contact=e(2.74,3.09,t),lighten=e(4.405,4.815,t),retrieve=e(6.08,6.48,t)
 const rock=(start,freq)=>{let age=Math.max(t-start,0);return S(age*freq)*Math.exp(-age*5)}
 const rot=.108-.49*contact+.382*lighten+.15*retrieve-.14*rock(2.83,14)+.097*rock(4.46,14)+.095*rock(6.16,13)+.012*S(3*t)
 const sx=-143,sy=-209+2*S(t*3)
 const pan=z=>({x:sx+z*65*C(rot),y:sy+32+z*65*S(rot)})
 return {sx,sy,pan,rot}
}
function nilePose(p){
 const bow=pulse(1.48,3.045,t,.54),jerk=pulse(2.62,3.68,t,.43),watch=pulse(3.45,5.71,t,.57),get=pulse(5.55,7.05,t,.61)
 p.jaw=pulse(1.68,2.965,t,.29)+pulse(5.76,7.19,t,.32)
 p.dx=26*bow-27*jerk-14*watch+55*get
 p.dy=28*bow-6*jerk+7*watch+38*get
 p.rot=.34*bow-.175*jerk+.123*watch+.4*get-.085*pulse(6.97,7.48,t,.245)
 p.blink=pulse(2.845,3.056,t,.098)+pulse(4.575,4.771,t,.094)+pulse(6.87,7.09,t,.1)
 p.squash=-13*pulse(2.32,6.81,t,.39)
 p.gx=.45;p.gy=.7*watch
}
function unloadTilapia(r){
 const {x,y}=nileLoad().pan(-1)
 const pos=r.head(162,26),tip=r.head(286,23)
 const out=e(2,2.385,t)*e(6.875,6.48,t),on=e(2.315,2.793,t)*e(6.525,6.06,t)
 const xx=mix(mix(pos.x,tip.x,out),r.cx+x*r.cs,on)
 const yy=mix(mix(pos.y,tip.y,out),r.cy+(y+43)*r.cs,on)-S(P*on)*9
 const bob=cl((t-2.79)/.31)
 const twist=mix(r.tilt+r.turn,.025*S(6*t)+.15*S(T*bob),on)
 at(xx,yy-4*S(P*bob),twist,mix(.95*r.s,.79*r.cs,on),nileTilapia)
}
// Material samples stay registered to the drawing. Only pigment on the
// moving subject is touched. Watercolour, pointillism and film use whole-frame passes.
const grainCards=new Map()
function riderSurface(n,x,y,turn,s){
 if(![0,2,3,4,5,6,10,11,12,13,14,15,16,19,20,22,24,25].includes(n))return
 if(!grainCards.has(n)){
  const saved=seed,old=g,card=canvas(738,750)
  ctx(card,1.25);seed=50051+n*100
  if(n===6||n===13||n===14||n===22){
   let warp=n===6?4:n===13?2.6:3.3
   for(let j=0;j<600;j+=warp){
    line([j,0,j,600],n===6?'#47230836':'#25080019',.78)
    line([0,j,600,j],'#ffedbd26',1.03)
    if(n===6)for(let a=0;a<600;a+=8)line([a+mod(j,8),j,a+mod(j,8)+1,j-2.9],'#fff5d11f',1.28)
   }
  }else if(n===24||n===19){
   for(let v=0;v<600;v+=4.3)for(let u=0;u<600;u+=4.3)dot(u+v%8.6*.5,v,n===24?1.26:.8,n===24?'#24102d49':'#420f1f28')
  }else if(n===16||n===20||n===25){
   for(let l=0;l<600;l+=n===25?3.2:r(.9,4.4)){
    if(n===16)path('M-1 '+l+' q141 '+r(-4,8)+' 256 1 T610 '+l,null,l%3>1?'#1409091b':'#fff3de32',.73)
    else line([r(-200,150),l,r(451,790),l+.42],n===25?'#00031536':'#2c1a0e21',.91)
   }
  }else if(n===12){
   for(let j=0;j<950;j++){
    const a=r(0,600),b=r(0,600)
    for(let h=0;h<4;h++)line([a+h*3,b,a+h*3+12,b-17],'#4c2c1229',.71)
   }
  }else if([0,2,4,15].includes(n)){
   for(let h=0;h<43;h++){
    let a=r(0,590),b=r(0,590)
    for(let m=0;m<13;m++){
     const u=a+r(-3,6),v=b+r(-1,7)
     line([a,b,u,v],'#41241522',.76);line([a+1,b,u+1,v],'#ffe2bb25',.64);a=u;b=v
    }
   }
  }
  const grain=[0,2,4,15].includes(n)?1.6:.92
  for(let m=0;m<8700;m++){
   const a=r(0,590),b=r(0,600),len=r(.39,1.4)*grain
   rect(a,b,len*(n===3?3:1.18),len,m%3?'#fff0c12d':'#18082242')
  }
  if([5,10,11,13,14,15].includes(n)){
   rect(0,0,590,600,grad(298,84,484,490,'#fffcee02','#fffcec1e','#fff9d801','#6934180e','#26120e1b'))
  }
  card.data();grainCards.set(n,card);g=old;seed=saved
 }
 g.save()
 g.globalCompositeOperation='source-atop'
 at(x,y,turn,s,()=>g.drawImage(grainCards.get(n),-290,-544,590,600))
 g.restore()
}
