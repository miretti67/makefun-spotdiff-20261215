// A brass telescope, a desk of star charts and a very sleepy astronomer.
OddPair.register('Observatory Loft', '#c580ff', [
  ['saturn', 'medium', 'missing', 'The planet lost its ring'],
  ['book', 'medium', 'color', 'One book changed colour'],
  ['owl', 'easy', 'shape', 'The owl fell asleep'],
  ['globe', 'medium', 'color', 'The continents turned gold'],
  ['rug', 'hard', 'color', 'A diamond changed colour'],
  ['flame', 'easy', 'size + color', 'The flame grew tall and blue'],
  ['lens', 'medium', 'added', 'The telescope got a lens cap'],
  ['stars', 'hard', 'missing', 'A constellation lost a line'],
  ['steam', 'hard', 'count', 'Only two wisps of steam'],
  ['moon', 'hard', 'shape', 'A crescent became gibbous']
], function loft(variant, spot, [night, indigo, pink, gold, red, teal, plum, paper]) {
  const {ink, cast, at, dot, path, rect, ring, line, repeat, fade, shine, star, shade} = OddPair.art;
  const {grad, glow, skyStars, flame, wood, random} = OddPair.art;
  const walnut = '#8c4257';

  function drawMoon(full) {
    const edge = full ? 'Q70 0 0 46' : 'Q-25 18 30 34';
    return at(356, 81, path('M0 -46' + edge + 'A46 46 0 1 1 0 -46', paper), 9);
  }

  function drawDome() {
    const rng = random(49);
    return rect(0, 0, 800, 513, grad('deep')) + skyStars(131, 158, 317) +
      repeat(160, () => {
        const x = rng() * 600;
        return dot(x, 253 - x * .4 + rng() * 74, 1 + rng() * 1.7, '#fffacb66');
      }) + glow(356, 81, 131, .5) + spot('moon', drawMoon) +
      path('M402 104L540 36L414 105', teal) + star(409, 101, 10, paper) +
      path('M0 0H150L240 326H470L611 0H800V479H0Z', grad('wall')) +
      line('M150 0L240 326H470L611 0', plum, 29) + line('M150 0L240 326H470L611 0', gold, 5) +
      repeat(8,i=>at(152+i*11,8+i*40,dot(0,0,7,ink)+dot(0,-1,4,gold))) +
      line('M-12 188A437 449 0 0 1 812 188', ink, 35) + line('M-12 188A437 449 0 0 1 812 188', gold, 5) +
      repeat(8, i => at(0, 171 + 44 * i, ring(16, 0, 12, '#957367') + shine(16, 0, 10, gold) +
        ring(784, 0, 12, '#957367') + shine(784, 0, 10, gold)));
  }

  function drawPlanetMobile() {
    return line('M115 0V60M42 60H204M42 60V184M115 60V126M204 60V165M76 60V218M172 60V177', gold) +
      dot(42, 184, 24, grad('red')) + dot(35,177,6,'#fff1cba0') +
      dot(204, 165, 17, grad('teal'))+shine(199,159,6) + star(76, 218, 17, gold) +
      star(172, 177, 13, paper) + glow(115, 125, 86, .58) + dot(115, 125, 39, grad('red')) +
      line('M86 108q30 9 59 -2M84 143q34 12 59 0', '#ffec9b88', 6) +
      spot('saturn', gone => gone ? '' : at(115, 125,
        line('M-39 -10C-112 2 -32 21 40 10Q88 1 39 -9', gold, 9), -22));
  }

  function drawChart(x, y, angle, z, framed) {
    return at(x, y, wood(-70, -79, 140, 158) + rect(-61, -70, 122, 140, night) +
      ring(0, 0, 54, indigo, 2) + ring(0, 0, 38, indigo, 2) + line('M0 -60V60M-55 0H55', indigo, 2) +
      repeat(4,i=>at(0,0,dot(52,53,3,gold),i*90)) +
      line('M-43 21L-19 -21L18 -34M-43 21L-9 28L31 19', teal,5) +
      (framed ? spot('stars', v => v ? '' : line('M18 -34L31 19', teal, 6)) : '') +
      shine(-43, 21) + shine(-19, -21) + shine(18, -34) + shine(-9, 28) + shine(31, 19), angle, z);
  }

  function drawRug() {
    return repeat(6, i => wood(-10, 449 + i * 30, 820, 28, '#974841')) +
      path('M8 601L136 485H650L782 601Z', red) + path('M72 587L154 493H630L722 587Z', indigo) +
      line('M110 576H681M150 505H636', gold, 3) +
      repeat(11, i => at(145 + 50 * i, 548, shine(0, -31, 9, i % 2 ? teal : pink) +
        (i === 5 ? spot('rug', drawDiamond) : drawDiamond(false)) + shine(0, 0, 11, plum)));
  }

  function drawDiamond(v) {
    return path('M-23 0L0 -20L23 0L0 20Z', v ? pink : gold);
  }

  function drawBooks() {
    return repeat(2, j => at(14, 366 + j * 97, wood(-15, 0, 219, 18) +
      repeat(8, i => {
        const h = 74 - 6 * (i % 4);
        const color = [teal, red, pink, indigo][(i + j) % 4];
        const book = changed => rect(0, -h, 22, h, changed ? gold : color, 3);
        return at(24 * i + 6, 0, (!j && i === 3 ? spot('book', book) : book(false)) +
          line('M4 -7h14M4 ' + (6 - h) + 'h14', gold, 4) + shine(11, 20 - h, 6));
      }))) + wood(78,268,132,15,walnut) + repeat(3, i => at(142, 261 - i * 15,
        rect(-52, -9, 104, 16, i % 2 ? red : teal, 3) + rect(-34, -6, 84, 10, paper, 2)+
        line('M-44 -6V3',gold,3)));
  }

  function drawOwl() {
    const sleepy = line('M-12 0q12 15 24 0', ink, 6);
    return at(242, 240, wood(-72, 64, 144, 16) + dot(0, 18, 47, grad('red'), 52) +
      path('M-45 -7L-44 -45L-4 -20L44 -45L45 -7', red) +
      dot(0, 32, 31, pink, 32) + dot(-40, 32, 12, plum, 24) + dot(40, 32, 12, plum, 24) +
      repeat(4, i => line('M-17 ' + (25 + i * 8) + 'q8 9 17 0q9 9 17 0', walnut, 3)) +
      dot(-22, 0, 24, paper) + dot(22, 0, 24, paper) + at(-22, 0, sleepy) +
      at(22, 0, spot('owl', v => v ? sleepy : dot(0, 0, 15, ink) + dot(5, -5, 5, paper))) +
      path('M-9 12H9L0 23Z', gold) + dot(-17, 64, 11, gold, 6) + dot(17, 64, 11, gold, 6));
  }

  function drawGlobe() {
    return at(118, 461, dot(0, 77, 51, gold, 8) + line('M0 74V57', gold, 8) +
      at(0, 0, ring(0, 0, 65, gold, 5) + line('M0 -76V76', gold, 6) +
        dot(0, 0, 55, grad('teal')) + ring(0,0,55,ink,3) +
        spot('globe', v => path('M-50 -18L-24 -46L3 -40L-9 -9L-28 -6L-23 10ZM6 8L30 -30L51 -7L24 37H8Z',
          v ? gold : '#75ca78')) +
        fade(.46, line('M-54 0H54M-45 -27H46M-46 27H46M0 -54Q-48 0 0 54Q48 0 0 -54', paper, 2)), 27));
  }

  function drawTelescope() {
    const support = 'M290 513L399 306L502 513M399 306V518';
    return shade(397,516,132,13) + line(support, ink, 24) + line(support, '#b76638', 12) +
      line('M325 445H469L399 477Z',ink,10) + line('M325 445H469L399 477Z',gold,4) +
      repeat(3,i=>at(290+i*106,507,rect(-11,-9,22,14,grad('gold'),3),27-i*27)) +
      at(399, 306, rect(-144, -23, 148, 46, grad('teal'), 6) +
        rect(-151, -31, 18, 62, grad('gold'), 6) + rect(-65, -28, 15, 56, gold) +
        rect(-12, -39, 229, 78, grad('gold'), 7) +
        rect(-11,-35,223,9,'#fff7c878',4) + rect(-11,21,223,15,'#7b19334d',4) +
        repeat(4, i => rect(i * 64, -43, 14, 86, plum, 3) + shine(39 + i * 57, 0, 17, walnut)) +
        dot(215, 0, 26, gold, 50) + dot(221, 0, 23, night, 45) +
        spot('lens', v => dot(224, 0, 19, v ? indigo : teal, 39) +
          (v ? shine(224, 0, 18, gold) : dot(221, -14, 6, paper, 15))), -37) +
      dot(399, 306, 36, walnut) + ring(399, 306, 28, gold, 6) + star(399, 306, 20, gold);
  }

  function drawRocket() {
    return at(723, 317, wood(-94, 13, 173, 15) + path('M-40 13L0 -40L40 13L0 3Z', red) +
      path('M-14 7Q-32 -45 0 -95Q32 -45 14 7Z', paper) +
      path('M-15 -64L0 -95L15 -64Z', red) + dot(0, -39, 14, gold) + dot(0, -39, 9, indigo) +
      shine(-3, -42, 4) + rect(-13, -6, 26, 7, teal));
  }

  function drawCandle() {
    return glow(562, 366, 101) + dot(562, 430, 37, gold, 8) +
      rect(544, 379, 36, 49, '#f09952', 6) + rect(549, 379, 8, 29, paper, 4) +
      spot('flame', v => flame(562, 382, v ? '#48e4ff' : gold, v ? 1.94 : 1.14));
  }

  function drawTeacup() {
    const steam = line('M0 0c30 -17 -29 -22 0 -40', paper, 6);
    return at(682, 400, dot(0, 30, 58, paper, 7) + ring(41, 8, 17, teal, 8) +
      path('M-39 -8H39Q35 32 0 32T-39 -8', teal) + dot(0, -8, 39, paper, 7) +
      dot(0, -8, 32, plum, 5) + star(0, 12, 13, gold) + at(-26, -20, steam) + at(0, -20, steam) +
      spot('steam', gone => gone ? '' : at(26, -20, steam)));
  }

  function drawDesk() {
    return wood(521, 444, 34, 105) + wood(730, 444, 34, 105) + wood(558, 450, 170, 61) +
      rect(570,467,146,35,walnut,5)+shine(586,484,10,gold)+shine(699,484,10,gold) +
      dot(644, 483, 12, gold) + dot(644, 483, 4, plum) + wood(503, 436, 278, 23);
  }

  return drawDome() + drawRug() + drawChart(685, 131, 6, 1, true) + drawChart(338, 229, -9, .69) +
    drawPlanetMobile() + cast(drawBooks()) + cast(drawOwl() + drawGlobe() + drawTelescope() + drawRocket()) +
    cast(drawDesk()) + drawCandle() + cast(drawTeacup()) +
    repeat(9, i => shine(186 + i * 41, 321 + i * 59 % 121, 4 + i % 6, gold));
});
