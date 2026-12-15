// Low tide on a rocky coast. A racing dinghy slips through the sunset.
OddPair.register('Lighthouse Cove', '#ffda38', [
  ['stripe', 'easy', 'color', 'The third stripe turned white'],
  ['emblem', 'easy', 'added', 'The sail gained a round emblem'],
  ['gull', 'medium', 'count', 'One gull flew away'],
  ['claw', 'medium', 'shape', 'The left claw points down'],
  ['lamp', 'medium', 'detail', 'The lighthouse went dark'],
  ['buoy', 'medium', 'moved', 'The buoy drifted to the right'],
  ['cloud', 'hard', 'missing', 'A little cloud faded'],
  ['starfish', 'hard', 'color', 'The starfish turned purple']
], function lighthouseCove(variant, spot, [violet, salmon, apricot, gold, red, sea, rock, paper]) {
  const {ink, cast, repeat, at, rect, dot, path, line, ring, star, shine, grad, glow} = OddPair.art;
  const {cloud, skyStars, fade, random, wood, leaf, face, shade} = OddPair.art;
  const rng = random(278);

  function drawSunset() {
    return rect(0, 0, 800, 335, grad('sky')) + skyStars(8, 62, 187) +
      glow(644, 261, 209) + dot(644, 261, 89, grad('light')) +
      fade(.54, cloud(55, 132, .88, salmon) + cloud(677, 121, 1.22, apricot) +
        cloud(416, 66, 1.06, salmon)) + spot('cloud', gone => gone ? '' : cloud(357, 242, .56, paper)) +
      repeat(7, i => at(349 + 57 * i, 91 + 45 * Math.sin(i * 4),
        line('M-16 -6Q-3 -9 0 2Q5 -9 18 -7', rock, 3), 20 * Math.sin(i), .52 + i % 4 * .13));
  }

  function drawHeadland(x, y, size) {
    return at(x, y, path('M0 0L49 -23L94 -32L128 -23L151 -42L200 -46L271 0Z', violet) +
      repeat(17, i => at(59 + i * 10, -14 - i * 1.22,
        path('M-10 0L-5 -15H-8L0 -34L9 -15H6L12 0Z', rock), 0, .47 + rng())) +
      rect(97, -35, 23, 18, apricot) + rect(103, -28, 7, 10, rock) +
      path('M90 -34l18 -13 19 13', red), 0, size);
  }

  function drawSea() {
    return rect(0, 317, 800, 283, grad('teal')) + rect(0, 314, 800, 5, paper) +
      drawHeadland(292, 318, .62) + drawHeadland(548, 318, 1.35) +
      repeat(98, i => rect(rng() * 800, 325 + rng() * 207, 9 + rng() * 60, 3,
        i % 4 ? '#9cf1dc77' : '#20274e66', 2)) +
      repeat(31, i => rect(574 + 66 * Math.sin(i * 5), 322 + i * 5, rng() * 108, 2.6, apricot, 2)) +
      repeat(17, i => shine(387 + rng() * 380, 324 + rng() * 161, 4 + i % 7));
  }

  function drawCottage() {
    return at(78, 321, rect(-45, -24, 109, 76, paper) + rect(-44, -88, 19, 60, rock) +
      path('M-65 -24L-28 -78H60L90 -24Z', red) + line('M-60 -24H87', rock, 6) +
      repeat(3, i => rect(-35 + i * 34, -12, 21, 30, rock, 8) +
        rect(-30 + i * 34, -8, 11, 19, gold, 4)));
  }

  function drawLight(dark) {
    return rect(179, 86, 58, 42, dark ? violet : paper, 5) +
      dot(208, 107, 15, dark ? rock : gold) + shine(208, 107, 13, dark ? violet : paper);
  }

  function drawTower() {
    const beam = path('M219 98L800 0V239L219 116', paper);
    return (variant.has('lamp') ? '' : fade(.28, beam) + glow(208, 102, 115)) +
      path('M135 385L169 143H247L281 385Z', paper) +
      path('M164 174H252L257 209H159ZM154 240H262L267 275H149Z', red) +
      spot('stripe', v => path('M145 307H271L275 342H141Z', v ? paper : red)) +
      path('M225 143H247L281 385H234Z', '#69386933') +
      repeat(3, i => at(207, 171 + i * 66, rect(-10, -14, 20, 26, rock, 9) +
        rect(-6, -9, 12, 16, gold, 4) + line('M0 -9V7M-6 0H6', rock, 2) +
        rect(-13, 10, 26, 5, violet, 2) + line('M-31 16h12m-4 7h11', '#b4404055', 4))) +
      rect(155, 132, 106, 16, rock, 4) + rect(173, 82, 70, 54, rock) + spot('lamp', drawLight) +
      repeat(5, i => rect(177 + i * 15, 83, 4, 48, rock)) + line('M154 135V117H262V135', rock, 4) +
      path('M159 83L208 41L257 83Z', red) + path('M208 41L224 83H255Z', '#992f4a') +
      rect(156, 79, 104, 7, rock, 3) + dot(208, 41, 8, gold);
  }

  function drawDinghy() {
    return shade(517, 387, 103, 11) + line('M527 369V192', ink, 6) +
      path('M527 192L581 206L527 218Z', red) + path('M520 209L420 339H520Z', paper) +
      path('M520 209L491 338H520Z', apricot) + line('M512 231L443 327', gold, 3) +
      spot('emblem', v => v ? dot(491, 299, 18, red) + star(491, 299, 12, paper) : '') +
      path('M537 219Q605 288 610 340L537 335Z', grad('red')) +
      path('M537 259L586 286L597 307L537 282Z', paper) +
      path('M406 354H628L594 386H442Z', rock) + line('M405 354H628', gold, 8) +
      repeat(6, i => dot(449 + i * 27, 369, 5, paper)) + line('M414 388h192m-204 7h55m92 0h35', paper);
  }

  function drawBuoy(moved) {
    return at(moved ? 495 : 435, moved ? 441 : 426, shade(0, 19, 34) + ring(0, -25, 8, rock, 5) +
      path('M-19 13L-10 -19H10L19 13Z', red) + rect(-16, -6, 32, 10, paper) +
      rect(-23, 8, 46, 13, red, 6) + line('M-26 19Q-12 25 0 19T27 19', paper, 4));
  }

  function drawGull(x, y, z) {
    return at(x, y, line('M-5 0v-14M7 0v-13', gold, 5) + path('M-45 -27Q22 -31 20 -15Q7 6 -45 -27', paper) +
      dot(11, -32, 21, paper) + path('M28 -34L43 -27L28 -24', gold) +
      dot(17, -36, 4, ink) + dot(13, -27, 5, salmon, 3) +
      path('M-37 -32Q3 -40 6 -20Q-14 -12 -37 -32', '#87b7cb') + line('M-31 -29l11 5', rock), 0, z);
  }

  function drawPier() {
    return repeat(2, i => at(703 + i * 66, 396 + i * 42,
      wood(-21, 0, 42, 138) + dot(0, 0, 23, apricot, 6) +
      repeat(4, j => rect(-25, 25 + j * 7, 50, 6, gold, 3)))) +
      spot('gull', gone => gone ? '' : drawGull(703, 396, 1)) + drawGull(769, 438, .77);
  }

  function drawRock(x, y, z, color) {
    return at(x, y, path('M-108 0L-68 -71L42 -83L98 -38L71 0Z', color) +
      path('M-108 0L-68 -71L42 -83L-39 -49Z', '#fff8ce43') +
      path('M-39 -49L21 0H-67Z', '#251c3e52') +
      repeat(6, i => dot(-67 + i * 11, -18 - i * 19 % 36, 2 + i % 3, '#fff8ce77')), 0, z);
  }

  function drawClaw(down) {
    return at(258, down ? 539 : 507, line('M21 13L0 0', red, 9) +
      path('M-17 -20L0 -4L16 -22Q26 16 1 17Q-24 17 -17 -20', red) +
      line('M-13 -4l4 9', salmon, 4), down ? 153 : -18);
  }

  function drawCrab() {
    return shade(310, 560, 79, 12) + spot('claw', drawClaw) + at(620, 0, drawClaw(false), 0, '-1 1') +
      repeat(3, i => at(310, 532 + i * 9, line('M-59 9q5 -15 25 -11H34q20 -4 25 11', red, 6))) +
      dot(310, 532, 44, red, 29) + dot(310, 541, 28, salmon, 15) +
      dot(294, 511, 12, paper) + dot(326, 511, 12, paper) + face(310, 511, 1.2);
  }

  function drawStarfish(purple) {
    return at(638, 495, star(0, 0, 48, purple ? '#c17aff' : '#ff832e', 5, .49) +
      repeat(5, i => at(0, 0, dot(0, -29, 4, paper) + dot(0, -19, 3, gold), i * 72)) +
      face(0, -3, .8), 14);
  }

  function drawShell(x, y, color) {
    return at(x, y, shade(0, 3, 23, 4) +
      repeat(7, i => at(0, 0, dot(0, -17, 6, i % 2 ? color : paper, 17), i * 19 - 57)) +
      dot(0, 0, 10, color, 5), -21);
  }

  return drawSunset() + drawSea() + drawCottage() + drawTower() +
    drawRock(96, 441, 1.38, rock) + drawRock(248, 410, .89, '#45507a') +
    drawRock(188, 452, .88, rock) + cast(drawDinghy() + spot('buoy', drawBuoy) + drawPier()) +
    path('M0 512Q215 471 389 527T800 494V601H0Z', grad('light')) +
    line('M0 512Q215 471 389 527T800 494', paper, 9) + drawRock(610, 565, 1.14, rock) +
    drawRock(738, 590, .74, violet) + drawRock(45, 601, 1.3, rock) +
    repeat(9, i => leaf(39, 529, 78 + i * 23 % 56, -56 + i * 17, i % 2 ? rock : sea)) +
    repeat(28, i => dot(176 + rng() * 529, 558 + rng() * 41, 2 + i % 6, '#ae604982', 2)) +
    cast(drawCrab() + spot('starfish', drawStarfish)) +
    drawShell(449, 579, salmon) + drawShell(184, 560, gold) + drawShell(745, 555, salmon);
});
