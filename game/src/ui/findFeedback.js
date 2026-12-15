// Show the actual award at the clicked spot and the time adjustment beside the fuse.
OddPair.feedback = function findFeedback(layer, point, {spot, points, seconds}) {
  if (!spot) {
    OddPair.pin(layer, 'miss', point, 36, '', 460);
    if (points && !OddPair.store.state.reduced) {
      const frames = [0, -5, 4, -3, 0].map(x => ({transform:'translateX(' + x + 'px)'}));
      layer.closest('.pair').animate(frames, 200);
    }
  }
  const source = spot || point;
  const position = {
    x: Math.max(84, Math.min(716, source.x)),
    y: source.y + (source.y > 130 ? -77 : 108)
  };
  const text = points ? (points > 0 ? '+' : '') + OddPair.number(points) : 'Try again';
  OddPair.pin(layer, spot ? 'float' : 'float bad', position, 84, text, 1000);

  const clock = document.querySelector('time');
  clock.querySelector('.timePop')?.remove();
  if (!seconds) return;
  const pop = document.createElement('span');
  pop.className = seconds > 0 ? 'timePop' : 'timePop bad';
  pop.textContent = (seconds > 0 ? '+' : '') + seconds + 's';
  clock.append(pop);
  setTimeout(() => pop.remove(), 1000);
};
