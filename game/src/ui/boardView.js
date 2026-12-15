OddPair.boardView = function boardView(game) {
  function panel(label, variant) {
    return `<section tabindex="0" role="button" aria-label="${label}, use arrows and space to inspect" class="panel">
      ${game.scene.render(variant,label)}
      <div class="effects">${OddPair.sceneGlints(game.scene.index)}</div><div class="ribbon">${label}</div>
    </section>`;
  }
  return `<div id="game" style="--accent:${game.scene.accent}">
    ${OddPair.header(game)}
    <div class="pair">${panel('Before')}${panel('After',game.scene.after)}</div>
    ${OddPair.controls()}
  </div>`;
};
