// Light ripples through a kelp forest over a pearl diver's lost treasure.
OddPair.register('Coral Reef Aquarium', '#ff3656', [
  ['pearl', 'easy', 'missing', 'The oyster lost its pearl'],
  ['stripe', 'medium', 'count', 'A white stripe disappeared'],
  ['keyhole', 'medium', 'shape', 'The lock became a heart'],
  ['tentacle', 'medium', 'added', 'A tentacle holds a star'],
  ['bubble', 'hard', 'count', 'One bubble popped'],
  ['fin', 'hard', 'color', 'A tail fin turned yellow'],
  ['shell', 'hard', 'detail', 'A shell tile grew a flower'],
  ['curl', 'hard', 'flip', 'A seahorse turned around'],
  ['urchin', 'hard', 'moved', 'The urchin rolled left'],
  ['coin', 'hard', 'count', 'One coin stack grew taller']
], function coralReef(variant, spot, [aqua, blue, deep, gold, coral, mint, violet, pearl]) {
  const {at, cast, rect, path, dot, ring, line, repeat, shine, fade, star, shade, face} = OddPair.art;
  const {random, leaf, glow, wood, grad, ink} = OddPair.art;
  const rng = random(771);

  function drawLagoon() {
    return rect(0, 0, 800, 600, grad('sky')) +
      fade(.21, path('M200 0L0 410V162L98 0ZM313 0L55 537L445 0ZM630 0L416 490L754 0', pearl)) +
      repeat(49, i => dot(800 * rng(), 55 * rng(), 18 + rng() * 69, '#c5ffe86b', 1 + i % 4)) +
      repeat(92, i => dot(800 * rng(), 500 * rng(), 1 + i % 3, '#c5ffe875')) +
      repeat(23, i => at(74 + i * 31, 240 + 93 * Math.cos(i * .32),
        path('M-26 0Q-7 -17 18 -3L29 -12V12L18 3Q-7 17 -26 0', '#174b7c63'), -11, .4 + rng() * .44)) +
      path('M0 433Q174 371 337 437Q651 373 800 430V600H0Z', '#e9a86c') +
      path('M0 466Q212 390 464 474Q684 410 800 442V600H0Z', '#ffdb91') +
      repeat(98, i => dot(800 * rng(), 450 + 150 * rng(), 1 + i % 6, '#bb645963', 2));
  }

  function drawKelp(x, y, scale) {
    return at(x, y, repeat(7, i => at(0, 0,
      path('M0 0Q-55 -72 -4 -149Q19 -188 0 -246Q60 -194 22 -121Q-2 -64 0 0',
        ['#07556b', '#108677', '#49c896'][i % 3]) +
      line('M0 0Q-34 -68 9 -132T2 -233', '#a3ffc84d', 5), -44 + 15 * i, .7 + i * 9 % 6 / 10)), 0, scale);
  }

  function drawCoral(x, y, z, color) {
    return at(x, y, line('M0 0V-119M0 -32Q-45 -41 -40 -96M0 -55Q37 -61 31 -122M31 -83Q63 -83 58 -111',
      color, 17) + line('M-40 -66Q-73 -66 -67 -92M0 -86Q-18 -89 -18 -138', color, 14) +
      repeat(12, i => dot(-4, -9 - i * 9, 2.6, '#fff5d698')), -8, z);
  }

  function drawBubble(x, y, radius) {
    return at(x, y, dot(0, 0, 20, '#bcfff138') + ring(0, 0, 19, '#b7f7ff', 2) +
      line('M-13 0Q-12 -11 -4 -13', pearl, 4) + dot(9, 10, 3, pearl), 0, radius / 20);
  }

  function drawBubbles() {
    return drawBubble(308, 181, 11) + drawBubble(284, 135, 14) + drawBubble(346, 52, 13) +
      spot('bubble', gone => gone ? '' : drawBubble(317, 95, 21)) +
      repeat(7, i => drawBubble(426 + 23 * Math.sin(2 * i), 354 - i * 41, i % 2 ? 8 : 13)) +
      repeat(6, i => drawBubble(752 + 18 * Math.cos(i * 4), 211 + 33 * i, i % 3 * 5 + 7));
  }

  function drawSeaFan(x, y, scale) {
    return at(x, y, repeat(8, i => at(0, 0,
      path('M0 0Q-25 -28 -7 -77Q12 -87 9 -66Q-3 -39 0 0', i % 2 ? '#a875ee' : '#6755c3') +
      dot(0, -73, 9, '#efa1e4', 6) + dot(0, -73, 6, violet, 3), i * 16 - 56, 1 - i % 3 * .13)),
    7, scale);
  }

  function drawSandDollar(x, y, scale) {
    return at(x, y, shade(0, 7, 28, 6) + dot(0, 0, 25, pearl, 15) +
      repeat(5, i => at(0, 0, dot(0, -8, 3, '#e0a17a', 6), 72 * i)), -18, scale);
  }

  function drawStarfish() {
    return at(616, 556, star(0, 4, 41, '#e7783c') + star(0, 0, 41, coral) +
      repeat(5, i => at(0, 0, dot(0, -23, 3, pearl) + dot(0, -13, 2, gold), 72 * i)) +
      dot(0, 0, 6, gold), 17);
  }

  function drawSeagrass() {
    return at(451, 444, repeat(8, i => leaf(0, 0, 57 + i * 21 % 69, -52 + i * 15,
      i % 2 ? '#1a8582' : '#30c899'))) + drawSeaFan(461, 449, .7);
  }

  function drawClownfish() {
    return at(166, 153, path('M-69 0Q-139 -73 -110 0Q-139 73 -69 0', coral, ink, 4) +
      path('M-52 -38Q-31 -83 24 -38L7 35Q-49 85 -52 33', coral, ink, 4) +
      dot(0, 0, 89, ink, 50) + dot(0, 0, 85, '#ff7339', 46) +
      path('M-59 -33Q-76 0 -59 33L-40 40Q-61 0 -40 -40ZM30 -43Q9 0 30 43L45 39Q23 6 45 -39', pearl) +
      spot('stripe', v => v ? '' : path('M-19 -45Q-38 0 -19 45L1 46Q-16 0 1 -46Z', pearl)) +
      dot(59, -8, 14, pearl) + dot(62, -8, 10, ink) + dot(65, -12, 4, pearl) +
      line('M62 15q9 8 18 0', ink, 4) + dot(49, 12, 9, coral, 6) +
      line('M-103 -18l13 13m-16 5h14m-11 17l13 -12', '#ffb66d', 4), -8);
  }

  function drawFlipper(x, y, a) {
    return at(x, y, path('M0 0Q-33 76 -80 65Q-74 17 -13 -16Z', mint) +
      repeat(4, i => dot(-22 - i * 13, i * 12 + 9, 6, '#138879')), a);
  }

  function drawTurtle() {
    return at(606, 162, drawFlipper(-36, -23, 95) + drawFlipper(82, 13, -101) +
      path('M68 -3L140 12L65 27', mint) + dot(0, 0, 106, pearl, 62) +
      dot(0, -11, 103, '#167370', 63) + repeat(5, i => at(-71 + i * 35, -9 - 22 * Math.sin(i * .8),
        star(0, 0, 31, i % 2 ? '#36985e' : '#9ccb4e', 6, .85), 14)) +
      line('M-54 7Q0 51 80 6', '#99da58', 6) +
      dot(1, -15, 34, '#d8e95e', 31) + dot(1, -15, 29, '#62b555', 26) +
      spot('shell', v => v ? star(1, -15, 23, pearl, 7, .6) + dot(1, -15, 9, gold) : '') +
      drawFlipper(-22, 33, -9) + drawFlipper(74, 28, -56) +
      dot(-94, 8, 51, mint, 44) + dot(-95, 20, 44, '#b1f4a1', 31) +
      dot(-116, 0, 14, pearl) + dot(-118, 0, 10, ink) + dot(-121, -3, 4, pearl) +
      dot(-78, -2, 10, ink, 12) + dot(-81, -6, 4, pearl) + line('M-113 20q13 15 27 0', ink, 5) +
      dot(-67, 16, 9, '#ed8c73', 5) + dot(-99, -22, 6, '#26906c'), 9);
  }

  function drawAngelfish(x, y, scale, change) {
    const fin = v => path('M23 0L66 -32Q55 0 66 32Z', v ? gold : coral);
    return at(x, y, (change ? spot('fin', fin) : fin(false)) +
      path('M-25 0L27 -51L22 46Z', gold) + dot(0, 0, 42, '#5ce6f4', 29) +
      line('M-2 -24Q-12 0 -2 24M17 -20Q7 0 17 20', '#234193', 10) +
      dot(-25, -5, 7, ink) + dot(-27, -7, 3, pearl), -6, scale);
  }

  function drawSeahorse(flip) {
    return at(118, 318, line('M14 -41C-37 0 41 13 10 48Q-17 71 -17 39Q-16 25 -4 33', gold, 14) +
      path('M8 -22Q-29 -3 4 23L-32 14L-23 1L-32 -10Z', coral) + dot(12, -39, 22, gold) +
      path('M-6 -52L-11 -77L7 -68L18 -78L23 -50', gold) + line('M23 -34L46 -27', gold, 11) +
      dot(18, -42, 6, ink) + dot(19, -45, 2, pearl) + dot(8, -31, 5, coral),
      0, flip ? '-1 1' : 1);
  }

  function drawOctopus() {
    return at(326, 332, shade(0, 91, 104, 17) +
      repeat(8, i => at(0, 0, line('M0 18Q-24 113 -72 74Q-88 54 -63 55', i % 2 ? '#cb3664' : coral, 23) +
        dot(-46, 78, 4, pearl) + dot(-60, 74, 4, pearl), i * 17 - 102)) +
      dot(0, -12, 79, coral, 74) + dot(0, 14, 66, '#ff937e', 42) +
      dot(-31, -8, 17, pearl) + dot(31, -8, 17, pearl) + face(0, -8, 2.18) +
      line('M-53 -47Q-41 -65 -24 -65', '#ffc499', 9) +
      repeat(4, i => dot(15 + i * 11, -49 + i * 5, 4 + i % 2, '#ffb283')) +
      spot('tentacle', v => v ? star(-94, 46, 27, gold) + shine(-94, 46, 12) : ''));
  }

  function drawOyster() {
    return at(133, 493, shade(0, 47, 86) + repeat(9, i => at(0, 21,
      dot(0, -53, 19, i % 2 ? '#b778d9' : '#f5b2ee', 51), i * 17 - 68)) +
      dot(0, 18, 91, violet, 22) + glow(0, -9, 78, .74) +
      spot('pearl', gone => gone ? '' : dot(0, -10, 31, '#ffd8ef') + dot(-6, -17, 22, pearl) +
        shine(11, -35, 12)) + path('M-90 17Q-9 106 90 17Q0 45 -90 17', '#bd79db') +
      repeat(9, i => dot(16 * i - 64, 49 - (i - 4) ** 2, 3, pearl)));
  }

  function drawTreasure() {
    return at(633, 429, shade(0, 82, 138, 21) + rect(-111, -105, 222, 108, '#98415a', 28) +
      rect(-98, -92, 196, 89, ink, 22) + glow(0, -19, 143) +
      repeat(38, i => dot(-91 + i * 19 % 184, -9 - i * 17 % 36, 13, i % 3 ? gold : pearl, 8)) +
      repeat(4, i => star(-73 + i * 47, -36 - i % 2 * 12, 19, i % 2 ? mint : coral, 5, .72)) +
      wood(-110, -12, 220, 91, '#993e36') + repeat(3, i => rect(-108, -6 + i * 30, 216, 6, gold)) +
      repeat(2, i => at(i ? 76 : -76, 0, rect(-12, -13, 24, 91, grad('gold'), 3) +
        dot(0, 4, 4, ink) + dot(0, 61, 4, ink))) + rect(-31, 3, 62, 57, gold, 8) +
      spot('keyhole', heart => heart ? path('M0 49C-43 19 -11 5 0 19C11 5 43 19 0 49', ink) :
        dot(0, 24, 11, ink) + path('M0 23L-10 48H10Z', ink)));
  }

  function drawUrchin(left) {
    return at(left ? 294 : 337, 519, shade(0, 36, 49) + star(0, 0, 51, violet, 22, .65) +
      dot(0, 0, 28, '#9163bb') + face(0, -4));
  }

  function drawCoins() {
    return at(488, 546, shade(0, 3, 48) + repeat(7, i => {
      const coin = dot(0, -8 * i, 29, '#c37028', 8) + dot(0, -4 - 8 * i, 29, gold, 8);
      return i > 2 ? spot('coin', v => v ? coin : '') : coin;
    }));
  }

  return drawLagoon() + drawKelp(36, 477, 1.27) + drawKelp(769, 437, 1.01) +
    drawCoral(204, 461, .89, '#f16b56') + drawCoral(760, 407, .92, '#ff8864') +
    drawSeagrass() + drawBubbles() +
    cast(drawClownfish() + drawTurtle() + drawAngelfish(657, 265, .85, true) +
      drawAngelfish(561, 272, .59) + spot('curl', drawSeahorse) + drawOctopus()) +
    cast(drawOyster() + drawTreasure() + spot('urchin', drawUrchin) + drawCoins()) +
    drawKelp(787, 616, .63) + drawCoral(17, 612, .85, coral) + drawStarfish() +
    drawSeaFan(749, 603, .92) + drawSandDollar(189, 565, .85) + drawSandDollar(413, 500, .67) +
    repeat(10, i => shine(73 + i * 69, 437 + i * 41 % 135, i % 2 ? 7 : 10));
});
