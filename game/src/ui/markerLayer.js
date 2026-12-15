// A shared 800 × 600 coordinate system pins a numbered ring to both panels.
OddPair.pin = function pin(layer, className, {x, y}, r, content = '', ms = 0) {
  const element = document.createElement('div');
  element.className = className;
  Object.assign(element.style, {left: x / 8 + '%', top: y / 6 + '%', width: r / 4 + '%'});
  element.innerHTML = content;
  layer.append(element);
  if (ms) setTimeout(() => element.remove(), ms);
  return element;
};

OddPair.mark = function mark(spot, order, missed = false) {
  const radius = Math.max(42, spot.r);
  const badge = spot.y < radius + 24 ? ' below' : '';
  const ring = `<svg viewBox="0 0 100 100" aria-hidden="true">
    <circle class="rim" cx="50" cy="50" r="46" pathLength="1"/>
    <circle cx="50" cy="50" r="46" pathLength="1"/></svg>
    <b class="badge${badge}">${missed ? '?' : order}</b>`;

  for (const layer of document.querySelectorAll('.effects')) {
    const mark = OddPair.pin(layer, missed ? 'marker missed' : 'marker', spot, radius, ring);
    if (missed || OddPair.store.state.reduced) continue;
    const sparks = OddPair.art.repeat(8, i => '<i style="--a:' + (45 * i) + 'deg"></i>');
    const burst = OddPair.pin(mark, 'burst', {x:400, y:300}, 400, sparks, 780);
    burst.setAttribute('aria-hidden','true');
  }
};
