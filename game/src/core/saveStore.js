(() => {
  const key = 'oddpair.v1';
  const state = {
    best: {}, daily: {}, mode: 'Classic', freePlay: false,
    muted: false, music: true, volume: 0.32,
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches
  };
  try {
    const previous = JSON.parse(localStorage.getItem(key));
    Object.assign(state, previous);
    if (previous?.zen && !previous.mode) state.mode = 'Zen';
    if (!Object.hasOwn(OddPair.modes, state.mode)) state.mode = 'Classic';
    delete state.zen;
  } catch { /* Keep the in-memory defaults when storage is unavailable. */ }

  function save() {
    document.body.classList.toggle('still', state.reduced);
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch { /* Playing without persistent progress is still possible. */ }
  }

  function record({scene, score, stars}) {
    if (scene.day !== undefined) {
      state.daily = OddPair.finishDaily(state.daily, scene.day, score);
    } else {
      const previous = state.best[scene.index];
      state.best[scene.index] = {
        score: Math.max(previous?.score ?? -Infinity, score),
        stars: Math.max(previous?.stars || 0, stars)
      };
    }
    save();
  }

  const preview = new URLSearchParams(location.search).get('unlock') === 'all';
  function unlocked(index) {
    return index === 0 || preview || state.freePlay || !!state.best[index - 1] || !!state.best[index];
  }

  OddPair.store = {state, save, record, unlocked};
  save();
})();
