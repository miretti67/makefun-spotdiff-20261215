// The automaton maker's bench, lit by a swinging enamel lamp.
OddPair.register('Clockwork Workshop', '#ffbd26', [
  ['chest', 'easy', 'color', 'The robot light turned green'],
  ['hammer', 'medium', 'missing', 'Only the hammer outline remains'],
  ['gear', 'hard', 'count', 'Ten teeth became twelve'],
  ['ball', 'medium', 'size', 'The antenna tip grew larger'],
  ['liquid', 'medium', 'size', 'The liquid level dropped'],
  ['wrench', 'medium', 'flip', 'The wrench points the other way'],
  ['coffee', 'hard', 'added', 'A coffee ring on the plans'],
  ['lamp', 'hard', 'moved', 'The lamp swung to one side'],
  ['valve', 'hard', 'color', 'A brass valve turned red'],
  ['bird', 'hard', 'added', 'The cuckoo popped out']
], function workshop(variant, spot, [blue, steel, copper, gold, red, mint, ink, paper]) {
  const {cast, at, rect, dot, path, ring, line, fade, shine, star, repeat, face, gear} = OddPair.art;
  const {glow, grad, wood, shade} = OddPair.art;
  const brass = '#d79442';
  const tin = '#a8d7d2';

  function drawPipe(d) {
    return line(d, ink, 29) + line(d, brass, 22) + line(d, '#ffe79b99', 6);
  }

  function drawValve(changed) {
    const dye = changed ? red : gold;
    return ring(0, 0, 24, dye, 6) + repeat(3, i => at(0, 0, line('M0 -24V24', dye, 5), 60 * i)) +
      dot(0, 0, 9, dye) + dot(0, 0, 4, ink);
  }

  function drawGauge(x, y, angle) {
    return at(x, y, dot(0, 0, 28, brass) + dot(0, 0, 23, paper) +
      repeat(9, i => at(0, 0, line('M0 -18v4', ink, 2), 30 * i - 120)) +
      at(0, 0, line('M0 0V-16', red, 4), angle) + dot(0, 0, 4, ink));
  }

  function drawWall() {
    return rect(0, 0, 800, 600, grad('wall')) + repeat(10, i => at(i * 82, 0,
      rect(0, 0, 5, 498, '#16334c88') + repeat(6, j => dot(12, 12 + j * 80, 4, blue)))) +
      drawPipe('M-9 58H307V399H512V228H764V-12M14 490V370H250') +
      repeat(3, i => rect(746, 16 + i * 85, 36, 18, grad('gold'), 4)) +
      at(60, 59, drawValve(false)) + drawGauge(308, 222, 29) + drawGauge(526, 224, -45);
  }

  function drawCog(x, y, r, teeth, color) {
    return gear(x, y + 5, r, teeth, ink) + gear(x, y, r, teeth, color) +
      ring(x, y, r * .65, '#fff0ac77', 3) + dot(x, y, r * .17, ink) + dot(x, y, r * .1, paper);
  }

  function drawClock() {
    return at(681, 117, line('M0 40V130', brass, 6) + dot(0, 126, 16, gold) +
      wood(-60, -63, 120, 160) + path('M-82 -56L0 -111L82 -56Z', red) +
      line('M-78 -57L0 -109L78 -57', gold, 8) + rect(-29, -48, 58, 53, ink, 19) +
      spot('bird', out => out ? drawCuckoo() : '') + wood(-37, 0, 74, 9) +
      dot(0, 52, 40, gold) + dot(0, 52, 35, paper) +
      repeat(12, i => at(0, 52, line('M0 -29v5', blue), 30 * i)) +
      line('M-16 42L0 52V29', ink, 5) + dot(0, 52, 5, red) + shine(-44, -20) + shine(44, -20));
  }

  function drawCuckoo() {
    return dot(2, -16, 25, gold, 15) + dot(-9, -27, 14, gold) + dot(-12, -30, 4, ink) +
      path('M-21 -30l-11 6 11 4Z', red) + dot(9, -15, 12, red, 8);
  }

  function drawLamp(turned) {
    return at(430, 15, rect(-5, -16, 10, 66, ink) + rect(-13, 45, 26, 31, ink, 4) +
      dot(0, 109, 27, paper) + path('M-69 104Q0 19 69 104Z', grad('red')) +
      line('M-67 104H67', gold, 9) + dot(-22, 80, 10, paper, 4), turned ? 19 : -13);
  }

  function drawHammer(missing) {
    return at(71, 261, rect(-10, -35, 20, 90, missing ? blue : grad('clay'), 5) +
      rect(-42, -50, 84, 30, missing ? blue : tin, 4) +
      (missing ? '' : rect(-35, -47, 66, 6, paper, 3)), 14);
  }

  function drawWrench(upsideDown) {
    return at(213, 259, rect(-8, -43, 16, 88, tin, 6) + ring(0, 43, 13, tin, 8) +
      path('M-10 -59V-39H10V-59Q36 -21 0 -18Q-36 -21 -10 -59', tin) +
      rect(-3, -20, 6, 48, steel, 2), upsideDown ? 199 : 19);
  }

  function drawToolRack() {
    return rect(10, 173, 258, 190, ink, 13) +
      repeat(12, i => repeat(9, j => dot(27 + 21 * i, 186 + j * 20, 2.5, steel))) +
      at(71, 261, line('M-43 -51H43V-19H11V56H-11V-19H-43Z', tin, 2), 14) +
      spot('hammer', drawHammer) + spot('wrench', drawWrench) +
      line('M123 283L155 204M156 283L123 204', tin, 7) +
      line('M123 283l11 -27M156 283l-11 -27', red, 10) + dot(139, 243, 7, brass) +
      rect(44, 316, 40, 28, red, 6) + rect(81, 319, 104, 16, tin) +
      repeat(11, i => at(81 + 9 * i, 334, path('M0 0H10L5 9', tin)));
  }

  function drawFluid(low) {
    return rect(-23, low ? 21 : -18, 46, low ? 27 : 66, mint, 6);
  }

  function drawJar(x, index) {
    return at(x, 313, rect(-29, -41, 58, 96, '#b8e8dc65', 12) +
      (index === 1 ? spot('liquid', drawFluid) : rect(-23, 2, 46, 46, index ? red : brass, 5)) +
      repeat(5, i => ring(i * 11 % 29 - 16, 18 + i * 11 % 26, index ? 2 : 6, paper, 2)) +
      rect(-21, -30, 7, 42, '#fff8', 3) + rect(-29, -47, 58, 13, grad('gold'), 3) +
      repeat(5, i => line('M12 ' + (i * 10 - 28) + 'h9', paper, 2)));
  }

  function drawPlans() {
    return at(146, 449, rect(-116, -78, 232, 157, '#2b78a2', 6) +
      fade(.21, repeat(15, i => line('M' + (i * 15 - 105) + ' -75v147', paper, 1)) +
        repeat(10, i => line('M-111 ' + (i * 15 - 69) + 'h222', paper, 1))) +
      gear(35, 0, 55, 9, '#9ad9e4') + line('M35 -65V64M-51 0H104M-94 -54h55m-55 11h37', paper, 2) +
      spot('coffee', v => v ? ring(-68, -3, 25, '#683122ba', 7) + dot(-41, 21, 4, brass) : '') +
      dot(-101, -65, 6, red) + dot(98, -65, 6, red), -6);
  }

  function drawArm(x, flip) {
    return at(x, 414, repeat(6, i => at(i * 6, i * 10, rect(-17, 0, 34, 9, steel, 3), -31)) +
      ring(35, 77, 18, gold, 10) + rect(28, 89, 14, 14, ink), 0, flip ? '-1 1' : 1);
  }

  function drawRobot() {
    return shade(408, 517, 135, 14) + drawArm(324, true) + drawArm(492, false) +
      rect(325, 362, 166, 138, grad('gold'), 33) + rect(337, 377, 142, 111, ink, 22) +
      rect(348, 383, 120, 97, steel, 21) + dot(408, 414, 33, ink) +
      spot('chest', v => dot(408, 414, 25, v ? '#54ff84' : '#ffad0b') + dot(400, 406, 9, paper)) +
      repeat(4, i => rect(370 + i * 21, 454, 13, 14, i % 2 ? mint : copper, 4)) +
      rect(316, 491, 80, 28, grad('gold'), 14) + rect(421, 491, 80, 28, grad('gold'), 14) +
      line('M407 267L391 216', ink, 8) + spot('ball', v => dot(391, 216, v ? 22 : 12, red) +
        dot(387, 211, 5, paper)) + rect(284, 291, 248, 65, brass, 17) +
      rect(302, 251, 212, 128, grad('light'), 43) + rect(314, 262, 188, 104, ink, 37) +
      rect(323, 272, 170, 81, blue, 32) + repeat(2, i => at(365 + i * 86, 309,
        dot(0, 0, 14, mint, 22) + dot(-4, -8, 5, paper) + dot(0, 28, 11, red, 5))) +
      line('M393 326q15 19 30 0', paper, 5) + line('M332 294q5 -13 19 -13', '#fff8', 5);
  }

  function drawKettle() {
    return at(698, 468, ring(54, 0, 33, brass, 11) + path('M-43 23L-94 -35L-68 -31L-41 -9', red) +
      path('M-44 -23L-40 -66L-10 -40H16L41 -66L43 -16', ink) + dot(0, 0, 62, ink, 48) +
      dot(0, 4, 44, paper, 30) + face(0, 0, 1.5) + star(0, -35, 10, gold) +
      line('M-89 -49q18 -11 1 -26t0 -25', '#fff9', 4));
  }

  function drawBench() {
    return wood(-12, 497, 822, 116) + wood(-15, 509, 830, 24, '#f48541') +
      drawPipe('M456 610V548H803') + at(680, 548, spot('valve', drawValve)) +
      rect(49, 509, 183, 75, grad('red'), 10) + line('M102 511V489H169V511', ink, 12) +
      line('M49 540H232', ink, 6) + rect(128, 526, 25, 30, gold, 5) +
      repeat(3, i => gear(268 + 39 * i, 554 + i % 2 * 17, 20, 7, tin));
  }

  return drawWall() + drawCog(113, 130, 43, 9, copper) + drawCog(327, 46, 45, 9, tin) +
    drawCog(559, 104, 62, 11, brass) + spot('gear', v => drawCog(218, 94, 77, v ? 12 : 10, gold)) +
    cast(drawClock() + drawToolRack()) + drawPlans() + wood(551, 368, 235, 19) +
    repeat(3, i => drawJar(591 + 76 * i, i)) + drawBench() +
    fade(.14, path('M367 103L270 513H565L498 103Z', paper)) + glow(431, 141, 175) +
    spot('lamp', drawLamp) + cast(drawRobot() + drawKettle()) +
    repeat(8, i => shine(518 + i * 11, 381 + i * 41 % 118, 5 + i % 6, gold));
});
