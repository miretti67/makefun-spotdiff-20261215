import assert from 'node:assert/strict';

const sceneNames = ['nightMarket','glasshouse','lighthouseCove','bakeryWindow','observatoryLoft',
  'clockworkWorkshop','winterCabin','coralReef','trainStation','moonGarden','midnightLibrary','harvestFair'];
for (const script of ['config','art/svgKit','art/palette','art/filters','scenes/sceneRegistry',
  ...sceneNames.map(n=>'scenes/'+n),'scenes/spotBounds','core/differenceModel',
  'core/hitTesting','core/scoring','core/huntModes','core/dailyChallenge','core/gameSession','ui/sceneGlints']) {
  await import('../game/src/'+script+'.js');
}
const {scenes, rules, scoring, GameSession, hitTest, scenePoint} = OddPair;
const rng = OddPair.art.random(52);
assert.deepEqual(scenes.map(s=>s.differences.length),[7,8,8,9,10,10,10,10,11,12,12,12]);
assert.equal(rules.seconds.length, scenes.length);
assert.ok(rules.seconds.every((time,i) => time > 0 && (!i || time < rules.seconds[i-1])));

for (const scene of scenes) {
  const spots = scene.differences;
  const left = scene.render(), right = scene.render(scene.after);
  assert.ok(left !== right);
  assert.equal(new Set(spots.map(s=>s.id)).size,spots.length);
  assert.equal(new Set(spots.map(d=>(d.x>=400)*2+(d.y>=300))).size,4,scene.title);
  const game = new GameSession(scene);
  for (const spot of spots) {
    const {id,x,y,r} = spot;
    // A glint extends 12 units at full scale. Leave another 12 clear of both
    // the artwork envelope and the circular hit area, including tap grace.
    const [l,t,rightEdge,b] = spot.bounds;
    for (const [gx,gy] of OddPair.reflections[scene.index]) {
      const gap = Math.hypot(Math.max(l-gx,gx-rightEdge,0),Math.max(t-gy,gy-b,0));
      assert.ok(gap >= 24 && Math.hypot(x-gx,y-gy) >= r+rules.grace+24,
        scene.title + ' glint near ' + id);
    }
    assert.ok(scene.render(new Set([id])) !== left, id);
    const except = new Set(scene.after);
    except.delete(id);
    assert.ok(scene.render(except) !== right, id);
    assert.ok(r>=14 && r<=70 && x>=30 && y>=30 && x<=770 && y<=570, id);
    assert.ok(x>=r && y>=r && x+r<=800 && y+r<=600, id);
    for (const other of spots) {
      if (other!==spot) assert.ok(Math.hypot(x-other.x,y-other.y)>=90,id+' / '+other.id);
    }
    for (const left of [23,654]) {
      const box = {left,top:154,width:588,height:441};
      const p = scenePoint(box,left+x*588/800,154+y*441/600);
      assert.equal(hitTest(scene,p), spot);
      assert.ok(!hitTest({differences:spots.filter(d=>d!==spot)},p));
    }
    assert.equal(game.inspect(spot).spot,spot);
  }
  let empty = 0;
  while (empty<200) {
    const p = {x:rng()*800,y:rng()*600};
    if (spots.some(d=>Math.hypot(p.x-d.x,p.y-d.y)<=d.r+rules.grace ||
      (p.x>=d.bounds[0] && p.x<=d.bounds[2] && p.y>=d.bounds[1] && p.y<=d.bounds[3]))) continue;
    assert.equal(hitTest(scene,p),undefined);
    empty++;
  }
  assert.ok(scene.render(game.found)===right);
  assert.equal(game.hint(),undefined);
  assert.equal(game.stars,3);
  assert.equal(game.combo,5);
  console.log(scene.title, spots.length,'verified');
}

const game = new GameSession(scenes[0]);
const spots = game.scene.differences;
game.advance(3);
game.inspect(spots[0]);
assert.equal(game.time,151);
assert.equal(game.hint().id,'comet');
game.advance(5);
assert.equal(game.inspect(spots[1]).points,3000);
assert.equal(game.score,3750);
game.inspect({x:2,y:2});
assert.equal(game.time,144);
assert.equal(game.combo,1);
assert.equal(game.score,3600);
assert.equal(game.inspect(spots[2]),undefined);
game.advance(.41);
spots.slice(2).forEach(d=>game.inspect(d));
assert.equal(game.stars,2);
game.misses = 3;
assert.equal(scoring.stars(game),1);
const zen = new GameSession(scenes[0],'Zen');
zen.advance(999);
spots.forEach(d=>zen.inspect(d));
assert.equal(zen.stars,2);
assert.equal(zen.bonus,0);
const timed = new GameSession(scenes[0]);
timed.advance(151);
assert.equal(timed.status,'lost');
assert.equal(timed.inspect(spots[0]),undefined);
console.log('119 changes, 2,400 empty points, paired clicks, timing, penalties, combo, hints and stars passed.');

assert.equal(OddPair.features.differences, OddPair.countDifferences());
assert.equal(OddPair.features.scenes, scenes.length);
assert.deepEqual(OddPair.features.modes, Object.keys(OddPair.modes));
const chill = new GameSession(scenes[0], 'Chill');
chill.inspect(spots[0]);
chill.inspect(spots[1]);
const previous = [chill.time, chill.score, chill.combo];
chill.inspect({x:5, y:5});
assert.deepEqual([chill.time, chill.score, chill.combo], previous);
assert.ok(chill.bank > game.bank);
const expert = new GameSession(scenes[0], 'Expert');
assert.ok(expert.bank < game.bank);
expert.inspect({x:5, y:5});
assert.equal(expert.time, expert.bank - 10);
assert.equal(expert.score, -300);
assert.ok(expert.hint());
assert.equal(expert.hint(), undefined);
const clean = new GameSession(scenes[0], 'Expert');
spots.forEach(spot => clean.inspect(spot));
assert.equal(clean.stars, 3);

const visited = new Set();
for (let day = 20000; day < 20090; day++) {
  const daily = OddPair.dailyChallenge(day);
  assert.deepEqual(daily, OddPair.dailyChallenge(day));
  visited.add(daily.index);
  assert.ok(daily.after.size < scenes[daily.index].after.size);
  const round = new GameSession(daily);
  daily.differences.forEach(spot => round.inspect(spot));
  assert.deepEqual(round.found, daily.after);
  assert.equal(round.status, 'won');
}
assert.equal(visited.size, scenes.length);
let history = OddPair.finishDaily({}, 800, 10300);
history = OddPair.finishDaily(history, 800, 13000);
assert.deepEqual(history, {day:800, days:1, score:13000});
history = OddPair.finishDaily(history, 801, 5000);
assert.equal(OddPair.streak(history, 802), 2);
assert.equal(OddPair.streak(history, 803), 0);
assert.equal(OddPair.finishDaily(history, 803, 8000).days, 1);
console.log('Four mode rules, 90 reproducible daily pairs and streak rollover passed.');
