// Route the postcard shelf, pre-hunt card, active hunt and results.
(() => {
  const app = document.querySelector('main');
  const dialog = document.querySelector('dialog');
  const {store, scenes, sfx, audio, icon} = OddPair;
  const prefs = store.state;
  let screen, selected, game, timer, cursor, loupe;

  function soundButtons() {
    for (const el of document.querySelectorAll('.soundButton')) {
      el.innerHTML = icon(prefs.muted ? 'mute' : 'sound') + '<kbd>M</kbd>';
      el.setAttribute('aria-label', prefs.muted ? 'Unmute' : 'Mute');
    }
  }

  function closeModal() {
    dialog.close();
    dialog.replaceChildren();
  }

  function show(page, markup) {
    closeModal();
    timer?.stop();
    loupe = undefined;
    OddPair.playMusic();
    screen = page;
    app.innerHTML = markup;
    soundButtons();
    window.scrollTo(0, 0);
    if (page === 'home') app.querySelector('.play').focus({preventScroll:true});
    if (page === 'levels') {
      const index = selected?.index ?? continueScene().index;
      const card = app.querySelector('[data-index="' + index + '"]:enabled');
      (card || app.querySelector('.postcard:enabled')).focus();
    }
  }

  function modal(html, style = '') {
    dialog.className = style;
    dialog.innerHTML = html;
    dialog.showModal();
    dialog.querySelector('.primary')?.focus();
    soundButtons();
  }

  function setup(scene) {
    if (!scene || (scene.day === undefined && !store.unlocked(scene.index))) return;
    selected = scene;
    modal(OddPair.huntSetup(scene), 'setup');
  }

  function start(scene) {
    selected = scene;
    game = new OddPair.GameSession(scene, prefs.mode);
    show('playing', OddPair.boardView(game));
    document.querySelectorAll('.panel > svg').forEach((el, i) => {
      el.id = i ? 'changed' : 'original';
    });
    loupe = OddPair.pairedLoupe();
    cursor = OddPair.keyboardCursor(inspect, loupe);
    app.querySelector('.panel').focus({preventScroll:true});
    OddPair.refresh(game);
    runClock();
  }

  function runClock() {
    timer = OddPair.timer(game, OddPair.drawFuse, finish);
    OddPair.playMusic(game.scene);
  }

  function finish() {
    timer.stop();
    loupe.reset();
    OddPair.clearLamp();
    OddPair.playMusic();
    screen = game.status;
    document.getElementById('game').dataset.time = 'finished';
    if (screen === 'won') {
      store.record(game);
      sfx.win(game.stars);
      modal(OddPair.winScreen(game), 'results');
      OddPair.confetti();
    } else {
      sfx.lose();
      OddPair.timeUp(game);
      app.querySelector('[data-action=retry]').focus();
    }
  }

  function inspect(point, layer) {
    if (screen !== 'playing') return;
    timer.update();
    const result = game.inspect(point);
    if (!result) return;
    if (result.spot) {
      OddPair.clearLamp(result.spot.id);
      OddPair.mark(result.spot, game.found.size);
      sfx.find(game.combo);
    } else {
      sfx.wrong();
    }
    OddPair.feedback(layer, point, result);
    OddPair.refresh(game);
    if (game.status !== 'playing') finish();
  }

  function pause() {
    if (screen !== 'playing') return;
    timer.update();
    if (screen !== 'playing') return;
    timer.stop();
    loupe.hold(false);
    OddPair.playMusic();
    screen = game.status = 'paused';
    modal(OddPair.pauseOverlay());
    dialog.querySelector('input').oninput = event => {
      prefs.volume = +event.target.value;
      store.save();
      audio.activate();
    };
  }

  function continueScene() {
    return scenes.find(scene => !prefs.best[scene.index]) || scenes[0];
  }

  function chooseMode(name) {
    prefs.mode = name;
    store.save();
    for (const button of dialog.querySelectorAll('[data-mode]')) {
      button.setAttribute('aria-pressed', button.dataset.mode === name);
    }
  }

  function action(name, el) {
    switch (name) {
      case 'home': show('home', OddPair.titleScreen(continueScene())); break;
      case 'menu':
      case 'levels': show('levels', OddPair.levelSelect()); break;
      case 'level': setup(scenes[+el.dataset.index]); break;
      case 'free':
        prefs.freePlay = !prefs.freePlay;
        store.save();
        action('levels');
        app.querySelector('[data-action=free]').focus();
        break;
      case 'daily': setup(OddPair.dailyChallenge()); break;
      case 'play': setup(continueScene()); break;
      case 'mode': chooseMode(el.dataset.mode); break;
      case 'begin': start(selected); break;
      case 'retry': start(game.scene); break;
      case 'next': {
        const next = scenes[game.scene.index + 1];
        if (!next || game.scene.day !== undefined) action('levels');
        else start(next);
        break;
      }
      case 'help': modal(OddPair.howTo()); break;
      case 'close': closeModal(); break;
      case 'pause': pause(); break;
      case 'resume':
        closeModal();
        screen = game.status = 'playing';
        runClock();
        break;
      case 'loupe': loupe.toggle(); break;
      case 'hint': {
        const target = game.hint();
        if (target) {
          OddPair.hintLamp(target);
          OddPair.refresh(game);
        }
        break;
      }
      case 'sound':
        prefs.muted = !prefs.muted;
        store.save();
        audio.activate();
        soundButtons();
        break;
      case 'motion':
      case 'music': {
        const music = name === 'music';
        const key = music ? 'music' : 'reduced';
        prefs[key] = !prefs[key];
        el.textContent = music ? 'Music ' + (prefs.music ? 'on' : 'off') :
          'Motion ' + (prefs.reduced ? 'off' : 'on');
        store.save();
        break;
      }
    }
  }

  document.addEventListener('click', event => {
    const el = event.target.closest('[data-action]');
    if (el) action(el.dataset.action, el);
  });
  dialog.oncancel = event => event.preventDefault();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });
  window.addEventListener('blur', () => loupe?.hold(false));
  document.addEventListener('keyup', event => {
    if (event.key.toLowerCase() === 'l') loupe?.hold(false);
  });
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key.toLowerCase();
    if (dialog.open && key === 'tab') {
      const controls = dialog.querySelectorAll('button:enabled,input:enabled');
      const first = controls[0], last = controls[controls.length - 1];
      if (event.target === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
      return;
    }
    if (screen === 'home' && !dialog.open && event.target === document.body &&
        (key === 'enter' || key === ' ')) {
      event.preventDefault();
      if (!event.repeat) action('play');
      return;
    }
    if (screen === 'playing') cursor(event);
    if (screen === 'levels' && !dialog.open) OddPair.navigateShelf(event);
    if (event.repeat || event.defaultPrevented) return;
    if (key === 'm') action('sound');
    if (key === 'escape') {
      event.preventDefault();
      if (screen === 'home' || (screen === 'levels' && dialog.open)) closeModal();
      else if (screen === 'playing') pause();
      else if (screen === 'paused') action('resume');
      else action(screen === 'levels' ? 'home' : 'levels');
      return;
    }
    if (key === 'p' && ['playing','paused'].includes(screen)) {
      action(screen === 'paused' ? 'resume' : 'pause');
    }
    if (key === 'l' && screen === 'playing') loupe.hold(true);
    if (key === 'h' && screen === 'playing') action('hint');
    if (key === 'r' && !['levels','home'].includes(screen)) action('retry');
    if (key === 'n' && screen === 'won') action('next');
    if (!dialog.open && screen === 'levels' && /^[0-9]$/.test(key)) {
      const card = app.querySelector('[data-index="' + ((+key || 10) - 1) + '"]:enabled');
      card?.focus();
      card?.click();
    }
  });
  action('home');
})();
