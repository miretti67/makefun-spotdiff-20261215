// Drive each change through the same pointer handler used by players.
import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {openBrowser, localGame} from './browser.mjs';

mkdirSync('out', {recursive:true});
const browser = await openBrowser();
const server = spawn(process.execPath, ['serve.ts', '--port', '18457']);
try {
  await Promise.race([
    once(server.stdout, 'data'),
    once(server, 'exit').then(code => { throw Error('Local server exited ' + code); })
  ]);
  for (const url of [localGame, 'http://localhost:18457/']) await playAll(url);
} finally {
  server.kill();
  await browser.close();
}

async function playAll(url) {
  const page = await browser.newPage();
  const errors = [];
  page.setDefaultTimeout(5500);
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('requestfailed', r => errors.push(r.url()));
  page.on('request', request => {
    const {protocol, origin} = new URL(request.url());
    if (!['file:', 'data:'].includes(protocol) && origin !== 'http://localhost:18457') {
      errors.push(request.url());
    }
  });
  const press = key => page.keyboard.press(key);
  const click = action => page.click('[data-action="' + action + '"]');
  const choose = mode => page.click('[data-mode="' + mode + '"]');
  const snap = name => page.screenshot({path:'out/' + name + '.png'});
  const read = selector => page.textContent(selector);
  const prefs = () => page.evaluate(() => JSON.parse(localStorage['oddpair.v1']));
  await page.clock.install({time:new Date('2026-12-15T12:00:00Z')});
  await page.goto(url);
  await snap('home');
  await click('help');
  await click('close');
  await click('levels');
  assert.equal(await page.locator('.postcard:enabled').count(), 1);
  assert.equal(await page.locator('.postcard:disabled').count(), 11);
  assert.equal(await read('.statRibbon'), '12 scenes · 119 differences · Daily · 4 modes');
  assert.ok(await page.evaluate(() => document.body.scrollHeight <= innerHeight));
  await click('free');
  assert.equal(await page.locator('.postcard:enabled').count(), 12);
  await snap('shelf');
  await click('free');
  await click('home');
  await click('play');
  await snap('setup');
  await click('begin');

  let count = 0;
  for (let index = 0; index < 12; index++) {
    if (index === 1) {
      await click('home');
      await click('levels');
      assert.equal(await page.locator('.postcard:enabled').count(), 2);
      await press('2');
      await click('begin');
    } else if (index) await press('n');
    const spots = await page.evaluate(i => OddPair.scenes[i].differences, index);
    assert.equal(await read('#left'), String(spots.length));
    const layers = page.locator('.effects');
    const glints = page.locator('.glint');
    if (!index) {
      await page.emulateMedia({reducedMotion:'reduce'});
      assert.ok(await glints.evaluateAll(nodes => nodes.length === 6 && nodes.every(el =>
        !el.getAnimations().length && getComputedStyle(el).opacity === '0')));
      await page.emulateMedia({reducedMotion:'no-preference'});
    }
    const [left, right] = await layers.evaluateAll(async panels => {
      const pairs = panels.map(panel => [...panel.querySelectorAll('.glint')]);
      await Promise.all(pairs.flat().map(el => el.getAnimations()[0].ready));
      return pairs.map(nodes => nodes.map(el => {
        const animation = el.getAnimations()[0];
        const {left, top, opacity, scale, animationDelay} = getComputedStyle(el);
        return {left, top, opacity, scale, animationDelay, start:animation.startTime,
          time:animation.currentTime, shared:animation.timeline === document.timeline};
      }));
    });
    assert.equal(left.length, 3);
    assert.ok(left.every(g => g.shared && g.start !== null));
    assert.deepEqual(left, right);
    for (const [i,d] of spots.entries()) {
      const box = await layers.nth(i % 2).boundingBox();
      await page.mouse.click(box.x + box.width*d.x/800, box.y + box.height*d.y/600);
      assert.equal(await read('#left'), String(spots.length-i-1), d.id);
      if (index === 0 && !i) {
        assert.equal(await read('.timePop'), '+4s');
        assert.equal(await read('.float'), '+1,000');
      }
      count++;
    }
    assert.ok(await page.isVisible('dialog.results'));
    assert.equal(await page.locator('.ledger > div').count(), spots.length);
    assert.equal((await prefs()).best[index].stars, 3);
  }
  assert.equal(count, 119);
  assert.equal(await read('.victory h2'), 'Cabinet complete');
  await page.waitForTimeout(1150);
  await snap('win');
  assert.ok(await page.locator('dialog.results').evaluate(el => el.scrollHeight <= el.clientHeight));
  await page.reload();
  await click('levels');
  assert.equal(await page.locator('.postcard:enabled').count(), 12);
  await press('1');
  await click('begin');
  await page.mouse.move(280, 410);
  await page.keyboard.down('l');
  assert.equal(await page.locator('.magnifier:visible').count(), 2);
  await snap('loupe');
  await page.keyboard.up('l');
  assert.equal(await page.locator('.magnifier:visible').count(), 0);
  await click('loupe');
  assert.equal(await page.locator('.magnifier:visible').count(), 2);
  await click('loupe');
  await press('h');
  assert.equal(await page.locator('.lamp').count(), 2);
  assert.equal(await page.locator('#hints .lit').count(), 2);
  await press('p');
  assert.ok(await page.isVisible('dialog'));
  await press('m');
  await press('Escape');
  assert.equal(await page.locator('.soundButton .mute').count(), 1);
  for (const key of ['ArrowRight','ArrowRight','ArrowRight','ArrowDown','ArrowDown','Tab','Space']) {
    await press(key);
  }
  assert.equal(await read('#left'), '6');
  assert.equal(await page.locator('.panel:nth-child(2) .cursor').count(), 1);
  for (const [width,height] of [[1024,600],[1920,1080]]) {
    await page.setViewportSize({width,height});
    assert.ok(await page.evaluate(() => document.body.scrollHeight <= innerHeight &&
      document.body.scrollWidth <= innerWidth));
    await snap('layout' + width);
  }
  const panel = await page.locator('.effects').first().boundingBox();
  const before = await read('#seconds');
  await page.mouse.click(panel.x + 4, panel.y + 4);
  assert.notEqual(await read('#seconds'), before);
  await page.clock.fastForward(160000);
  await page.waitForSelector('.timeout');
  assert.equal(await page.locator('.missed').count(), 12);
  await snap('timeout');
  await click('home');
  await page.setViewportSize({width:1280,height:720});
  await click('play');
  await choose('Expert');
  await click('begin');
  assert.equal(await read('.modeBadge'), 'Expert');
  assert.equal(await page.locator('#hints i').count(), 1);
  await press('h');
  assert.ok(await page.locator('[data-action=hint]').isDisabled());
  await page.reload();
  await click('daily');
  assert.equal(await page.locator('.choices [aria-pressed=true]').getAttribute('data-mode'), 'Expert');
  await choose('Zen');
  await click('begin');
  await page.clock.fastForward(190000);
  assert.equal(await read('#seconds'), 'Zen');
  const today = await page.evaluate(() => OddPair.dailyChallenge().differences);
  const target = await page.locator('.effects').last().boundingBox();
  for (const d of today) {
    await page.mouse.click(target.x + d.x*target.width/800, target.y + d.y*target.height/600);
  }
  assert.equal(await read('.victory h2'), 'Daily complete!');
  assert.equal((await prefs()).daily.days, 1);
  await page.reload();
  assert.match(await read('.extras'), /1-day streak/);
  await click('play');
  await choose('Chill');
  await click('begin');
  const box = await page.locator('.effects').first().boundingBox();
  await page.mouse.click(box.x + 6, box.y + 6);
  assert.equal(await read('#score'), '0');
  assert.equal(await read('.float'), 'Try again');
  assert.deepEqual(errors, []);
  console.log(url, '12 campaign wins, 119 changes, daily win, modes, saves, keyboard, loupe, hints and timeout.');
  console.log('Zero console errors, page errors, failed requests or non-local requests.');
  await page.close();
}
