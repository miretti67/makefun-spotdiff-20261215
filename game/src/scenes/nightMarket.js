OddPair.register('Lantern Night Market', '#ff574a', [
  ['lantern', 'easy', 'color', 'The third lantern turned teal'],
  ['comet', 'easy', 'missing', 'The shooting star vanished'],
  ['awning', 'medium', 'count', 'Six stripes became five'],
  ['tail', 'medium', 'shape', 'The cat curled its tail'],
  ['orange', 'medium', 'count', 'One orange left the crate'],
  ['price', 'easy', 'detail', 'Tea went from 3 to 5'],
  ['fish', 'hard', 'moved + color', 'The fish dipped and changed fins']
], function nightMarket(variant, spot, [navy, mauve, peach, gold, red, teal, woodInk, paper]) {
  const { cast, ink, repeat, rect, dot, path, line, ring, at, fade, label, star, shine, shade, grad, glow, cloud, wood, leaf, face, skyStars, random } = OddPair.art;

  function drawTrinkets() {
    return repeat(3, i => at(577 + 29 * i, 341, line('M0 -64V0', paper, 2) + star(0, 0, 15, i % 2 ? gold : teal))) +
      line('M688 289V332', paper, 2) +
      cast(drawFish());
  }

  function drawPriceTag() {
    return at(448, 342, wood(-37, -40, 74, 81, red) + rect(-30, -34, 60, 68, paper, 5) +
      spot('price', v => label(0, 19, v ? '5' : '3', 58, woodInk)));
  }

  function drawFruitStand() {
    return repeat(6, i => at(25 + 34 * i, 341, leaf(0, 0, 28, i % 2 ? 23 : -38, '#6fb84a') + dot(0, 0, 10, i % 2 ? gold : red))) +
      wood(9, 350, 205, 14) +
      repeat(5, i => drawCitrus(39 + i * 36, 397, i % 2 ? '#86c43e' : red)) +
      repeat(3, i => drawCitrus(57 + i * 36, 374, '#ff9515')) +
      spot('orange', v => v ? '' : drawCitrus(165, 374, '#ff9515')) +
      drawCrate(15, 409, 197, 72);
  }

  function drawWetStreet() {
    return rect(0, 408, 800, 195, grad('deep')) +
      repeat(7, j => repeat(11, i => rect(i * 86 - (j % 2) * 43, 433 + j * 27, 81, 22, '#735078', 10))) +
      repeat(29, i => fade(.52, dot(rng() * 800, 503 + rng() * 94, 8 + rng() * 51, [teal, peach, gold, mauve][i % 4], 1 + rng() * 3))) +
      drawPuddle(315, 551, 1.06) +
      drawPuddle(713, 582, .57);
  }

  function drawSkyline() {
    return rect(0, 0, 800, 429, grad('sky')) + skyStars(571, 95, 210) +
      glow(514, 74, 121, .64) +
      dot(514, 74, 50, grad('light')) +
      dot(493, 54, 10, '#ffc46055') +
      dot(511, 45, 5, '#ffc46066') +
      fade(.45, cloud(590, 93, .7, peach) + cloud(165, 84, .8, mauve)) +
      spot('comet', v => v ? '' : at(383, 69, path('M-3 4L65 -22L7 10', gold) + star(0, 4, 19, paper), -7)) +
      repeat(16, i => at(i * 56 - 20, 153 + rng() * 91, rect(0, 0, 58, 200, '#483865') + path('M-4 0L28 -32L64 0Z', navy) +
        repeat(4, j => rect(6 + (j % 2) * 29, 11 + Math.floor(j / 2) * 31, 13, 17, j % 3 ? peach : gold, 2)))) +
      drawPagoda(40, 99) +
      drawPagoda(751, 102);
  }

  function drawPrizeDolls() {
    return repeat(6, i => at(584 + i * 36, 394, dot(0, 0, 16, i % 2 ? peach : red, 15) + dot(0, -2, 12, paper, 9) + face(0, -4, .39) +
      line('M-7 10l3 -2m3 3v-3m4 2l3 -2', gold, 2)));
  }

  function drawLampChain() {
    return line('M0 12Q400 256 800 12', ink, 5) +
      repeat(8, i => {
        const x = i * 99 + 54;
        return glow(x, rope(x) + 31, 72, .7) +
          (i === 2 ? spot('lantern', v => drawLantern(x, v ? teal : gold)) : drawLantern(x, gold));
      });
  }

  function drawPagoda(x, y) {
    const eaves = path('M-67 -9Q-43 2 -16 -15L0 -31L16 -15Q43 2 67 -9Q41 17 -67 -9', navy) +
      line('M-63 -6Q0 12 63 -6', '#d47958', 2);
    const windows = repeat(5, i => rect(i * 13 - 29, 9, 7, 21, gold, 2));
    return at(x, y, line('M0 -70V-25', ink, 4) + dot(0, -56, 6, gold) + dot(0, -42, 4, peach) +
      repeat(4, i => at(0, i * 39, rect(-36, 0, 72, 49, '#402e55') + windows +
        rect(-36, 15, 72, 3, woodInk) + eaves, 0, 1 + .22 * i)));
  }

  function drawPuddle(x, y, s) {
    return at(x, y, dot(0, 0, 111, '#23204c', 16) + dot(3, -3, 97, '#484479', 11) +
      repeat(8, i => rect(Math.cos(i) * 34 - 24, -12 + 3 * i, 28 + i % 3 * 19, 2, i % 2 ? gold : peach, 2)) +
      line('M-91 -7h36m53 20h69m-6 -17h39', teal, 2), 0, s);
  }

  function drawFlowerSpray(x, y, flip) {
    const bloom = i => at(8 * i + 3, 27 * Math.sin(i * .38), repeat(5, k => at(0, 0, dot(0, -5, 4, i % 2 ? '#fe93a5' : '#e35579', 6), k * 72)) +
      dot(0, 0, 3, gold), i * 17, .55 + i % 4 * .18);
    return at(x, y, line('M-25 0Q42 21 95 -13L167 -50', navy, 10) +
      repeat(17, bloom) +
      repeat(8, i => leaf(i * 14, -3, 17, 12 + i * 33, woodInk)), 0, flip ? '-1 1' : 1);
  }

  function drawTeaTray() {
    return repeat(3, i => at(395 + i * 44, 393, shade(0, 17, 22, 4) + path('M-16 -9H16L11 17H-11Z', i % 2 ? red : teal) +
      dot(0, -9, 16, paper, 4) +
      dot(0, -9, 12, woodInk, 3) +
      shine(0, 5, 7) +
      rect(-11, 13, 22, 3, gold)));
  }

  function drawTeaSign() {
    return at(365, 460, rect(-92, -25, 184, 51, ink, 9) +
      rect(-89, -22, 178, 45, '#215065', 7) +
      label(0, 13, 'T E A', 33, gold) +
      [-1, 1].map(side => at(side * 64, 1, leaf(0, 6, 22, side * 39, teal) + leaf(0, 9, 16, -side * 32, gold))).join(''));
  }
  const rope = x => 12 + 122 * (1 - ((x - 400) / 400) ** 2);

  function drawLantern(x, c) {
    const aqua = c === teal;
    return at(x, rope(x), line('M0 -1V63', woodInk, 3) + rect(-8, 0, 16, 8, gold, 3) +
      rect(-10, 54, 20, 9, woodInk, 2) +
      repeat(3, i => line('M' + (i * 5 - 5) + ' 61v16', aqua ? teal : red, 3)) +
      rect(-24, 6, 48, 50, aqua ? '#037689' : '#fb5935', 20) +
      dot(0, 30, 19, c, 25) +
      dot(-3, 29, 11, aqua ? '#70fff6' : '#ffec86', 22) +
      repeat(4, i => line('M-22 ' + (16 + i * 9) + 'q22 5 44 0', '#77223e45', 2)) +
      rect(-11, 2, 22, 7, ink, 2) +
      rect(-9, 7, 18, 3, gold, 1) +
      dot(-12, 19, 3, paper, 6), 0, 1.02);
  }

  function drawAwning(w, n, c) {
    const d = w / n;
    return repeat(n, i => at(i * d, 0, path(`M${(w / 2 - i * d) * .18} 0h${d * .82 + .6}L${d + .7} 44V57q${-d / 2} 28 ${-d - .7} 0V44Z`, i % 2 ? paper : c) +
      path(`M0 44h${d}v13q${-d / 2} 28 ${-d} 0Z`, '#82234846') +
      rect(2, 42, d - 3, 3, '#ffffff55', 2) +
      dot(d / 2, 59, 3, i % 2 ? c : paper)));
  }

  function drawKiosk(x, y, w, c, n) {
    return at(x, y, rect(15, 22, w - 30, 454 - y, grad('wall'), 7) +
      [20, w - 34].map(k => rect(k, 11, 15, 486 - y, grad('clay'), 4)).join('') +
      repeat(9, i => rect(23 + i * (w - 45) / 9, 72, 4, 100, '#230c3033')) +
      line('M20 81H' + (w - 19), ink, 5) +
      repeat(5, i => dot(43 + i * (w - 86) / 4, 82, 4, paper)) +
      wood(26, 418 - y, w - 52, 71) +
      repeat(4, i => rect(30 + i * (w - 52) / 4, 422 - y, 4, 65, '#54203960')) +
      wood(8, 410 - y, w - 16, 17, '#e9894c') +
      rect(4, 44, w - 8, 30, '#2a173a88', 13) +
      (n ? drawAwning(w, n, c) : spot('awning', v => drawAwning(w, v ? 5 : 6, c))) +
      wood(17, -5, w - 34, 9));
  }

  function drawCrate(x, y, w, h) {
    return at(x, y, shade(w / 2, h, w * .68, 12) + rect(0, 0, w, h, '#743041') +
      repeat(3, i => wood(0, i * h / 3, w, h / 3 - 2, '#c66536')) +
      [6, w - 20].map(j => wood(j, -3, 14, h + 6, '#ffab52')).join(''));
  }

  function drawCitrus(x, y, c) {
    return at(x, y, dot(1, 5, 16, '#6f253e') + dot(0, 0, 16, c) + dot(-5, -7, 6, paper, 3) +
      leaf(0, -14, 18, 61, '#67b95d'));
  }

  function drawVendor() {
    return at(330, 343, rect(-48, 24, 96, 55, '#2d9691', 26) + path('M-23 22l28 39 19 -39', paper) +
      dot(-31, 1, 14, ink, 27) +
      dot(31, 1, 14, ink, 27) +
      dot(0, 0, 39, ink, 35) +
      dot(0, 5, 34, '#ffc080', 28) +
      path('M-34 2Q-12 -3 -4 -20Q9 -2 34 -1L19 -25H-31', ink) +
      face(0, 6, 1.12) +
      dot(0, -14, 69, '#a44132', 10) +
      path('M-68 -16Q-34 -24 0 -58Q37 -23 68 -16Q0 -7 -68 -16', gold) +
      repeat(7, i => line('M0 -54L' + (i * 16 - 48) + ' -17', '#d67830', 2)) +
      dot(0, -56, 7, red, 5) +
      rect(-19, 52, 38, 14, woodInk, 4) +
      star(0, 59, 8, gold) +
      at(-39, -9, repeat(5, i => at(0, 0, dot(0, -6, 5, red), i * 72)) + dot(0, 0, 5, gold)) +
      dot(-31, 62, 12, peach) +
      dot(26, 62, 12, peach));
  }

  function drawCat() {
    return at(526, 472, spot('tail', v => line(v ? 'M35 23C84 26 99 -48 66 -34Q56 -28 67 -20' : 'M28 23Q46 39 83 26', ink, 21)) +
      dot(0, 9, 48, ink, 36) +
      path('M-41 -23L-42 -61L-14 -44H13L39 -61L41 -23', ink) +
      path('M-36 -37v-13l14 10M32 -37v-13L20 -39', peach) +
      dot(0, -19, 44, ink, 32) +
      line('M-11 -47l2 10m9 -12v13m10 -10l-2 9', '#625072', 4) +
      dot(-24, -9, 6, '#ed7873', 3) +
      dot(24, -9, 6, '#ed7873', 3) +
      dot(0, 19, 26, paper, 22) +
      rect(-31, 4, 64, 9, red, 5) +
      dot(0, 15, 8, gold) +
      dot(0, 17, 2, ink) +
      [-1, 1].map(i => dot(18 * i, -19, 9, gold, 11) + dot(18 * i, -19, 3, ink, 9) + dot(16 * i, -23, 2, paper) +
        dot(25 * i, 38, 13, paper, 7) +
        line('M' + (27 * i) + ' -8l' + (20 * i) + ' -4m0 10l' + (-21 * i) + ' -1', paper, 2)).join('') +
      path('M-5 -12H5L0 -6Z', peach) +
      line('M-9 -5q6 5 9 -1q5 6 10 0', paper, 2));
  }

  function drawFish() {
    return spot('fish', v => at(702, v ? 357 : 330, line('M-20 -25L-4 -9M8 -6L-20 -25', paper, 2) +
      path('M20 1L55 -22L47 0L55 22Z', v ? gold : red) +
      dot(-4, 0, 38, teal, 22) +
      path('M-14 -20Q-25 0 -14 20Q-44 16 -43 0Q-42 -17 -14 -20', paper) +
      dot(-29, -4, 6, ink) +
      dot(-31, -6, 2, paper) +
      repeat(3, i => line('M' + (i * 12 - 8) + ' -12q12 6 1 12q11 7 0 12', paper, 3)), 12));
  }
  function drawPlantBunch() {
    return repeat(16, i => leaf(0, 0, 65 + i * 31 % 47, i * 11 - 83, i % 2 ? '#1d897b' : '#183e60')) +
      repeat(7, i => star(-39 + i * 13, -30 - i * 11 % 45, 12, i % 2 ? red : gold));
  }

  const rng = random(181);
  return drawSkyline() +
    drawWetStreet() +
    drawKiosk(-11, 231, 241, red, 0) +
    drawKiosk(539, 218, 274, '#b74c83', 8) +
    drawKiosk(227, 219, 316, teal, 8) +
    cast(drawFruitStand()) +
    glow(326, 350, 103, .47) +
    cast(drawVendor()) +
    cast(drawPriceTag()) +
    drawTeaTray() +
    drawTeaSign() +
    drawTrinkets() +
    drawPrizeDolls() +
    drawCrate(450, 513, 190, 73) +
    cast(drawCat()) +
    at(35, 512, drawPlantBunch() + drawCrate(-36, 0, 118, 68)) +
    at(788, 507, drawPlantBunch() + drawCrate(-90, 0, 121, 56)) +
    drawLampChain() +
    drawFlowerSpray(0, 12, false) +
    drawFlowerSpray(800, 12, true) +
    repeat(7, i => shine(217 + i * 79, 504 + (i * 37) % 78, 6, gold));
});
