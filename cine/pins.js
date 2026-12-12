// Chronological map keys. Draw each at its native 32-unit scale so even
// the smallest route labels keep an outline close to a physical pixel.
function routeIcon(n,x,y,size){
 at(x,y,0,size/32,()=>{
  const ink='#282638',light='#fffbef',yellow='#ffc845',ochre='#da832b',
        scarlet='#e7493b',blue='#254994',sea='#28a49c',sky='#69cafa'
  const shape=(d,f,w=2)=>path(d,f,ink,w),
        facet=(p,f,w=2)=>poly(p,f,ink,w),
        box=(x,y,w,h,f,r=0)=>rect(x,y,w,h,f,ink,1.9,r),
        edge=(p,w=2,c=ink)=>line(p,c,w),
        spot=(x,y,d,f,w=2)=>dot(x,y,d,f,ink,w)
  switch(n){
   case 0: // Tassili sandstone arch with the sun seen through it
    dot(7,-8,5.7,yellow)
    facet([-14,10,-12,2,-10,-6,-6,-9,0,-10,5,-7,9,-6,11,3,14,10,6,10,4,2,1,0,-3,1,-6,10], '#d57941')
    poly([-12,6,-10,-6,-5,-8,-1,-8,-7,-4],'#ffd381')
    edge([-14,11,14,11],2.2)
    break
   case 1: // Ur
    box(-6,-12,12,7,blue,1)
    rect(-1.9,-10,3.8,5,yellow)
    facet([-14,11,-12,3,-9,3,-8,-5,8,-5,9,3,12,3,14,11],ochre)
    edge([-9,1,9,1],3,blue)
    facet([-6,11,-2,-5,2,-5,6,11],yellow,1.65)
    edge([-3,5,3,5],1.6)
    break
   case 2: // Thebes
    dot(8,-7.5,5.8,'#ff9045')
    facet([-14,10,-1,-12,14,10],yellow)
    facet([-1,-12,3,10,14,10],ochre,1.65)
    edge([-7.6,1,.2,1],1.8)
    edge([-10,5.7,1.6,5.7],1.8)
    break
   case 3: // Attic black figure
    for(let a of [-1,1])o(8*a,-4,4.5,6,null,ink,2.3)
    shape('M-6 -13 H6 L4 -7 Q15 -3 3 10 L5 13 H-5 L-3 10 Q-15 -3 -4 -7Z','#d7753d')
    rect(-7,-3,14,7,ink)
    line([-4,1,-2,-1,1,2,4,0],yellow,1.65)
    edge([-5,-7,5,-7])
    break
   case 4: // Vesuvius
    facet([-14,11,-4,-6,4,-6,14,11],'#76546b')
    facet([-10,4,-4,-6,4,-6,9,3,3,0,0,5,-3,-1],scarlet,1.65)
    for(let j=-1;j<=1;j++)edge([4*j,-9,8*j,-13],2.9,j?scarlet:ochre)
    break
   case 5: // Mogao lotus
    shape('M0 11 Q-13 8 -14 -5 Q-5 -5 0 3 Q5 -5 14 -5 Q13 8 0 11Z','#f28c8b')
    shape('M0 -13 Q-10 -1 0 9 Q10 -1 0 -13Z','#eb4f6c')
    shape('M-12 8 Q0 9 12 8 Q0 18 -12 8Z',sea,1.6)
    break
   case 6: // Bayeux
    shape('M-11 -10 Q0 -16 11 -10 Q12 4 0 14 Q-12 4 -11 -10Z','#bf3744')
    edge([-8,-3,8,-3],3.7,yellow)
    edge([0,-10,0,9],3.7,yellow)
    break
   case 7: // Five horses
    shape('M-12 12 Q-11 0 -4 -6 L-7 -13 L1 -9 L5 -13 L6 -6 L13 3 L9 7 L2 4 L3 12Z','#faf1d5')
    shape('M-12 12 Q-15 -6 -5 -8 L0 -6 Q-6 -1 -7 12Z','#49556a',1.6)
    edge([5,4,10,0],2.3,scarlet)
    dot(4,-3,1.7,ink)
    break
   case 8: // Blue and green landscape
    facet([-14,10,-6,-9,2,10],sea)
    facet([-5,10,5,-13,14,10],blue)
    poly([1,-1,5,-10,8,-1,5,-3],light)
    edge([-12,10,12,10],2.6,'#24bba9')
    break
   case 9: // West Lake
    shape('M-14 4 Q-1 7 14 3 L8 10 H-7Z',ochre)
    facet([-9,2,1,-13,1,2],light)
    facet([4,-8,11,1,4,1],scarlet,1.7)
    edge([-8,13,9,13],2,sea)
    break
   case 10: // Notre Dame
    box(-12,-10,7,22,'#e0b06e')
    box(5,-10,7,22,'#e0b06e')
    for(let a of [-1,1]){
     edge([8.5*a,-6,8.5*a,-2],2.35)
     edge([8.5*a,6,8.5*a,10],2.6)
    }
    facet([-6,12,-6,-3,0,-8,6,-3,6,12],yellow,1.8)
    spot(0,0,3.1,blue,1.6)
    rect(-2,6,4,6,ink)
    break
   case 11: // Jingdezhen
    shape('M-5 -13 H5 Q2 -7 7 -4 Q14 3 6 10 V13 H-6 V10 Q-14 3 -7 -4 Q-2 -7 -5 -13Z','#e9f6ff')
    edge([-4,-8,4,-8],2.6,blue)
    edge([-6,8,6,8],2.3,blue)
    path('M-8 2 Q-5 -4 -1 1 T8 0',null,blue,3.3)
    break
   case 12: // Leonardo's dividers
    facet([-11,13,-2,-9,2,-8],yellow)
    facet([11,13,2,-9,-2,-8],sky)
    edge([-8,3,8,3],2.55)
    spot(0,-9,4.4,ochre)
    dot(0,-9,1.5,light)
    break
   case 13: // Isfahan
    edge([0,-14,0,-8])
    shape('M-9 5 Q-15 -2 0 -11 Q15 -2 9 5Z',sea)
    path('M-4 2 Q-6 -3 -1 -7',null,'#94f1cf',2.15)
    box(-11,5,22,7,blue,1)
    for(let a of [-6,0,6])rect(a-1,7,2,4,yellow)
    break
   case 14: // Delft
    facet([-8,13,-5,0,0,-5,5,0,8,13],ochre)
    rect(-2,7,4,5,ink)
    for(let j=0;j<4;j++)at(0,-3,P*j*.5+.7,1,()=>{
     edge([0,0,0,-12],2)
     box(-.5,-13,4,9,light,.45)
    })
    spot(0,-3,2.75,scarlet,1.7)
    break
   case 15: // Huaxian shadow puppet
    shape('M-11 -4 Q-10 -14 -1 -11 L4 -14 L5 -9 Q11 -8 9 -4 L-1 1 L-10 1Z',scarlet)
    shape('M-6 0 L7 -4 L11 1 L8 2 L8 6 L1 6 L1 10 L7 13 H-10 L-5 7Z','#ffa949')
    dot(4,.2,1.7,ink)
    dot(-3,-6,2.2,yellow)
    edge([-7,4,-9,10],2.6,scarlet)
    break
   case 16: // Kanagawa
    shape('M-14 9 C-5 5 -11 -13 5 -12 Q13 -11 14 -2 Q6 -8 3 -2 Q1 5 14 9 Q1 14 -14 9Z',blue)
    path('M-10 8 C-1 3 -8 -8 6 -9 M-4 8 C2 4 -2 -3 4 -5',null,sky,2.15)
    dot(9,0,1.75,blue)
    break
   case 17: // Sunday parasol
    at(0,-1,.3,1,()=>{
     edge([0,-12,0,12,4,12],2)
     shape('M-14 0 C-12 -15 12 -15 14 0 Q8 -3 5 1 Q0 -2 -5 1 Q-9 -3 -14 0Z','#ec6680')
     shape('M-5 0 Q-5 -8 0 -10 Q5 -8 5 0Z',yellow,1.45)
    })
    break
   case 18: // Saint-Rémy
    star(0,.4,14.9,yellow,5,-P*.5,ink,2.1,.51)
    dot(-1,-1,2.6,light)
    break
   case 19: // Paris, 1896
    shape('M-12 13 Q-3 0 -1 -11 H1 Q3 0 12 13 H6 Q0 3 -6 13Z','#5379a9')
    edge([-7,5,7,5],2.7)
    edge([-4,-3,4,-3],2.8)
    edge([0,-14,0,-9],2.35)
    break
   case 20: // Cubist guitar
    facet([-13,6,-10,-2,-6,-2,-4,-7,3,-6,8,1,3,5,2,11,-6,14],ochre)
    facet([-13,6,-4,2,2,11,-6,14],yellow,1.5)
    facet([-.5,-4,7,-13,12,-10,4,0], '#955339')
    spot(-3,2,3.1,ink)
    break
   case 21: // Silent film slate
    box(-12,-3,24,15,'#353449',1.8)
    at(-12,-5,-.23,1,()=>{
     box(0,-4,24,5,'#323342',.85)
     for(let k of [4,11,18])edge([k,-3,k+2,0],2.95,light)
    })
    poly([-3,.4,-3,9,5,4.7],yellow)
    break
   case 22: // Figueres
    shape('M-12 -1 Q-12 -13 0 -11 Q12 -11 13 -3 Q14 2 8 8 Q3 16 -2 11 Q-4 6 -8 6 Q-13 6 -12 -1Z',sky)
    path('M-10 -3 Q-8 -11 4 -8',null,light,2.2)
    edge([-6,-4,1,0,4,7],2.25)
    spot(1,0,2,scarlet,1.4)
    break
   case 23: // Ink brush
    facet([-6,1,9,-14,13,-10,-2,5],ochre)
    shape('M-6 1 Q-12 2 -13 13 Q-3 12 -1 5Z',ink)
    edge([-4,0,-1,3],2.2,'#ffdf76')
    rect(5,6,7,7,'#d83f35')
    break
   case 24: // Empire State Building
    facet([-10,12,-10,3,-7,3,-7,-6,-3,-6,-3,-10,3,-10,3,-6,7,-6,7,3,10,3,10,12],blue)
    edge([0,-14,0,-9],2.25)
    for(let j of [-3,0,3])rect(j-1,-4,2,14,j?yellow:sky)
    break
   case 25:
    spot(0,0,12.8,'#ffe6a6')
    path('M-12 1 Q1 15 12 -4 Q13 7 4 11 Q-9 15 -12 1','#dfad58')
    dot(-4,-4,3.45,'#d3933e');dot(5,0,2.6,'#d3933e');dot(-3,6,1.75,'#d3933e')
    break
   case 26: // Eight-bit fish pickup
    facet([-14,-4,-10,-4,-10,-8,-5,-8,-5,-11,3,-11,3,-7,7,-7,7,-3,10,-3,10,-7,14,-7,14,7,10,7,10,3,7,3,7,7,3,7,3,11,-5,11,-5,8,-10,8,-10,4,-14,4], '#36cde1')
    rect(-9,-3,4,4,ink)
    rect(-1,-6,4,12,yellow)
    break
   case 27: // Earth
    spot(0,0,13,sky)
    g.save();g.clip()
    poly([-14,-6,-6,-13,2,-11,2,-6,-4,-4,-6,-1,1,2,-1,7,-6,12,-8,3,-13,1],'#168857')
    poly([6,-10,14,-5,14,5,10,10,5,7,5,2,2,1,4,-3,10,-4],'#168857')
    g.restore()
    o(0,0,13,13,null,ink,2)
    break
   case 28:
    facet([-14,-4,0,-13,14,-4],scarlet)
    dot(0,-7.3,1.8,yellow)
    for(let j of [-9,0,9])box(j-2.3,-3,4.6,12,'#ffda83')
    box(-13,9,26,4,'#f3ba5b',.6)
    break
   case 29:
    spot(0,0,13,'#f87343')
    g.save();g.clip()
    path('M-14 0 Q-2 9 12 -6 Q14 6 2 11 Q-9 15 -14 0','#bf3534')
    path('M-11 -5 Q-5 -13 1 -10',null,'#ffce78',2.65)
    line([-5,-2,0,-3,3,-1,6,-3],'#ad3633',2.65)
    dot(-2,6,2,'#8e2833')
    g.restore()
    o(0,0,13,13,null,ink,2)
    break
  }
 })
}
