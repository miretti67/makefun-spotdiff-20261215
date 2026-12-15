(() => {
  const key = 'oddpair.v1';
  const state = {
    best: {}, muted: false, music: true, volume: 0.32, zen: false, freePlay: false,
    reduced: matchMedia('(prefers-reduced-motion: reduce)').matches
  };
  try {
    Object.assign(state, JSON.parse(localStorage.getItem(key)));
  } catch { /* Private browsing can deny storage. */ }
  const preview = new URLSearchParams(location.search).get('unlock') === 'all';
  const save = () => {
    document.body.classList.toggle('still', state.reduced);
    try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
  };
  function record({scene, score, stars}) {
    const previous = state.best[scene.index];
    state.best[scene.index] = {
      score: Math.max(previous?.score ?? -Infinity, score),
      stars: Math.max(previous?.stars || 0, stars)
    };
    save();
  }
  function unlocked(index) {
    return index === 0 || preview || state.freePlay || !!state.best[index-1] || !!state.best[index];
  }
  OddPair.store = {state, save, record, unlocked};
  save();
})();
