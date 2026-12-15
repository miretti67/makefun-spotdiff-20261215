(() => {
  const {note} = OddPair.audio;
  const scale = [523, 587, 659, 784, 880, 1047, 1175];
  function bell(hz, delay = 0) {
    note(hz, delay, .68, .26);
    note(hz * 2.01, delay, .36, .058);
  }
  OddPair.sfx = {
    find(combo) {
      bell(scale[combo-1]);
      bell(scale[combo+1], .09);
      note(8200, .08, .22, .035, 'noise');
    },
    wrong() {
      note(170, 0, .2, .45, 'triangle', 63);
      note(480, 0, .24, .5, 'noise');
    },
    hint() {
      note(485, 0, .8, .14, 'sine', 1568);
      [784, 1047, 1318, 1568].forEach((v,i) => bell(v, i*.09));
    },
    tick(seconds) {
      note(seconds % 2 ? 740 : 622, 0, .085, .13, 'triangle');
      if (seconds <= 5) for (const t of [0, .18]) note(95,t,.24,.32,'sine',55);
    },
    win(stars) {
      [392,523,659,784].forEach((v,i) => bell(v, i*.09));
      for (let i=0; i<stars; i++) bell(scale[i*2+2], .52+i*.2);
    },
    lose() {
      [330,294,220].forEach((v,i) => note(v, i*.21, .68, .24, 'triangle', v*.88));
    }
  };
})();
