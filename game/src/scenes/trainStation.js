// The last steam train of the afternoon calls at Maple Junction.
OddPair.register('Little Train Station', '#42ffda', [
  ['flag', 'easy', 'color', 'The flag turned yellow'],
  ['smoke', 'medium', 'missing', 'One puff of steam vanished'],
  ['clock', 'medium', 'detail', 'The minute hand moved'],
  ['door', 'medium', 'shape', 'An oval window became square'],
  ['ticket', 'hard', 'added', 'A ticket on the suitcase'],
  ['beak', 'hard', 'flip', 'The pigeon looked back'],
  ['hub', 'hard', 'detail', 'A wheel gained a star'],
  ['number', 'hard', 'detail', 'Platform 2 became 3'],
  ['stripe', 'hard', 'count', 'One luggage strap is missing'],
  ['leaf', 'hard', 'color', 'A maple leaf turned red'],
  ['lamp', 'hard', 'detail', 'The headlight went dark']
], function station(variant, spot, [sky, peach, sun, gold, red, teal, plum, cream]) {
  const {ink, cast, at, rect, path, line, dot, ring, repeat, label, shade, star, shine} = OddPair.art;
  const {glow, grad, cloud, wood, random} = OddPair.art;
  const rng = random(103);

  function drawAutumn() {
    return rect(0, 0, 800, 600, grad('sky')) + glow(512, 101, 154) + dot(512, 101, 66, sun) +
      cloud(317, 104, .75, cream) + cloud(594, 159, 1.18, cream) +
      path('M0 244L209 125L273 197L424 121L558 225L695 140L800 218V351H0Z', '#986288') +
      repeat(49, i => dot(18 * i, 224 + 32 * rng(), 37, i % 2 ? '#e25b3f' : '#ef9736', 58)) +
      repeat(35, i => rect(i * 24, 270, 12, 102, cream, 6)) + rect(0, 293, 800, 8, cream);
  }

  function drawFlag(yellow) {
    return path('M0 0C26 -19 43 19 74 0V43Q55 58 33 44T0 43Z', yellow ? gold : teal) +
      star(35, 24, 12, cream);
  }

  function drawTower() {
    return at(136, 198, rect(-75, -75, 150, 257, '#ca5440') +
      repeat(12, j => rect(-74, -63 + 20 * j, 148, 3, '#83374866')) +
      rect(-76, -75, 17, 257, sun) + rect(59, -75, 17, 257, sun) +
      line('M0 -164V-99', ink, 6) + dot(0, -167, 7, gold) +
      spot('flag', v => at(2, -154, drawFlag(v))) + path('M-98 -67L0 -133L98 -67Z', plum) +
      path('M-47 -67L0 -133L47 -67Z', teal) + wood(-100, -71, 200, 15, ink) +
      dot(0, 5, 59, ink) + dot(0, 5, 53, grad('gold')) + dot(0, 5, 46, cream) +
      repeat(12, i => at(0, 5, line('M0 -41v6', plum, 3), 30 * i)) +
      spot('clock', v => line(v ? 'M-20 18L0 5L31 -8' : 'M-20 18L0 5L-6 -28', ink, 6)) +
      dot(0, 5, 6, red));
  }

  function drawDepot() {
    return rect(0, 301, 260, 125, '#a14539') + repeat(4, i => at(34 + i * 59, 335,
      rect(-20, 0, 40, 79, plum, 8) + rect(-14, 7, 28, 60, gold, 5) + line('M0 7V67M-14 33H14', plum, 4))) +
      path('M-30 309L4 261H251L284 309Z', teal) +
      repeat(15, i => line('M' + (i * 18 - 8) + ' 309l4 -45', '#fff3b755', 4)) +
      wood(-9, 306, 291, 16, ink) + rect(13, 324, 16, 116, ink) + rect(214, 324, 16, 116, ink) +
      line('M69 317V353M139 317V353', ink, 4) + rect(54, 341, 102, 70, ink, 8) +
      rect(61, 348, 88, 56, teal, 6) + spot('number', v => label(105, 395, v ? '3' : '2', 56));
  }

  function drawTracks() {
    return rect(0, 409, 800, 191, plum) + repeat(22, i => rect(i * 39, 418, 27, 51, '#aa6751')) +
      line('M0 436H800M0 459H800', '#bdac97', 9) + rect(0, 475, 800, 125, '#da9272') +
      repeat(4, j => repeat(10, i => rect(i * 94 - j % 2 * 47, 481 + 31 * j, 90, 27,
        (i + j) % 3 ? '#bb715e' : '#a95f57', 4))) + line('M0 476H800', gold, 9);
  }

  function drawSteam() {
    return cloud(682, 163, .6, cream) + cloud(596, 131, .83, sun) +
      spot('smoke', v => v ? '' : cloud(475, 89, .76, cream)) +
      cloud(380, 54, .97, sun) + dot(651, 127, 12, cream) + dot(540, 100, 10, cream);
  }

  function drawWheel(x, radius, change) {
    return at(x, 388, dot(0, 0, 53, ink) + ring(0, 0, 43, gold, 5) +
      repeat(6, i => at(0, 0, rect(-4, -39, 8, 78, red, 2), 30 * i)) +
      dot(0, 0, 22, teal) + (change ? spot('hub', v => v ? star(0, 0, 19, cream) : dot(0, 0, 9, gold)) :
        dot(0, 0, 9, gold)), 0, radius / 53);
  }

  function drawCab() {
    return rect(271, 216, 197, 155, grad('teal'), 14) + rect(251, 196, 235, 32, plum, 15) +
      rect(259, 215, 217, 11, gold, 5) + rect(286, 238, 82, 124, '#14485a', 8) +
      spot('door', v => rect(296, 249, 62, 63, gold, v ? 7 : 31) +
        rect(302, 255, 50, 51, '#9de2db', v ? 5 : 25)) +
      line('M320 286l15 -17', cream, 5) + dot(349, 331, 6, gold) +
      rect(380, 244, 72, 73, '#b3ebe5', 15) + line('M416 246V318', plum, 6) +
      label(416, 348, '07', 29, gold);
  }

  function drawEngine() {
    return rect(489, 215, 80, 85, grad('gold'), 33) +
      path('M647 272L618 176H708L680 272Z', ink) + rect(609, 169, 109, 23, grad('gold'), 8) +
      rect(452, 258, 268, 108, grad('red'), 24) + rect(452, 272, 210, 11, '#ffb467', 5) +
      repeat(12, i => dot(474 + i * 17, 341, 4, plum) + dot(473 + i * 17, 339, 3, gold)) +
      rect(544, 291, 46, 35, plum, 9) + star(567, 308, 15, gold) +
      repeat(4, i => rect(467 + i * 62, 255, 15, 110, grad('gold'), 5)) +
      dot(710, 311, 43, ink, 57) + dot(718, 308, 36, teal, 45) +
      spot('lamp', v => dot(722, 303, 28, gold) + dot(722, 303, 21, v ? ink : cream)) +
      rect(249, 355, 512, 26, plum, 6) + rect(253, 357, 503, 6, gold) +
      path('M709 384L765 389L795 434H713Z', red) +
      repeat(4, i => line('M' + (720 + 14 * i) + ' 397l10 27', gold, 4)) +
      drawWheel(319, 48) + drawWheel(430, 48) + drawWheel(541, 48, true) + drawWheel(658, 46) +
      line('M312 412H657', '#d3bda5', 8);
  }

  function drawBag(x, y, color, change) {
    return at(x, y, shade(0, 44, 92) + ring(0, -38, 22, ink, 9) + rect(-85, -38, 170, 84, color, 13) +
      rect(-84, -12, 168, 7, plum) + rect(-57, -38, 15, 84, gold, 3) +
      (change ? spot('stripe', v => v ? '' : rect(42, -38, 15, 84, gold, 3)) :
        rect(42, -38, 15, 84, gold, 3)) +
      rect(-11, -18, 22, 24, gold, 4) + dot(0, -7, 4, ink));
  }

  function drawTicket() {
    return at(254, 505, rect(-25, -17, 50, 34, cream, 4) + star(-9, 0, 12, red) +
      line('M10 -10V10M15 -10V10', plum, 2), 22);
  }

  function drawPigeon(flip) {
    return at(458, 516, shade(-10, 32, 53) + line('M-15 11V31M3 11V31', gold, 6) +
      path('M-29 15L-79 -16L-17 -7', plum) + dot(-10, -1, 46, '#c4bdcd', 27) +
      dot(-22, -7, 31, '#695780', 15) + line('M-35 -14l9 16M-23 -15l9 17', ink, 5) +
      dot(19, -19, 21, teal) + spot('beak', () => at(17, -34, dot(0, 0, 20, plum) +
        path('M15 -4L39 4L15 7', gold) + dot(7, -6, 6, cream) + dot(8, -6, 4, ink), 0, flip ? '-1 1' : 1)));
  }

  function drawMapleLeaf(x, y, color, z) {
    return at(x, y, path('M0 15L-22 2L-17 -2L-29 -18L-9 -13L0 -36L9 -13L29 -18L17 -2L22 2Z', color) +
      line('M0 -20V23M0 2L14 -8M0 2L-14 -8', plum, 2), 26, z);
  }

  function drawBranches() {
    return line('M800 26Q745 85 637 52M798 4Q722 36 767 144', plum, 15) +
      repeat(23, i => drawMapleLeaf(623 + i * 9, 29 + Math.sin(i * 2) * 39,
        [red, '#f7832d', gold][i % 3], .6 + i % 4 / 5)) +
      repeat(7, i => drawMapleLeaf(765 + 21 * Math.sin(i), 71 + 15 * i, i % 2 ? gold : red, .86));
  }

  return drawAutumn() + drawTower() + drawDepot() + drawTracks() + drawSteam() +
    cast(drawCab() + drawEngine()) + drawBranches() +
    cast(drawBag(101, 520, teal, true) + drawBag(270, 535, '#c24d39') +
      spot('ticket', v => v ? drawTicket() : '') + drawPigeon(variant.has('beak'))) +
    repeat(14, i => drawMapleLeaf(532 + 19 * i, 559 + 26 * Math.sin(i), i % 2 ? gold : red, .46)) +
    spot('leaf', v => drawMapleLeaf(654, 508, v ? red : gold, 1)) +
    repeat(5, i => shine(340 + 84 * i, 463 + i % 2 * 71, 7));
});
