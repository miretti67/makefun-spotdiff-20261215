OddPair.scoring = {
  reward(game) {
    const gap = game.elapsed - game.lastFind;
    const speed = gap <= OddPair.rules.speedWindow ? 500 : 0;
    game.combo = gap <= OddPair.rules.comboWindow ? Math.min(5, game.combo + 1) : 1;
    game.lastFind = game.elapsed;
    const points = (1000 + speed) * game.combo;
    game.score += points;
    return points;
  },
  stars(game) {
    if (game.found.size !== game.scene.differences.length) return 0;
    if (game.misses > 2) return 1;
    return game.hints === 3 && !game.usedZen ? 3 : 2;
  },
  timeBonus(game) {
    return game.usedZen ? 0 : Math.floor(game.time) * 20;
  }
};
