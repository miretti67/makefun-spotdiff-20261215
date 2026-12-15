// UTC dates keep the daily pair identical across time zones and daylight saving changes.
OddPair.dayNumber = (now = Date.now()) => Math.floor(now / 86400000);

OddPair.dailyChallenge = function dailyChallenge(day = OddPair.dayNumber()) {
  const random = OddPair.art.random(day);
  const scene = OddPair.scenes[Math.floor(random() * OddPair.scenes.length)];
  const pool = scene.differences.slice();
  const count = Math.min(8, pool.length - 1);
  const after = new Set();
  while (after.size < count) {
    const index = Math.floor(random() * pool.length);
    after.add(pool.splice(index, 1)[0].id);
  }
  // Leave a different subset unchanged each day. Before always stays canonical.
  const differences = scene.differences.filter(change => after.has(change.id));
  return {...scene, day, differences, after};
};

OddPair.streak = function streak(history, today = OddPair.dayNumber()) {
  return history.day === today || history.day === today - 1 ? history.days : 0;
};

OddPair.finishDaily = function finishDaily(history, day, score) {
  if (history.day > day) return history;
  if (history.day === day) return {...history, score: Math.max(history.score, score)};
  const days = history.day === day - 1 ? history.days + 1 : 1;
  return {day, days, score};
};
