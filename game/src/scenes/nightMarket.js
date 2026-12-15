// After the rain, a lantern festival fills the street between two pagodas.
OddPair.register('Lantern Night Market', '#ff574a', [
  ['lantern', 'easy', 'color', 'The third lantern turned teal'],
  ['comet', 'easy', 'missing', 'The shooting star vanished'],
  ['awning', 'medium', 'count', 'Six stripes became five'],
  ['tail', 'medium', 'shape', 'The cat curled its tail'],
  ['orange', 'medium', 'count', 'One orange left the crate'],
  ['price', 'easy', 'detail', 'Tea went from 3 to 5'],
  ['fish', 'hard', 'moved + color', 'The fish dipped and changed fins']
], function nightMarket(variant, spot, [night, violet, rose, gold, red, teal, plum, paper]) {
  const {cast, ink, at, fade, dot, path, line, rect, star, shine, shade, label, repeat} = OddPair.art;
  const {random, grad, glow, cloud, skyStars, wood, leaf, face, ring} = OddPair.art;
  const rng = random(154);

  function drawMoon() {
    return glow(517, 74, 148, .8) + dot(517, 74, 52, grad('light')) +
      fade(.28, dot(498, 47, 10, rose) + dot(510, 60, 5, rose) + dot(547, 88, 13, rose)) +
      fade(.55, cloud(588, 96, .68, rose) + cloud(165, 78, .77, violet));
  }

  function drawComet() {
    return path('M381 72L450 38L396 76Z', gold) + line('M405 78l32 -18', rose, 2) +
      star(382, 72, 20, paper, 5, .52, .29);
  }

  function drawPagoda(x, y) {
    const roof = path('M-64 -15Q-32 -3 0 -32Q32 -3 64 -15Q50 4 0 3Q-50 4 -64 -15', night);
    return at(x, y, line('M0 -27V-71', night, 5) + dot(0, -59, 6, gold) +
      repeat(4, i => at(0, 41 * i, rect(-35, 0, 70, 50, plum) +
        repeat(5, j => rect(j * 13 - 30, 6, 8, 20, gold, 2)) +
        rect(-35, 15, 70, 3, night) + roof + line('M-61 -12Q0 10 61 -12', rose, 2) +
        dot(-57, -3, 3, gold) + dot(57, -3, 3, gold), 0, 1 + i * .25)));
  }

  function drawSkyline() {
    return rect(0, 0, 800, 460, grad('sky')) + skyStars(43, 117, 198) + drawMoon() +
      spot('comet', gone => gone ? '' : drawComet()) +
      repeat(19, i => at(45 * i - 20, 149 + rng() * 85,
        rect(0, 0, 50, 257, '#513355') + path('M-7 0L25 -25L57 0', night) +
        repeat(6, j => rect(j % 3 * 14 + 5, j < 3 ? 8 : 32, 8, 16, j % 2 ? gold : rose, 2)))) +
      drawPagoda(38, 101) + drawPagoda(757, 98);
  }

  function drawLantern(aqua) {
    return rect(-11, 0, 22, 64, ink, 4) +
      repeat(3, j => line('M' + (j * 5 - 5) + ' 63v14', red, 3)) +
      rect(-25, 6, 50, 52, aqua ? '#009097' : '#fd5931', 21) +
      dot(0, 32, 20, aqua ? teal : gold, 26) + dot(0, 31, 12, aqua ? '#7effff' : '#fff399', 24) +
      repeat(5, j => line('M-22 ' + (13 + 9 * j) + 'q22 5 44 0', '#82224259', 2)) +
      rect(-11, 4, 22, 4, gold, 2) + rect(-11, 56, 22, 4, gold, 2) + dot(-13, 19, 3, paper, 6);
  }

  function drawGarland() {
    return line('M0 12Q400 256 800 12', ink, 5) + repeat(8, i => {
      const x = 54 + 99 * i;
      const y = 134 - 122 * ((x - 400) / 400) ** 2;
      const lamp = i === 2 ? spot('lantern', drawLantern) : drawLantern(false);
      return at(x, y, glow(0, 32, 81, .85) + lamp);
    });
  }

  function drawBlossom(x, y, scale) {
    return at(x, y, repeat(5, i => at(0, 0, dot(0, -7, 6, '#ff86a1', 8), 72 * i)) +
      dot(0, 0, 5, red) + shine(0, 0, 6, gold), 12, scale);
  }

  function drawBranch() {
    return line('M0 6Q69 62 155 -8M30 26L70 -5', night, 9) +
      repeat(11, i => leaf(12 * i, 22, 30, i % 2 ? -52 : 32, plum)) +
      repeat(14, i => drawBlossom(11 * i, 11 + 20 * Math.sin(i / 3) + i % 3 * 6, .6 + i % 4 / 6));
  }

  function drawStones() {
    return rect(0, 430, 800, 170, grad('deep')) +
      repeat(7, j => repeat(11, i => at(i * 85 - j % 2 * 42, 431 + 26 * j,
        rect(0, 0, 80, 22, i % 3 ? '#704573' : '#533761', 10) +
        rect(10, 2, 56, 3, '#ffc39538', 2)))) +
      repeat(42, i => dot(800 * rng(), 498 + 100 * rng(), rng() * 32, i % 2 ? rose : teal, 1.3));
  }

  function drawReflection(x, y, scale) {
    return at(x, y, dot(0, 0, 120, night, 17) + dot(-6, -3, 100, '#474680', 11) +
      repeat(9, i => rect(-56 + 38 * Math.sin(i), i * 3 - 13, i % 3 * 18 + 41, 2, i % 2 ? gold : rose)) +
      line('M-111 -7h51m66 19h69m-14 -17h44', teal, 2) + shine(26, -6, 8), 0, scale);
  }

  function drawAwning(w, count, dye) {
    const d = w / count;
    return repeat(count, i => {
      const top = .16 * (w / 2 - i * d);
      const cut = 'M' + top + ' 0h' + (.84 * d + .6) + 'L' + d + ' 44H0Z';
      const hem = 'M0 44h' + d + 'v12q' + (-d / 2) + ' 30 ' + (-d) + ' 0Z';
      return at(i * d, 0, path(cut + hem, i % 2 ? paper : dye) +
        path(hem, '#76234248') + rect(2, 41, d - 4, 4, '#ffffff65', 2) +
        shine(d / 2, 57, 6, i % 2 ? dye : paper));
    });
  }

  function drawStall(x, y, w, color, fruit = false) {
    const roof = fruit ? spot('awning', v => drawAwning(w, v ? 5 : 6, color)) : drawAwning(w, 8, color);
    return at(x, y, shade(w / 2, 491 - y, w / 2, 18) + rect(16, 34, w - 32, 430 - y, grad('wall')) +
      repeat(11, i => rect(20 + i * (w - 42) / 11, 68, 4, 133, '#32112e55')) +
      glow(w / 2, 138, 130, .42) +
      rect(18, 54, 16, 435 - y, grad('clay')) + rect(w - 34, 54, 16, 435 - y, grad('clay')) +
      wood(26, 418 - y, w - 52, 71) + wood(8, 410 - y, w - 16, 16, '#e98442') +
      rect(4, 47, w - 8, 32, '#26133180', 17) + roof + wood(17, -6, w - 34, 10) +
      repeat(7, i => dot(33 + i * (w - 66) / 6, 81, 3.6, paper)));
  }

  function drawCrate(x, y, width) {
    return at(x, y, shade(width / 2, 71, width * .62, 12) + rect(0, 0, width, 68, plum) +
      repeat(3, i => wood(0, i * 23, width, 20, '#c65b37')) +
      wood(6, -2, 14, 74, '#ffaf54') + wood(width - 20, -2, 14, 74, '#ffaf54'));
  }

  function drawOrange(x, y, color) {
    return at(x, y, dot(0, 3, 16, '#9c3441') + dot(0, 0, 16, color) +
      dot(-5, -6, 5, paper, 3) + leaf(0, -13, 18, 65, '#85c44c'));
  }

  function drawFruit() {
    return repeat(6, i => at(25 + 34 * i, 338, leaf(0, 0, 26, -21, teal) +
      dot(0, 0, 12, i % 2 ? gold : red))) + wood(10, 349, 201, 12) +
      repeat(5, i => drawOrange(39 + i * 36, 397, i % 2 ? '#a6cf41' : red)) +
      repeat(3, i => drawOrange(57 + i * 36, 374, '#ff9314')) +
      spot('orange', gone => gone ? '' : drawOrange(165, 374, '#ff9314')) + drawCrate(14, 410, 197);
  }

  function drawVendor() {
    return at(327, 345, rect(-47, 18, 94, 49, grad('teal'), 19) +
      path('M-22 24L3 61L24 24', paper) + dot(0, 3, 43, ink, 39) +
      dot(0, 6, 35, '#ffbb82', 28) + path('M-35 2Q-5 -4 -4 -20Q4 -4 35 1L29 -22H-30', ink) +
      face(0, 6, 1.18) + dot(0, -16, 69, '#982e35', 11) +
      path('M-69 -17Q-23 -32 0 -59Q34 -25 69 -17Q0 -7 -69 -17', gold) +
      repeat(7, i => line('M0 -55L' + (i * 16 - 48) + ' -18', '#d87632', 2)) +
      drawBlossom(-39, -8, 1) + dot(0, -57, 7, red, 5) +
      rect(-24, 51, 48, 13, plum, 5) + star(0, 57, 9, gold) +
      dot(-34, 61, 12, rose) + dot(34, 61, 12, rose));
  }

  function drawTeaShop() {
    return at(448, 342, wood(-38, -41, 76, 81, red) + rect(-31, -34, 62, 68, paper, 6) +
      spot('price', v => label(0, 19, v ? '5' : '3', 58, plum))) +
      repeat(3, i => at(400 + 43 * i, 394, path('M-16 -10H16L11 16H-11Z', i % 2 ? red : teal) +
        dot(0, -10, 16, paper, 4) + dot(0, -10, 12, plum, 3) + shine(0, 5, 7))) +
      rect(269, 434, 190, 48, ink, 10) + rect(273, 438, 182, 40, '#195068', 8) +
      label(364, 470, 'T E A', 33, gold) + leaf(298, 470, 27, -29, teal) + leaf(429, 470, 27, 29, teal);
  }

  function drawKoi(low) {
    return at(702, low ? 357 : 330, line('M-23 -20L-6 -9M5 -10L-23 -20', paper, 2) +
      path('M20 0L55 -22L47 0L55 22Z', low ? gold : red) +
      dot(-5, 0, 38, teal, 22) + path('M-14 -21Q-26 0 -14 21Q-43 17 -43 0Q-43 -16 -14 -21', paper) +
      dot(-30, -4, 6, ink) + dot(-31, -6, 2, paper) +
      repeat(3, i => line('M' + (i * 12 - 9) + ' -12q11 6 0 12q11 6 0 12', paper)), 12);
  }

  function drawPrizes() {
    return repeat(3, i => at(576 + i * 30, 338, line('M0 -59V0', paper, 2) +
      star(0, 0, 16, i % 2 ? gold : teal))) +
      line('M683 284V334', paper, 2) + spot('fish', drawKoi) +
      repeat(6, i => at(583 + 36 * i, 394, dot(0, 0, 17, i % 2 ? rose : red, 16) +
        dot(0, -3, 13, paper, 9) + face(0, -5, .43) + line('M-6 10l2 -2m4 4v-4m4 2l2 -2', gold, 2)));
  }

  function drawCat() {
    const curl = 'M35 23C84 26 99 -48 66 -34Q56 -28 67 -20';
    return at(526, 472, spot('tail', v => line(v ? curl : 'M28 23Q46 39 83 26', ink, 21)) +
      dot(0, 9, 48, ink, 36) + path('M-41 -19L-43 -62L-13 -44H14L42 -62V-19', ink) +
      path('M-36 -36v-15l15 11M35 -36v-15L20 -40', rose) + dot(0, -19, 45, ink, 32) +
      line('M-11 -47l3 10m8 -12v14m11 -12l-3 10', '#705379', 5) +
      dot(0, 23, 27, paper, 21) + rect(-32, 5, 64, 9, red, 5) + dot(0, 16, 8, gold) +
      dot(0, 19, 2, ink) + repeat(2, i => at(0, 0, dot(19, -20, 10, gold, 12) +
        dot(19, -20, 4, ink, 10) + dot(17, -24, 2, paper) + dot(25, -8, 6, rose, 3) +
        dot(26, 39, 14, paper, 7) + line('M28 -8l23 -5M29 -4l21 3', paper, 2), 0, i ? '-1 1' : 1)) +
      path('M-5 -12H5L0 -6Z', rose) + line('M-9 -5q5 6 9 -1q5 6 10 0', paper, 2));
  }

  function drawFlowerBox(x) {
    return at(x, 517, repeat(13, i => leaf(0, 0, 66 + i * 29 % 48, 14 * i - 84, i % 2 ? teal : night)) +
      repeat(6, i => drawBlossom(-39 + 16 * i, -34 - i * 17 % 45, 1)) + drawCrate(-64, 0, 128));
  }

  return drawSkyline() + drawStones() + drawReflection(304, 550, 1.13) + drawReflection(687, 581, .5) +
    drawStall(-11, 231, 241, red, true) + drawStall(539, 218, 274, '#bb498b') +
    drawStall(227, 219, 316, teal) + cast(drawFruit() + drawVendor() + drawTeaShop() + drawPrizes()) +
    drawCrate(451, 514, 186) + cast(drawCat()) + drawFlowerBox(26) + drawFlowerBox(777) +
    drawGarland() + drawBranch() + at(800, 0, drawBranch(), 0, '-1 1') +
    repeat(8, i => shine(98 + 84 * i, 498 + i * 41 % 87, 6, gold));
});
