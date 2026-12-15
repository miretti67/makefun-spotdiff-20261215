(() => {
  const {icon, button, number, art} = OddPair;
  function postcardStamp() {
    const {dot, path, rect, at, shine} = art;
    return '<svg class="stamp" viewBox="0 0 76 76" aria-hidden="true">' +
      at(42,37,rect(-25,-28,50,58,'#ed625a',6),13) +
      at(33,38,rect(-25,-28,50,58,'#fff2cd',5)+rect(-21,-24,42,46,'#7161b7',3)+
        dot(8,-11,8,'#ffd25d')+path('M-21 4L-8 -10L21 18V22H-21','#3fbdad')+
        path('M-21 17L8 -2L21 12V22H-21','#2e6987')+shine(-13,-17,5),-12) +
      shine(65,15,12,'#ffcc54')+'</svg>';
  }
  OddPair.header = function header({scene, mode}) {
    const chapter = scene.day !== undefined ? 'Daily Challenge' :
      'Scene ' + OddPair.sceneNumber(scene.index) + ' / ' + OddPair.scenes.length;
    return `<header>
      <div class="scene-title">${postcardStamp()}
        <div><small>${chapter} <b class="modeBadge">${mode}</b></small>
          <h1>${scene.title}</h1></div>
      </div>
      <div class="count"><div>${icon('rays')}<b id="left"></b> LEFT ${icon('rays')}</div>
        <div id="pips" aria-hidden="true"></div>
        <span class="sr" id="live" aria-live="polite"></span>
      </div>
      <div class="stats">
        <div class="combo">${icon('fire')}<b id="combo"></b></div>
        <div><small>Score</small><strong>${icon('star')} <span id="score"></span></strong></div>
      </div>
    </header>
    <div class="timing"><div class="track"><div id="fuse"></div></div>
      <time>${icon('clock')}<b id="seconds"></b></time>
    </div>`;
  };

  OddPair.controls = () => `<footer>
    <div>${button('menu','Menu',icon('menu')+'Menu')}
      ${button('pause','Pause',icon('pause')+'Pause <kbd>P</kbd>')}</div>
    ${button('hint','Hint',icon('bulb')+'Hint <span id="hints"></span><kbd>H</kbd>','primary')}
    <div>${button('loupe','Paired loupe',icon('loupe')+'Loupe <kbd>L</kbd>')}
      ${button('sound','Sound','','soundButton')}</div>
  </footer>`;

  OddPair.refresh = function refresh(game) {
    const total = game.scene.differences.length;
    const count = total - game.found.size;
    const el = id => document.getElementById(id);
    el('left').textContent = count;
    el('live').textContent = count + (count===1?' difference left':' differences left');
    el('pips').innerHTML = art.repeat(total,i=>`<i class="${i<game.found.size?'lit':''}"></i>`);
    el('combo').textContent = '×' + game.combo;
    el('score').textContent = number(game.score);
    el('hints').innerHTML = art.repeat(game.settings.hints,i=>`<i class="${i<game.hints?'lit':''}"></i>`);
    const hint = document.querySelector('[data-action=hint]');
    hint.setAttribute('aria-label', `Hint, ${game.hints} left, costs 250 points`);
    hint.disabled = !game.hints || !count;
    OddPair.drawFuse(game);
  };

  OddPair.drawFuse = function drawFuse({zen, time, bank}) {
    const seconds = Math.ceil(time);
    const text = zen ? 'Zen' : Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
    const clock = document.getElementById('seconds');
    if (clock.textContent !== text) clock.textContent = text;
    document.getElementById('fuse').style.width = (zen ? 100 : Math.min(100, time/bank*100))+'%';
    const state = zen ? 'zen' : time <= 10 ? 'urgent' : time <= 30 ? 'low' : 'full';
    const board = document.getElementById('game');
    if (board.dataset.time !== state) board.dataset.time = state;
  };
})();
