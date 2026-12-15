// One hunt owns its clock, combo, hint allowance and set of solved changes.
OddPair.GameSession = class GameSession {
  constructor(scene, mode = 'Classic') {
    this.scene = scene;
    this.mode = mode;
    this.settings = OddPair.modes[mode];
    this.found = new Set();
    this.bank = OddPair.timeBank(scene, mode);
    this.time = this.bank;
    this.zen = mode === 'Zen';
    this.hints = this.settings.hints;
    this.elapsed = 0;
    this.score = 0;
    this.misses = 0;
    this.lockUntil = 0;
    this.combo = 1;
    this.lastFind = -Infinity;
    this.status = 'playing';
  }

  subtractTime(seconds) {
    if (this.zen) return;
    this.time = Math.max(0, this.time - seconds);
    if (!this.time) this.status = 'lost';
  }

  advance(seconds) {
    if (this.status !== 'playing') return;
    this.elapsed += seconds;
    this.subtractTime(seconds);
    if (this.elapsed - this.lastFind > OddPair.rules.comboWindow) this.combo = 1;
  }

  miss() {
    if (this.mode === 'Chill') return {points: 0, seconds: 0};
    this.misses++;
    this.lastFind = -Infinity;
    this.combo = 1;
    this.score -= this.settings.missCost;
    this.lockUntil = this.elapsed + OddPair.rules.wrongLock / 1000;
    this.subtractTime(this.settings.missSeconds);
    return {points: -this.settings.missCost, seconds: -this.settings.missSeconds};
  }

  inspect(point) {
    if (this.status !== 'playing' || this.elapsed < this.lockUntil) return;
    const spot = OddPair.hitTest(this.scene, point);
    if (!spot) return this.miss();
    if (this.found.has(spot.id)) return;
    this.found.add(spot.id);
    const points = OddPair.scoring.reward(this);
    const seconds = this.zen ? 0 : OddPair.rules.findSeconds;
    this.time += seconds;
    if (this.found.size === this.scene.differences.length) {
      this.status = 'won';
      this.bonus = OddPair.scoring.timeBonus(this);
      this.score += this.bonus;
      this.stars = OddPair.scoring.stars(this);
    }
    return {spot, points, seconds};
  }

  hint() {
    if (this.status !== 'playing' || !this.hints) return;
    const target = OddPair.suggest(this);
    if (target) {
      this.hints--;
      this.score -= OddPair.rules.hintCost;
    }
    return target;
  }
};
