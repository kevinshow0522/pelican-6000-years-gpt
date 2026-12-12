// A continuous strip of material. The same grain and the same joints
// meet again at x=768, even when a flake straddles the tile boundary.
function roadC(n){
 const oldSeed=seed
 seed=73421+331*n
 const V=(...cols)=>grad(0,-12,0,42,...cols)
 const base=(...cols)=>rect(-1,-13,770,56,V(...cols))
 const repeat=(x,span,draw)=>{
   let orig=seed
   at(x,0,0,1,draw)
   if(x-span<0){seed=orig;at(x+768,0,0,1,draw)}
   if(x+span>768){seed=orig;at(x-768,0,0,1,draw)}
 }
 const grain=(N,palette,size=1.5,y0=-12,y1=42,depth=.7)=>{
   for(let j=0;j<N;j++){
     let x=r(0,768),y=r(y0,y1),w=r(.21,size),h=r(.15,depth),c=pick(palette)
     repeat(x,w+.24,()=>o(0,y,w,h,c))
   }
 }
 const strokes=(N,palette,sz=30,upper=-11,lower=42)=>{
   for(let j=0;j<N;j++){
    let x=r(0,768),y=r(upper,lower),z=r(1,sz),k=pick(palette)
    repeat(x,z+1,()=>line([0,y,z*.54,y+r(-.7,.7),z,y+r(-.6,.6)],k,r(.33,1.03)))
   }
 }
 g.save()
 if(n===20){
   // Collaged scraps of walnut veneer, warm brown newsprint, cut charcoal edges.
   base('#92663f','#ba9265','#9b6c46','#765035','#9a6943')
   for(let row=0;row<3;row++){
    let y=[-14,3,21][row],d=[17,18,24][row]
    for(let j=0;j<8;j++)repeat(96*j+[21,64,37][row],140,()=>{
     const bronzes=['#8b593a','#67452e','#d8b374','#9c6740','#be8552','#a47d53']
     poly([0,y,96,y,112,y+d,16,y+d],pick(bronzes),'#392922',1.4)
     const p=r(33,78)
     poly([1,y+.6,p,y+1,15,y+d-1],pick(['#281c185e','#34231f99','#ffe7be6d']))
     poly([p,y+1,96,y+1,110,y+d-1,p-10,y+d-1],pick(['#30232439','#fedb8a4e','#feeed595']))
     line([16,y+d-1.6,108,y+d-1.6],'#f8d794a1',.9)
     if(rand()>.40)for(let i=0;i<6;i++)line([56+i*5,y+3,68+i*5,y+d-4],'#40261f99',.95)
     o(21,y+d-5,2.5,1.4,'#382625');o(20,y+d-5.5,1.35,.77,'#fcde9c')
    })
   }
   strokes(405,['#3b210d46','#ffeac03b'],19)
   grain(1050,['#fce5b947','#44241e49'])
 }else if(n===21){
   // Polished cobbles beside the curb, slightly uneven silver emulsion.
   base('#8a8173','#3a3633','#302d2b','#262423')
   for(let m=0;m<3;m++){
    let y=[-12,4,22][m],h=[15,17,20][m]
    for(let j=0;j<12;j++)repeat(64*j+[18,50,6][m],79,()=>{
     let p=r(5,10),c=pick(['#736c62','#57524c','#847d73','#625e59'])
     poly([2,y+1,58,y+1,62+p,y+h-3,59+p,y+h,2+p,y+h,p,y+h-3],grad(0,y,0,y+h,c,'#56504b','#403c3b'),'#171719',1.35)
     line([p+1,y+h-3,4,y+2,57,y+2],'#faecda78',1)
     line([14,y+5,r(31,55),y+4],'#ffeede48',1.2)
     if(rand()<.28)line([36,y+1,33,y+6,42,y+7,40,y+h-1],'#181419ad',1)
    })
   }
   for(let x of [130,461]){
     rect(x,8,63,12,'#19191c','#ada190',.98,2)
     for(let j=0;j<10;j++)line([x+3+j*6,10,x+7+j*6,18],'#77716c',2.2)
   }
   grain(2604,['#eee3c047','#ffffff36','#0b071148'],1.4)
   strokes(96,['#ffedda38','#fff3de49'],39)
 }else if(n===22){
   // Sun-baked sand, flecks of rock and long liquid contours.
   base('#ae7446','#c28b51','#ab6c3a','#975b30','#935730')
   for(let j=0;j<26;j++){
    let x=r(0,768),y=r(-11,43),w=r(17,114)
    repeat(x,w+1,()=>{
      poly([0,y,w,y+r(-1,1),w*.25,y+r(.6,4)],pick(['#74361f47','#efbc7444','#4d1f231e']))
    })
   }
   for(let j=0;j<10;j++)repeat(24+j*76.8,88,()=>{
     let y=r(1,29)
     at(0,y,0,r(.52,1.13),()=>{
       path('M-23 0 Q-9 -3 -5 0 T10 1 Q16 -2 39 1 T71 0 Q53 4 11 3 Q2 6 -2 2Z','#6a302251')
       path('M-18 1 Q5 -2 19 2 T59 2',null,'#ffd1808a',1)
       poly([-6,0,-4,-3,2,-5,9,0,3,2],'#77351e')
       poly([-6,0,-4,-3,2,-5,1,-1],'#f9ce88')
       o(-14,1,3,1.2,'#672c1f');o(-15,.5,1.6,.58,'#fee48e')
     })
   })
   grain(2150,['#f9bc7044','#7b2d144d','#ffda862e'],1.1)
   strokes(95,['#efb46750','#55272234'])
 }else if(n===23){
   // Water at the edge of a paper bank, flecks of brush ink and fallen petals.
   base('#f7efdd','#e5dcc5','#d9d4bc','#ebe3cd','#f4e9d6')
   strokes(228,['#fff4da99','#533b232e','#334a4623'],43)
   for(let j=0;j<11;j++)repeat(j*768/11+18,91,()=>{
    let y=r(1,29)
    at(0,y,r(-.05,.05),r(.57,1),()=>{
      path('M-29 1 Q-16 -4 10 -2 L43 -3 L10 1 L55 1 Q19 5 2 3Z','#21211b55')
      path('M-19 1 Q-5 -2 44 -1 M-3 3 Q6 4 39 2',null,'#2f2e267a',.84)
      for(let i=0;i<9;i++)o(r(-31,24),r(-3,6),r(.5,3),r(.25,1.25),'#1f221d85')
      if(j%3===0){
       path('M-3 0 Q-12 -4 -10 -11 Q-2 -11 1 0Z','#40513a8c')
       path('M0 0 Q3 -11 14 -10 Q12 -2 0 0Z',grad(0,-10,0,1,'#b1323cdd','#dc88869d'))
       path('M0 0 L9 -9',null,'#922b28a6',.72)
      }
    })
   })
   grain(1770,['#59443415','#f9f5e935'],1.9)
 }else if(n===24){
   // Halftone scarlet, foreshortened curbs and dry black strokes.
   base('#ff9351','#ff6b32','#e8423b','#c2384e','#ae3859')
   for(let row=0;row<8;row++)for(let j=0;j<96;j++)dot(2+j*8+4*(row%2),row*8-11,1.28+.12*row,'#3b103477')
   for(let j=0;j<8;j++)repeat(j*96+13,102,()=>{
    poly([0,-12,6,-12,24,4],'#3a1530')
    line([6,-11,22,1],'#ffe593',1.4)
    poly([24,2,51,-2,43,1,72,0,32,5],'#ffda53')
    poly([0,15,94,15,111,28,17,28],j%2?'#f14e47':'#ffe566','#23172a',2.3)
    line([7,17,94,17],'#fff5bf',2.3)
    for(let a=0;a<3;a++)line([70+a*6,20,78+a*6,25],'#4e0e32',1.8)
    poly([15,32,90,31,50,35],'#25133898')
   })
 }else if(n===25){
   // Broken basalt in the lunar regolith and irregularly illuminated crater rims.
   base('#85888a','#7d8084','#696a6f','#56575d','#676872')
   grain(5585,['#12121d64','#f6f5e65b','#1a191f4c','#dbdacd58'],1.48,-12,42,.88)
   for(let j=0;j<11;j++)repeat(j*768/11+25,39,()=>{
    const y=r(5,32),d=r(10,31)
    o(0,y,d+3,d*.235,'#a0a2a1')
    o(0,y,d+1,d*.21,grad(-d,y,d,y,'#161721','#515258','#ededdf'))
    o(-3,y,d*.79,d*.12,grad(-d,y,d,y,'#10111c','#acacaa'))
    for(let i=0;i<7;i++)at(r(-29,30),r(-9,39),0,r(.23,.78),()=>{
      poly([-7,0,-3,-4,0,-5,7,-2,6,2,-1,3],'#393941')
      poly([-7,0,-3,-4,0,-5,3,-1,-1,1],'#dadad2')
    })
   })
   for(let y=-12;y<42;y+=3)rect(0,y,768,1,'#0d101f30')
 }else if(n===26){
   // Deliberately snapped to a two-pixel grid like the arcade city above.
   base('#49416a','#6b598a','#312444','#3c2b5a')
   for(let k=0;k<12;k++)repeat(64*k,66,()=>{
    rect(0,-12,64,54,'#231c3a')
    rect(2,-12,60,19,k%3===1?'#8971ac':'#7965a1')
    rect(2,-10,58,2,'#b6adcf')
    rect(4,-6,4,10,'#ae8db9')
    for(let i=0;i<6;i++)rect(12+F(r(0,20))*2,-6+F(r(0,5))*2,6,2,'#564573')
    rect(4,10,56,8,'#ad582f');rect(4,10,56,4,'#fda858')
    rect(6,20,40,2,'#fb8746')
    rect(2,24,60,18,'#594579');rect(4,26,54,2,'#8271ae')
    if(k%3===0)for(let m=0;m<3;m++){
      rect(16+10*m,30,6,6,'#ed934f')
      rect(18+10*m,30,4,4,'#ffdb8a')
    }
   })
 }else if(n===27){
   // Vector route on the map, with side streets meeting the main road.
   base('#deeddc','#f3f2de','#d7e9d7','#e7efd9','#d6e7dd')
   for(let j=0;j<8;j++)repeat(j*96+19,95,()=>{
    poly([1,19,56,17,67,41,16,42],j%3?'#f9f8ef':'#b3d9b4')
    line([1,-12,-5,14,13,44],'#aec4ba',9)
    line([1,-12,-5,14,13,44],'#fcfcf9',6)
    line([4,29,69,24,104,35],'#fdfdfd',4)
    for(let k=0;k<3;k++)rect(23+8*k,17,5,6,'#e0dacf')
   })
   rect(0,-8,768,19,'#cdc3a8')
   rect(0,-7,768,16,'#fffefb')
   rect(0,-4,768,10,'#ffc34a')
   for(let x=21;x<768;x+=64)poly([x,-3,x+11,1,x,5,x+5,1],'#fff9d8')
 }else if(n===28){
   // Flat sawn oak floorboards, brass insets, planed grain, occasional knots.
   base('#a37956','#ce9d69','#dcba88','#b69162')
   for(let layer=0;layer<3;layer++)for(let j=0;j<6;j++)repeat(128*j+[78,3,46][layer],151,()=>{
    let y=[-11,4,21][layer],h=[15,17,23][layer]
    const c=pick(['#ad8054','#c49362','#d5a16c','#ab815d','#c99864'])
    poly([0,y,128,y,137,y+h,9,y+h],grad(0,y,0,y+h,c,'#d7ae77',c),'#855638',1.25)
    line([9,y+h-1,1.5,y+1,128,y+1],'#ffe5ac95',.87)
    for(let k=0;k<8;k++){
     let v=y+r(2,h-2)
     line([12,v,r(34,64),v+r(-1,1),128,v],k%2?'#71411e49':'#ffe3a951',r(.3,.93))
    }
    if(rand()<.44){
     let x=r(19,100)
     for(let k=0;k<4;k++)o(x,y+h*.5,3+3.6*k,1+k*.87,k?null:'#82502d','#86543184',.6)
    }
    for(let x of [11,125])o(x,y+h*.5,1.55,.93,'#fdd488','#734028',.68)
   })
   strokes(206,['#ffeec84d','#3c190d2b'],16)
 }else{
   // Violet alloy launch deck with recessed fasteners and orange guide lamps.
   base('#492841','#845166','#402d4a','#1c1b36','#312445')
   for(let j=0;j<6;j++)repeat(128*j+21,174,()=>{
    poly([0,-14,126,-14,138,16,11,16],grad(0,-12,27,17,'#643f57','#8c5562','#382744'),'#19142a',2)
    line([2,-12,13,14,135,14],'#df897d',1.1)
    line([27,-10,17,-7,19,1,33,7,102,7,111,-1,103,-9],'#361d38',1.1)
    for(let x of [11,123]){o(x,2,3.1,1.85,'#160e2d');o(x,1.5,1.73,.8,'#f6b298')}
    for(let i=0;i<7;i++)line([36+i*8,0,39+i*8,4],'#261831',2.3)
    rect(0,17,124,12,'#191832','#684058',1.11)
    if(j%2){
     rect(5,20,74,3,'#ff9342');rect(5,20,74,1.2,'#fff2ab')
     o(46,21,57,8,grad(-14,21,104,21,'#ff8d3300','#ff75196b','#ff833000'))
    }else for(let a=0;a<4;a++)rect(37+a*22,20,12,2.6,'#72cbec')
    line([0,30,110,30,128,42],'#0f102b',2.5)
   })
   strokes(276,['#ffcb900e','#f1b8db19','#8d77fd1c'],18)
 }
 g.restore()
 seed=oldSeed
}
