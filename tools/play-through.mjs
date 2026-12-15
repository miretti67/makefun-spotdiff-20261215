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
  const snap = name => page.screenshot({path:'out/' + name + '.png'});
  const read = selector => page.textContent(selector);
  const prefs = () => page.evaluate(() => JSON.parse(localStorage['oddpair.v1']));
  await page.clock.install();
  await page.goto(url);
  await snap('home');
  await click('levels');
  assert.equal(await page.locator('.postcard:enabled').count(), 1);
  await click('free');
  assert.equal(await page.locator('.postcard:enabled').count(), 10);
  await snap('shelf');
  await click('free');
  await click('home');
  await click('play');

  let count = 0;
  for (let index = 0; index < 10; index++) {
    if (index === 1) {
      await click('home');
      await click('levels');
      assert.equal(await page.locator('.postcard:enabled').count(), 2);
      await press('2');
    } else if (index) await press('n');
    const spots = await page.evaluate(i => OddPair.scenes[i].differences, index);
    assert.equal(await read('#left'), String(spots.length));
    const layers = page.locator('.effects');
    for (const [i,d] of spots.entries()) {
      const box = await layers.nth(i % 2).boundingBox();
      await page.mouse.click(box.x + box.width*d.x/800, box.y + box.height*d.y/600);
      assert.equal(await read('#left'), String(spots.length-i-1), d.id);
      count++;
    }
    assert.ok(await page.isVisible('dialog.results'));
    assert.equal(await page.locator('.ledger > div').count(), spots.length);
    assert.equal((await prefs()).best[index].stars, 3);
  }
  assert.equal(count, 95);
  await page.waitForTimeout(1150);
  await snap('win');
  await page.reload();
  await click('levels');
  assert.equal(await page.locator('.postcard:enabled').count(), 10);
  await press('1');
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
  assert.deepEqual(errors, []);
  console.log(url, '10 wins, 95 changes, progress, keyboard, hints, timeout. Zero errors or external requests.');
  await page.close();
}
