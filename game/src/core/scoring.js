OddPair.scoring = {
  reward(game) {
    const gap = game.elapsed - game.lastFind;
    const speed = gap <= OddPair.rules.speedWindow ? 500 : 0;
    const next = Math.min(OddPair.features.maxCombo, game.combo + 1);
    game.combo = gap <= OddPair.rules.comboWindow ? next : 1;
    game.lastFind = game.elapsed;
    const points = (1000 + speed) * game.combo;
    game.score += points;
    return points;
  },
  stars(game) {
    if (game.found.size !== game.scene.differences.length) return 0;
    if (game.misses > 2) return 1;
    return game.hints === game.settings.hints && !game.zen ? 3 : 2;
  },
  timeBonus(game) {
    return game.zen ? 0 : Math.floor(game.time) * 20;
  }
};
