// Per-hunt rules are frozen when the first pair is dealt.
OddPair.modes = {
  Chill:   {time: 2,    hints: 3, missSeconds: 0, missCost: 0},
  Classic: {time: 1,    hints: 3, missSeconds: 6, missCost: 150},
  Expert:  {time: 0.65, hints: 1, missSeconds: 10, missCost: 300},
  Zen:     {time: 0,    hints: 3, missSeconds: 0, missCost: 150}
};

OddPair.timeBank = function timeBank(scene, mode) {
  return Math.round(OddPair.rules.seconds[scene.index] * OddPair.modes[mode].time);
};
