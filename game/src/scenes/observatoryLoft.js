OddPair.register('Observatory Loft','#c580ff',[
  ['saturn','medium','missing','The planet lost its ring'],
  ['book','medium','color','One book changed colour'],
  ['owl','easy','shape','The owl fell asleep'],
  ['globe','medium','color','The continents turned gold'],
  ['rug','hard','color','A diamond changed colour'],
  ['flame','easy','size + color','The flame grew tall and blue'],
  ['lens','medium','added','The telescope got a lens cap'],
  ['stars','hard','missing','A constellation lost a line'],
  ['steam','hard','count','Only two wisps of steam'],
  ['moon','hard','shape','A crescent became gibbous']
],function observatoryLoft(variant,spot,[night,indigo,rose,gold,red,teal,plum,paper]){
  const {ink,repeat,rect,dot,path,line,ring,at,fade,star,shine,shade,grad,glow,wood,flame,skyStars}=OddPair.art;
  const dome=rect(0,0,800,600,grad('wall'))+
    repeat(22,i=>at(393,497,rect(0,-711,7,716,'#1f184849'),i*9-90))+
    path('M151 0H610L480 337H266Z',night)+at(228,0,skyStars(13,145,522),0,.41)+
    line('M151 0L266 337H480L610 0',plum,22)+line('M151 0L266 337H480L610 0',gold,4)+
    line('M-70 410Q-9 -75 383 -71Q831 -91 861 409',plum,52)+
    line('M-70 410Q-9 -75 383 -71Q831 -91 861 409',gold,5)+glow(358,82,103,.4)+
    spot('moon',v=>at(358,82,path(v?'M4 -45A45 45 0 1 0 4 45Q70 12 4 -45':'M4 -45A45 45 0 1 0 30 33Q-29 28 4 -45',paper)));
  const mobile=at(114,124,line('M0 -130V-28M-76 43V-60H92V41',gold,3)+
    dot(-76,46,24,grad('red'))+dot(92,38,17,teal)+dot(0,0,36,grad('light'))+
    spot('saturn',v=>v?'':at(0,0,line('M-34 -9Q-90 -4 -43 7Q0 18 47 8Q92 -2 34 -9',rose,8),-22))+
    line('M-32 18V100M47 16V62',gold,2)+star(-32,98,18,gold)+star(47,67,13,paper));
  function poster(x,y,s,framed){
    return at(x,y,wood(-72,-78,144,156)+rect(-62,-68,124,136,night)+
      ring(0,0,53,indigo,2)+ring(0,0,37,indigo,2)+
      line('M-38 16L-12 -21L24 -31M33 19L-4 26L-38 16',teal,3)+
      (framed?spot('stars',v=>v?'':line('M24 -31L33 19',teal,4)):line('M24 -31L33 19',teal,4))+
      [[-38,16],[-12,-21],[24,-31],[33,19],[-4,26]].map(([a,b])=>shine(a,b,10,gold)).join('')+
      at(-52,-61,skyStars(99,36,869),0,.13),framed?4:-8,s);
  }
  const owl=at(243,252,wood(-72,55,143,17)+dot(0,13,49,'#9c5266',55)+
    dot(0,25,33,rose,36)+repeat(4,i=>line('M-19 '+(19+8*i)+'q6 7 12 0t12 0t12 0',plum,2))+
    path('M-48 34L-54 -56L-13 -39H14L54 -56L48 34Q31 -5 0 12Q-27 -5 -48 34',plum)+
    dot(-21,-12,24,paper)+dot(21,-12,24,paper)+line('M-35 -9q14 14 27 0',ink,5)+
    spot('owl',v=>v?line('M8 -9q14 14 27 0',ink,5):dot(21,-12,15,ink)+dot(26,-16,5,paper))+
    path('M-9 2H9L0 14',gold)+dot(-17,59,11,gold,6)+dot(17,59,11,gold,6));
  function books(y,n){
    return repeat(n,i=>{
      const h=57+(i*31+y)%34;
      const book=c=>at(20+i*24,y-h,rect(0,0,22,h,c,3)+rect(3,6,16,4,gold)+rect(4,h-11,14,4,gold)+shine(11,23,6,paper));
      return i===3&&y===366?spot('book',v=>book(v?teal:red)):book([rose,teal,indigo,red,'#985668'][(i+y)%5]);
    })+wood(6,y,n*24+26,18);
  }
  const globe=at(120,460,shade(0,90,72)+rect(-8,31,16,55,grad('gold'))+dot(0,86,44,gold,8)+
    ring(0,0,70,gold,5)+line('M-40 71L40 -71',gold,6)+dot(0,0,60,grad('teal'))+
    spot('globe',v=>path('M-52 -23L-30 -44L-8 -44L15 -28L-4 -3L-27 -6L-21 8L-39 4ZM4 4L42 -8L48 18L17 48L12 26Z',v?gold:'#8cdc89'))+
    line('M-58 -14Q-14 28 50 25M-44 -39Q12 -4 56 0','#fff6bd66',2));
  const scope=at(398,312,shade(0,194,140)+
    line('M-108 195L0 9L104 195M0 24V179',plum,24)+line('M-108 195L0 9L104 195M0 24V179','#cf6c39',12)+
    at(0,0,rect(-134,-16,100,32,teal,4)+rect(-142,-22,18,44,grad('gold'),5)+
      rect(-74,-26,123,52,grad('light'),8)+rect(-72,-25,13,50,plum)+
      rect(0,-40,204,80,grad('light'),12)+repeat(3,i=>rect(10+i*82,-43,16,86,plum,3))+
      repeat(4,i=>shine(41+34*i,0,i%2?10:17,'#a55539'))+rect(176,-48,33,96,grad('gold'),5)+
      dot(207,0,21,plum,49)+dot(208,0,15,teal,41)+dot(209,-16,6,paper,17)+
      spot('lens',v=>v?rect(193,-49,26,98,plum)+dot(218,0,20,indigo,49)+shine(217,0,15,gold):''),-38)+
    dot(0,0,33,plum)+dot(0,0,23,gold)+star(0,0,15,red));
  const rocket=at(728,328,path('M-13 -28L-40 0V12L0 0L40 12V0L13 -28',red)+
    path('M-12 0Q-32 -49 0 -100Q32 -49 12 0Z',paper)+path('M-14 -71L0 -101L14 -71Z',red)+dot(0,-45,13,gold)+dot(0,-45,9,indigo));
  const desk=wood(526,454,32,96)+wood(735,454,32,96)+wood(509,439,286,26)+
    at(565,431,dot(0,1,36,gold,8)+rect(-18,-51,36,51,paper,6)+glow(0,-62,69,.65)+
      spot('flame',v=>v?flame(0,-48,'#62ddff',1.96):flame(0,-48,gold)))+
    at(681,432,dot(0,0,52,paper,7)+ring(37,-19,14,teal,7)+path('M-35 -38H35Q34 4 0 3Q-32 4 -35 -38',teal)+
      dot(0,-38,35,paper,6)+dot(0,-38,29,plum,4)+star(0,-16,12,gold)+
      repeat(3,i=>{
        const steam=line('M'+(i*19-19)+' -51q12 -11 0 -21t0 -19',paper,4);
        return i===2?spot('steam',v=>v?'':steam):steam;
      }));
  return dome+rect(0,449,800,160,grad('wood'))+repeat(6,i=>rect(0,458+i*29,800,4,plum))+
    path('M160 475H620L765 600H12Z',red)+path('M179 490H609L708 588H70Z',indigo)+
    repeat(9,i=>{
      const tile=c=>at(151+i*61,552,path('M-27 0L0 -23L27 0L0 23Z',c)+shine(0,0,11,plum));
      return i===4?spot('rug',v=>tile(v?rose:gold)):tile(gold);
    })+
    poster(685,130,1,true)+poster(336,226,.78,false)+mobile+books(366,8)+books(465,11)+owl+globe+
    scope+wood(594,335,208,17)+rocket+desk;
});
