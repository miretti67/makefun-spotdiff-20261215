OddPair.titleScreen = function titleScreen(scene) {
  const {button, icon, store, streak} = OddPair;
  const history = store.state.daily;
  const solved = history.day === OddPair.dayNumber();
  const days = streak(history);
  const daily = icon('calendar') + (solved ? 'Daily complete' : 'Daily Challenge');
  const change = new Set([scene.differences[0].id]);

  return `<div class="home">
    <div class="logo">
      <svg viewBox="0 0 580 115" role="img" aria-label="Odd Pair">
        <text x="290" y="93" text-anchor="middle" fill="#fff2cf" stroke="#341e48"
          stroke-width="13" paint-order="stroke">ODD <tspan fill="#ffcf56">PAIR</tspan></text>
      </svg>
      <small>✦ &nbsp; Spot what changed &nbsp; ✦</small>
    </div>
    <div class="teaser">
      <div>${scene.render(undefined,'front')}</div>
      <div>${scene.render(undefined,'twin')}${scene.render(change,'flip')}</div>
    </div>
    ${OddPair.statRibbon()}
    <div class="actions">
      ${button('levels','Level select', icon('menu') + 'Level select')}
      ${button('play','Play',icon('play') + 'Play','primary play')}
      ${button('daily','Daily Challenge',daily,'daily')}
    </div>
    <div class="actions extras">
      ${button('help','How to play','How to play')}
      <span>${icon('fire')}${days}-day streak${solved ? ' · Best ' + OddPair.number(history.score) : ''}</span>
    </div>
    ${button('sound','Sound','','soundButton corner')}
  </div>`;
};
