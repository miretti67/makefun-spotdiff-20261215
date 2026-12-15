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
  const { cast, ink, repeat, rect, dot, path, line, ring, at, fade, star, shine, shade, grad, glow, cloud, wood, leaf, face, skyStars, random } = OddPair.art;

  function drawCottage() {
    return at(78, 328, rect(-45, -28, 106, 72, paper) + rect(-47, -84, 14, 56, rock) +
      rect(-51, -85, 22, 9, red, 2) +
      path('M-58 -24L-10 -72H22L72 -24Z', red) +
      path('M-58 -24L-10 -72L-24 -24Z', '#b9344d') +
      repeat(5, i => rect(-26 + i * 9, -39, 22, 4, '#ffb48188', 2)) +
      rect(-21, -10, 25, 47, rock, 6) +
      dot(-4, 10, 2, gold) +
      rect(17, -13, 27, 27, rock, 4) +
      rect(21, -9, 19, 19, gold) +
      line('M30 -9V10M21 1H40', rock, 3));
  }

  function drawHeadland() {
    const pine = (x, y, s) => at(x, y, rect(-2, -23, 4, 26, rock) +
      repeat(3, i => at(0, -12 * i, path('M-13 0L0 -24L13 0Z', rock), 0, 1 - i * .16)), 0, s);
    return repeat(15, i => pine(650 + i * 11, 302 - i * i * .31, .47 + (i * 7 % 5) / 6)) +
      repeat(6, i => pine(335 + i * 14, 294, .28 + i % 2 * .25)) +
      fade(.75, repeat(4, i => at(607 + i * 48, 302 - i * 5, rect(-13, -11, 26, 22, violet) +
        path('M-17 -11L0 -28L17 -11', rock) +
        rect(-6, -6, 9, 9, gold), 0, .6)));
  }

  function drawReflections() {
    const ribbons = repeat(16, i => at(524, 386 + i * 5, rect(-49 + Math.sin(i * 7) * 27, 0, 91 - i * 5, 3, i % 3 ? paper : red, 2)));
    const foam = repeat(13, i => at(i * 68, 422 + Math.cos(i) * 62, line('M-21 0q11 7 21 0q10 7 21 0M-5 10H8', '#85d8cd', 3), 0, .56 + i % 3 * .28));
    return fade(.48, ribbons) + fade(.62, foam);
  }

  function drawShell(x, y, s) {
    return at(x, y, shade(0, 12, 23, 5) +
      repeat(7, i => at(0, 9, dot(0, -14, 7, i % 2 ? salmon : apricot, 17), i * 20 - 60)) +
      rect(-9, 5, 18, 6, paper, 3), -17, s);
  }

  function drawShoreDetails() {
    const barnacles = repeat(18, i => at(105 + i * 37, 563 + Math.sin(i * 1.6) * 26, ring(0, 0, 4 + i % 3, salmon, 3) + dot(-2, -3, 2, paper), 0, .6 + i % 2 * .26));
    return barnacles + drawShell(150, 540, .95) + drawShell(474, 543, 1.16) +
      drawShell(532, 558, .64) +
      repeat(6, i => leaf(811, 602, 87 + i * 19 % 72, i * 24 - 67, i % 2 ? sea : '#5cb0a4')) +
      repeat(5, i => leaf(245, 395, 39 + i * 17 % 30, i * 30 - 44, i % 2 ? sea : '#5cb0a4'));
  }

  function drawStarfish() {
    return spot('starfish', v => at(637, 498, star(0, 0, 36, v ? '#ad61d2' : '#ff782c') +
      repeat(5, i => at(0, 0, dot(0, -14, 3, paper), i * 72)), 24));
  }

  function drawPier() {
    return [709, 770].map((x, i) => at(x, 398 + i * 39, wood(-21, 0, 42, 150) + dot(0, 0, 21, apricot, 6) +
      repeat(3, j => rect(-24, j * 8 + 28, 48, 7, gold, 3)))).join('') +
      drawGull(764, 437, .93) +
      spot('gull', v => v ? '' : drawGull(702, 396, 1.16));
  }

  function drawBuoy() {
    return spot('buoy', v => at(v ? 488 : 442, v ? 452 : 431, dot(0, 8, 30, '#9acec3', 5) + line('M0 3V-38', rock, 4) + dot(0, -34, 6, gold) +
      path('M-22 8L-10 -18H10L22 8Z', red) +
      rect(-16, -8, 32, 7, paper) +
      line('M-27 11q14 -6 27 0t27 0', paper, 3)));
  }

  function drawBay() {
    return rect(0, 308, 800, 295, grad('teal')) + rect(0, 309, 800, 4, salmon) +
      repeat(100, i => rect(rng() * 800, 314 + rng() * 223, 8 + rng() * 62, 2 + rng() * 3, i % 2 ? '#ffefce66' : '#336598', 3)) +
      repeat(23, i => rect(579 + rng() * 86, 312 + i * 6, 10 + rng() * 52, 4, i % 2 ? apricot : salmon, 2));
  }

  function drawSunset() {
    return rect(0, 0, 800, 314, grad('sky')) + skyStars(33, 60, 177) + glow(636, 238, 187) +
      dot(636, 238, 77, grad('light')) +
      fade(.65, cloud(717, 136, 1.4, apricot) + cloud(42, 180, .83, salmon) +
        cloud(466, 80, 1, salmon)) +
      spot('cloud', v => v ? '' : cloud(358, 243, .55, paper)) +
      repeat(5, i => at(319 + i * 78, 80 + i * 39 % 100, line('M-18 -5Q-6 -7 0 3Q7 -9 19 -9', rock, 4), i * 13 - 20, .6 + i % 2 * .32)) +
      path('M294 313Q354 246 454 302L573 306Q734 284 800 206V322Z', violet) +
      drawHeadland();
  }
  const rng = random(658);

  function drawGull(x, y, z) {
    return at(x, y, line('M-6 0v-18M5 0v-18', gold, 4) + path('M12 -39L38 -32L12 -28', gold) +
      dot(11, -33, 15, paper) +
      dot(-3, -20, 23, paper, 13) +
      path('M6 -24Q-15 -39 -36 -24Q-6 -9 6 -24', '#879ac0') +
      dot(16, -36, 3, rock) +
      dot(20, -30, 3, salmon, 2) +
      line('M-24 -24l11 3m-4 -7l9 3', paper, 2), 0, z);
  }

  function drawBoat() {
    return at(524, 349, dot(0, 32, 107, '#203c5b66', 7) + line('M4 -137V8', rock, 6) +
      path('M5 -135l52 16 -52 12', red) +
      path('M-4 -119Q-61 -88 -83 -9L-5 -15Z', paper) +
      path('M-5 -108L-5 -16L-38 -14Z', '#ffe2ac') +
      path('M13 -100Q71 -58 75 -5L13 -14', red) +
      path('M13 -74Q37 -54 55 -25L13 -31Z', apricot) +
      spot('emblem', v => v ? dot(-33, -50, 18, sea) + star(-33, -50, 12, paper) : '') +
      line('M-90 -1L4 -134L86 -1', rock, 2) +
      line('M-100 31Q-35 44 8 34T106 33M-52 45H33', paper, 3) +
      path('M-102 0H92L63 30H-70Z', rock) +
      line('M-97 4H88', gold, 6) +
      repeat(6, i => dot(i * 24 - 61, 17, 5, paper)));
  }

  function drawLighthouse() {
    return at(208, 104, path('M-37 34H37L72 272H-72Z', paper) +
      repeat(3, i => {
        const y = 57 + 73 * i, w = 40 + i * 10.7;
        const stripe = c => path(`M-${w} ${y}h${2 * w}l5 35h-${2 * w + 10}Z`, c);
        return i === 2 ? spot('stripe', v => stripe(v ? paper : red)) : stripe(red);
      }) +
      path('M12 34H37L72 272H32Z', '#95395645') +
      repeat(2, i => rect(-10, 100 + i * 73, 20, 25, rock, 9)) +
      rect(-14, 233, 29, 39, rock, 11) +
      dot(7, 252, 3, gold) +
      repeat(2, i => at(0, 115 + i * 73, rect(-14, 10, 28, 5, violet, 2) +
        path('M-6 5V-6Q0 -17 6 -6V5Z', gold) +
        line('M0 -9V5M-7 0H7', rock, 2))) +
      repeat(9, i => rect(-34 - i % 3 * 4, 67 + i * 18, 11, 4, '#8d384648', 1)) +
      rect(-35, -20, 70, 48, rock, 7) +
      (variant.has('lamp') ? '' : glow(0, 5, 106)) +
      spot('lamp', v => v ? rect(-29, -18, 58, 42, violet) : rect(-29, -18, 58, 42, gold) + dot(0, 3, 15, paper)) +
      (variant.has('lamp') ? '' : fade(.32, path('M18 -14L640 -83V117L18 20Z', paper))) +
      repeat(4, i => rect(-31 + i * 19, -21, 5, 48, rock)) +
      repeat(9, i => rect(-48 + i * 12, 12, 3, 16, rock)) +
      line('M-42 -22L-14 -40M-18 -22L-6 -43M16 -22L7 -44M38 -22L14 -41', rock, 2) +
      rect(-51, 27, 102, 11, rock, 4) +
      line('M-48 25V11H48V25', rock, 3) +
      path('M-45 -19Q-24 -47 0 -50Q24 -47 45 -19Z', red) +
      rect(-44, -25, 88, 7, rock, 3) +
      line('M0 -68V-44', rock, 5) +
      dot(0, -66, 7, gold));
  }

  function drawBoulder(x, y, z, c) {
    return at(x, y, path('M-72 10L-47 -28L-14 -39L40 -35L70 4L51 23L-51 27Z', c) +
      path('M-72 10L-47 -28L-14 -39L40 -35L12 -18L-38 -13Z', '#fff3da40') +
      path('M20 24L40 -35L70 4L51 23Z', '#14265044') +
      dot(-36, 0, 4, '#fff4d33d'), 0, z);
  }

  function drawClaw(y, angle) {
    return at(0, y, line('M31 0Q9 14 0 0', red, 8) +
      path('M0 5Q-28 1 -17 -25L-4 -12L6 -29Q24 -4 0 5Z', red), angle);
  }

  function drawCrab() {
    return at(304, 529, shade(0, 29, 74) +
      repeat(3, i => line('M-28 0l-23 ' + (13 * i) + 'M28 0l23 ' + (13 * i), red, 7)) +
      spot('claw', v => at(-52, -8, v ? at(0, 9, drawClaw(0, 0), 0, '1 -1') : drawClaw(-4, 0))) +
      at(52, -12, drawClaw(0, 0), 0, '-1 1') +
      dot(0, 0, 42, red, 26) +
      dot(0, 9, 29, salmon, 14) +
      [-1, 1].map(i => dot(i * 16, -24, 12, paper) + dot(i * 16, -23, 6, rock)).join('') +
      line('M-6 2q6 7 12 0', rock) +
      dot(-22, -4, 5, paper, 2) +
      dot(22, -4, 5, paper, 2) +
      dot(-14, -26, 2, paper) +
      dot(18, -26, 2, paper));
  }
  return drawSunset() +
    drawBay() +
    drawReflections() + drawLighthouse() +
    cast(drawCottage()) +
    repeat(9, i => drawBoulder(i * 40, 388 + Math.sin(i * 2) * 28, 1.1, i % 2 ? rock : '#48537d')) +
    repeat(6, i => leaf(15, 376, 60 + i * 15, i * 18 - 41, sea)) +
    cast(drawBoat()) +
    drawBuoy() +
    cast(drawPier()) +
    repeat(11, i => drawBoulder(i * 84, 563 + Math.sin(i * .7) * 41, 1.44, i % 2 ? rock : '#514c73')) +
    repeat(8, i => leaf(22, 594, 104 + i * 19 % 67, i * 15 - 32, i % 2 ? sea : rock)) +
    cast(drawCrab()) +
    drawShoreDetails() +
    cast(drawStarfish()) +
    repeat(15, i => shine(30 + rng() * 744, 368 + rng() * 94, i % 3 ? 4 : 10));
});
