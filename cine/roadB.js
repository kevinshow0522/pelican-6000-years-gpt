// Road stock, chapters 11–20. The contact line passes through local zero.
function roadB(n){
 if(n<10||n>19)return
 let state=648248+n*641
 const rnd=()=>((state=(Math.imul(1664525,state)+1013904223)>>>0)/4294967296)
 const u=(a,b)=>a+(b-a)*rnd(),one=a=>a[Math.floor(rnd()*a.length)]
 const N=(k,f)=>{for(let j=0;j<k;++j)f(j)}
 const surface=(...cs)=>rect(-1,-14,770,58,grad(0,-12,0,42,...cs))
 const seam=(x,y,reach,draw)=>{
   x=mod(x,768)
   const st=state;at(x,y,0,1,draw)
   if(x<reach||x>768-reach){state=st;at(x<reach?x+768:x-768,y,0,1,draw)}
 }
 const strip=(y,h,...cs)=>rect(-1,y,770,h,grad(0,y,0,y+h,...cs))
 const grains=(count,colors,size=1.1,min=-12,max=42)=>N(count,()=>seam(u(0,768),u(min,max),5,()=>o(0,0,u(.3,2.6)*size,u(.18,.85)*size,one(colors),null,0,u(-.31,.31))))
 const kink=(y,maxRise,dx,c,w,period,phase=0)=>{
  const a=[];for(let x=-dx;x<=768+dx;x+=dx)a.push(x,y+maxRise*(S(T*period*x/768+phase)+.27*S(T*period*2*x/768+.7+phase)))
  line(a,c,w)
 }
 const ivory='#fff2ce',leaf='#f5bf56'
 if(n===10){
  // Bound vellum with raised bole, little fields of gold and red ivy leaves.
  surface('#d8b978','#fff1c0','#ebca8d','#dec498','#f4dfb3')
  grains(1400,['#fff6dfa1','#89613735','#c8933c54'])
  strip(10,21,'#a3663a','#f8dd81','#ffeeb9','#dbac64','#95683b')
  N(12,j=>seam(j*64,0,65,()=>{
   line([0,-11,-5,9,-6,11],'#60452166',1.3);line([1,-11,-3,9],ivory,1.4)
   line([4,3,14,-4,43,-4,55,2,43,7,14,7,4,3],'#a07538a6',.85)
   o(30,1,11,2.6,j%3?'#ba853d83':'#88322e99')
   o(30,.4,6.2,1,'#fff4bb')
   path('M-1 21 Q15 5 32 21 T65 21',null,'#684532',1.25)
   for(let z=0;z<2;z++)at(16+z*32,20,z?P:0,1,()=>{
    path('M-4 -1 Q-12 4 -15 -3 Q-14 -10 -4 -4 M4 -1 Q12 4 15 -3 Q14 -10 4 -4',z?'#284667':'#9e3727','#603526',.8)
    star(0,0,7,'#ffea8a',6,.17,'#764521',.9,.6)
    dot(0,0,1.9,z?'#993323':'#154d67')
   })
  }))
  grains(330,['#ffed92bb','#87502055'],.83,10,33)
 }
 if(n===11){
  // Hand-painted cobalt glaze and a lotus chain around the band of a plate.
  surface('#99b7ce','#f8ffff','#d4deef','#f7f7ef','#aabdd4')
  const k='#1c4484',b='#2d69a2'
  kink(9,1.5,4,k,2.2,8);kink(12,1.5,4,b,1.2,8)
  N(8,j=>seam(96*j+9,1,67,()=>{
   o(0,0,16,2.5,'#abc7da');o(0,-1,10,.8,ivory)
   for(let z of [-1,1])at(0,20,0,z,()=>{
    path('M0 8 Q13 16 25 0 Q33 -10 49 0',null,k,1.3)
    path('M4 7 Q20 2 18 -7 Q4 -6 4 7 M28 0 Q46 9 43 -1 Q38 -7 28 0',b,k,.8)
    path('M6 5 L15 -4 M32 0 L41 0',null,'#c5dcf3',1)
    path('M4 -25 Q21 -27 26 -21 Q12 -20 4 -25',j%2?'#2e5d92a4':'#5782b4a8')
   },1)
   bloom(0,20,6.8,ivory,k,5)
   ring(0,20,4,5,b,.1,1.16)
   for(let q=0;q<3;q++)dot(24+q*6,-4+q,1.7-q*.33,b)
   line([28,4,53,4],'#ffffffca',1.5)
  }))
  grains(1080,['#27559729','#ffffffc0'],.8)
 }
 if(n===12){
  // Pen-and-wash drawing. Irregular ruled borders and a curved cross-section.
  surface('#d5b486','#f3dab2','#dab783','#e5c8a4','#ddba8f')
  const k='#653f2c'
  kink(9,1.3,2,k,1.3,4);kink(10,1.36,2,'#54240a81',.5,4)
  N(12,j=>seam(j*64+6,0,46,()=>{
   line([12,-12,0,10,0,22,-4,27],k,.95)
   line([13,-11,0,11,33,10],k+'85',.65)
   N(11,m=>line([m*4,11+u(0,3),m*4-7,u(18,26)],k+'9c',u(.4,1)))
   o(36,0,10,4,null,k,.85);o(36,-.6,7,2.4,null,k+'89',.76)
   line([18,0,52,0,57,-1],k+'8a',.74)
   if(j%3===0)line([32,-6,38,6],k,1)
   N(6,()=>{let x=u(15,56),y=u(-11,6);line([x,y,x+u(1,7),y+.34],k+'99',.65)})
  }))
  grains(1200,['#f4ead795','#6c4c2529','#f4cc7c80'])
 }
 if(n===13){
  // The garden terrace — small turquoise inlays in warm cut stone.
  surface('#d9b575','#fae3a4','#dfbf86','#6f9d80','#d6be84')
  strip(10,24,'#a86a30','#f4ca7b','#2b776b','#23555f','#459889','#e4ac55')
  const k='#273549'
  N(12,j=>seam(j*64,0,64,()=>{
   line([4,-12,-3,10],'#9e804b',1.1);line([6,-12,-1,10],ivory,1)
   poly([5,0,31,-6,57,0,30,6],j%2?'#579991':'#d19464','#875737',.86)
   poly([17,0,31,-3,44,0,30,3],'#ffe8a9')
   path('M0 21 L16 12 32 21 48 30 64 21',null,leaf,1.6)
   path('M0 21 L16 30 32 21 48 12 64 21',null,ivory,1)
   star(0,22,10,leaf,8,0,k,1,.63);star(0,22,6,'#a73f36',6)
   dot(0,22,2.4,ivory);dot(32,21,3,leaf,k,.8)
  }))
  grains(1200,['#53320032','#fff8d37f','#88401128'],.8)
 }
 if(n===14){
  // Delft still life, raking light in the grain of a walnut table.
  surface('#643e2c','#bf8353','#8f5b38','#553426','#a87646')
  N(310,()=>seam(u(0,768),u(-12,42),102,()=>{
   const length=u(12,98),s=u(-2,2)
   path('M0 0 q'+length*.45+' '+s+' '+length+' 0',null,one(['#f7c88452','#230f095e','#ffc2713e']),u(.3,1.4))
  }))
  N(7,j=>seam(j*108+u(6,58),u(-5,22),72,()=>{
   for(let q=0;q<5;q++)o(0,0,8+q*11,1+1.13*q,null,q%2?'#f6c0835c':'#34140b80',.75,.03)
   o(0,0,7,1.5,'#3d1f12')
   for(let q=0;q<4;q++)o(30+q*6,-3+u(-2,2),u(.7,3),u(.5,1.6),one(['#ffd899','#e4ad6a','#ffd1a0']))
  }))
  strip(11,4,'#ffd889ad','#8a471dd9','#412011')
  strip(27,8,'#613819','#9c6741','#492719')
  grains(850,['#dea26950','#27090347'])
 }
 if(n===15){
  // Warm lacquered lip of a shadow theatre, punched brass studs.
  surface('#6d281b','#ea9842','#a44b23','#6e160e','#42151b')
  const k='#481718'
  strip(9,21,'#ffdd6f','#e49b35','#923e21','#7a2715','#47120f')
  N(12,j=>seam(j*64,0,55,()=>{
    poly([-4,-10,5,-10,8,8,-7,8],k)
    line([0,-10,0,7],leaf,1)
    o(31,0,8,4,k);o(31,-1,6,2.8,'#f0bf54');o(30,-1,2.3,.98,ivory)
    line([0,13,48,13,48,22,33,22,33,17,40,17],k,1.83)
    line([0,26,59,26,59,13],leaf,1.8)
    bloom(13,19,7,leaf,k,6)
    N(3,j=>dot(16*j+6,32,1.3,leaf))
  }))
  grains(1300,['#ffc35741','#43000034'])
 }
 if(n===16){
  // Indigo wavelets and knife-cut lines of white foam.
  const k='#17304f',milk='#fff6d7'
  surface('#2e6282','#93b5c0','#315779','#4488a4','#284664')
  for(let j=0;j<17;j++)kink(-12+j*3.3,2.8,3,j%4===0?milk:j%2?'#102c56bd':'#bfd8cfb2',j%4===0?1.8:1,6,j*.35)
  N(9,j=>seam(j*85+12,u(-6,8),69,()=>{
   path('M-40 4Q-12 2 -1 -4 Q10 -12 26 -2 Q16 -6 18 2 Q12 -4 7 -1 Q12 3 9 5 Q3 -1 -2 3 Q-19 8 -40 4',milk,k,.85)
   path('M-14 8 Q23 4 38 11 Q18 8 0 13',k)
   N(12,()=>dot(u(-19,34),u(-7,4),u(.55,1.76),milk))
  }))
 }
 if(n===17){
  // Broken complementary touches on a Sunday stroll.
  surface('#8b8635','#deba63','#b58f47','#95813e','#575936')
  N(13,j=>seam(59*j+16,u(-7,16),56,()=>{
   o(0,0,u(14,52),u(4,14),j%3?'#47577675':'#69462d68')
  }))
  grains(4220,['#ffe8a2c7','#d4904cdb','#8b7947','#6478a699','#a85b51bd','#516764d4','#fff594a8','#47704285'],1.58)
  N(14,j=>seam(j*55+10,u(12,32),22,()=>{
   N(30,()=>{const x=u(-18,18);o(x,u(-4,7),1.68,u(2,5),one(['#516443','#bfc447','#353749','#5f9954','#f6984c']),null,0,x*.046)})
   dot(0,-4,2.9,ivory);dot(-1,-3,1.6,'#ffd040')
  }))
 }
 if(n===18){
  // Curved thick strokes, then a second loaded brush dragged over their ridges.
  surface('#43597a','#cc9b52','#9f8148','#584d37','#263f36')
  N(1800,()=>seam(u(0,768),u(-12,42),40,()=>{
    const h=u(-3,2),d=u(6,28),col=one(['#173c61b7','#1d306bb5','#ebb953bf','#ffe6a09e','#5f89419e','#a08031b1'])
    path('M0 0 q'+d*.47+' '+h+' '+d+' '+h,null,col,u(1.6,3.5))
    line([.5,-.7,d*.7,h-.66],'#ffecae69',.69)
  }))
  N(10,j=>seam(j*76+16,u(14,23),32,()=>{
   N(9,()=>{let d=u(-14,18),h=u(-18,-4);line([0,8,d*.3,0,d,h],one(['#274236','#20324f','#357888','#e8c251','#829557']),2.4)})
   o(4,-4,3.8,2.6,'#f2b939');dot(5,-5,1.3,'#fff2aa')
  }))
 }
 if(n===19){
  // Embossed whiplash curves and chamfered paving on the lithograph.
  surface('#957456','#e7cf9e','#dcac72','#bc7146','#815040')
  const k='#59392f',jade='#476f5b'
  strip(10,24,'#814637','#deaf71','#57715d','#647656','#c48a59')
  N(8,j=>seam(j*96,0,79,()=>{
   line([12,-12,-2,10],k,1.2);line([14,-12,0,10],ivory,.97)
   poly([24,0,55,-5,84,0,55,5],j%2?jade:'#ae5947',k,.78)
   o(55,0,14,2.85,'#ecbb6d')
   for(let s of [-1,1])at(48,21,0,s,()=>{
    path('M0 8 C9 -14 46 -11 38 1 Q34 7 27 2 Q35 3 31 -3 Q20 -6 7 8Z','#f9d591',k,.9)
    path('M12 8 Q22 0 35 8 Q26 6 12 8','#cd6246',k,.7)
   },1)
   bloom(48,21,8,'#f6cd83',k,7)
   dot(48,21,3,'#c55940',k,.9)
  }))
  grains(950,['#fff5c052','#39150731'],.85)
 }
 grains(1100,['#fff9cd26','#2e120d1e'],.7)
}
