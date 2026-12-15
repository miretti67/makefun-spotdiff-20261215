(() => {
  const ink = '#2a2340', cream = '#fff5d4';
  const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  function random(seed) {
    return () => {
      let t = seed += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const rect = (x, y, w, h, f, r = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`;
  const dot = (x, y, r, f, ry = r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" fill="${f}"/>`;
  const path = (d, f, s = 'none', w = 1) => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}"/>`;
  const line = (d, s, w = 3) => path(d, 'none', s, w);
  const ring = (x, y, r, c, w = 3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
  const group = (s, attr = '') => `<g ${attr}>${s}</g>`;
  const at = (x, y, s, a = 0, z = 1) => group(s, `transform="translate(${x} ${y}) rotate(${a}) scale(${z})"`);
  const fade = (o, s) => group(s, `opacity="${o}"`);
  const label = (x, y, s, size, f = cream) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="900" font-size="${size}" fill="${f}">${s}</text>`;

  function star(x, y, r, f, n = 5, inner = .48, angle = 0) {
    return path(repeat(n * 2, i => {
      const a = i * Math.PI / n + angle, v = i % 2 ? r * inner : r;
      return (i ? 'L' : 'M') + (x + v * Math.sin(a)).toFixed(2) + ' ' +
        (y - v * Math.cos(a)).toFixed(2);
    }) + 'Z', f);
  }
  const shine = (x, y, r = 9, f = cream) => star(x, y, r, f, 4, .29);
  const shade = (x, y, w, h = 9) => dot(x, y, w, '#230e384d', h);
  const grad = id => 'url(#' + id + ')';
  const glow = (x, y, r, opacity = 1) => fade(opacity, dot(x, y, r, grad('glow')));
  const cloud = (x, y, z, f) => at(x, y, path('M-75 0Q-85 -17 -49 -18C-44 -54 -4 -52 6 -29Q36 -45 43 -16Q77 -20 76 0Z', f) +
    rect(-43, 7, 69, 4, f, 2) +
    rect(34, 7, 17, 4, f, 2), 0, z);
  const flame = (x, y, f, z = 1) => at(x, y, path('M0 0Q-20 -6 -2 -29C-6 -21 21 -8 0 0', f) + dot(0, -7, 4, cream, 7), 0, z);
  const wood = (x, y, w, h, c = '#995033') => at(x, y, rect(3, 6, w, h, '#30162f66', 4) + rect(0, 0, w, h, c, 5) +
    rect(0, 0, w, 5, '#ffc77999', 3) +
    repeat(3, i => rect(10 + i * w / 4, 9 + i % 2 * h * .37, w * .17, 3, '#53193355', 2)) +
    dot(7, h / 2, 2, ink) +
    dot(w - 7, h / 2, 2, ink));
  const leaf = (x, y, len, angle, f) => at(x, y, path('M0 0Q-36 -52 0 -100Q39 -46 0 0', f) +
    path('M0 0Q-36 -52 0 -100L0 -21Z', '#fffabb35') +
    line('M0 0L0 -73', '#17344445', 3), angle, len / 100);
  const plant = (x, y, z, c = '#208476', b = '#5fb060') => at(x, y, repeat(9, i => leaf(0, 0, 53 + i * 13 % 43, i * 19 - 76, i % 2 ? c : b)), 0, z);
  const pot = (x, y, z, c = 'url(#clay)') => at(x, y, shade(0, 50, 38) + path('M-32 4L-24 47Q0 57 24 47L32 4Z', c) +
    rect(-36, 0, 72, 13, c, 4) +
    rect(-31, 13, 62, 5, '#61163355') +
    rect(-32, 1, 58, 3, '#fff4ba80', 2) +
    line('M-23 32q6 -11 12 0t12 0t12 0t11 0', cream, 3), 0, z);
  const face = (x, y, z = 1) => at(x, y, [-1, 1].map(a => dot(14 * a, 0, 4, ink, 5) + dot(14 * a + 1, -2, 1.5, 'white') +
    dot(20 * a, 8, 6, '#f4625888', 3)).join('') +
    line('M-5 6q5 7 10 0', ink, 2.5), 0, z);
  const gear = (x, y, r, n, f) => at(x, y, repeat(n, i => at(0, 0, rect(-12, -100, 24, 27, f, 4), 360 * i / n)) +
    ring(0, 0, 71, f, 25) +
    repeat(6, i => at(0, 0, rect(-9, 0, 18, 70, f), 60 * i)) +
    dot(0, 0, 29, f) +
    dot(0, 0, 14, ink), 0, r / 100);
  const skyStars = (seed, count, h) => {
    const rng = random(seed);
    return repeat(count, i => fade(.38 + rng() * .6, shine(800 * rng(), h * rng(), i % 6 ? 1 + rng() * 3 : 6 + rng() * 5)));
  };
  OddPair.art = { ink, cream, repeat, random, rect, dot, path, line, ring, group, at, fade, label, star, shine, shade, grad, glow, cloud, flame, wood, leaf, plant, pot, face, gear, skyStars };
})();
// Cast a small shadow from an entire paper cutout, preserving internal seams.
OddPair.art.cast = shapes => OddPair.art.group(shapes, 'filter="url(#shadow)"');
