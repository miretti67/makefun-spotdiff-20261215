// A tiny lunar farm. The rover brings home the first strawberry harvest.
OddPair.register('Moon Garden Rover', '#ff69ae', [
  ['earth', 'easy', 'color', 'Earth’s land turned gold'],
  ['shoot', 'medium', 'added', 'A sprout on the helmet'],
  ['satellite', 'medium', 'missing', 'A solar wing vanished'],
  ['berry', 'medium', 'count', 'One strawberry is missing'],
  ['dish', 'hard', 'flip', 'The dish tilted left'],
  ['flower', 'hard', 'shape', 'Five petals became eight'],
  ['screen', 'hard', 'detail', 'The meter shows a heart'],
  ['crater', 'hard', 'missing', 'A little crater disappeared'],
  ['boot', 'hard', 'color', 'A boot turned pink'],
  ['hub', 'hard', 'detail', 'The rover gained a star'],
  ['comet', 'hard', 'moved', 'The comet flew higher'],
  ['port', 'hard', 'count', 'An extra porthole']
], function moonGarden(variant, spot, [night, purple, pink, gold, rose, mint, shadow, ice]) {
  const {cast, at, path, dot, rect, line, ring, star, shine, shade, repeat, skyStars} = OddPair.art;
  const {glow, grad, face, ink, leaf, plant, pot, random, label} = OddPair.art;
  const sky = '#5bceff';

  function drawEarth(changed) {
    return at(167, 114, dot(0, 0, 86, '#4acaff55') + dot(0, 0, 77, sky) +
      dot(0, 0, 71, '#2160bc') + path('M-60 -26L-32 -59L4 -64L18 -30L-16 -18L-5 -2L-34 4Z' +
        'M-23 6L12 8L23 23L-6 63L-16 27ZM44 -44L63 -16L61 11L34 27L25 0L38 -10Z',
        changed ? gold : mint) +
      line('M-52 -40q25 6 42 -3m25 25q18 -5 42 0M-49 26q21 8 42 4m24 14l15 -3', ice, 6) +
      path('M0 -71A71 71 0 0 1 0 71Q89 1 0 -71', '#25379173') +
      shine(-62, -50, 14) + shine(70, 19, 9));
  }

  function drawSatellite() {
    const wing = rect(-33, -18, 66, 36, '#423796', 3) + rect(-32, -15, 64, 30, '#7862de') +
      repeat(4, i => rect(-30 + 16 * i, -14, 3, 29, sky)) + rect(-32, -2, 64, 4, sky);
    return at(599, 99, line('M-73 0H73', ice, 7) + at(64, 0, wing) +
      at(-64, 0, spot('satellite', v => v ? '' : wing)) +
      rect(-27, -24, 54, 48, grad('gold'), 10) + dot(0, 0, 14, ink) + dot(0, 0, 10, mint) +
      line('M0 -22V-49', ice, 4) + dot(0, -49, 8, rose), 24);
  }

  function drawComet(up) {
    return at(up ? 349 : 316, up ? 61 : 95, path('M0 0L81 -32L13 6', pink) + star(0, 0, 18, gold));
  }

  function drawLandscape() {
    const rng = random(394);
    return rect(0, 0, 800, 600, grad('sky')) + skyStars(591, 175, 336) +
      repeat(140, () => {
        const x = rng() * 810;
        return dot(x, 282 - x * .35 + 93 * rng(), .5 + 1.8 * rng(), '#ffaefc77');
      }) + glow(164, 121, 141, .48) +
      spot('earth', drawEarth) + spot('comet', drawComet) + drawSatellite() +
      path('M0 294L68 218L130 276L225 213L315 294L422 224L519 299L735 183L800 235V369H0', '#7861b9') +
      path('M0 300L68 218L47 284L225 213L182 274L422 224L381 299L735 183L640 284L800 235V349H0',
        '#ac90e1') +
      path('M0 303Q360 269 800 314V600H0Z', '#c8b7e4') +
      path('M0 467Q350 354 800 448V600H0Z', '#9586ce') +
      repeat(79, i => dot(rng() * 800, 337 + rng() * 267, rng() * 11, '#6a58a579', 3)) +
      repeat(2, j => repeat(12, i => at(286 + i * 20, 576 - i * 6 + j * 19,
        rect(-7, -4, 14, 6, '#514c88', 2), -29)));
  }

  function drawCrater() {
    return at(135, 520, dot(0, 0, 63, '#dfcdf1', 19) + dot(0, -4, 56, '#7662aa', 16) +
      dot(2, 1, 41, '#584990', 10), -8);
  }

  function drawSurveyFlag() {
    return at(48, 234, line('M0 -114V39', ice, 6) + dot(0, -114, 6, gold) +
      path('M-3 -108Q33 -123 60 -95V-52Q40 -74 -3 -65Z', rose) + star(30, -86, 16, ice));
  }

  function drawRocks(x, y, size) {
    return at(x, y, repeat(4, i => at(i * 24, Math.sin(2 * i) * 10,
      shade(0, 0, 22, 4) + path('M-19 0L-6 -20L9 -23L24 0Z', '#665aa2') +
      path('M-19 0L-6 -20L9 -23L0 -9Z', '#e0ccff'), 0, i % 2 ? .7 : 1)), 0, size);
  }

  function drawHabitat() {
    return at(665, 301, line('M-49 -69V-119M-70 -69V-104', shadow, 6) +
      dot(-49, -119, 8, rose) + dot(-70, -104, 5, mint) +
      rect(-89, -71, 187, 85, '#767cbc', 38) +
      rect(-85, -79, 177, 77, ice, 32) + rect(-85, -22, 174, 12, pink) +
      line('M-30 -77V-1M27 -77V-1', '#ada5d9', 5) + drawPort(-53) + drawPort(0) +
      spot('port', v => v ? drawPort(54) : '') + line('M-95 14H97', shadow, 9) +
      repeat(9, i => dot(-72 + 18 * i, 5, 3, i % 3 ? gold : sky)));
  }

  function drawPort(x) {
    return dot(x, -48, 18, shadow) + dot(x, -48, 12, sky) + dot(x - 4, -51, 5, ice);
  }

  function drawFlower(more) {
    const petals = more ? 8 : 5;
    return repeat(petals, i => at(0, 0, dot(0, -24, 10, '#ff718c', 18), 360 * i / petals)) +
      dot(0, 0, 16, gold) + face(0, -2, .57);
  }

  function drawBerry(x, y) {
    return at(x, y, path('M-18 -5Q-21 -22 0 -18Q21 -22 18 -5Q0 46 -18 -5', rose) +
      star(0, -16, 12, mint) + dot(-7, -5, 2, gold) + dot(6, 0, 2, gold) + dot(-2, 7, 2, gold));
  }

  function drawGreenhouse() {
    return at(155, 425, shade(0, 35, 161, 22) +
      path('M-135 0V-49A135 150 0 0 1 135 -49V0Z', '#63e5ef77', ice, 8) +
      line('M-54 0Q-66 -183 0 -197Q66 -183 54 0M-130 -103H130', '#cccdfb', 5) +
      line('M-112 -98Q-92 -154 -54 -166', '#fff9', 11) +
      plant(-62, -28, .93, '#0b6e77', '#59c468') + pot(-66, -31, .92) +
      plant(58, -39, 1.1, '#0e7963', mint) + pot(58, -44, 1.17) +
      line('M-61 -43Q-69 -80 -50 -113', '#197453', 7) + at(-50, -116, spot('flower', drawFlower)) +
      drawBerry(26, -67) + drawBerry(54, -99) + spot('berry', v => v ? '' : drawBerry(80, -65)) +
      rect(-148, -7, 296, 52, shadow, 12) + rect(-147, -10, 294, 23, ice, 8) +
      repeat(10, i => rect(-129 + i * 27, 23, 16, 7, i % 3 ? mint : rose, 3)) + shine(-7, -144, 11));
  }

  function drawHelmet() {
    return at(406, 278, rect(-109, -43, 218, 84, gold, 29) +
      dot(0, 0, 99, '#9dbcef', 96) + dot(0, -6, 98, ice, 94) + dot(0, -4, 86, shadow, 78) +
      dot(0, -8, 79, '#343075', 70) + path('M-69 15Q0 50 69 15Q0 97 -69 15', '#6959bc') +
      line('M-62 -36Q-48 -61 -19 -62', '#91eafa', 10) + shine(51, -37, 13, ice) +
      repeat(12, i => at(0, -5, dot(0, -88, 3, '#948bc5'), 30 * i)) +
      repeat(2, i => at(i ? 31 : -31, -4, dot(0, 0, 10, mint, 15) + dot(-2, -5, 4, ice) +
        dot(8, 24, 12, pink, 6))) + line('M-12 10q12 13 24 0', ice, 5) +
      spot('shoot', v => v ? leaf(0, -98, 48, -54, mint) + leaf(0, -98, 44, 36, '#8cdc53') : ''));
  }

  function drawMeter(heart) {
    return heart ? path('M406 422C359 395 392 379 406 395C420 379 453 395 406 422', rose) :
      line('M376 403h14l9 -12 10 23 10 -11h17', mint, 5);
  }

  function drawSuit() {
    return shade(409, 520, 109, 19) + rect(335, 326, 145, 138, '#9cb4ea', 34) +
      repeat(2, i => at(i ? 450 : 362, 466, rect(-29, -32, 58, 79, ice, 14) +
        rect(-31, 4, 62, 13, gold, 5) + (i ? rect(-36, 22, 72, 34, shadow, 16) :
          spot('boot', v => rect(-36, 22, 72, 34, v ? rose : shadow, 16))))) +
      line('M350 370L313 421M470 367L530 347', ice, 43) +
      dot(313, 421, 25, gold) + dot(530, 347, 25, gold) +
      rect(341, 332, 130, 128, ice, 29) + rect(364, 379, 84, 48, shadow, 9) + spot('screen', drawMeter) +
      line('M350 445H462', '#8085bf', 11) + dot(406, 445, 12, gold) + drawHelmet();
  }

  function drawWheel(x, left) {
    return at(x, 496, repeat(14, i => at(0, 0, rect(-8, -51, 16, 21, shadow, 3), i * 360 / 14)) +
      dot(0, 0, 43, ink) + dot(0, 0, 33, '#aba2e3') + dot(0, 0, 26, shadow) +
      (left ? spot('hub', v => v ? star(0, 0, 22, gold) : dot(0, 0, 12, mint)) : dot(0, 0, 12, mint)));
  }

  function drawDish(left) {
    return at(615, 348, path('M-50 0Q0 70 50 0Z', ice) + line('M0 0V-31', shadow, 6) +
      dot(0, -32, 10, rose) + line('M-51 0H51', '#756cb0', 6), left ? -29 : 29);
  }

  function drawRover() {
    return shade(658, 545, 135, 18) + line('M615 360V421', shadow, 12) + spot('dish', drawDish) +
      plant(717, 396, .8, mint, '#9acd59') + pot(717, 380, .72) +
      rect(532, 399, 250, 86, grad('gold'), 21) + rect(530, 416, 254, 37, ice, 12) +
      dot(557, 433, 13, rose) + dot(756, 433, 13, rose) + label(655, 442, 'LUNA 10', 21, shadow) +
      repeat(7, i => rect(608 + 14 * i, 461, 8, 15, shadow, 4)) +
      drawWheel(586, true) + drawWheel(723, false);
  }

  return drawLandscape() + drawSurveyFlag() + spot('crater', v => v ? '' : drawCrater()) + drawHabitat() +
    cast(drawGreenhouse() + drawSuit() + drawRover()) +
    drawRocks(18, 573, 1.2) + drawRocks(220, 529, .82) + drawRocks(699, 594, 1.21) +
    repeat(9, i => shine(66 + 77 * i, 474 + i * 37 % 116, 5 + i % 4));
});
