// Ground strips for the first ten paintings. World-space pattern, independent of time.
function roadA(n){
 const colors=[
 '914326 e4a460 cd793e 9f4829 733423 562419 fbd68f',
 '192051 a4add0 53658a 252349 141538 131530 fff0c9',
 'bb8555 fceab3 edc88d d7965b a96745 50312b fff8d2',
 '773420 e3874e c56139 984124 642c20 271614 ffd390',
 'a17652 f6d89d deb780 b69871 9a7454 372635 fff5cf',
 'ba7741 fff5b9 f5c474 cd734a 9d3b2a 823828 fff1bc',
 'ab8451 f0dcb1 e9cc96 d9b27b c38950 432e26 fff5ce',
 'd9c9a7 f4e9ce eee1bd e0cca6 e9dcb9 533f38 fff9ed',
 '9f985d f2d190 d9af6a ba8552 659579 133a42 ffedb1',
 'd9c6a1 efdfc3 e7d6b3 d1bb99 e5cea8 392e27 fff6d5'
 ][n].split(' ').map(x=>'#'+x)
 const [rim,lit,top,mid,base,ink,pale]=colors
 const v=(y,Y,...cs)=>grad(0,y,0,Y,...cs)
 let z=1069+n*299
 const R=(a=0,b=1)=>a+(b-a)*((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296)
 function wrap(x,y,size,fn){
  const seed=z
  if(x<size){at(x+768,y,0,1,fn);z=seed}
  if(x>768-size){at(x-768,y,0,1,fn);z=seed}
  at(x,y,0,1,fn)
 }
 const pen=(d,c,w=1)=>path(d,null,c,w)
 function sweep(y,b,c,w,f){
  let p=[]
  for(let x=-4;x<=772;x+=2)p.push(x,y+b*(S(x*T/192+f)+.39*C(x*T/96+2*f)+.21*S(x*T/48)))
  line(p,c,w)
 }
 rect(-2,-14,772,59,v(-12,42,rim,lit,top,mid,base))
 if(n===0){
  // Rough sandstone slivers, ochre, quartz inclusions and old fissures.
  for(let j=0;j<275;j++)wrap(R(0,768),R(-13,42),75,()=>{
   const d=R(9,65)
   poly([-d,2,-d*.4,-1,d*.88,-3,d,-2,d*.38,1],R()<.55?'#ffe9a527':'#5e170e20')
  })
  for(let j=0;j<9;j++)wrap(j*85+R(2,36),R(3,16),56,()=>{
   pen('M-11 -14 L-6 -3 L-7 1 L5 4 L-8 9 L-5 14 L22 30 M5 4 L27 1 L33 2',ink+'9c',1.2)
   pen('M-9 -13 L-4 -3 L-6 1 L6 3 M-5 12 L25 30',pale+'b9',1)
   for(let k=0;k<5;k++)at(R(-35,35),R(-4,12),0,R(.42,1.15),()=>{
    poly([-11,1,-5,-4,0,-5,12,0,5,3,-6,2],mid,ink+'9a',.78)
    poly([-11,1,-5,-4,0,-5,6,-2,-4,-2],lit)
    poly([-3,1,6,-2,12,0,6,2],ink+'b3')
   })
  })
  sweep(14,2,ink+'5c',2,1);sweep(13,2,pale+'81',1,1)
 }
 if(n===1){
  // Lapis tesserae with shell and carnelian inlay.
  for(let j=0;j<24;j++)wrap(j*32,0,52,()=>{
   let d=R(-4,5)
   poly([-7+d,-12,25+d,-12,34,10,2,10],['#304173','#546793','#416195','#7189a9'][j%4],ink,1.3)
   line([-6+d,-11,2.5,9,32,9],'#f9f6e2b3',1)
   line([2,-9,13,-4,16,7],ink+'70',.66)
   for(let k=0;k<2;k++)at(1+16*k,13,0,1,()=>{
    const c=k?'#fff1cb':['#bb4d32','#365490','#234078'][j%3]
    poly([0,0,13,0,14,14,1,14],v(-1,15,c,c,mid),ink,1)
    line([1,1,12,1,12,3],pale+'bc',1)
    line([1,11,8,7,9,5,14,3],ink+'5a',.75)
   })
   if(j%3===2)poly([6,-2,16,-8,27,-2,16,4],lit,ink,1)
  })
  sweep(11,0,pale,1.8,1);sweep(30,0,lit,2,0)
 }
 if(n===2){
  // Sandstone paving with faience lotus edging.
  for(let j=0;j<8;j++)wrap(j*96,0,102,()=>{
   let d=R(-9,9)
   poly([-8,-13,82,-13,97+d,11,2+d,11],j%3?top+'ab':lit+'ab',ink+'8c',.89)
   line([-7,-12,3+d,10,94+d,10],pale,1.2)
   path('M2 14H94V29H2Z',j%2?'#116465':'#19506a',ink,1)
   for(let k=0;k<4;k++)at(k*23+13,22,0,.77,()=>{
    path('M-13 -7 Q-4 -8 0 5 Q6 -9 13 -7 Q3 10 0 8 Q-6 8 -13 -7Z',k%2?'#c65538':'#78ab9b',ink,1)
    path('M0 -10Q-8 -4 0 6Q8 -4 0 -10Z',pale,ink,1)
   })
   for(let k=0;k<8;k++)o(R(6,89),R(-5,9),R(.4,3),R(.2,1),R()>.5?ink+'94':pale)
  })
 }
 if(n===3){
  for(let j=0;j<16;j++)wrap(48*j,0,60,()=>{
   const a=j%4
   path('M0 11H48V36H0Z',ink)
   pen('M-1 31H44V15H7V25H34V20H15',top,2.6)
   pen('M-7 -12L6 -4L4 -2L12 7L17 11',ink+'c4',1.16)
   for(let k=0;k<=a;k++)o(16+k*7,3-k,4,1.5,ink+'ac',null,0,-.44)
  })
  sweep(9,0,ink,1,0);sweep(12,0,pale,1.4,0)
 }
 if(n===4){
  // Worn travertine slabs over the black and cream mosaic.
  for(let j=0;j<8;j++)wrap(j*96,0,112,()=>{
   const a=R(-18,-6)
   poly([a,-13,96+a,-13,98,11,1,11],[lit,top,'#e5bd7e','#ead2aa'][j%4],ink,1)
   line([a+2,-11,2,9,94,9],pale,1.4)
   for(let k=0;k<11;k++)at(R(6,72),R(-7,9),R(-.22,.1),1,()=>{
    line([0,0,R(3,21),-.8],mid+'b0',.84)
   })
   pen('M62 -12L41 -7L56 -4L27 1L32 3L10 11',ink+'77',.78)
   for(let m=0;m<12;m++)for(let y=0;y<4;y++){
    let d=(m%6)-2,pat=(Math.abs(d)+Math.abs(1-y))===1
    rect(m*8,12+8*y,8,8,pat||y===0&&m%6===5?ink:pale,mid,1)
    line([m*8,13+8*y,m*8+6,13+8*y],'#ffffff88',.9)
   }
  })
 }
 if(n===5){
  // Linked cloud curls in mineral green and gold.
  sweep(1,1.4,pale,1.8,.35)
  sweep(5,1.4,'#bc7145',.9,.35)
  for(let j=0;j<6;j++)wrap(128*j+25,0,124,()=>{
   path('M-77 24 C-42 23 -27 22 -17 10 Q-11 1 2 10 C11 0 28 3 30 12 Q42 7 50 16 Q58 22 116 23 Q64 33 23 31 Q-35 32 -77 24Z',v(3,33,'#fff4bc','#e69c56','#bd6138'),'#ffc35b',1.4)
   pen('M-46 25 Q-22 23 -16 15 Q-10 7 -5 14 Q-3 18 -8 18 M3 19 C-2 3 26 2 23 15 C21 23 8 20 12 13 Q14 11 17 14 M26 21 Q36 11 43 18 Q46 24 40 23 M52 23 Q72 26 83 24',pale,1.3)
   path('M-60 31 C-12 39 44 18 72 26 C91 30 102 33 116 32 C84 43 -12 47 -60 31Z','#2e8277','#ffd16a',1.3)
   pen('M-21 34 Q16 32 42 28 Q62 26 78 30','#bcebd0',1.1)
   for(let k=0;k<3;k++)o(44+k*10,-4+S(k),4,1.5,k%2?'#c7472b':'#e38c42',pale,.6,-.21)
  })
 }
 if(n===6){
  // Woven warp, paired running stitches and a continuous couched braid.
  for(let k=0;k<384;k++)line([2*k,-13,2*k,43],ink+'35',.76)
  for(let k=0;k<26;k++)line([0,k*2.1-11,768,k*2.1-11],pale+'a6',.83)
  for(let j=0;j<24;j++)wrap(j*32,0,44,()=>{
   for(let c=0;c<2;c++){
    let y=c?18:4
    const col=c?'#2f6962':'#913426'
    for(let k=0;k<8;k++){
     let x=k*4
     let h=19+(c?1:-1)*6*C((x/32+j)*P)
     line([x-2,h-3,x+2,h+3],ink,3.3)
     line([x-2,h-3,x+2,h+3],col,2.65)
     line([x-2,h-2,x+1,h+2],pale+'96',.85)
    }
    line([3+c*17,-2,13+c*17,-4],col,1.8)
    line([3+c*17,-2.5,13+c*17,-4.5],pale,.65)
   }
   if(j%3===0)for(let k=0;k<4;k++)line([5+k*3,4,8+k*3,8],'#804926',1.6)
  })
 }
 if(n>=7){
  const blue=n===8,river=n===9
  for(let j=0;j<121;j++)wrap(R(0,768),R(-9,43),54,()=>{
   poly([-8,0,1,-.9,47,-.2,8,.48],R()<.5?ink+'44':pale+'be')
  })
  for(let j=0;j<10;j++)wrap(j*76.8+14,0,91,()=>{
   const Y=blue?9:river?17:12
   at(0,Y+R(-3,3),0,R(.67,1.05),()=>{
    if(!river){
     path('M-26 12 L-19 2 L-7 -3 L14 -2 L26 4 L35 14 L7 18Z',v(-3,19,blue?'#89b47d':lit,blue?'#228276':mid,blue?'#193a45':'#99815c'),ink+'ce',1.1)
     pen('M-19 3L-4 1L14 1L24 5 M-5 4L-9 15 M-2 5L-4 11 M14 5L16 13',pale+'bb',.94)
     for(let l=0;l<14;l++)dot(R(-20,24),R(2,14),R(.42,1.36),ink+'98')
    }
    if(river||j%3!==2)for(let k=0;k<7;k++){
     let x=R(33,47),d=R(4,17)
     line([x,4,x+R(-4,4),-d*.6,x+R(-9,11),-d],ink+'a5',.63)
     o(x,-d*.54,1.4,3.65,ink+'ad',null,0,R(-.91,.92))
    }
    if(river){
     o(20,-8,25,2.85,null,ink+'62',.83)
     o(20,-8,17,1.39,null,pale,1.32)
     for(let k=0;k<5;k++)o(R(-18,22),R(0,11),R(2,11),R(.7,3),R()<.5?mid:ink+'b3')
    }
   })
  })
  sweep(6,1.1,ink+'89',.95,.19);sweep(7,1.24,pale,1,.17)
 }
 // Mineral pitting above the ornament and fine directional scuffing.
 for(let j=0;j<1900;j++){
  const x=R(.6,767.4),y=R(-11.5,41),c=R()>.47?pale:ink
  o(x,y,Math.min(x,768-x,R(.19,1.75)),R(.1,.72),c+(n>=7?'36':'53'),null,0,R(-.28,.28))
 }
 for(let j=0;j<103;j++)wrap(R(0,768),R(-7,7),38,()=>line([0,0,R(3,34),R(-.8,.8)],R()>.46?ink+'34':pale+'6f',R(.25,1.15)))
}
