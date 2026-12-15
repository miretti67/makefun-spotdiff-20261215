(() => {
  const app = document.querySelector('main');
  const dialog = document.querySelector('dialog');
  const {store, scenes, sfx, audio, icon} = OddPair;
  const prefs = store.state;
  let game, timer, cursor, screen;
  function soundButtons() {
    document.querySelectorAll('.soundButton').forEach(el => {
      el.innerHTML = icon(prefs.muted ? 'mute':'sound') + '<kbd>M</kbd>';
      el.setAttribute('aria-label',prefs.muted?'Unmute':'Mute');
    });
  }

  function closeModal() {
    dialog.close();
    dialog.replaceChildren();
  }

  function show(page, markup) {
    closeModal();
    timer?.stop();
    OddPair.playMusic();
    screen = page;
    app.innerHTML = markup;
    soundButtons();
    window.scrollTo(0,0);
  }

  function modal(html, style='') {
    dialog.className = style;
    dialog.innerHTML = html;
    dialog.showModal();
    dialog.querySelector('.primary')?.focus();
    soundButtons();
  }

  function start(index) {
    if (!scenes[index] || !store.unlocked(index)) return;
    game = new OddPair.GameSession(scenes[index], prefs.zen);
    show('playing', OddPair.boardView(game));
    document.querySelectorAll('.panel > svg').forEach((el,i)=>el.id=i?'changed':'original');
    cursor = OddPair.keyboardCursor(inspect);
    OddPair.refresh(game);
    runClock();
  }

  function runClock() {
    timer = OddPair.timer(game,OddPair.drawFuse,finish);
    OddPair.playMusic(game.scene);
  }

  function finish() {
    timer.stop();
    OddPair.playMusic();
    screen = game.status;
    if (screen === 'won') {
      store.record(game);
      sfx.win(game.stars);
      modal(OddPair.winScreen(game),'results');
      OddPair.confetti();
    } else {
      sfx.lose();
      OddPair.clearLamp();
      OddPair.timeUp(game);
    }
  }

  function inspect(point, layer) {
    if (screen !== 'playing') return;
    timer.update();
    const result = game.inspect(point);
    if (!result) return;
    if (result.spot) {
      OddPair.clearLamp(result.spot.id);
      OddPair.mark(result.spot,game.found.size);
      sfx.find(game.combo);
    } else sfx.wrong();
    OddPair.feedback(layer,point,result,game.zen);
    OddPair.refresh(game);
    if (game.status !== 'playing') finish();
  }

  function pause() {
    if (screen !== 'playing') return;
    timer.update();
    if (screen !== 'playing') return;
    timer.stop();
    OddPair.playMusic();
    screen = game.status = 'paused';
    modal(OddPair.pauseOverlay());
    dialog.querySelector('input').oninput = e => {
      prefs.volume = +e.target.value;
      store.save();
      audio.activate();
    };
  }

  function continueIndex() {
    const i = scenes.findIndex(s=>!store.state.best[s.index]);
    return i===-1 ? 0 : i;
  }

  function action(name, el) {
    switch (name) {
      case 'home': show('home', OddPair.titleScreen(scenes[continueIndex()])); break;
      case 'menu': case 'levels': show('levels',OddPair.levelSelect()); break;
      case 'level': start(+el.dataset.index); break;
      case 'free':
        prefs.freePlay = !prefs.freePlay;
        store.save();
        action('levels');
        break;
      case 'play': start(continueIndex()); break;
      case 'retry': start(game.scene.index); break;
      case 'next': start(game.scene.index+1); break;
      case 'help': modal(OddPair.howTo()); break;
      case 'close': closeModal(); break;
      case 'pause': pause(); break;
      case 'resume':
        closeModal();
        screen = game.status = 'playing';
        runClock();
        break;
      case 'hint': {
        const target = game.hint();
        if (target) {
          OddPair.hintLamp(target);
          OddPair.refresh(game);
        }
        break;
      }
      case 'zen':
        prefs.zen = game.zen = !game.zen;
        game.usedZen ||= prefs.zen;
        store.save();
        OddPair.refresh(game);
        break;
      case 'sound':
        prefs.muted = !prefs.muted;
        store.save();
        audio.activate();
        soundButtons();
        break;
      case 'motion': case 'music': {
        const music = name==='music';
        const key = music?'music':'reduced';
        prefs[key] = !prefs[key];
        el.textContent = music?'Music '+(prefs.music?'on':'off'):'Motion '+(prefs.reduced?'off':'on');
        store.save();
        break;
      }
    }
  }

  document.addEventListener('click',e=>{
    const el = e.target.closest('[data-action]');
    if (el) action(el.dataset.action,el);
  });
  dialog.oncancel = e=>e.preventDefault();
  document.addEventListener('visibilitychange',()=>{ if (document.hidden) pause(); });
  document.addEventListener('keydown', e=>{
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const key = e.key.toLowerCase();
    if (screen==='playing') cursor(e);
    if (e.repeat || e.defaultPrevented) return;
    if (key==='m') action('sound');
    if (key==='escape') {
      e.preventDefault();
      if (screen==='home') closeModal();
      else if (screen==='playing') pause();
      else action(screen==='paused'?'resume':'home');
    }
    if (key==='p' && ['playing','paused'].includes(screen)) action(screen==='paused'?'resume':'pause');
    if (key==='h' && screen==='playing') action('hint');
    if (key==='r' && !['levels','home'].includes(screen)) action('retry');
    if (key==='n' && screen==='won') action(game.scene.index===scenes.length-1?'levels':'next');
    if (screen==='levels' && /^[0-9]$/.test(key)) start((+key || 10)-1);
  });
  action('home');
})();
