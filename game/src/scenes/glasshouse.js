// A botanical conservatory with sunlit panes, a potting bench and visiting pollinators.
OddPair.register('Glasshouse Morning', '#00f1cc', [
  ['heart', 'easy', 'color', 'The sunflower centre turned pink'],
  ['spout', 'easy', 'missing', 'The watering can lost its spout'],
  ['snail', 'medium', 'missing', 'The snail slid away'],
  ['ropes', 'medium', 'moved', 'A hanging pot moved up'],
  ['glass', 'easy', 'color', 'A pane turned lilac'],
  ['wing', 'hard', 'detail', 'Dots appeared on a butterfly'],
  ['tile', 'medium', 'color', 'A floor tile changed colour'],
  ['arm', 'hard', 'added', 'The cactus grew another arm']
], function glasshouse(variant, spot, [sky, mint, honey, gold, coral, green, pine, paper]) {
  const {cast, at, line, rect, dot, path, ring, fade, star, shine, shade, repeat, grad} = OddPair.art;
  const {glow, leaf, plant, pot, face, wood, cloud} = OddPair.art;

  function drawWindows() {
    return rect(0, 0, 800, 460, grad('sky')) + glow(264, 112, 183) + dot(264, 112, 70, honey) +
      cloud(480, 146, 1.2, '#d9fff4') + cloud(96, 236, 1, mint) +
      repeat(17, i => dot(i * 51, 370 - i * 29 % 93, 78, '#54b69072', 102)) +
      spot('glass', v => rect(450, 70, 94, 94, v ? '#cc88ef' : '#a4edd9')) +
      repeat(8, i => rect(45 + i * 100, 0, 7, 450, green)) +
      repeat(4, i => rect(0, 63 + i * 101, 800, 8, green)) +
      fade(.36, repeat(7, i => at(53 + i * 100, 72 + i % 2 * 101,
        path('M0 64L52 0H75L0 93ZM20 93L92 6V23L35 93', paper)))) +
      line('M-6 421A406 460 0 0 1 806 421M18 420A382 431 0 0 1 782 420', pine, 14) +
      line('M9 420A391 452 0 0 1 791 420', honey, 4) +
      fade(.24, path('M135 0L399 449H554L205 0ZM242 0L583 449H649L277 0Z', paper));
  }

  function drawFloor() {
    return rect(0, 450, 800, 150, paper) + repeat(5, row => repeat(10, col => {
      const tile = changed => rect(28 + col * 95, 461 + row * 37, 90, 32,
        changed ? '#db745b' : (col + row) % 2 ? '#a4d9bb' : '#f9da94', 5);
      return row === 2 && col === 5 ? spot('tile', tile) : tile(false);
    })) + wood(0, 437, 800, 21, green);
  }

  function drawFern(x, y, turn, scale) {
    return at(x, y, line('M0 0Q-21 -103 0 -195', pine, 5) +
      repeat(10, i => {
        const k = -10 * Math.sin(i * .32);
        return leaf(k, -i * 19, 69 - 4 * i, -59, green) +
          leaf(k, -i * 19, 65 - 4 * i, 50, i % 2 ? '#81bf59' : '#49ad68');
      }), turn, scale);
  }

  function drawBasket(raised) {
    return at(679, raised ? 127 : 160, line('M-35 0L0 -74L35 0', pine, 3) +
      plant(0, 3, .67, '#258971', '#83c844') + pot(0, -5, .82) +
      line('M20 -6q22 12 11 46', green, 4) + leaf(33, 24, 26, 142, green));
  }

  function drawSunflower(x, y, size, large = false) {
    const disk = pink => dot(0, 0, 27, pink ? '#f14c86' : '#743443');
    return at(x, y, line('M0 0Q-18 76 0 151', green, 9) +
      leaf(-6, 89, 77, 52, '#70b944') + leaf(-5, 114, 72, -52, green) +
      pot(0, 138, 1.07) + repeat(16, i => at(0, 0,
        dot(0, -35, 11, i % 2 ? gold : '#f68c22', 24) +
        line('M0 -28V-44', '#fff392', 3), 22.5 * i)) +
      (large ? spot('heart', disk) : disk(false)) +
      repeat(12, i => at(0, 0, dot(0, -20, 2, honey), 30 * i)) + face(0, -2, .75), 0, size);
  }

  function drawButterfly() {
    return at(390, 221, repeat(2, i => at(0, 0, path('M0 0C0 -99 91 -53 25 -6C68 19 12 48 0 0', coral) +
      path('M8 -11Q5 -55 34 -40Q47 -26 8 -11', gold) + dot(22, 11, 8, '#ec4182'),
      0, i ? '-1 1' : 1)) + dot(0, -3, 5, pine, 22) + line('M0 -17l9 -14M0 -17l-9 -14', pine, 2) +
      spot('wing', v => v ? dot(26, -35, 7, pine) + dot(17, -22, 5, pine) + dot(36, -46, 4, paper) : ''), 18);
  }

  function drawCactus() {
    return at(388, 343, rect(-16, -71, 32, 80, grad('teal'), 16) +
      line('M-9 -24H-32V-45', green, 16) +
      spot('arm', v => v ? path('M15 -29Q45 -27 44 -55Q33 -67 28 -52V-44H15', green) : '') +
      repeat(6, i => shine(i % 2 ? 8 : -7, -13 - i * 9, 4)) +
      star(1, -73, 15, '#ef4274', 7, .64) + dot(0, -73, 5, gold) + pot(0, 0, .74, grad('gold')));
  }

  function drawSnail() {
    return at(649, 366, line('M-21 12H20L27 -3', gold, 10) +
      dot(27, -5, 8, gold) + dot(30, -6, 2, pine) + line('M24 -8l-4 -10M30 -8l6 -10', pine, 2) +
      dot(-4, -2, 19, '#ab4152') + line('M11 3C14 -21 -25 -20 -16 3Q-6 17 1 4Q5 -5 -5 -4', honey));
  }

  function drawWateringCan() {
    return at(344, 508, shade(0, 41, 112, 18) + ring(9, -27, 43, pine, 12) + ring(57, 1, 37, green, 12) +
      spot('spout', gone => gone ? '' : path('M-42 15L-129 -68L-116 -80L-40 -40Z', green) +
        line('M-137 -61l27 -25', pine, 15)) +
      rect(-62, -43, 125, 89, grad('teal'), 17) + rect(-65, -46, 130, 11, green, 5) +
      rect(-52, -30, 9, 62, '#67e7cb77', 5) + star(0, 0, 35, paper, 10, .72) +
      dot(0, 0, 16, gold) + face(0, -2, .54));
  }

  function drawMonstera(x, y, angle, color) {
    return at(x, y, path('M0 0C-89 0 -86 -108 0 -151C86 -108 89 0 0 0', color) +
      line('M0 4V-124', '#89ce7a', 4) +
      repeat(4, i => at(0, -18 - i * 22, leaf(-8, 0, 46 - i * 4, -48, pine) +
        leaf(8, 0, 45 - i * 4, 48, pine))), angle);
  }

  function drawOrchids() {
    return at(736, 550, plant(0, 0, 1.5) + repeat(12, i => at(-76 + 14 * i, -i * 29 % 77,
      repeat(5, j => at(0, 0, dot(0, -8, 6, i % 2 ? '#eb4466' : '#ff898b', 9), j * 72)) +
      dot(0, 0, 5, paper) + dot(0, 0, 3, gold))) + pot(0, 0, 1.47));
  }

  return drawWindows() + drawFloor() +
    drawFern(94, 408, -16, 1.45) + drawFern(725, 377, 18, 1.57) + drawFern(732, 377, -32, 1.21) +
    line('M679 0V86', pine) + spot('ropes', drawBasket) + at(-371, -12, drawBasket(false), 0, .72) +
    line('M118 0V65', pine) + wood(168, 397, 34, 88) + wood(542, 397, 34, 88) +
    wood(127, 381, 480, 25) + cast(drawSunflower(198, 189, 1, true) +
      drawSunflower(312, 263, .61) + drawSunflower(513, 221, .83) + drawCactus()) +
    pot(698, 380, 2.32) + cast(spot('snail', v => v ? '' : drawSnail()) + drawButterfly()) +
    cast(drawWateringCan()) + drawMonstera(124, 496, -26, green) +
    drawMonstera(117, 523, 35, '#289281') + drawMonstera(85, 574, -36, '#31966b') +
    pot(112, 519, 2.1) + drawOrchids() +
    repeat(18, i => shine(58 + i * 39, 85 + i * 83 % 469, 4 + i % 5));
});
