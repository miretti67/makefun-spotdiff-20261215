OddPair.register('Bakery Window', '#ff5590', [
  ['candle', 'easy', 'count', 'Five candles became four'],
  ['icing', 'easy', 'color', 'Pink icing turned blue'],
  ['mouse', 'medium', 'missing', 'The little mouse hid'],
  ['clock', 'medium', 'detail', 'The clock hands moved'],
  ['sign', 'easy', 'shape', 'A heart replaced the star'],
  ['bread', 'hard', 'count', 'A baguette lost one cut'],
  ['knob', 'hard', 'shape', 'A new knob on the teapot'],
  ['cherry', 'medium', 'missing', 'A cupcake lost its cherry'],
  ['street', 'hard', 'detail', 'The street lamp went out']
], function bakeryWindow(variant, spot, [plum, rose, honey, gold, red, teal, choc, paper]) {
  const { cast, ink, repeat, rect, dot, path, line, ring, at, fade, label, star, shine, shade, grad, glow, wood, face, flame, random } = OddPair.art;

  function drawCurtain(x, direction) {
    const folds = repeat(7, k => { const i = 6 - k; return path(`M${i * 15} 0Q${i * 14} 108 ${i * 4} 145L${i * 10} 277H0V0Z`, i % 2 ? red : paper); });
    return at(x, 0, folds + rect(-2, 137, 33, 14, grad('gold'), 5) +
      line('M19 146Q52 153 44 187', gold, 4) +
      dot(44, 187, 6, gold, 10), 0, direction + ' 1');
  }

  function drawVillage() {
    return repeat(5, i => at(524 + i * 69, 257, rect(-31, -53, 62, 66, plum) +
      path('M-37 -53L-5 -83L37 -53Z', choc) +
      line('M-37 -53L-5 -83L37 -53', paper, 7) +
      repeat(4, k => rect(-21 + k % 2 * 25, -43 + Math.floor(k / 2) * 23, 13, 15, k % 3 ? honey : rose, 2)), 0, .72 + i % 2 * .33));
  }

  function drawWallpaper() {
    return fade(.29, repeat(7, j => repeat(10, i => at(i * 54 + j % 2 * 27, j * 55, shine(0, 0, 12, honey) + dot(0, 0, 3, rose)))));
  }

  function drawLace() {
    const scallop = dot(0, 0, 16, paper, 14) + dot(0, 5, 3, honey);
    return rect(0, 559, 800, 7, paper) + repeat(26, i => at(32 * i, 565, scallop)) +
      repeat(12, i => at(i * 74 + 18, 430, shine(0, 0, 5, honey)));
  }

  function drawCroissant(x, y, angle) {
    const pastry = repeat(7, i => at((i - 3) * 12, Math.pow(i - 3, 2) * 2, dot(0, 2, 13, '#ad4627', 23 - Math.abs(i - 3) * 4) +
      dot(0, 0, 12, '#f99a32', 21 - Math.abs(i - 3) * 4) +
      dot(-3, -5, 4, paper, 12 - Math.abs(i - 3) * 3), i * 18 - 54));
    return at(x, y, shade(0, 28, 45, 6) + pastry, angle);
  }

  function drawJamJars() {
    return repeat(4, i => at(298 + i * 44, 267, rect(-18, -42, 36, 42, grad('red'), 6) + rect(-20, -46, 40, 10, paper, 4) +
      rect(-18, -29, 36, 18, paper, 3) +
      star(0, -20, 8, i % 2 ? teal : red) +
      rect(-14, -32, 4, 24, '#ffffff77', 2))) +
      wood(269, 266, 189, 13);
  }

  function drawFlourSack() {
    return at(144, 499, path('M-44 51Q-64 9 -24 -29L-34 -58H34L24 -29Q64 9 44 51Z', paper) +
      line('M-25 27q25 8 50 0M-24 -12q24 -9 48 0', honey, 4) +
      rect(-30, -35, 60, 11, red, 5) +
      label(0, 20, 'Flour', 26, choc));
  }

  function drawCherryPie() {
    return at(545, 517, shade(0, 26, 81) + rect(-67, -13, 134, 39, grad('wood'), 13) +
      dot(0, -12, 68, gold, 23) +
      dot(0, -12, 59, red, 16) +
      repeat(6, i => line('M' + (i * 16 - 50) + ' 0l19 -24M' + (i * 16 - 30) + ' 0l-19 -24', honey, 6)));
  }

  function drawBreadBasket() {
    return drawBaguette(669, 422, -19) + drawBaguette(706, 420, 3, true) +
      drawBaguette(751, 421, 21) +
      rect(616, 390, 184, 63, grad('clay'), 17) +
      repeat(4, i => rect(619, 394 + i * 15, 181, 6, gold, 3));
  }

  function drawFairyLights() {
    return line('M-15 21Q249 337 521 17', choc, 4) +
      repeat(16, i => {
        const x = i * 36 - 15;
        return at(x, 21 + 632 * (i / 15) * (1 - i / 15), glow(0, 10, 23) + dot(0, 9, 7, paper, 10));
      });
  }

  function drawSign() {
    return at(363, 108, line('M-65 -114V0M65 -114V0', choc, 7) + wood(-99, -49, 198, 96, choc) +
      rect(-92, -40, 184, 80, teal, 12) +
      spot('sign', v => v ? path('M0 27C-69 -12 -22 -47 0 -18C22 -47 69 -12 0 27', pink) : star(0, 0, 33, gold)) +
      [-1, 1].map(i => shine(i * 60, 0, 15) + shine(i * 73, -14, 7)).join(''));
  }

  function drawWallClock() {
    return at(125, 86, dot(4, 8, 65, choc) + dot(0, 0, 65, gold) + dot(0, 0, 56, paper) +
      repeat(12, i => at(0, 0, rect(-2, -52, 4, 10, choc, 2), 30 * i)) +
      spot('clock', v => line(v ? 'M-24 -13L0 0L20 -35' : 'M0 -39V0L24 14', choc, 7)) +
      dot(0, 0, 6, red));
  }
  const rng = random(60), pink = '#ff93ab';

  function drawCandle(x) {
    return at(x, 226, glow(0, -30, 32) + rect(-5, -21, 10, 26, teal, 2) +
      line('M-4 -5l8 -6m-8 -3l8 -6', paper, 3) +
      flame(0, -21, gold, .75));
  }

  function drawTier(w, h, c) {
    return rect(-w / 2, 0, w, h, grad('wood'), 7) + rect(-w / 2, h * .58, w, 9, pink) +
      rect(-w / 2 - 3, 0, w + 6, 16, c, 6) +
      repeat(w / 20, i => dot(10 + i * 20 - w / 2, 14, 10, c, 8 + i % 2 * 7)) +
      repeat(w / 20, i => dot(10 + i * 20 - w / 2, h - 6, 4, paper));
  }

  function drawCake() {
    return at(165, 353, shade(0, 59, 111) + path('M-16 0Q0 45 -51 49V56H51V49Q0 45 16 0', teal) +
      rect(-107, 0, 214, 14, teal, 7) +
      at(0, -67, drawTier(180, 68, pink)) +
      at(0, -128, drawTier(120, 62, paper)) +
      face(0, -29, 1.25) +
      repeat(5, i => star(i * 36 - 72, -56, 8, red)) +
      repeat(4, i => at(i * 30 - 45, -97, star(0, 0, 6, pink))) +
      dot(-31, -18, 7, pink, 4) +
      dot(31, -18, 7, pink, 4));
  }

  function drawDonut(x, y, c, change) {
    const icing = color => ring(0, 0, 21, color, 20);
    return at(x, y, shade(0, 30, 34) + ring(0, 3, 22, '#bd582e', 25) +
      (change ? spot('icing', v => icing(v ? '#46bfff' : pink)) : icing(c)) +
      line('M-21 1Q-19 -16 -7 -20', '#ffffff88', 4) +
      repeat(13, i => at(0, 0, rect(-4, 14 + i % 3 * 4, 9, 4, [paper, red, gold, teal][i % 4], 2), i * 28)));
  }

  function drawCupcake(x, y, change) {
    const cherry = dot(0, -58, 11, red) + dot(-3, -62, 3, paper) + line('M2 -66q3 -13 12 -13', choc);
    return at(x, y, shade(0, 15, 34) + path('M-27 -18L-19 16H19L27 -18Z', teal) +
      repeat(5, i => rect(-18 + 8 * i, -12, 4, 23, '#fff9b680', 2)) +
      repeat(3, i => rect(-31 + 7 * i, -29 - 12 * i, 62 - 14 * i, 20, i === 1 ? pink : paper, 9)) +
      (change ? spot('cherry', v => v ? '' : cherry) : cherry));
  }

  function drawBaguette(x, y, a, change) {
    return at(x, y, rect(-24, -145, 48, 170, '#b74926', 24) +
      rect(-23, -145, 41, 167, grad('light'), 22) +
      repeat(4, i => {
        const cut = line('M-16 ' + (-117 + i * 29) + 'l27 12', '#c0582c', 9);
        return i === 1 && change ? spot('bread', v => v ? '' : cut) : cut;
      }), a);
  }

  function drawStreet() {
    return at(673, 144, rect(-6, 15, 12, 145, ink) +
      (variant.has('street') ? '' : glow(0, 0, 75)) +
      spot('street', v => v ? rect(-21, -24, 42, 51, plum) : rect(-21, -24, 42, 51, gold) + dot(0, 0, 14, paper, 20)) +
      rect(-24, 22, 48, 8, ink, 4) +
      [-22, 20].map(x => rect(x, -25, 5, 50, ink)).join('') +
      path('M-33 -24L0 -54L33 -24Z', ink) +
      dot(0, -54, 5, gold));
  }

  function drawWindowArt() {
    return rect(511, 0, 289, 306, '#565287') +
      path('M515 221L596 152L720 234L800 174V304H515Z', '#bbbdea') +
      drawVillage() +
      rect(510, 256, 290, 42, paper) +
      drawStreet() +
      repeat(63, i => dot(520 + rng() * 280, rng() * 262, 1 + rng() * 3, paper)) +
      wood(509, 277, 291, 21) +
      wood(559, 0, 15, 282) +
      wood(511, 67, 289, 14) +
      drawCurtain(505, 1) +
      drawCurtain(800, -1);
  }

  function drawTeapot() {
    return at(385, 363, shade(0, 46, 75) + ring(50, -5, 32, teal, 12) +
      path('M-28 27Q-65 23 -83 -31L-67 -36Q-54 -14 -26 -15', teal) +
      dot(0, 0, 57, grad('teal'), 46) +
      dot(-35, -13, 6, '#ffffff77', 12) +
      repeat(10, i => dot(i * 8 - 36, 29, 3, paper)) +
      dot(0, -36, 39, teal, 17) +
      rect(-41, -34, 82, 7, gold, 3) +
      spot('knob', v => v ? star(0, -58, 17, gold) : dot(0, -58, 13, red)) +
      star(0, 1, 26, paper, 7, .62) +
      dot(0, 1, 10, gold));
  }

  function drawMouse() {
    return spot('mouse', v => v ? '' : at(91, 512, line('M0 19Q-60 34 -47 -4', pink, 5) + dot(0, 13, 24, '#88708a', 28) +
      [-1, 1].map(i => dot(i * 19, -26, 14, '#af96a2') + dot(i * 19, -26, 9, pink)).join('') +
      dot(0, -9, 27, '#af96a2', 22) +
      face(0, -13) +
      dot(0, -6, 4, ink)));
  }
  return rect(0, 0, 800, 600, grad('wall')) +
    repeat(23, i => rect(i * 35, 0, 18, 386, '#ffd9831a')) +
    drawWallpaper() +
    drawWindowArt() +
    cast(drawWallClock()) +
    cast(drawSign()) +
    drawFairyLights() +
    rect(0, 408, 800, 192, grad('deep')) +
    wood(0, 405, 800, 32) +
    repeat(5, i => i === 4 ? spot('candle', v => v ? '' : drawCandle(209)) : drawCandle(i * 22 + 121)) +
    cast(drawCake() + drawTeapot()) +
    drawJamJars() +
    drawDonut(504, 375, pink) +
    drawDonut(574, 375, pink, true) +
    drawDonut(538, 319, choc) +
    cast(drawBreadBasket()) +
    wood(0, 546, 800, 63, '#cd6841') +
    drawLace() +
    repeat(4, i => drawCupcake(247 + 71 * i, 528, i === 1)) +
    cast(drawCherryPie()) +
    cast(drawMouse()) +
    cast(drawFlourSack()) +
    cast(drawCroissant(680, 515, -20) + drawCroissant(748, 518, 17));
});
