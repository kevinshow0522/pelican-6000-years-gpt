// One stop per scene, in editorial order. x,y are lon/lat, except inset symbols.
// The order for Mars is still pending. The rider stops at the museum.
const waypointData=[
 ['撒哈拉',9.5,25.5,'撒哈拉 · 阿杰尔高原'],['乌尔',46.1,30.96],['底比斯',32.61,25.74],['雅典',23.73,37.98],['庞贝',14.49,40.75],
 ['敦煌',94.81,40.04],['贝叶',-.7,49.28],['汴梁',114.35,34.80],['汴梁',114.35,34.80],['临安',120.16,30.25],
 ['巴黎',2.35,48.86],['景德镇',117.20,29.30],['米兰',9.19,45.46],['伊斯法罕',51.67,32.65],['代尔夫特',4.36,52.01],
 ['华县',109.77,34.51],['神奈川',139.60,35.45],['巴黎',2.26,48.9,'巴黎 · 大碗岛'],['圣雷米',4.83,43.79],['巴黎',2.35,48.86],
 ['巴黎',2.35,48.86],['好莱坞',-118.33,34.1],['菲格雷斯',2.96,42.27],['北平',116.40,39.90],['纽约',-74.01,40.71],
 ['月球',360,156,'月球 · 静海基地'],['像素世界',746,151],['地球',916,216,'地球 · 外卖地图'],['国家博物馆',116.407,39.906,'北京 · 国家博物馆'],['火星',1131,117,'火星 · 下一单']
]
const landFrames=[61,67,71,75,79,86,93,100,104,108,115,122,129,134,139,146,151,158,162,166,170,178,185,193,202,209,216,221,226]
function mapTravel(sec){
 const f=sec*30
 let k=0
 while(k<28&&f>=landFrames[k+1]-.0001)k++
 const u=k<28?cl((f-landFrames[k])/(landFrames[k+1]-landFrames[k])):0
 const z=e(156,177,f),v=pulse(1.555,8.045,sec,.465)
 const project=(lo,la)=>[mix(186,610,z)+lo*mix(4.74,4.015,z),mix(646,625,z)-la*mix(7.98,6.22,z)]
 const coords=waypointData.map(([,x,y],j)=>[25,26,27,29].includes(j)?[x,y]:project(x,y))
 function follow(j,r){
  const [x,y]=coords[j],[X,Y]=coords[Math.min(j+1,29)]
  if(j===7||j===19)return [x+25*S(T*r),y+18-18*C(T*r)]
  let h=[30,23,13,-21,83,130,78,0,-6,116,-12,87,34,46,98,35,149,-10,22,0,64,-88,95,150,41,59,-22,40,15][j]
  h*=mix(1,.84,z)
  return [mix(x,X,r),mix(y,Y,r)-4*r*(1-r)*h]
 }
 const [X,Y]=k===28?coords[28]:follow(k,.25*u+.75*sm(u))
 const west=(k<28&&coords[k+1][0]<coords[k][0]-.1)
 // Pan with the miniature on entry and as it approaches Beijing.
 // The map recedes under the growing bicycle without dragging it back.
 const scroll=382*e(90,61,f)-(k>=25?.772*(X-360):0)
 return {f,k,u,v,z,X,Y,west,coords,project,follow,scroll}
}
function neighborhood(){
 const color=grad(0,0,0,720,'#f8f4e9','#f1eee2','#eee7da')
 rect(0,0,1600,720,color)
 for(let j=-2;j<22;j++)for(let l=-1;l<14;l++){
  let x=j*87+8,y=l*61+5
  rect(x,y,79,54,pick(['#f6f1e7','#fbf7ee','#e9eee6','#eef2df','#eee8db','#f5ede2']),null,0,3)
  if(rand()<.45)rect(x+6,y+6,39,22,'#e4dfd29d',null,0,2)
 }
 const river='M-57 292C350 188 499 546 739 421S1149 57 1713 236'
 path(river,null,'#c3e2e9',52);path(river,null,'#a9d7e6',41)
 for(let j=-1;j<9;j++){
  let x=j*260
  line([x+8,-15,x+136,316,x+136,732],'#dedcca',16)
  line([x+8,-15,x+136,316,x+136,732],'#fffefa',13)
 }
 for(let j=0;j<4;j++){
  let x=j*490
  path('M-1 '+(125+j*177)+'l'+(x+269)+' -1 l162 -57h1486',null,'#fffdf8',14)
 }
 path('M-30 572 H689 Q748 572 777 531L963 328Q990 296 1062 296H1670',null,'#fffef7',25)
 path('M-30 572 H689 Q748 572 777 531L963 328Q990 296 1062 296H1670',null,'#f9ca56',9)
 for(let [x,y,n] of [[208,246,0],[933,287,28],[1377,318,5],[747,580,24],[1120,553,12],[504,100,18]]){
  dot(x,y,21,'#ffffff','#61644722',2);routeIcon(n,x,y,26)
 }
}
function worldSheet(){
 if(worldSheet.cache)return worldSheet.cache
 const root=g,save=seed,plate=canvas(3240,2160)
 ctx(plate);seed=11287
 const land=new Path2D()
 for(let pts of shoreAtlas){
  land.moveTo(1620+pts[0]*.09,1215-pts[1]*.135)
  for(let j=2;j<pts.length;j+=2)land.lineTo(1620+pts[j]*.09,1215-pts[j+1]*.135)
  land.closePath()
 }
 paint(null,'#f1ffff20',34,land);paint(null,'#fcfff55e',18,land)
 paint(null,'#82c0cfb5',6,land)
 paint(grad(0,6,0,1790,'#fbfff7','#e0ebd7','#e8edd4','#f5e7ca','#e8ecc9','#d3e3c6','#e8ebcf'),null,1,land)
 g.save();g.clip(land)
 for(let j=0;j<520;j++){
  const x=r(10,3230),y=r(60,1620),d=r(64,183)
  dot(x,y,d,rad(x,y,d,pick(['#80c2a135','#ffdc963e','#fffdf668','#fff6e364','#78b5a428']),'#ffffff00'))
 }
 for(const [x0,y0,len,slope] of [[65,33,34,-.16],[47,36,23,-.24],[77,44,31,.04],[7,46,12,-.02],[95,35,17,-.46],[64,55,24,.29],[-121,42,14,-1.17],[100,55,45,-.10],[88,51,18,-.13],[91,47,13,-.23],[42,12,10,-.8]]){
  for(let j=0;j<len*4;j++){
   const a=r(0,len),x=1620+9*(x0+a),y=1215-13.5*(y0+a*slope+r(-2.3,2.3)),d=r(2,13)
   poly([x-d,y,x,y-d*.9,x+d,y],grad(x-d,y,x+d,y,'#fffff888','#ffffffa0','#a5a37457','#a8a58427'))
  }
 }
 for(const river of [[31,31,32,24,30,20,33,14,32,8,33,3],[121,31,116,30,111,31,107,29,103,28,99,32,94,34],[119,37,115,35,110,35,111,41,106,40,103,36,100,35],[48,30,45,32,40,35,38,37,40,40],[4,52,6,51,7,49,8,47],[51,46,45,49,51,53,48,55,42,57,38,57],[29,45,25,44,20,45,17,48,9,48],[88,22,84,25,80,26,78,30],[-90,30,-91,34,-90,38,-92,42,-93,47]]){
  line(river.map((v,i)=>i%2?1215-13.5*v:1620+9*v),'#80bdd4ad',2.35)
 }
 for(let j=0;j<35000;j++){
  const x=r(0,3240),y=r(0,1800)
  rect(x,y,r(.9,3.2),1.45,j%2?'#64726410':'#ffffff55')
 }
 g.restore()
 for(let [lo,la,label] of [[18,59,'欧   洲'],[89,58,'亚     洲'],[28,12,'非   洲'],[-101,52,'北 美 洲'],[84,10,'印 度 洋'],[-36,27,'大 西 洋'],[147,18,'太 平 洋']]){
  txt(label,1620+9*lo,1215-13.5*la,36,'#517a807d','Thin')
 }
 plate.data();g=root;seed=save;return worldSheet.cache=plate
}
// Label positions move between a detailed Eurasian view and the overseas view.
// Pins remain at the underlying geographic coordinates in both views.
const oldWorldLabels=[[0,144,505],[1,411,451],[2,309,507],[3,323,386],[4,172,391],[5,604,235],[6,95,153],[7,807,256],[9,824,458],[10,75,241],[11,695,490],[12,265,211],[13,521,404],[14,254,133],[15,623,415],[16,841,304],[18,85,325]]
const wideLabels=[[0,565,530],[1,872,477],[2,723,533],[5,952,285],[7,1102,477],[10,573,252],[11,1031,533],[16,1180,419],[21,132,461],[22,520,379],[23,1096,302],[24,281,438],[25,255,139],[26,775,95],[27,927,150],[28,1121,276]]
function travelBadge(j,X,Y,q,opacity){
 if(q.k<j||opacity<=0)return
 const hot=q.k===j||(j===10&&[17,19,20].includes(q.k))||(j===7&&q.k===8)
 let label=waypointData[j][0]
 if(j===23&&q.k===28)return
 const [A,B]=q.coords[j],h=37,w=42+label.length*19
 alpha(opacity,()=>{
  line([A,B,X,Y],'#fcfefbca',3.1)
  line([A,B,X,Y],hot?'#b67600':'#27404c99',1.5)
  dot(A,B,4.8,hot?'#ffb20e':'#fff','#152331',2.6)
  rect(X-w/2,Y-h/2+3,w,h,'#24495a26',null,0,13)
  const dark=j===25||j===26||j===28
  rect(X-w/2,Y-h/2,w,h,hot?'#ffcf36':dark?'#142238':'#fffefa',hot?'#f9fbf5':'#49667329',1.1,13)
  routeIcon(j,X-w/2+18,Y,23)
  txt(label,X+13,Y,18.6,dark&&!hot?'#ffffff':'#182738','Hei')
 })
}
function travelArc(q,j,u,color,w,dash){
 if(u<=0)return
 const a=q.follow(j,0)
 g.save()
 g.beginPath();g.moveTo(...a)
 for(let b=1;b<=38;b++)g.lineTo(...q.follow(j,b*u/38))
 if(dash){g.setLineDash(dash);g.lineDashOffset=-q.f*.48}
 g.lineWidth=w;g.strokeStyle=color;g.stroke();g.restore()
}
function worldMap(q){
 const {z,v,x,y,X,Y,k,u,f,coords}=q
 const plate=worldSheet(),[mx,my]=q.project(0,0),sx=mix(4.74,4.015,z)/9,sy=mix(7.98,6.22,z)/13.5
 const a=e(1.34,1.94,t)*e(8.22,7.72,t)
 if(a<=0)return
 const zoom=1+1.61*(1-a)**2
 alpha(e(0,.28,a),()=>{
  at(X,Y,0,zoom,()=>{
   g.translate(-X,-Y)
   rect(-480,0,2400,720,grad(0,0,150,720,'#b4dce7','#bfe6f0','#a4d1e1'))
   for(let j=0;j<24;j++)line([-480,j*40,1920,j*40],'#fffaff42',1)
   for(let j=-12;j<49;j++)line([j*40,0,j*40,720],'#fffaff42',1)
   g.drawImage(plate,mx-1620*sx,my-1215*sy,3240*sx,2160*sy)
   rect(-480,0,2400,720,grad(0,0,0,720,'#f5ffff48','#ffffff00','#f0ffff00','#ffffff66'))
   alpha(a,()=>{
    for(let j=0;j<k;j++)travelArc(q,j,1,'#fffef5ee',6.6)
    for(let j=0;j<k;j++){
     const special=j>=24
     travelArc(q,j,1,special?'#25395cfb':'#24374aff',3.6,special?[7,7]:null)
     if(!special)travelArc(q,j,1,'#fffcdfb3',1,[3,21])
    }
    const rail=.25*u+.75*sm(u)
    if(k<28){
     travelArc(q,k,rail,'#fffdf7',10)
     travelArc(q,k,rail,'#ff7509',6)
     travelArc(q,k,rail,'#ffd447',3.2)
     for(let l=0;l<8;l++){
      const m=rail-l*.038
      if(m>0)dot(...q.follow(k,m),5.7-.52*l,'#ffad1b')
     }
    }
    if(f>214)alpha(e(214,226,f),()=>{
     travelArc(q,28,1,'#fdfcfc',5,[5,7]);travelArc(q,28,1,'#d65e3c',2.75,[5,7])
     const [mx,my]=coords[29]
     rect(mx-101,my-24,175,48,'#fcf2e4','#ec9460',1.6,21)
     routeIcon(29,mx-75,my,36)
     txt('下一单 · 火星',mx+6,my,18,'#8d422d','Hei')
    })
    for(let j=0;j<=k;j++){
     let [cx,cy]=coords[j]
     dot(cx,cy,4.9,'#fffdf6','#26303c',2.4)
     let q0=cl((f-landFrames[j])/16)
     if(q0<1)alpha(1-q0,()=>dot(cx,cy,6+39*q0,'#ffc51d38','#ff9412',3))
    }
    for(let [j,X,Y] of oldWorldLabels)travelBadge(j,X,Y,q,1-e(.08,.46,z))
    for(let [j,X,Y] of wideLabels)travelBadge(j,X,Y,q,e(.38,.97,z))
   })
  })
 })
}
function mapRibbon(q,shift){
 const {f,k,u,v,z,X,Y}=q
 if(v<=0)return
 alpha(v,()=>{
  at(Math.max(0,-shift),0,0,1,()=>{
  rect(35,29,319,57,'#12203514',null,0,28)
  rect(35,25,319,57,'#fffdf7',null,0,28)
  rect(44,32,45,43,'#ffcd32',null,0,16)
  at(66,54,0,.52,()=>fish(0,0,1,0,'#1c2434'))
  txt('鹈鹕外卖',100,52,23,'#182434','Hei','left')
  line([204,42,204,66],'#cecabe',1)
  dot(223,53,5,'#ed5345')
  txt('实时位置',237,52,19,'#273849','Hei','left')
  })
  const idx=k
  const stop=waypointData[idx],name=stop[3]||stop[0]
  const year=meta[idx][0],place=meta[idx][1]
  at(37+Math.max(0,-shift),568,0,1,()=>{
   rect(0,6,416,115,'#11324024',null,0,20)
   rect(0,0,416,115,'#fffefb',null,0,20)
   rect(14,15,84,84,'#fff2c3',null,0,18)
   routeIcon(idx,56,57,59)
   txt(name,115,38,31,'#18253b','Hei','left',222)
   rect(344,20,56,35,'#152638',null,0,12)
   txt(('0'+(idx+1)).slice(-2),372,36,22,'#ffe48a','Hei')
   txt(year+'   ·   '+place,115,78,18.6,'#3a5366','Hei','left',279)
  })
  if(f>=landFrames[28])alpha(e(225,230,f),()=>{
   rect(801,586,416,68,'#193240',null,0,32)
   routeIcon(28,845,617,43)
   txt('即将送达  ·  撒哈拉岩画展',879,616,23,'#fffbec','Hei','left')
  })
 })
}
function trackingRing(q){
 if(q.v<=0)return
 alpha(e(.94,.998,q.v),()=>{
  const X=q.X,Y=q.Y
  dot(X,Y,66,rad(X,Y,66,'#ffc700','#ffd21b92','#fdb50000'))
  dot(X,Y+4,40,'#2225354d')
  dot(X,Y,40,'#fffef7','#ffbf03',5)
  dot(X,Y,43,null,'#fffbee',1.65)
 })
}
