OddPair.register('Bakery Window','#ff5590',[
  ['candle','easy','count','Five candles became four'],
  ['icing','easy','color','Pink icing turned blue'],
  ['mouse','medium','missing','The little mouse hid'],
  ['clock','medium','detail','The clock hands moved'],
  ['sign','easy','shape','A heart replaced the star'],
  ['bread','hard','count','A baguette lost one cut'],
  ['knob','hard','shape','A new knob on the teapot'],
  ['cherry','medium','missing','A cupcake lost its cherry'],
  ['street','hard','detail','The street lamp went out']
],function bakeryWindow(variant,spot,[plum,rose,honey,gold,red,teal,choc,paper]){
  const {ink,repeat,rect,dot,path,line,ring,at,fade,label,star,shine,shade,grad,glow,wood,face,flame,random}=OddPair.art;
  const rng=random(60),pink='#ff93ab';
  function candle(x){
    return at(x,226,glow(0,-30,32)+rect(-5,-21,10,26,teal,2)+line('M-4 -5l8 -6m-8 -3l8 -6',paper,3)+flame(0,-21,gold,.75));
  }
  function tier(w,h,c){
    return rect(-w/2,0,w,h,grad('wood'),7)+rect(-w/2,h*.58,w,9,pink)+
      rect(-w/2-3,0,w+6,16,c,6)+repeat(w/20,i=>dot(10+i*20-w/2,14,10,c,8+i%2*7))+
      repeat(w/20,i=>dot(10+i*20-w/2,h-6,4,paper));
  }
  const cake=at(165,353,shade(0,59,111)+path('M-16 0Q0 45 -51 49V56H51V49Q0 45 16 0',teal)+rect(-107,0,214,14,teal,7)+
    at(0,-67,tier(180,68,pink))+at(0,-128,tier(120,62,paper))+face(0,-29,1.25)+
    repeat(5,i=>star(i*36-72,-56,8,red)));
  function donut(x,y,c,change){
    const icing=color=>ring(0,0,21,color,20);
    return at(x,y,shade(0,30,34)+ring(0,3,22,'#bd582e',25)+
      (change?spot('icing',v=>icing(v?'#46bfff':pink)):icing(c))+
      repeat(13,i=>at(0,0,rect(-4,14+i%3*4,9,4,[paper,red,gold,teal][i%4],2),i*28)));
  }
  function cupcake(x,y,change){
    const cherry=dot(0,-58,11,red)+dot(-3,-62,3,paper)+line('M2 -66q3 -13 12 -13',choc);
    return at(x,y,shade(0,15,34)+path('M-27 -18L-19 16H19L27 -18Z',teal)+
      repeat(5,i=>rect(-18+8*i,-12,4,23,'#fff9b680',2))+
      repeat(3,i=>rect(-31+7*i,-29-12*i,62-14*i,20,i===1?pink:paper,9))+
      (change?spot('cherry',v=>v?'':cherry):cherry));
  }
  function baguette(x,y,a,change){
    return at(x,y,rect(-24,-145,48,170,'#b74926',24)+rect(-23,-145,41,167,grad('light'),22)+
      repeat(4,i=>{
        const cut=line('M-16 '+(-117+i*29)+'l27 12','#c0582c',9);
        return i===1&&change?spot('bread',v=>v?'':cut):cut;
      }),a);
  }
  const street=at(673,144,rect(-6,15,12,145,ink)+
    spot('street',v=>v?rect(-21,-24,42,51,plum):glow(0,0,75)+rect(-21,-24,42,51,gold)+dot(0,0,14,paper,20))+
    rect(-24,22,48,8,ink,4)+[-22,20].map(x=>rect(x,-25,5,50,ink)).join('')+path('M-33 -24L0 -54L33 -24Z',ink)+dot(0,-54,5,gold));
  const windowArt=rect(511,0,289,306,'#565287')+path('M515 221L596 152L720 234L800 174V304H515Z','#bbbdea')+
    rect(510,256,290,42,paper)+street+repeat(63,i=>dot(520+rng()*280,rng()*262,1+rng()*3,paper))+
    wood(509,277,291,21)+wood(559,0,15,282)+wood(511,67,289,14)+
    [0,1].map(i=>at(i?800:497,0,repeat(6,j=>path(`M${j*17} 0Q${j*15} 102 ${j*4} 136L${j*11} 277H0V0`,j%2?red:paper)).split('</path>').join(''),0,i?'-1 1':1)).join('');
  const teapot=at(385,363,shade(0,46,75)+ring(50,-5,32,teal,12)+
    path('M-28 27Q-65 23 -83 -31L-67 -36Q-54 -14 -26 -15',teal)+dot(0,0,57,teal,46)+
    dot(0,-36,39,teal,17)+rect(-41,-34,82,7,gold,3)+spot('knob',v=>v?star(0,-58,17,gold):dot(0,-58,13,red))+
    star(0,1,26,paper,7,.62)+dot(0,1,10,gold));
  const mouse=spot('mouse',v=>v?'':at(91,512,
    line('M0 19Q-60 34 -47 -4',pink,5)+dot(0,13,24,'#88708a',28)+
    [-1,1].map(i=>dot(i*19,-26,14,'#af96a2')+dot(i*19,-26,9,pink)).join('')+
    dot(0,-9,27,'#af96a2',22)+face(0,-13)+dot(0,-6,4,ink)));
  return rect(0,0,800,600,grad('wall'))+repeat(23,i=>rect(i*35,0,18,386,'#ffd9831a'))+windowArt+
    at(125,86,dot(4,8,65,choc)+dot(0,0,65,gold)+dot(0,0,56,paper)+repeat(12,i=>at(0,0,rect(-2,-52,4,10,choc,2),30*i))+
      spot('clock',v=>line(v?'M-24 -13L0 0L20 -35':'M0 -39V0L24 14',choc,7))+dot(0,0,6,red))+
    at(363,108,line('M-65 -114V0M65 -114V0',choc,7)+wood(-99,-49,198,96,choc)+rect(-92,-40,184,80,teal,12)+
      spot('sign',v=>v?path('M0 27C-69 -12 -22 -47 0 -18C22 -47 69 -12 0 27',pink):star(0,0,33,gold))+
      [-1,1].map(i=>shine(i*60,0,15)+shine(i*73,-14,7)).join(''))+
    line('M-15 21Q249 387 521 17',choc,4)+repeat(16,i=>{
      const x=i*36-15;
      return at(x,21+732*(i/15)*(1-i/15),glow(0,10,23)+dot(0,9,7,paper,10));
    })+
    rect(0,408,800,192,grad('deep'))+wood(0,405,800,32)+
    repeat(5,i=>i===4?spot('candle',v=>v?'':candle(209)):candle(i*22+121))+cake+teapot+
    donut(504,375,pink)+donut(574,375,pink,true)+donut(538,319,choc)+
    baguette(669,422,-19)+baguette(706,420,3,true)+baguette(751,421,21)+
    rect(616,390,184,63,grad('clay'),17)+repeat(4,i=>rect(619,394+i*15,181,6,gold,3))+
    wood(0,546,800,63,'#cd6841')+repeat(4,i=>cupcake(247+71*i,528,i===1))+
    at(545,517,shade(0,26,81)+rect(-67,-13,134,39,grad('wood'),13)+dot(0,-12,68,gold,23)+dot(0,-12,59,red,16)+
      repeat(6,i=>line('M'+(i*16-50)+' 0l19 -24M'+(i*16-30)+' 0l-19 -24',honey,6)))+
    mouse+at(144,499,path('M-44 51Q-64 9 -24 -29L-34 -58H34L24 -29Q64 9 44 51Z',paper)+rect(-30,-35,60,11,red,5)+label(0,20,'Flour',26,choc))+
    repeat(3,i=>at(663+i*49,517+i%2*19,shade(0,24,33)+repeat(5,j=>at((j-2)*14,Math.abs(j-2)*6,dot(0,0,11,grad('light'),25-j%2*5),j*21-42)),i*14-17));
});
