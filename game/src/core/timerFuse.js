OddPair.timer = function timerFuse(game, draw, onEnd) {
  let last = performance.now(), frame;
  function update() {
    const now = performance.now();
    const previous = Math.ceil(game.time);
    const combo = game.combo;
    game.advance((now - last) / 1000);
    last = now;
    if (previous !== Math.ceil(game.time) && game.time <= 10 && game.time > 0) {
      OddPair.sfx.tick(Math.ceil(game.time));
    }
    if (combo !== game.combo) OddPair.refresh(game);
    draw(game);
    if (game.status === 'lost') onEnd();
  }
  function loop() {
    if (game.status !== 'playing') return;
    update();
    if (game.status === 'playing') frame = requestAnimationFrame(loop);
  }
  loop();
  return { update, stop: () => cancelAnimationFrame(frame) };
};
