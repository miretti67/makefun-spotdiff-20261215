(() => {
  function measureSpot(change, bounds) {
    const [x1, y1, x2, y2] = bounds;
    const size = Math.max(x2 - x1, y2 - y1);
    const r = Math.max(22, Math.min(70, Math.ceil(size / 2) + 5));
    return { ...change, x: (x1+x2)/2, y: (y1+y2)/2, r, bounds };
  }

  for (const scene of OddPair.scenes) {
    scene.differences = scene.differences.map(change =>
      measureSpot(change, OddPair.bounds[scene.index][change.id]));
  }

  OddPair.suggest = function easiestUnfound({scene, found}) {
    for (const tier of ['easy', 'medium', 'hard']) {
      const spot = scene.differences.find(d => d.tier === tier && !found.has(d.id));
      if (spot) return spot;
    }
  };
})();
