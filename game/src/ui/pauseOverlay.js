OddPair.pauseOverlay = function pauseOverlay() {
  const {button, store:{state}} = OddPair;
  return `<h2>Paused</h2>
    <div class="actions">${button('sound','Sound','','soundButton')}
      ${button('music','Music','Music '+(state.music?'on':'off'))}
      ${button('motion','Reduce motion','Motion '+(state.reduced?'off':'on'))}</div>
    <label>Volume <input type="range" aria-label="Volume" min="0" max="1" step=".01" value="${state.volume}"></label>
    <div class="actions">${button('home','Menu','Menu')}${button('retry','Restart','Restart')}${button('resume','Resume','Resume','primary')}</div>`;
};
