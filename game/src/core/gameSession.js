OddPair.GameSession = class GameSession {
  constructor(scene, zen) {
    this.scene = scene;
    this.found = new Set();
    this.bank = OddPair.rules.seconds[scene.index];
    this.time = this.bank;
    this.zen = this.usedZen = zen;
    this.hints = 3;
    this.elapsed = this.score = this.misses = this.lockUntil = 0;
    this.combo = 1;
    this.lastFind = -Infinity;
    this.status = 'playing';
  }

  advance(seconds) {
    if (this.status !== 'playing') return;
    this.elapsed += seconds;
    if (!this.zen) this.time = Math.max(0, this.time - seconds);
    if (!this.time) this.status = 'lost';
    if (this.elapsed - this.lastFind > OddPair.rules.comboWindow) this.combo = 1;
  }

  inspect(point) {
    if (this.status !== 'playing' || this.elapsed < this.lockUntil) return;
    const spot = OddPair.hitTest(this.scene, point);
    const rules = OddPair.rules;
    if (!spot) {
      this.misses++;
      this.lastFind = -Infinity;
      this.combo = 1;
      this.score -= rules.missCost;
      this.lockUntil = this.elapsed + rules.wrongLock / 1000;
      if (!this.zen) this.time = Math.max(0, this.time - rules.missSeconds);
      if (!this.time) this.status = 'lost';
      return {points: -rules.missCost};
    }
    if (this.found.has(spot.id)) return;
    this.found.add(spot.id);
    const points = OddPair.scoring.reward(this);
    if (!this.zen) this.time += rules.findSeconds;
    if (this.found.size === this.scene.differences.length) {
      this.status = 'won';
      this.bonus = OddPair.scoring.timeBonus(this);
      this.score += this.bonus;
      this.stars = OddPair.scoring.stars(this);
    }
    return {spot, points};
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
