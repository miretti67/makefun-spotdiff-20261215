OddPair.register('Glasshouse Morning', '#00f1cc', [
  ['heart', 'easy', 'color', 'The sunflower centre turned pink'],
  ['spout', 'easy', 'missing', 'The watering can lost its spout'],
  ['snail', 'medium', 'missing', 'The snail slid away'],
  ['ropes', 'medium', 'moved', 'A hanging pot moved up'],
  ['glass', 'easy', 'color', 'A pane turned lilac'],
  ['wing', 'hard', 'detail', 'Dots appeared on a butterfly'],
  ['tile', 'medium', 'color', 'A floor tile changed colour'],
  ['arm', 'hard', 'added', 'The cactus grew another arm']
], function glasshouse(variant, spot, [sky, mist, sun, gold, rust, green, deep, paper]) {
  const { cast, repeat, rect, dot, path, line, ring, at, fade, star, shine, shade, grad, glow, cloud, wood, leaf, plant, pot, face } = OddPair.art;

  function drawGlassReflections() {
    const shinePath = 'M0 65L56 0H77L22 65ZM35 65L77 13V26L46 65Z';
    const reflections = repeat(4, i => at(160 + i * 101, 85, path(shinePath, paper)));
    const ironwork = repeat(7, i => at(100 + i * 100, 59, line('M-47 0Q-43 -32 0 -50Q41 -35 47 0', green, 4) +
      ring(0, -22, 12, green, 4) +
      dot(0, -22, 5, gold)));
    return fade(.28, reflections) + ironwork;
  }

  function drawVines() {
    return repeat(3, j => at(306 + j * 53, 0, line('M0 -8Q-18 48 4 96', green, 3) +
      repeat(9 - j * 2, i => leaf(-6 * Math.sin(i * .4), 10 * i, 27 - i, i % 2 ? 132 : -126, i % 2 ? '#77be60' : green)) +
      dot(-5, 35, 5, rust) +
      dot(3, 45, 5, rust), j * 12 - 16, .82 - j * .14));
  }

  function drawSeedlings() {
    return at(462, 455, shade(0, 41, 85) +
      repeat(3, i => at(i * 36 - 36, 0, plant(0, 0, .48) + pot(0, 0, .56))) +
      wood(-69, 10, 138, 29, '#aa5833') +
      repeat(4, i => rect(i * 33 - 58, 15, 24, 18, '#743927', 4)));
  }

  function drawOrchids() {
    return repeat(3, j => at(749 + j * 26, 530, line('M0 0Q23 -49 -36 -100', deep, 4) +
      repeat(4, i => at(-33 + i * 12, -98 + i * 14, repeat(5, k => at(0, 0, dot(0, -9, 7, i % 2 ? '#ff8092' : '#ef4f62', 10), 72 * k)) +
        dot(0, 0, 6, sun) +
        dot(0, -1, 3, rust), i * 18, .87)), j * 31 - 30));
  }

  function drawPetals() {
    return repeat(14, i => at(168 + i * 35, 551 + Math.sin(i * 2) * 28, shade(1, 4, 9, 2) + dot(0, 0, 10, i % 3 ? gold : rust, 4), i * 37));
  }

  function drawElephantEarPot() {
    return at(69, 503, plant(0, 0, 1.6) + drawMonstera(0, -45, 1.12, -46, deep) +
      drawMonstera(6, -44, 1.32, 13, green) +
      drawMonstera(0, 0, 1.23, 56, deep) +
      drawMonstera(0, 4, 1, -67, green) +
      pot(0, 0, 1.82));
  }

  function drawMosaicFloor() {
    return rect(0, 450, 800, 150, paper) +
      repeat(5, j => repeat(10, i => i === 6 && j === 2 ?
        spot('tile', v => at(552, 551, path('M-44 0L0 -16L44 0L0 16Z', v ? rust : sun))) : drawFloor(i, j)));
  }

  function drawVictorianArch() {
    return rect(0, 0, 800, 510, grad('sky')) + dot(249, 116, 70, paper) +
      cloud(82, 150, 1.1, paper) +
      cloud(537, 160, .94, paper) +
      repeat(16, i => dot(i * 61, 371, 77, i % 2 ? '#72c6a6' : '#91d599', 65 + i * 71 % 112)) +
      spot('glass', v => rect(450, 70, 94, 94, v ? '#c49be9' : '#a6e5d7')) +
      repeat(9, i => rect(46 + 100 * i, 0, 9, 468, green)) +
      repeat(4, i => rect(0, 64 + i * 98, 800, 10, green)) +
      path('M0 303Q0 -93 400 -68Q800 -93 800 303V0H0Z', deep) +
      line('M0 353Q-11 -53 400 -24Q812 -53 800 353', green, 33) +
      line('M0 353Q-11 -53 400 -24Q812 -53 800 353', sun, 6) +
      fade(.27, path('M207 0H280L617 521H367ZM318 0H346L711 483H648Z', paper)) +
      glow(263, 85, 170, .64);
  }

  function drawCactus() {
    return at(398, 328, rect(-15, -74, 30, 94, green, 15) + line('M-8 -30H-35V-54', deep, 17) +
      spot('arm', v => v ? line('M7 -17H35V-43', green, 18) : '') +
      repeat(6, i => dot(i % 2 ? 6 : -5, -12 - i * 9, 2, paper)) +
      star(0, -75, 15, '#f34772', 7, .58) +
      pot(0, 0, .79, grad('gold')));
  }

  function drawFern(x, y, s, a) {
    return at(x, y, line('M0 0Q-30 -86 0 -180', deep, 5) +
      repeat(11, i => [-1, 1].map(b => leaf(-15 * Math.sin((i + 2) * .25), -22 - 14 * i, 56 - 3 * i, b * 59 + i * 2, i % 2 ? green : '#50af72')).join('')), a, s);
  }

  function drawSunflower(x, y, z, change = false) {
    return at(x, y, line('M0 0Q14 74 0 138', green, 8) + leaf(5, 81, 72, -57, green) +
      leaf(5, 102, 76, 55, '#72b542') +
      repeat(16, i => at(0, 0, dot(0, 32, 12, i % 2 ? gold : '#ff9a22', 25) + dot(0, 33, 4, '#ffec7177', 18), i * 22.5)) +
      (change ? spot('heart', v => dot(0, 0, 27, v ? '#f74b97' : '#803b31')) : dot(0, 0, 26, '#803b31')) +
      repeat(12, i => at(0, 0, dot(0, 20, 2, gold), 30 * i)) +
      face(0, -2, .77) +
      pot(0, 131, 1.05), 0, z);
  }

  function drawBasket(x, y, z, c, moving = false) {
    return at(x, y, line('M-41 0L0 -111L41 0', '#9a5940', 4) +
      plant(0, 2, .97) +
      (moving ? spot('ropes', () => pot(0, 0, 1.19, c)) : pot(0, 0, 1.19, c)) +
      line('M0 -110V0', paper, 3) +
      repeat(2, j => at(j ? 33 : -33, 0, repeat(6, i => leaf(3 * Math.sin(i), i * 11, 27, 135 * (i % 2 ? -1 : 1), i % 2 ? green : '#95ce50')))), 0, z);
  }

  function drawButterfly() {
    return at(380, 201, path('M0 2Q-49 -16 -27 18Q-9 38 0 9Q12 34 28 16Q50 -20 0 2', '#eb4b63') +
      path('M0 0C-71 22 -50 -83 -17 -42L0 -12L17 -42C50 -83 71 22 0 0', rust) +
      spot('wing', v => v ? dot(28, -29, 8, paper) + dot(34, -13, 5, paper) + dot(17, -14, 5, paper) : '') +
      path('M-40 -28Q-38 -9 -13 -6L-25 -32Z', gold) +
      dot(-21, 12, 6, gold) +
      dot(21, 12, 6, gold) +
      dot(0, -4, 5, deep, 21) +
      line('M0 -18Q-3 -36 -11 -31M0 -18Q3 -36 11 -31', deep), 18);
  }

  function drawSnail() {
    return spot('snail', v => v ? '' : at(646, 374, line('M-18 2H18L24 -14', gold, 13) +
      line('M22 -13l-3 -14m5 13l10 -8', deep, 2) +
      dot(19, -27, 3, deep) +
      dot(34, -22, 3, deep) +
      dot(-5, -10, 18, '#9a3941') +
      line('M-13 -1a12 12 0 1 1 17 -14q4 13 -8 12q-8 -2 -2 -10', sun, 4)));
  }

  function drawCan() {
    return at(344, 499, shade(0, 33, 92, 11) +
      spot('spout', v => v ? '' : path('M-44 19L-117 -48L-108 -60L-46 -28', green) +
        at(-115, -57, rect(-7, -22, 15, 44, deep, 6), 44)) +
      ring(58, -13, 32, green, 12) +
      ring(0, -42, 43, deep, 9) +
      rect(-57, -50, 118, 83, grad('teal'), 14) +
      rect(-62, -53, 128, 10, green, 6) +
      rect(-47, -35, 9, 42, '#89ead152', 4) +
      line('M-39 11Q0 30 40 11', gold, 3) +
      rect(-53, 22, 109, 6, sky, 3) +
      star(0, -12, 28, paper, 8, .67) +
      dot(0, -12, 10, gold));
  }

  function drawMonstera(x, y, s, a, c) {
    return at(x, y, path('M0 -84C-40 -147 -98 -58 0 5C98 -58 40 -147 0 -84', c) +
      line('M0 0V-85', '#acdc82', 3) +
      repeat(3, i => [-1, 1].map(b => at(17 * b, -30 - i * 18, dot(0, 0, 4, '#143f47', 13), b * 52)).join('')), a, s);
  }

  function drawFloor(i, j) {
    return at(i * 92 + (j % 2) * 46, 483 + 34 * j, path('M-44 0L0 -16L44 0L0 16Z', j % 2 ? '#67bab1' : sun));
  }
  return drawVictorianArch() +
    drawMosaicFloor() + drawGlassReflections() +
    drawVines() +
    repeat(7, i => drawFern(26 + i * 9, 411, .86 + i * .1, i * 15 - 46)) +
    repeat(4, i => drawFern(718 + i * 18, 286, 1.14, i * 25 - 30)) +
    line('M123 0V122M679 0V88', deep, 4) +
    drawBasket(123, 165, .91, grad('gold')) +
    drawBasket(679, variant.has('ropes') ? 102 : 143, .78, grad('clay'), true) +
    cast(drawButterfly()) +
    drawSeedlings() +
    wood(123, 376, 40, 98) +
    wood(492, 365, 37, 117) +
    wood(91, 370, 515, 28, '#b3653c') +
    cast(drawSunflower(310, 271, .55) + drawSunflower(198, 189, 1, true) +
      drawSunflower(523, 218, .84)) +
    cast(drawCactus()) +
    repeat(4, i => at(718, 389, drawFern(0, 0, 1, i * 32 - 46))) +
    pot(688, 379, 2.2) +
    cast(drawSnail() + drawCan()) +
    cast(drawElephantEarPot()) +
    plant(771, 521, 1.6) +
    pot(771, 521, 1.56, grad('teal')) +
    cast(drawOrchids()) +
    drawPetals() +
    repeat(14, i => shine(23 + i * 59, 35 + i * 83 % 394, 5 + i % 5, paper));
});
