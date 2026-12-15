OddPair.register('Lighthouse Cove','#ffda38',[
  ['stripe','easy','color','The third stripe turned white'],
  ['emblem','easy','added','The sail gained a round emblem'],
  ['gull','medium','count','One gull flew away'],
  ['claw','medium','shape','The left claw points down'],
  ['lamp','medium','detail','The lighthouse went dark'],
  ['buoy','medium','moved','The buoy drifted to the right'],
  ['cloud','hard','missing','A little cloud faded'],
  ['starfish','hard','color','The starfish turned purple']
],function lighthouseCove(variant,spot,[violet,salmon,apricot,gold,red,sea,rock,paper]){
  const {ink,repeat,rect,dot,path,line,ring,at,fade,star,shine,shade,grad,glow,cloud,wood,leaf,face,skyStars,random}=OddPair.art;
  const rng=random(658);
  const gull=(x,y,z)=>at(x,y,line('M-6 0v-18M5 0v-18',gold,4)+path('M12 -39L38 -32L12 -28',gold)+
    dot(11,-33,15,paper)+dot(-3,-20,23,paper,13)+path('M6 -24Q-15 -39 -36 -24Q-6 -9 6 -24','#879ac0')+dot(16,-36,3,rock),0,z);
  const boat=at(524,349,
    dot(0,32,107,'#203c5b66',7)+line('M4 -137V8',rock,6)+path('M5 -135l52 16 -52 12',red)+
    path('M-4 -119Q-61 -88 -83 -9L-5 -15Z',paper)+path('M-5 -108L-5 -16L-38 -14Z','#ffe2ac')+
    path('M13 -100Q71 -58 75 -5L13 -14',red)+path('M13 -74Q37 -54 55 -25L13 -31Z',apricot)+
    spot('emblem',v=>v?dot(-33,-50,18,sea)+star(-33,-50,12,paper):'')+
    path('M-102 0H92L63 30H-70Z',rock)+line('M-97 4H88',gold,6)+repeat(6,i=>dot(i*24-61,17,5,paper)));
  const lighthouse=at(208,104,
    path('M-37 34H37L72 272H-72Z',paper)+repeat(3,i=>{
      const y=57+73*i,w=40+i*10.7;
      const stripe=c=>path(`M-${w} ${y}h${2*w}l5 35h-${2*w+10}Z`,c);
      return i===2?spot('stripe',v=>stripe(v?paper:red)):stripe(red);
    })+path('M12 34H37L72 272H32Z','#95395645')+
    repeat(2,i=>rect(-10,100+i*73,20,25,rock,9))+rect(-14,233,29,39,rock,11)+dot(7,252,3,gold)+
    rect(-35,-20,70,48,rock,7)+
    spot('lamp',v=>v?rect(-29,-18,58,42,violet):glow(0,5,106)+rect(-29,-18,58,42,gold)+dot(0,3,15,paper))+
    (variant.has('lamp')?'':fade(.32,path('M18 -14L640 -83V117L18 20Z',paper)))+
    repeat(4,i=>rect(-31+i*19,-21,5,48,rock))+
    rect(-51,27,102,11,rock,4)+line('M-48 25V11H48V25',rock,3)+
    path('M-45 -19Q-24 -47 0 -50Q24 -47 45 -19Z',red)+rect(-44,-25,88,7,rock,3)+line('M0 -68V-44',rock,5)+dot(0,-66,7,gold));
  function boulder(x,y,z,c){
    return at(x,y,path('M-72 10L-47 -28L-14 -39L40 -35L70 4L51 23L-51 27Z',c)+
      path('M-72 10L-47 -28L-14 -39L40 -35L12 -18L-38 -13Z','#fff3da40')+
      path('M20 24L40 -35L70 4L51 23Z','#14265044')+dot(-36,0,4,'#fff4d33d'),0,z);
  }
  function claw(y,angle){
    return at(0,y,line('M31 0Q9 14 0 0',red,8)+path('M0 5Q-28 1 -17 -25L-4 -12L6 -29Q24 -4 0 5Z',red),angle);
  }
  const crab=at(304,529,shade(0,29,74)+repeat(3,i=>line('M-28 0l-23 '+(13*i)+'M28 0l23 '+(13*i),red,7))+
    spot('claw',v=>at(-52,-8,claw(v?17:-4,v?118:0)))+
    at(52,-12,claw(0,0),0,'-1 1')+dot(0,0,42,red,26)+dot(0,9,29,salmon,14)+
    [-1,1].map(i=>dot(i*16,-24,12,paper)+dot(i*16,-23,6,rock)).join('')+line('M-6 2q6 7 12 0',rock));
  return rect(0,0,800,314,grad('sky'))+skyStars(33,60,177)+glow(636,238,187)+dot(636,238,77,grad('light'))+
    fade(.65,cloud(717,136,1.4,apricot)+cloud(42,180,.83,salmon)+cloud(466,80,1,salmon))+
    spot('cloud',v=>v?'':cloud(358,243,.55,paper))+
    repeat(5,i=>at(319+i*78,80+i*39%100,line('M-18 -5Q-6 -7 0 3Q7 -9 19 -9',rock,4),i*13-20,.6+i%2*.32))+
    path('M294 313Q354 246 454 302L573 306Q734 284 800 206V322Z',violet)+
    repeat(13,i=>at(658+i*13,298-i*3,path('M-12 0L0 -41L12 0Z',violet)))+
    rect(0,308,800,295,grad('teal'))+rect(0,309,800,4,salmon)+
    repeat(100,i=>rect(rng()*800,314+rng()*223,8+rng()*62,2+rng()*3,i%2?'#ffefce66':'#336598',3))+
    repeat(23,i=>rect(579+rng()*86,312+i*6,10+rng()*52,4,i%2?apricot:salmon,2))+
    lighthouse+at(78,328,rect(-45,-28,106,66,paper)+path('M-58 -24L-10 -72H22L72 -24Z',red)+rect(-21,-10,25,47,rock,6)+rect(21,-10,17,21,rock))+
    repeat(9,i=>boulder(i*40,388+Math.sin(i*2)*28,1.1,i%2?rock:'#48537d'))+
    repeat(6,i=>leaf(15,376,60+i*15,i*18-41,sea))+boat+
    spot('buoy',v=>at(v?488:442,v?462:439,
      dot(0,8,30,'#9acec3',5)+line('M0 3V-38',rock,4)+dot(0,-34,6,gold)+path('M-22 8L-10 -18H10L22 8Z',red)+rect(-16,-8,32,7,paper)))+
    [709,770].map((x,i)=>at(x,398+i*39,wood(-21,0,42,150)+dot(0,0,21,apricot,6)+repeat(3,j=>rect(-24,j*8+28,48,7,gold,3)))).join('')+
    gull(764,437,.93)+spot('gull',v=>v?'':gull(702,396,1.16))+
    repeat(11,i=>boulder(i*84,563+Math.sin(i*.7)*41,1.44,i%2?rock:'#514c73'))+
    repeat(8,i=>leaf(22,594,104+i*19%67,i*15-32,i%2?sea:rock))+crab+
    spot('starfish',v=>at(637,498,star(0,0,36,v?'#ad61d2':'#ff782c')+repeat(5,i=>at(0,0,dot(0,-14,3,paper),i*72)),24))+
    repeat(15,i=>shine(30+rng()*744,368+rng()*94,i%3?4:10));
});
