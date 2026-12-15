// A snowy street seen over warm pastry shelves, buttercream and brass.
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
], function bakery(variant, spot, [plum, rose, honey, gold, red, teal, cocoa, paper]) {
  const {cast, at, rect, dot, line, path, star, shine, ring, label, repeat, face} = OddPair.art;
  const {random, wood, glow, flame, grad, shade, ink} = OddPair.art;
  const rng = random(402);

  function drawWallpaper() {
    return rect(0, 0, 800, 600, grad('wall')) + repeat(21, i => at(i * 40, 0,
      rect(0, 0, 17, 432, '#ffd49522') + repeat(8, j => shine(8, j * 56, 10, '#ffda9955')))) +
      wood(0, 418, 800, 23) + rect(0, 441, 800, 138, grad('deep')) +
      repeat(9,i=>at(46+i*90,441, glow(0,24,64,.35)+
        path('M-45 0H45Q0 26 -45 0',cocoa)+dot(0,11,4,gold))) +
      wood(0, 565, 800, 35);
  }

  function drawLamp(off) {
    return rect(652, 120, 42, 51, off ? ink : gold, 6) +
      dot(673, 145, 16, off ? plum : paper, 23) + line('M652 170h42', ink, 7);
  }

  function drawVillage() {
    return wood(478, 21, 315, 268) + rect(490, 32, 290, 240, '#393771') +
      glow(611,88,90,.5)+dot(611, 88, 36, honey) +
      path('M490 178Q550 103 633 168T775 141V265H490','#6863a1') +
      repeat(5, i => at(501 + i * 59, 207 + 11 * Math.sin(i),
        rect(-28, 0, 57, 70, i % 2 ? cocoa : plum) + path('M-38 0L0 -34L36 0', ink) +
        line('M-32 -4L0 -33L34 -4', paper, 8) +
        repeat(4, j => rect(-19 + j % 2 * 25, j < 2 ? 8 : 36, 13, 19, gold, 2)))) +
      rect(668, 166, 10, 103, ink) + path('M644 120L673 94L702 120Z', ink) +
      (variant.has('street') ? '' : glow(673, 145, 91)) + spot('street', drawLamp) +
      repeat(79, i => dot(495 + rng() * 280, 36 + rng() * 224, 1.4 + i % 3, paper)) +
      rect(490, 265, 287, 10, paper, 4) + wood(478,274,314,12,cocoa);
  }

  function drawCurtain() {
    return path('M0 0H80Q67 93 26 139L61 257H0Z', paper) +
      repeat(4, i => at(i * 20, 0, path('M0 0H13Q8 74 ' + (23 - i * 14) +
        ' 139L' + (13 - i * 6) + ' 256H' + (-i * 6) + 'L' + (17 - i * 14) + ' 139Z', red))) +
      rect(-2, 133, 47, 13, gold, 4) + star(38, 139, 13, honey);
  }

  function drawClock() {
    return at(120, 81, dot(0, 0, 68, cocoa) + dot(0, 0, 62, grad('gold')) + dot(0, 0, 54, paper) +
      repeat(12, i => at(0, 0, rect(-2, -50, 4, 10, plum, 2), 30 * i)) +
      spot('clock', v => line(v ? 'M-24 -9L0 0L26 -28' : 'M0 -36V0L27 14', cocoa, 7)) + dot(0, 0, 6, red));
  }

  function drawSign() {
    const heart = path('M0 29C-72 -14 -23 -47 0 -20C25 -47 72 -14 0 29', rose);
    return at(363, 104, line('M-60 0V-109M60 0V-109', cocoa, 6) +
      wood(-93, -52, 186, 104, cocoa) + rect(-83, -43, 166, 86, grad('teal'), 9) +
      shine(-57, 0, 15) + shine(57, 0, 15) + spot('sign', v => v ? heart : star(0, 0, 36, gold)));
  }

  function drawLights() {
    return line('M0 72Q226 217 484 38', cocoa) + repeat(15, i => {
      const t = i / 14;
      const y = 72 + 290 * t - 324 * t * t;
      return at(452 * t + 32 * t * t, y, glow(0, 8, 28) + dot(0, 9, 5, paper, 8));
    });
  }

  function drawCandle(x) {
    return at(x, 229, rect(-6, -34, 12, 39, teal, 2) +
      repeat(3, i => line('M-5 ' + (-23 + i * 11) + 'l10 -7', paper)) +
      glow(0, -45, 28) + flame(0, -34, gold, .98));
  }

  function drawTier(w, base, color) {
    return at(151, base, rect(-w / 2, 0, w, 57, cocoa, 9) +
      rect(-w / 2, 31, w, 9, color) + rect(-w / 2 - 3, -4, w + 6, 21, color, 7) +
      repeat(w / 20, i => at(-w / 2 + 10 + 20 * i, 13, dot(0, 0, 10, color, i % 2 ? 15 : 10) +
        dot(0, -5, 4, red) + shine(0, 36, 5))));
  }

  function drawCake() {
    return shade(152, 414, 103) + path('M86 414Q154 408 133 354H169Q149 408 218 414Z', teal) +
      rect(36, 350, 230, 18, grad('teal'), 9) + rect(44,352,214,4,gold,2) +
      ring(151,384,13,gold,4) + repeat(4, i => drawCandle(95 + i * 28)) +
      spot('candle', gone => gone ? '' : drawCandle(207)) +
      drawTier(140, 229, paper) + drawTier(200, 291, '#ff9eaa') +
      repeat(9, i => dot(71 + 20 * i, 283, 8, i % 2 ? red : paper));
  }

  function drawJam(x, color) {
    return at(x, 221, shade(0,41,21,4) + rect(-19, 0, 38, 41, color, 7) + rect(-21, -7, 42, 11, paper, 3) +
      repeat(4,i=>rect(i*10-18,-7,6,10,honey,2)) +
      rect(-18, 11, 36, 22, honey, 3) + star(0, 22, 10, red) + rect(-15, 4, 4, 31, '#fff8'));
  }

  function drawTeapot() {
    return at(385, 367, ring(51, 0, 33, teal, 14) + path('M-46 23L-91 -25L-69 -29L-38 -10', teal) +
      dot(0, 0, 62, grad('teal'), 47) + dot(-32, -13, 9, '#fff8', 14) +
      star(0, 2, 24, paper, 9, .7) + dot(0, 2, 12, gold) + rect(-42, -41, 84, 9, gold, 4) +
      dot(0, -46, 36, teal, 10) + spot('knob', v => v ? star(0, -63, 18, gold) : dot(0, -63, 14, red)) +
      repeat(9, i => dot(i * 8 - 32, 30, 2.5, paper)));
  }

  function drawDonut(x, y, color, change) {
    const icing = v => ring(0, 0, 21, v ? '#56d3ee' : color, 18);
    return at(x, y, ring(0, 2, 21, honey, 26) + (change ? spot('icing', icing) : icing(false)) +
      repeat(11, i => at(0, 0, line('M-3 -22l6 4', i % 2 ? paper : gold, 3), i * 33)));
  }

  function drawBaguette(x, angle, change) {
    const cut = path('M-15 -9Q-2 -12 15 9Q0 12 -15 -9','#923535') +
      line('M-11 0Q-3 8 6 10',paper,3);
    return at(x, 352, rect(-23, -65, 46, 129, '#da7841', 22) +
      rect(-22,-65,40,125,honey,20) + line('M-17 -36V0',paper,3) +
      repeat(4, i => at(0, -46 + 21 * i, i === 1 && change ? spot('bread', v => v ? '' : cut) : cut)), angle);
  }

  function drawBreadBasket() {
    return drawBaguette(657, -21) + drawBaguette(707, 1, true) + drawBaguette(755, 21) +
      rect(620, 377, 174, 49, grad('clay'), 19) +
      repeat(9,i=>line('M'+(641+i*15)+' 383l-6 34','#87334377',6)) +
      repeat(3, i => rect(618, 376 + i * 16, 178, 6, gold, 3));
  }

  function drawCupcake(x, change) {
    return at(x, 513, path('M-32 0H32L23 48H-23Z', teal) +
      repeat(5, i => rect(-19 + 9 * i, 0, 4, 45, '#91e0ca', 2)) +
      dot(0, 1, 35, '#ff96ae', 15) + dot(0, -14, 27, paper, 15) + dot(0, -26, 17, paper, 15) +
      repeat(5,i=>at(i*10-20,5-i%2*5,rect(-3,-2,7,3,i%2?red:paper,2),i*66)) +
      (change ? spot('cherry', v => v ? '' : drawCherry()) : drawCherry()));
  }

  function drawCherry() {
    return line('M0 -43q-2 -15 10 -21', cocoa) + dot(0, -44, 12, red) + dot(-3, -49, 3, paper);
  }

  function drawMouse() {
    return at(84, 531, line('M0 14Q-56 29 -40 0', rose, 5) + dot(0, 5, 28, '#af8498', 23) +
      repeat(2, i => at(i ? 20 : -20, -35, dot(0, 0, 17, '#af8498') + dot(0, 0, 10, rose))) +
      dot(0, -17, 30, '#d8adbb', 24) + face(0, -21) + dot(0, -17, 4, cocoa) +
      line('M-24 -9l-12 -3M-23 -6l-12 3M24 -9l12 -3M23 -6l12 3',paper,2) +
      dot(-11,25,8,rose,5)+dot(11,25,8,rose,5));
  }

  function drawPie() {
    return at(679, 532, dot(0, 0, 104, honey, 34) + dot(0, -2, 96, red, 28) +
      repeat(7, i => at(-75 + i * 25, 0, line('M-12 -21l23 22M12 -21l-23 22', honey, 6))) +
      path('M-110 0H110L91 33H-91Z', grad('clay')) + rect(-111, 0, 222, 9, honey, 4) +
      repeat(13,i=>dot(-96+i*16,4,8,gold,6)) +
      repeat(3, i => at(-42 + i * 42, -35, line('M0 0q18 -10 0 -19t0 -19', '#fff5cf99', 4))));
  }

  return drawWallpaper() + drawVillage() + at(477, 16, drawCurtain()) +
    at(790, 16, drawCurtain(), 0, '-1 1') + drawLights() + cast(drawClock() + drawSign()) +
    wood(274, 262, 200, 16) + repeat(4, i => drawJam(299 + 50 * i, i % 2 ? red : teal)) +
    cast(drawCake() + drawTeapot() + drawBreadBasket() + drawDonut(537, 328, cocoa) +
      drawDonut(500, 386, '#ff859d') + drawDonut(574, 386, '#ff859d', true)) +
    rect(104, 464, 108, 100, honey, 34) + path('M134 470L121 446H195L180 470', paper) +
    line('M133 469h49', red, 6) + label(160, 532, 'Flour', 24, cocoa) +
    cast(spot('mouse', v => v ? '' : drawMouse()) + drawPie() +
      repeat(4, i => drawCupcake(243 + i * 77, i === 1))) +
    repeat(35, i => dot(12 + i * 23, 571, 9, paper, 7) + dot(12 + i * 23, 572, 3, rose));
});
