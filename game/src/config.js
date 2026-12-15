const GAME_FEATURES = {
  scenes: 10, differences: 95, modes: ['Chill', 'Classic', 'Expert', 'Zen'],
  dailyChallenge: true, dailyStreak: true, pairedLoupe: true,
  hintLamp: true, maxCombo: 5, findSeconds: 4, illustratedLedger: true
};

globalThis.OddPair = {
  features: GAME_FEATURES,
  scenes: [],
  rules: {
    seconds: [150, 142, 134, 126, 118, 110, 108, 105, 102, 100],
    grace: 14,
    wrongLock: 400,
    findSeconds: GAME_FEATURES.findSeconds,
    comboWindow: 8,
    speedWindow: 5,
    hintCost: 250
  }
};
