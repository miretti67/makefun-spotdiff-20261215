// A harvest parade at sundown, with a pair of uninvited judges.
OddPair.register('Lantern Harvest Fair', '#45ffcf', [
  ['balloon','easy','color','The balloon turned teal'],
  ['sail','hard','detail','Stripes on a sail'],
  ['flag','hard','shape','A forked pennant'],
  ['crow','medium','count','One crow flew away'],
  ['hat','hard','missing','The hat lost its flower'],
  ['lantern','hard','detail','A sun became a moon'],
  ['grin','medium','shape','The pumpkin frowned'],
  ['patch','hard','color','A patch turned purple'],
  ['tap','hard','flip','The tap points right'],
  ['spokes','hard','count','Two more spokes'],
  ['string','hard','count','A bale lost a tie'],
  ['acorn','medium','added','An acorn in the leaves']
], function harvestFair(variant, spot, [sky, peach, honey, gold, red, teal, bark, cream]) {
  const {at, cast, path, rect, dot, line, ring, star, shine, shade, repeat, glow, grad} = OddPair.art;
  const {wood, leaf, random, cloud, ink, label} = OddPair.art;
  const rust = '#bd4230', orange = '#f77826', pine = '#15515b', straw = '#ed9c39';

  function orchard() {
    const rng = random(917);
    function tree(i) {
      const x = i*32, y = 241 + Math.sin(i*.67)*20;
      return at(x,y,rect(-3,-23,6,39,bark) +
        dot(0,-42,24,[rust,orange,red,straw][i%4],27+rng()*32) +
        line('M0 -45V8M-10 -35L0 -24L10 -37',bark,3));
    }
    return rect(0,0,800,600,grad('sky')) + glow(293,142,178) + dot(293,142,55,cream) +
      cloud(39,93,.95,cream) + cloud(418,122,.55,cream) + cloud(659,109,1.1,cream) +
      path('M0 171L125 100L256 180L375 135L476 159L614 119L800 185V315H0','#bc6872') +
      path('M0 198Q145 134 356 210Q626 112 800 167V309H0','#ce663c') +
      repeat(26,tree) + path('M0 253Q311 187 800 270V600H0',straw) +
      path('M0 346Q245 231 800 287V600H0',gold) +
      repeat(9,i=>at(305+i*16,247,line('M0 0L-124 92','#ffe88b77',5))) +
      path('M800 325Q293 254 0 439V600H800',grad('wood')) +
      repeat(105,()=>dot(800*rng(),420+180*rng(),2+6*rng(),'#ffcf6c78',2));
  }

  function windmill() {
    function blade() {
      return rect(-5,-127,10,128,bark,4)+rect(0,-122,31,87,bark,3) +
        rect(3,-118,24,79,cream,2) + repeat(4,i=>rect(2,-106+i*18,27,3,straw));
    }
    return at(136,145,path('M-43 -7L-67 127H65L43 -7Z',cream) +
      path('M14 -7L24 127H65L43 -7','#ffb469') +
      path('M-56 -8L0 -69L56 -8Z',rust) +
      path('M-56 -8L0 -69L19 -8Z',red) + rect(-58,-12,116,10,bark,4) +
      rect(-15,49,30,51,pine,13) + line('M0 53V93M-12 69H12',gold,4) +
      repeat(4,i=>at(0,0,blade() + (i===3 ? spot('sail',v=>v ?
        repeat(3,k=>rect(3,-115+k*27,24,12,red)) : '') : ''),i*90+36)) +
      dot(0,0,20,rust)+dot(0,0,13,gold)+dot(-3,-3,5,cream));
  }

  function balloon() {
    return at(525,73,line('M-14 28L-9 58H9L14 28',bark,3) +
      rect(-12,54,24,17,bark,5)+rect(-14,52,28,6,gold,3) +
      spot('balloon',cool=>path('M-14 40C-96 -34 -29 -57 0 -57C38 -57 86 -27 14 40Z',cool?teal:red)) +
      path('M-8 40C-56 -37 -12 -57 0 -57Q-25 -27 -3 40M8 40C56 -37 12 -57 0 -57Q25 -27 3 40',cream) +
      rect(-16,36,32,9,bark,3)+star(0,-15,13,gold));
  }

  function pennants(x,y,s) {
    return at(x,y,line('M0 0Q120 123 240 0',ink,5) + repeat(7,i=>{
      const t = (i+1)/8;
      const flag = fork => path(fork ? 'M-14 0H14V39L0 26L-14 39Z' : 'M-15 0H15L0 40Z',
        [teal,red,gold,pine,cream,red,teal][i]) + dot(0,8,4,i===4?red:cream);
      return at(240*t,246*t*(1-t),i===3 && s===1 ? spot('flag',flag):flag(false),45-i*15);
    }),0,s);
  }

  function crow(x,y,flip) {
    return at(x,y,line('M-10 -18V0M4 -18V0',ink,5) +
      path('M-13 -30L-46 -22L-36 -12L-11 -17Z',ink) + dot(-3,-24,26,ink,20) +
      dot(14,-43,19,ink)+path('M30 -48L49 -40L30 -36',gold) +
      dot(19,-47,6,cream) + dot(21,-47,3,ink) +
      path('M9 -29Q-3 -39 -30 -18Q-1 -8 9 -29','#494375'),0,flip?'-1 1':1);
  }

  function canopy(x,y,color) {
    return at(x,y,wood(16,46,14,151,bark)+wood(227,46,14,151,bark) +
      rect(16,53,222,29,'#55254188') +
      repeat(7,i=>at(i*37,0,path('M'+(22-i*6)+' 0h31L37 48H0Z',i%2?cream:color) +
        path('M0 47H37V55A18.5 18.5 0 0 1 0 55Z',i%2?honey:color) +
        line('M2 48H35','#761e3636',4))) +
      rect(15,-3,227,10,bark,5) + rect(18,-6,221,5,gold,3));
  }

  function lantern(x,y) {
    return at(x,y,line('M0 -61V-30',bark,4)+glow(0,0,87,.93)+rect(-17,-37,34,75,bark,4) +
      rect(-28,-27,56,56,grad('red'),18)+rect(-20,-28,40,56,red,17) +
      rect(-14,31,28,5,gold,2)+line('M0 38V53',bark,4) + dot(0,53,7,gold,11) +
      (x===69 ? spot('lantern',moon=>moon ?
        path('M8 -17A18 18 0 1 0 16 8Q-8 10 8 -17',cream) :
        star(0,0,21,cream,9,.63)) : shine(0,0,18,cream)));
  }

  function pumpkin(x,y,s,carved=false) {
    return at(x,y,shade(0,32,48,9)+line('M0 -17Q-12 -45 8 -53',pine,10) +
      leaf(0,-31,30,65,teal) + dot(0,0,53,rust,35) +
      repeat(3,i=>dot((i-1)*26,0,24,i===1?'#ff9b27':orange,37)) +
      path('M-49 8Q-36 35 -23 25Q0 42 22 25Q38 33 50 5Q45 46 20 36Q0 43 -21 36Q-45 42 -49 8','#bd35274d') +
      line('M-15 -28Q-31 1 -15 27M15 -28Q31 1 15 27','#ce4a2555',3) +
      line('M-36 -20L-30 -26M-12 -23L-7 -28',honey,5) +
      (carved ? path('M-31 -2L-19 -17L-9 -2M9 -2L19 -17L31 -2',ink) +
        spot('grin',v=>path(v ? 'M-26 23Q0 -11 26 23Q0 14 -26 23' :
          'M-26 6Q0 42 26 6L10 10V16H2V11Z',ink)) : ''),0,s);
  }

  function market() {
    return canopy(-8,248,red) + lantern(69,358) + lantern(195,358) +
      wood(-13,430,261,88,bark) + repeat(3,i=>wood(-13,430+i*30,261,26)) +
      repeat(3,i=>pumpkin(29+i*89,427,.84)) +
      pumpkin(68,503,1.15,true) + pumpkin(163,508,.78);
  }

  function wheel(x,y,change) {
    const spokes = more => repeat(more?8:6,i=>at(0,0,rect(-3,-41,6,44,gold,3),i*(more?45:60)));
    return at(x,y,shade(0,47,55)+dot(0,0,42,'#69243977')+
      (change?spot('spokes',spokes):spokes(false)) +
      ring(0,0,43,bark,13)+ring(0,0,38,cream,3)+dot(0,0,14,teal)+dot(0,0,8,cream));
  }

  function cart() {
    return canopy(543,216,teal) + crow(656,213,true) + spot('crow',v=>v?'':crow(742,213,true)) +
      lantern(590,326) + rect(646,296,108,114,grad('wood'),27) +
      repeat(4,i=>rect(661+i*24,302,4,105,bark,2)) +
      repeat(2,i=>rect(640,314+i*65,120,13,ink,5)) +
      dot(698,354,18,gold) + spot('tap',right=>at(698,354,
        line('M0 0H-36V12',cream,10)+line('M-17 0V-13M-27 -13H-7',gold,7),0,right?'-1 1':1)) +
      rect(541,406,248,68,pine,8)+wood(535,397,261,20) +
      label(664,456,'CIDER',37,cream) + shine(565,430,11,gold)+shine(766,430,11,gold) +
      wheel(581,490,false)+wheel(746,490,true);
  }

  function sunflower(x,y,s) {
    return at(x,y,repeat(11,i=>at(0,0,dot(0,-18,7,gold,14),i*360/11)) +
      dot(0,0,16,bark) + ring(0,0,10,rust,3),0,s);
  }

  function scarecrow() {
    const strawEnds = repeat(7,i=>at(0,0,rect(-4,0,8,49,gold,3),-38+12*i));
    return at(385,294,wood(-10,66,21,212) + at(0,47,wood(-144,-7,288,15),-5) +
      at(-103,55,strawEnds,73) + at(103,38,strawEnds,-90) +
      path('M-34 27L-118 39L-107 91L-49 76L-61 153L65 153L49 79L113 74L116 16L37 25',grad('teal')) +
      line('M-100 39L-90 91M97 22L96 73M-53 136H59',sky,6) +
      repeat(3,i=>dot(0,80+i*23,6,gold)) +
      spot('patch',purple=>at(37,107,rect(-16,-16,32,32,purple?'#743d90':peach,2) +
        line('M-10 -10L10 10M10 -10L-10 10',cream,3),14)) +
      path('M-44 34Q-12 52 42 29L44 59Q-2 76 -44 61L-71 108L-78 86L-99 87Z',red) +
      dot(-43,52,15,rust) + at(-53,-20,strawEnds,58) + at(53,-20,strawEnds,-58) +
      dot(0,-6,73,'#e8964a',62)+dot(0,-10,71,honey,59) +
      repeat(2,i=>at(i*65-33,-11,dot(0,0,11,ink) + dot(3,-3,3,cream) + dot(0,22,12,'#fe8660',6))) +
      path('M-10 7L2 -13L13 7',orange) + line('M-23 19Q0 43 23 19M-16 19L-21 30M12 24L17 33M0 26V36',bark,4) +
      at(0,-58,path('M-60 1L-35 -59L32 -72L59 3Z',straw) +
        line('M-27 -49L22 -59M-6 -45L31 -52',gold,4) +
        path('M-45 -36H44L51 -15H-55Z',red) + dot(0,-4,98,gold,20) +
        dot(0,3,96,straw,15)+line('M-64 4Q0 16 64 4',honey,3) +
        spot('hat',gone=>gone?'':sunflower(48,-24,.84)),8));
  }

  function bales() {
    const rng = random(111);
    function bale(x,y,s,change) {
      return at(x,y,shade(0,39,99)+rect(-92,-40,184,80,straw,13) +
        rect(-92,-40,184,60,gold,13) +
        repeat(61,()=>rect(rng()*150-84,rng()*68-34,rng()*21+6,3,rng()>.5?honey:'#cd6f30',2)) +
        rect(46,-41,9,81,bark,3) + (change ? spot('string',gone=>gone?'':rect(-55,-41,9,81,bark,3)) :
          rect(-55,-41,9,81,bark,3)),0,s);
    }
    return bale(319,501,1.12,true) + bale(466,515,.81,false) +
      sunflower(381,482,.78) + pumpkin(466,451,.74) + pumpkin(360,539,.86);
  }

  function fallenLeaves() {
    const rng = random(105);
    return repeat(23,i=>at(800*rng(),549+47*rng(),
      leaf(0,0,26+rng()*27,0,[gold,red,orange][i%3]),rng()*320)) +
      spot('acorn',v=>v?at(630,554,dot(0,0,18,bark,24) + rect(-22,-20,44,15,gold,7) +
        line('M0 -18v-9',bark,5)+dot(-6,6,4,peach,7),32):'');
  }

  return orchard() + cast(windmill() + balloon()) + pennants(206,-22,1) + pennants(594,-11,.9) +
    cast(market() + cart()) + cast(scarecrow() + bales()) + fallenLeaves();
});
