// Snow outside, mulled cider inside. The patchwork quilt is pieced from tiny stars.
OddPair.register('Winter Cabin Evening', '#55ffcf', [
  ['stocking', 'easy', 'color', 'A stocking turned mint'],
  ['bow', 'medium', 'missing', 'The wreath lost its bow'],
  ['moon', 'medium', 'shape', 'The moon became a crescent'],
  ['logs', 'hard', 'count', 'One log is missing'],
  ['mug', 'medium', 'detail', 'A snowflake replaced the heart'],
  ['ear', 'hard', 'added', 'A ribbon on the sleeping cat'],
  ['patch', 'hard', 'color', 'A quilt square turned blue'],
  ['pine', 'hard', 'missing', 'A snowy pine disappeared'],
  ['bell', 'hard', 'count', 'One brass bell fell off'],
  ['glove', 'hard', 'flip', 'The mitten faces left']
], function winterCabin(variant, spot, [night, berry, peach, gold, red, mint, bark, snow]) {
  const {at, cast, line, path, dot, rect, ring, star, shine, repeat, glow, grad, shade} = OddPair.art;
  const {wood, leaf, flame, random, ink} = OddPair.art;

  function drawLodge() {
    return rect(0, 0, 800, 600, bark) +
      repeat(12, i => wood(-5, i * 51, 810, 49, i < 9 ? '#85404a' : '#ae5942')) +
      path('M101 600L214 484H617L732 600', '#a22848') +
      repeat(19, i => star(151 + 28 * i, 570, 13, i % 2 ? peach : gold, 4, .54)) +
      line('M134 592H694M167 548H650', peach, 4);
  }

  function drawFir(x, y, scale) {
    return at(x, y, rect(-6, -51, 12, 55, night) +
      repeat(3, i => at(0, -24 - i * 28, path('M-39 0L0 -65L39 0Z', i % 2 ? night : '#204967') +
        path('M-29 -17L0 -65L29 -17L3 -29L-7 -19L-18 -24Z', snow), 0, 1 - i * .15)), 0, scale);
  }

  function drawSnowfall() {
    const rng = random(322);
    return wood(427, 30, 346, 286, bark) + rect(441, 45, 318, 258, '#445397') +
      glow(683, 111, 92, .55) + spot('moon', crescent => dot(683, 111, 36, snow) +
        (crescent ? dot(697, 102, 29, '#535798') : '')) +
      path('M441 218L528 135L621 218L705 177L759 223V303H441Z', '#a3ccea') +
      path('M441 237Q551 178 759 235V303H441Z', snow) +
      drawFir(706, 256, .81) + drawFir(642, 275, 1) + drawFir(472, 253, 1.17) +
      spot('pine', gone => gone ? '' : drawFir(544, 265, .67)) +
      repeat(81, i => dot(445 + 311 * rng(), 49 + 210 * rng(), 1 + i % 3, snow)) +
      wood(589, 41, 17, 265, bark) + wood(434, 158, 330, 15, bark) + wood(415, 296, 369, 21);
  }

  function drawWreath() {
    return at(205, 95, ring(0, 0, 59, '#155052', 28) +
      repeat(28, i => at(0, 0, leaf(0, -51, 44, 56, i % 2 ? '#2b9482' : '#63bd75') +
        dot(1, -55, 5, i % 3 ? red : gold), i * 360 / 28)) +
      star(0, 0, 27, gold) + spot('bow', gone => gone ? '' : at(0, 50,
        path('M0 0L-39 -17V17L0 0L39 -17V17ZM-5 0L-22 34L0 24L22 34L5 0', red) +
        dot(0, 0, 11, peach))));
  }

  function drawMantel() {
    return rect(34, 206, 345, 267, bark, 23) +
      repeat(9, j => repeat(5, i => rect(38 + i * 68, 215 + j * 29, 65, 26,
        (j + i) % 3 ? '#bf5141' : '#d9764d', 6))) +
      rect(84, 268, 246, 208, ink, 82) + rect(84, 378, 246, 99, ink) +
      wood(26, 465, 367, 32) + wood(12, 186, 388, 35, bark) + wood(3, 176, 402, 16);
  }

  function drawFire() {
    return glow(204, 390, 213) + repeat(7, i => at(122 + i * 27, 443,
      flame(0, 0, red, 2.34 + 2 * Math.sin(.5 * i)) + flame(0, 0, gold, 2.7), i % 2 ? -8 : 9)) +
      repeat(4, i => at(144 + i * 40, 445, wood(-23, -19, 56, 42, bark) +
        dot(0, 3, 20, peach) + ring(0, 3, 13, bark, 2) + ring(0, 3, 6, bark, 2))) +
      repeat(9, i => shine(140 + 16 * i, 302 + i * 23 % 92, 5 + i % 4, gold));
  }

  function drawStocking(changed) {
    return path('M-21 0H21V50Q55 54 39 78Q31 88 -8 74Q-21 70 -21 52Z', changed ? mint : red) +
      rect(-26, -4, 52, 19, snow, 6) + star(0, 37, 15, snow, 6, .46) + dot(32, 66, 11, snow);
  }

  function drawWoodpile() {
    return repeat(3, j => repeat(3 - j, i => at(63 + 44 * i + j * 22, 557 - 39 * j,
      j === 2 ? spot('logs', gone => gone ? '' : drawLog()) : drawLog())));
  }

  function drawLog() {
    return dot(0, 0, 25, bark) + dot(0, 0, 20, peach) + ring(0, 0, 13, bark, 2) +
      ring(0, 0, 6, bark, 2) + line('M-17 -9L-9 -5', bark, 3);
  }

  function drawCider() {
    return at(302, 515, shade(0, 27, 48) + ring(33, 0, 18, mint, 9) +
      rect(-32, -29, 64, 59, grad('teal'), 12) + dot(0, -26, 32, snow, 7) +
      dot(0, -26, 27, bark, 5) + line('M16 -25l18 -34', '#873831', 8) +
      spot('mug', v => v ? star(0, 4, 21, snow, 8, .45) :
        path('M0 20C-41 -4 -14 -19 0 -6C14 -19 41 -4 0 20', snow)));
  }

  function drawQuilt() {
    const colors = [red, '#f69b62', '#287981', '#b63755'];
    return rect(421, 339, 369, 182, bark, 44) + rect(432, 324, 336, 123, '#e97d59', 53) +
      rect(462, 365, 281, 93, '#f59c65', 40) +
      repeat(3, j => repeat(7, i => at(453 + i * 48, 435 + 46 * j,
        (i === 5 && j === 2 ? spot('patch', v => rect(-24, -23, 48, 46, v ? '#287981' : red, 4)) :
          rect(-24, -23, 48, 46, colors[(i + j) % 4], 4)) +
        star(0, 0, 18, snow, 8, .62) + dot(0, 0, 6, gold)))) +
      repeat(23, i => line('M' + (436 + 15 * i) + ' 550v16', snow, 4));
  }

  function drawCat() {
    return at(588, 389, shade(0, 34, 117, 15) + dot(29, -8, 87, '#f39342', 59) +
      repeat(4, i => line('M' + (6 + 20 * i) + ' -55l-7 25', '#b04c32', 9)) +
      path('M-108 -9L-102 -74L-50 -48L-5 -73L0 -8', peach) + dot(-54, -12, 58, peach, 46) +
      path('M-97 -56L-76 -44L-94 -36ZM-14 -56L-34 -44L-15 -36Z', red) +
      line('M-90 -18q11 13 23 0M-42 -18q11 13 23 0', ink, 5) +
      dot(-54, 0, 27, snow, 14) + dot(-54, -6, 6, bark, 4) +
      line('M102 -10Q110 34 12 23', peach, 26) + line('M25 24L5 22', snow, 25) +
      spot('ear', v => v ? path('M-16 -44L-39 -57V-28L9 -57V-28Z', mint) + dot(-16, -43, 6, gold) : ''));
  }

  function drawMitten(flip) {
    return at(402, 95, rect(-18, -27, 36, 63, red, 17) + rect(-20, -32, 40, 14, snow, 4) +
      line('M12 16L30 2', red, 14) + shine(0, 4, 12), flip ? -14 : 14, flip ? '-1 1' : 1);
  }

  function drawBell(x, y) {
    return at(x, y, dot(0, 11, 6, gold) + path('M-19 10Q0 -47 19 10Z', grad('gold')) +
      rect(-21, 7, 42, 6, gold, 3));
  }

  function drawFairyLights() {
    return line('M415 0Q614 99 799 0', night, 4) + repeat(13, i => {
      const t = i / 12;
      return at(415 + 398 * t - 14 * t * t, 198 * t * (1 - t),
        glow(0, 8, 29, .85) + dot(0, 8, 6, i % 2 ? snow : gold, 9));
    });
  }

  function drawCandlesticks() {
    return repeat(2, i => at(289 + 33 * i, 167, dot(0, 6, 18, gold, 6) +
      rect(-11, -24 - i * 17, 22, 32 + i * 17, snow, 5) +
      glow(0, -34 - i * 17, 36) + flame(0, -24 - i * 17, gold, .85)));
  }

  return drawLodge() + drawSnowfall() + drawFairyLights() + drawMantel() + drawFire() +
    cast(drawWreath() + drawCandlesticks()) +
    at(65, 203, spot('stocking', drawStocking), 12) + at(334, 204, drawStocking(false), -13) +
    line('M395 0V74M41 0V68', ink, 4) + spot('glove', drawMitten) +
    drawBell(41, 64) + spot('bell', gone => gone ? '' : drawBell(63, 95)) +
    cast(drawQuilt() + drawCat() + drawWoodpile() + drawCider());
});
