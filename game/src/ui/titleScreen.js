OddPair.titleScreen = function titleScreen(scene) {
  const {button, icon} = OddPair;
  return `<div class="home">
    <div class="logo">
      <svg viewBox="0 0 580 115" role="img" aria-label="Odd Pair">
        <text x="290" y="93" text-anchor="middle" fill="#fff2cf" stroke="#341e48" stroke-width="13" paint-order="stroke">ODD <tspan fill="#ffcf56">PAIR</tspan></text>
      </svg>
      <small>✦ &nbsp; Spot what changed &nbsp; ✦</small>
    </div>
    <div class="teaser">
      <div>${scene.render(undefined,'front')}</div>
      <div>${scene.render(undefined,'twin')}${scene.render(new Set([scene.differences[0].id]),'flip')}</div>
    </div>
    <div class="actions">
      ${button('levels','Level select', icon('menu')+'Level select')}
      ${button('play','Play',icon('play')+'Play','primary play')}
      ${button('help','How to play','How to play')}
    </div>
    ${button('sound','Sound','','soundButton corner')}
  </div>`;
};

OddPair.howTo = function howTo() {
  return `<h2>How to play</h2><ol>
    <li>Spot a change in either picture. Click it or aim with the arrow keys and press Space. Tab swaps sides.</li>
    <li>Finds add 4 seconds. Chain them within 8 seconds for up to ×5 points. Misses cost 6 seconds and 150 points.</li>
    <li>Press H for a hint (250 points). Earn three stars by finishing on the clock with no hints and at most two misses. Zen stops the clock and caps stars at two.</li>
  </ol>${OddPair.button('close','Got it','Got it','primary')}`;
};
