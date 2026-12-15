// The keeper of the night stacks dozes off halfway through a field guide.
OddPair.register('Midnight Library', '#ff5486', [
  ['shade','easy','color','A globe glows blue'],
  ['moon','medium','shape','The moon grew full'],
  ['folio','hard','detail','A gilt spine gained stripes'],
  ['finial','hard','shape','A star tops the stairs'],
  ['rung','hard','count','One rung is missing'],
  ['moth','medium','missing','A moth flew away'],
  ['ribbon','hard','added','A bookmark in the stack'],
  ['ear','hard','added','A daisy by the ear'],
  ['tail','medium','detail','A stripe on the tail'],
  ['quill','medium','flip','The quill leans left'],
  ['page','hard','detail','A leaf became a butterfly'],
  ['cup','hard','color','The cup turned coral']
], function midnightLibrary(variant, spot, [night, blue, sky, gold, poppy, jade, plum, paper]) {
  const {at, cast, rect, path, line, dot, ring, star, shine, shade, repeat, glow, grad} = OddPair.art;
  const {wood, leaf, skyStars, random, ink, fade} = OddPair.art;
  const brass = '#c37a3e', amber = '#ff913b', pine = '#11505b';
  const cloth = [plum, '#16878b', '#b14a46', '#493b75', '#bc6d3d', pine, '#7d3454'];

  function stacks() {
    const rng = random(1868);
    function book(x, y, c) {
      const h = 54 + Math.floor(rng()*25);
      return at(x,y, rect(0,-h,21,h,c,3) + rect(2,5-h,3,h-8,'#ffdead3b',2) +
        line('M3 '+(9-h)+'h15M3 -8h15',brass,2) +
        (rng() > .6 ? shine(11,-h/2,7,'#efbd76') : rect(8,16-h,6,h-33,'#220f354a',2)));
    }
    return rect(0,0,800,600,night) + repeat(5,j => at(0, 80+j*94,
      repeat(36,i => {
        if (!j && i===32) return rect(704,-70,22,70,'#228084',2) +
          spot('folio', striped => striped ? repeat(4,k=>rect(704,-63+16*k,22,7,gold,2)) :
            star(715,-35,11,gold));
        return i>11 && i<24 ? '' : book(22*i,0,cloth[Math.floor(rng()*cloth.length)]);
      }) + rect(0,0,800,19,plum) + rect(0,0,800,6,brass))) +
      repeat(4,i => at([0,218,563,781][i],0,rect(0,0,20,500,plum)+rect(3,0,4,500,brass))) +
      rect(235,0,330,430,grad('deep')) + line('M248 0V400M552 0V400',brass,4) +
      repeat(2,i=>at(265+i*270,24,shine(0,0,22,gold)+dot(0,0,5,paper)));
  }

  function moonlight() {
    return at(400,158, dot(0,0,149,plum) + ring(0,0,147,brass,6) +
      dot(0,0,134,grad('sky')) + ring(0,0,136,gold,5) +
      repeat(35,i=>at(0,0,dot(0,-128,2,paper),360*i/35)) +
      ring(0,0,120,sky,3) + at(-76,-94,fade(.85,skyStars(481,43,770)),0,.19) +
      glow(-10,-36,98,.82) + spot('moon', full => full ? dot(-10,-36,46,paper) :
        path('M9 -78A46 46 0 1 0 34 -23A39 39 0 0 1 9 -78',paper)) +
      shine(18,-47,11,paper) + shine(-78,-33,9) + shine(66,-68,6) +
      path('M-115 30L-72 -8L-25 38L22 10L42 32L86 -15L116 31A120 120 0 0 1 -115 30',blue) +
      repeat(9,i=>at(22*i-88,60+Math.abs(i-4)*-6,
        rect(-11,0,23,42,night) + path('M-14 0L0 -29L14 0',night) +
        rect(-6,6,5,9,gold,2)+rect(3,6,5,9,amber,2))) +
      path('M-101 67Q0 97 101 67A121 121 0 0 1 -101 67',night) +
      ring(0,0,120,pine,6) + line('M-119 8H119M-91 -79Q-45 0 -91 79M91 -79Q45 0 91 79',pine,6) +
      repeat(8,i=>at(0,0,shine(0,-135,12,gold),i*45)));
  }

  function stairway() {
    function flight(y) {
      const rail = repeat(37,i=>{
        const angle = i*Math.PI/36;
        return (i?'L':'M') + 106*Math.cos(angle)+' '+(4*i+22*Math.sin(angle)-55);
      });
      return at(112,y,repeat(10,i=>{
        const a = (i/9)*Math.PI;
        const x = Math.cos(a)*106, depth = Math.sin(a)*22;
        return at(0,16*i,path('M0 0L'+x+' '+depth+'v11L0 13Z',brass) +
          line('M0 0L'+x+' '+depth,paper,3) + rect(x-3,depth-55,6,55,pine,3) +
          dot(x,depth-52,5,gold));
      }) + line(rail,pine,12) + at(0,-3,line(rail,gold,4)));
    }
    return rect(100,-4,24,443,grad('gold'),10) +
      repeat(6,i=>rect(95,i*72,34,12,pine,4)) + flight(43) + flight(200) + flight(357) +
      spot('finial', changed => changed ? star(218,130,25,gold) :
        dot(218,130,19,grad('gold')) + shine(212,123,6));
  }

  function ladder(x,y,angle,scale) {
    return at(x,y,repeat(9,i=> i===4 && scale===1 ?
      spot('rung', gone=>gone?'':wood(-3,21+43*i,76,11,'#df924b')) :
      wood(-3,21+43*i,76,11,'#df924b')) +
      repeat(2,i=>at(i*70,0,rect(-7,0,14,410,grad('wood'),6) +
        rect(-6,3,4,403,gold,2)+ring(0,8,9,gold,4))),-angle,scale);
  }

  function globe(x, y, size, variable) {
    const glass = cool => dot(0,0,37,cool ? '#74ffff' : paper) +
      dot(-11,-12,10,'white') + ring(0,0,37,cool ? sky : gold,4);
    return at(x,y,glow(0,0,113) + (variable ? spot('shade',glass) : glass(false)) +
      rect(-21,32,42,12,grad('gold'),6) + dot(0,47,10,gold),0,size);
  }

  function readingLight() {
    function moth(x,y,a) {
      return at(x,y,path('M0 0Q-35 -28 -24 -5L-9 11L0 4L9 11L24 -5Q35 -28 0 0',paper) +
        dot(0,2,4,brass,10) + dot(-15,-3,4,amber)+dot(15,-3,4,amber),a);
    }
    return line('M81 0V66M584 0V66',ink,5) + rect(65,36,32,19,grad('gold'),5) +
      globe(81,82,1,true) + globe(584,89,.78,false) +
      shade(631,484,66,14) + dot(631,478,57,grad('gold'),13) +
      rect(622,339,18,138,grad('gold'),6) + dot(631,418,16,gold,25) +
      globe(631,309,1.18,false) + ring(631,308,55,brass,4) +
      spot('moth',gone => gone ? '' : moth(559,243,-32)) +
      moth(622,217,18) + moth(557,300,25);
  }

  function nook() {
    return rect(143,308,448,197,plum,79) + rect(151,296,432,182,grad('teal'),72) +
      repeat(5,i=>at(217+74*i,343,line('M-14 -12L14 12M14 -12L-14 12',pine,3)+dot(0,0,7,gold))) +
      rect(126,435,465,66,pine,30)+rect(130,430,459,47,jade,24) +
      line('M148 456H574',paper,4) +
      repeat(20,i=>shine(161+i*21,467,5,pine));
  }

  function fox() {
    return at(375,387,shade(12,57,180,18) + dot(51,0,110,amber,60) +
      path('M-117 -15Q-151 -45 -145 -102Q-102 -93 -81 -60L-37 -60Q-7 -98 12 -98L6 -18',amber) +
      path('M-121 -42L-135 -85L-93 -53M-30 -52L2 -82L-6 -33','#a33b40') +
      path('M-147 0Q-130 -83 -65 -66Q-11 -79 19 0Q-58 94 -147 0',amber) +
      path('M-149 -5Q-103 -36 -67 12Q-32 -35 20 -6Q-3 39 -67 47Q-132 35 -149 -5',paper) +
      line('M-119 -8q14 17 29 0M-46 -8q14 17 29 0',ink,5) +
      dot(-68,14,10,ink,7)+line('M-68 18v7q-9 10 -18 0M-68 25q9 10 18 0',ink,3) +
      dot(-120,10,10,'#ff9176',5)+dot(-17,10,10,'#ff9176',5) +
      ring(-105,-5,26,plum,5)+ring(-32,-5,26,plum,5)+line('M-79 -5q10 -9 21 0',plum,5) +
      spot('ear',flower=>flower ? repeat(7,i=>at(-13,-53,dot(0,-14,7,paper,11),i*360/7)) +
        dot(-13,-53,10,gold) : '') +
      line('M-82 -62l5 13M-67 -63v15M-52 -62l-5 13','#dc602e',6) +
      dot(-113,49,27,paper,13)+dot(-15,49,27,paper,13)+
      path('M49 21C144 6 162 4 169 -44C229 53 97 85 10 44Z','#e55b2c') +
      path('M13 43Q43 8 90 16L76 30L92 35L75 41L85 58Q34 58 13 43',paper) +
      spot('tail', stripe=>stripe ? path('M119 10Q142 19 147 44L122 54Q119 29 98 15',plum) : ''));
  }

  function desk() {
    const volume = (w,c) => rect(-w,0,2*w,32,c,7) + rect(12-w,5,2*w-13,21,paper,4) +
      line('M'+(20-w)+' 13h'+(w*1.7),'#d99a59',2);
    return wood(-8,486,822,124,plum) + rect(0,494,800,79,grad('wood')) +
      repeat(4,i=>at(57,520-33*i,volume(86-i*7,cloth[i+1]),i%2?-3:2)) +
      spot('ribbon',added=>added ? path('M52 466H84V518L68 502L52 518',poppy)+shine(68,482,9) : '') +
      repeat(3,i=>at(764,480-i*32,volume(74-i*6,cloth[i+3]),-3)) +
      shade(197,565,51) + spot('quill', left=>at(197,520,
        leaf(0,0,105,0,paper)+line('M0 5V-86',brass,3),left?-32:32)) +
      rect(166,522,62,41,grad('teal'),12)+rect(175,512,44,15,ink,5)+shine(197,544,13,gold) +
      shade(391,564,137,24)+rect(261,490,262,80,poppy,8) +
      path('M266 483Q340 469 392 493Q431 472 515 483V560Q438 550 392 568Q345 550 266 560Z',paper) +
      line('M392 495V565',brass,4) + repeat(6,i=>rect(286,493+i*10,72+i%3*7,4,plum,2)) +
      spot('page',v=>v?dot(441,520,13,poppy,20)+dot(469,520,13,poppy,20)+dot(455,520,5,ink,16):
        leaf(442,546,56,30,pine)) +
      dot(660,563,77,paper,14) + ring(702,527,22,gold,9) +
      spot('cup',v=>rect(610,494,97,68,v?poppy:grad('teal'),22)) +
      dot(658,496,48,paper,11)+dot(658,497,40,plum,7) + star(658,534,21,gold);
  }
  return stacks() + moonlight() + cast(stairway() + ladder(644,99,11,1) +
    ladder(191,189,13,.54)) + nook() + readingLight() + cast(fox()) + cast(desk());
});
