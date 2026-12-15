(() => {
  const {button, icon, number, stars} = OddPair;
  function ledger(game) {
    function crop(spot, side) {
      const size = Math.max(82,spot.r*2.25);
      const x = Math.max(0,Math.min(800-size,spot.x-size/2));
      const y = Math.max(0,Math.min(600-size,spot.y-size/2));
      return `<svg viewBox="${x} ${y} ${size} ${size}" aria-hidden="true"><use href="#${side}" width="800" height="600"/></svg>`;
    }
    return `<div class="ledger">${game.scene.differences.map(d =>
      `<div>${crop(d,'original')}${crop(d,'changed')}<span>${d.name}</span></div>`
    ).join('')}</div>`;
  }

  OddPair.winScreen = function winScreen(game) {
    const daily = game.scene.day !== undefined;
    const final = daily || game.scene.index === OddPair.scenes.length - 1;
    const complete = OddPair.scenes.every(scene => OddPair.store.state.best[scene.index]);
    const title = daily ? 'Daily complete!' : final && complete ? 'Cabinet complete' : 'All spotted!';
    const progress = daily ? OddPair.store.state.daily.days + '-day streak' :
      OddPair.totalStars() + ' / ' + (3 * OddPair.scenes.length) + ' stars';
    const next = final ? button('levels','Level select','Level select','primary') :
      button('next','Next scene','Next scene '+icon('play'),'primary');
    return `<div class="victory">${stars(game.stars)}<h2>${title}</h2>
      <small>${game.scene.title} · ${game.mode} · ${progress}</small>
      <div class="summary">${number(game.score-game.bonus)} points &nbsp; +${number(game.bonus)} time bonus
        <strong>${number(game.score)} total</strong></div>
      <h3>Difference ledger</h3>${ledger(game)}
      <div class="actions">${button('home','Menu','Menu')}${button('retry','Retry',icon('retry')+' Retry')}${next}</div>
    </div>`;
  };

  OddPair.confetti = function confetti() {
    if (OddPair.store.state.reduced) return;
    const bits = document.createElement('div');
    bits.className = 'confetti';
    bits.innerHTML = OddPair.art.repeat(64,i=>`<i style="left:${Math.random()*100}%;animation-delay:${Math.random()*.65}s"></i>`);
    document.querySelector('dialog').append(bits);
    setTimeout(()=>bits.remove(), 2300);
  };

  OddPair.timeUp = function timeUp(game) {
    for (const panel of document.querySelectorAll('.panel')) {
      panel.removeAttribute('tabindex');
      panel.removeAttribute('role');
      panel.removeAttribute('aria-label');
      panel.inert = true;
    }
    game.scene.differences.filter(d=>!game.found.has(d.id)).forEach(d=>OddPair.mark(d,0,true));
    document.querySelector('footer').innerHTML = `<div class="timeout">
      <h2>Time’s up</h2><span>Missed spots marked in lilac</span>
      ${button('retry','Retry',icon('retry')+'Retry','primary')}${button('home','Menu','Menu')}</div>`;
  };
})();
