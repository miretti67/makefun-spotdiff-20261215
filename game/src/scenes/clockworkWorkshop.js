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
], function clockworkWorkshop(variant, spot, [blue, steel, copper, gold, red, green, ink, paper]) {
  const { cast, repeat, rect, dot, path, line, ring, at, fade, star, shine, shade, grad, glow, wood, face, gear } = OddPair.art;

  function drawPressureGauges() {
    function gauge(x, y, size, angle) {
      return at(x, y, ring(0, 0, 39, ink, 8) + dot(0, 0, 39, gold) + dot(0, 0, 32, paper) +
        repeat(11, i => at(0, 0, rect(-1, -30, 3, 8, i < 8 ? steel : red), i * 24 - 120)) +
        at(0, 0, path('M-4 3L0 -25L4 3Z', red), angle) +
        dot(0, 0, 5, ink) +
        rect(-11, 11, 22, 6, steel, 2), 0, size);
    }
    return line('M332 219V267M490 209V277', ink, 12) +
      gauge(332, 219, .58, 39) +
      gauge(489, 216, .61, -48) +
      line('M271 270Q323 269 319 307M500 306Q517 252 546 262', red, 6);
  }

  function drawPipeJoints() {
    const joint = rect(-17, -13, 34, 26, grad('gold'), 4) + rect(-19, -9, 38, 4, ink, 2) +
      rect(-19, 5, 38, 4, ink, 2);
    return [[24, 57], [24, 108], [537, 197], [537, 39], [775, 101], [775, 180]]
      .map(([x, y]) => at(x, y, joint)).join('');
  }

  function drawHubs() {
    return [[97, 70], [218, 94], [315, 155], [588, 174], [577, 88], [319, 63]]
      .map(([x, y], i) => at(x, y, ring(0, 0, 16, ink, 3) + dot(0, 0, 12, grad('gold')) +
      bolt(0, 0) +
      repeat(6, k => at(0, 0, dot(0, 32, 3, paper), k * 60)), 0, i === 1 ? 1.5 : .87)).join('');
  }

  function drawBenchClutter() {
    return repeat(7, i => at(255 + i * 38, 515 + Math.sin(i * 1.7) * 7, shade(3, 7, 10, 4) + star(0, 0, 10, i % 2 ? steel : copper, 6, .87) + dot(0, 0, 4, ink), i * 33)) +
      repeat(3, i => at(562 + i * 22, 579, rect(-5, -11, 10, 22, steel, 2) +
        rect(-10, -12, 20, 7, paper, 2) +
        line('M-6 0L6 -4M-6 6L6 2', ink, 2), i * 33 + 33));
  }

  function drawOilCan() {
    return at(577, 499, path('M-18 -17L-35 -68L-24 -67L0 -15', gold) + ring(33, 0, 22, red, 8) +
      dot(0, 0, 35, red, 31) +
      shine(0, 0, 19));
  }

  function drawToolbox() {
    return at(129, 526, rect(-53, -51, 106, 34, ink, 7) + rect(-40, -45, 80, 20, copper, 5) +
      rect(-110, -28, 220, 81, grad('red'), 9) +
      rect(-102, -21, 201, 6, '#ffe2a488', 3) +
      rect(-110, -4, 220, 9, ink) +
      repeat(2, i => at(i * 159 - 80, 7, rect(-9, -21, 18, 59, ink, 3) + bolt(0, -10) + bolt(0, 26))) +
      rect(-18, -13, 36, 27, gold, 4) +
      bolt(0, 0));
  }
  const bolt = (x, y) => dot(x, y, 6, ink) + line('M' + (x - 3) + ' ' + (y + 3) + 'l6 -6', copper, 2);

  function drawPipe(d) {
    return line(d, ink, 28) + line(d, '#bd5933', 21) + line(d, copper, 9);
  }

  function drawWheel(x, y, change) {
    const valve = c => ring(0, 0, 27, c, 8) + repeat(5, i => at(0, 0, rect(-3, 0, 6, 27, c), 72 * i));
    return at(x, y, dot(0, 0, 24, blue) +
      (change ? spot('valve', v => valve(v ? red : gold)) : valve(gold)) +
      bolt(0, 0));
  }

  function drawGears() {
    return gear(97, 70, 56, 8, copper) + gear(319, 63, 42, 7, steel) +
      spot('gear', v => gear(218, 94, 77, v ? 12 : 10, gold)) +
      gear(315, 155, 49, 8, copper) +
      gear(588, 174, 58, 9, copper) +
      gear(577, 88, 37, 7, steel);
  }

  function drawLamp() {
    return line('M439 0V53', ink, 7) +
      fade(.15, path('M403 107L253 504H594L478 107Z', gold)) +
      glow(439, 143, 141, .82) +
      spot('lamp', v => at(439, 42, rect(-14, 0, 28, 37, ink, 5) + dot(0, 68, 31, paper) +
        path('M-58 68Q-44 17 0 17Q48 17 58 68Z', grad('red')) +
        rect(-60, 61, 120, 11, gold, 5) +
        dot(-18, 36, 10, '#fff9ae99', 5), v ? 21 : -10));
  }

  function drawClock() {
    return at(689, 106, rect(-61, -46, 122, 151, grad('wood'), 9) +
      path('M-79 -37L0 -99L79 -37Z', red) +
      line('M-78 -38L0 -98L78 -38', gold, 10) +
      rect(-23, -43, 46, 53, ink, 21) +
      rect(-26, -12, 52, 23, ink) +
      spot('bird', v => v ? dot(0, -5, 21, gold, 15) + dot(-12, -16, 14, gold) + dot(-16, -19, 4, ink) +
        path('M-23 -19l-15 6 15 4', red) +
        dot(7, -5, 12, red, 7) : '') +
      star(0, -66, 12, paper) +
      repeat(2, i => at(i * 82 - 41, -11, star(0, 0, 12, gold, 6, .6) + dot(0, 0, 5, red))) +
      wood(-34, 9, 68, 9) +
      dot(0, 60, 39, gold) +
      dot(0, 60, 32, paper) +
      repeat(12, i => at(0, 60, rect(-1, -29, 3, 6, ink), 30 * i)) +
      dot(0, 60, 5, red) +
      line('M-17 54L0 60V32', ink, 5) +
      repeat(2, i => line('M' + (i * 60 - 30) + ' 100v33', gold, 3) + dot(i * 60 - 30, 136, 8, copper, 15)));
  }

  function drawHammer() {
    return path('M-8 46V-19H-35V-43H32V-19H8V46Z', ink, paper, 2);
  }

  function drawWrench() {
    return path('M-8 38V-12Q-29 -30 -11 -48L-9 -29H10L12 -48Q30 -27 8 -12V38Q21 59 0 62Q-20 59 -8 38Z', '#bddbd4') +
      dot(0, 48, 7, blue);
  }

  function drawBoard() {
    return at(18, 182, rect(0, 0, 258, 163, ink, 9) +
      repeat(8, j => repeat(13, i => dot(10 + i * 20, 10 + j * 20, 3, steel))) +
      at(53, 79, drawHammer() +
        spot('hammer', v => v ? '' : rect(-8, -23, 16, 69, copper, 2) + rect(-35, -43, 67, 24, '#a4c6c5', 4) +
          rect(-33, -42, 61, 6, paper, 2) +
          rect(-6, 9, 12, 33, red, 3)), 15) +
      at(125, 74, line('M-18 39L13 -29M18 39L-13 -29', paper, 9) +
        line('M-17 42L-5 14M17 42L5 14', red, 12) +
        bolt(0, 0)) +
      spot('wrench', v => at(196, 77, drawWrench(), v ? 198 : 18)) +
      at(123, 142, path('M-67 -8H66L51 9H-67Z', paper) +
        repeat(12, i => path('M' + (i * 9 - 58) + ' 9l5 -6 4 6Z', ink)) +
        rect(-86, -11, 29, 23, red, 3)));
  }

  function drawJar(x, y, index) {
    return at(x, y, rect(-31, -99, 62, 101, '#c4eddb8a', 14) +
      rect(-26, -107, 52, 16, grad('gold'), 4) +
      (index === 0 ? repeat(10, j => at(-17 + j % 3 * 16, -16 - 18 * Math.floor(j / 3), rect(-5, -8, 10, 18, steel) + rect(-9, -8, 18, 6, paper), j * 53)) :
        index === 1 ? spot('liquid', v => rect(-25, v ? -35 : -71, 50, v ? 30 : 66, green, 7)) : rect(-25, -56, 50, 51, red, 8)) +
      (index ? repeat(5, j => dot(j * 31 % 40 - 20, -11 - j * 5, 3, paper)) : '') +
      rect(-24, -86, 7, 48, '#ffffff88', 3) +
      line('M16 -74h8M16 -64h8M16 -54h8M16 -44h8', paper, 2));
  }

  function drawBlueprint() {
    return at(133, 422, rect(-99, -65, 198, 130, '#337bb0') +
      repeat(13, i => rect(-93 + i * 15, -65, 1, 130, '#ffffff30')) +
      repeat(8, i => rect(-99, i * 16 - 58, 198, 1, '#ffffff30')) +
      ring(18, 0, 42, paper, 2) +
      gear(18, 0, 34, 7, '#89d4e2') +
      line('M-40 0H80M18 -54V55', paper, 2) +
      bolt(-85, -53) +
      bolt(83, -53) +
      spot('coffee', v => v ? ring(-62, 25, 25, '#713827b0', 6) + dot(-34, 49, 5, '#713827bb') : ''), -6);
  }

  function drawArm(side) {
    return at(67 * side, 0, line('M0 0Q41 12 39 44', ink, 25) +
      repeat(5, j => at(12 + j * 7, 5 + j * j * 2, rect(-6, -15, 12, 30, steel, 4), j * 21)) +
      ring(42, 57, 17, gold, 10) +
      rect(35, 65, 14, 14, '#9b5544'), 0, side + ' 1');
  }

  function drawRobot() {
    return at(408, 397, shade(4, 108, 144, 20) + drawArm(-1) + drawArm(1) +
      [-1, 1].map(i => rect(i * 44 - 18, 40, 36, 56, ink, 6) + rect(i * 48 - 35, 79, 70, 28, grad('light'), 13)).join('') +
      rect(-72, -37, 144, 103, grad('light'), 26) +
      rect(-58, -19, 116, 72, steel, 18) +
      bolt(-45, -7) +
      bolt(45, 39) +
      repeat(3, i => rect(-50, 10 + i * 7, 13, 4, ink, 2) + rect(37, 2 + i * 7, 13, 4, ink, 2)) +
      dot(0, 17, 33, ink) +
      spot('chest', v => dot(0, 17, 25, v ? '#4aff71' : '#ffac13') + dot(-6, 10, 10, paper)) +
      line('M0 -98L-17 -181', ink, 8) +
      spot('ball', v => dot(-17, -181, v ? 22 : 12, red) + dot(-20, -185, 5, paper)) +
      rect(-107, -105, 214, 47, grad('gold'), 13) +
      rect(-91, -148, 182, 120, grad('light'), 44) +
      rect(-77, -128, 154, 82, ink, 35) +
      dot(-36, -89, 11, green, 19) +
      dot(36, -89, 11, green, 19) +
      dot(-39, -96, 4, paper) +
      dot(33, -96, 4, paper) +
      path('M-62 -114Q-54 -125 -32 -124H48L23 -113Z', '#ffffff22') +
      repeat(2, i => at(i * 190 - 95, -82, rect(-8, -30, 16, 59, red, 6) + rect(-6, -24, 12, 42, copper, 4) + bolt(0, 0))) +
      line('M-12 -76Q0 -60 12 -76', paper, 5) +
      dot(56, -74, 9, red, 5) +
      dot(-56, -74, 9, red, 5) +
      rect(-32, -145, 64, 6, paper, 4));
  }

  function drawKettle() {
    return at(704, 464, ring(39, -6, 25, ink, 9) + path('M-36 13L-80 -22L-61 -26L-30 -11', ink) +
      path('M-37 -3L-39 -56L-13 -32H12L40 -54L39 -3', ink) +
      dot(0, -4, 46, ink, 39) +
      path('M-35 -46L-31 -29L-21 -33M36 -44L30 -30L23 -33', red) +
      dot(0, 1, 32, paper, 21) +
      face(0, -4, 1.3) +
      dot(0, -39, 18, copper, 6) +
      dot(0, -49, 8, gold) +
      line('M-76 -30q-10 -8 1 -17t-3 -13M-64 -31q-6 -7 2 -13', '#ffedd1aa', 3));
  }
  return rect(0, 0, 800, 600, grad('deep')) +
    repeat(14, i => rect(i * 61, 0, 4, 511, '#17264077')) +
    drawPipe('M24 0V137Q24 155 45 155H158M279 0V35M536 0V223Q536 245 560 245H609M776 0V220') +
    drawPipeJoints() +
    drawWheel(44, 153, false) +
    drawPressureGauges() +
    cast(drawGears()) +
    drawHubs() +
    cast(drawClock()) +
    drawLamp() +
    cast(drawBoard() + drawBlueprint()) +
    wood(537, 367, 278, 23) +
    glow(669, 327, 74, .34) +
    glow(746, 332, 63, .3) +
    repeat(3, i => drawJar(585 + 82 * i, 366, i)) +
    rect(0, 475, 800, 136, grad('wood')) +
    repeat(5, i => rect(0, 499 + i * 26, 800, 4, '#6a233755')) +
    drawPipe('M512 600V568Q512 549 535 549H817') +
    drawWheel(680, 548, true) +
    drawBenchClutter() +
    cast(drawRobot() + drawKettle()) +
    cast(drawToolbox()) +
    cast(drawOilCan()) +
    repeat(4, i => gear(270 + i * 55, 553 + i % 2 * 17, 20 + i % 2 * 6, 8, i % 2 ? steel : gold)) +
    repeat(8, i => shine(i % 2 ? 499 + i * 11 : 301 - i * 10, 122 + i * 39, 7 + i % 3 * 4, gold));
});
