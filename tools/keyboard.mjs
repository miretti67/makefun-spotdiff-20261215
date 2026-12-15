// Exercise native focus, activation and the moving inspection point without a mouse.
import assert from 'node:assert/strict';
import {openBrowser, localGame} from './browser.mjs';

const browser = await openBrowser();
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  await page.clock.install();
  await page.goto(localGame);
  async function keys(sequence, selector) {
    if (sequence) for (const k of sequence.split(' ')) await page.keyboard.press(k);
    if (selector) assert.equal(await page.locator(':focus').evaluate(e =>
      e.dataset.action || e.tagName), selector, sequence);
  }
  await keys('', 'play');
  await keys('Enter', 'begin');
  await keys('Tab', 'mode');
  await keys('Shift+Tab Escape', 'play');
  await keys('Space Escape Tab Enter Escape', 'daily');
  await keys('Tab Space Enter', 'help');
  await keys('Shift+Tab Shift+Tab Shift+Tab Enter', 'level');
  await keys('Tab Enter', 'free');
  await keys('Shift+Tab Enter', 'begin');
  assert.equal(await page.textContent('dialog h2'), await page.textContent('.postcard:last-child strong'));
  await keys('Escape', 'level');
  await keys('Escape Shift+Tab Enter Home ArrowDown ArrowUp Enter Enter', 'SECTION');
  await keys('Escape', 'resume');
  await keys('Tab Tab Enter Tab Enter Tab ArrowLeft', 'INPUT');
  await keys('Escape Tab', 'SECTION');
  assert.equal(await page.locator('.panel:last-child .cursor').count(), 1);
  let x = 400, y = 300;
  const spots = await page.evaluate(() => OddPair.scenes[0].differences);
  for (const [i, spot] of spots.entries()) {
    while (Math.abs(spot.x-x) > 8) {
      const dx = spot.x-x;
      await keys(dx > 0 ? 'ArrowRight' : 'ArrowLeft');
      x += Math.sign(dx)*16;
    }
    while (Math.abs(spot.y-y) > 8) {
      const dy = spot.y-y;
      await keys(dy > 0 ? 'ArrowDown' : 'ArrowUp');
      y += Math.sign(dy)*16;
    }
    await keys(i % 2 ? 'Enter' : 'Space');
    assert.equal(await page.textContent('#left'), String(spots.length-i-1));
  }
  await keys('', 'next');
  await keys('Shift+Tab Space', 'SECTION');
  await page.clock.fastForward(160000);
  await page.waitForSelector('.timeout');
  await keys('', 'retry');
  await keys('Escape', 'level');
  await keys('Tab Enter Tab Tab Tab Space', 'mode');
  assert.equal(await page.getAttribute(':focus','aria-pressed'), 'true');
  await keys('Escape Escape', 'play');
  assert.deepEqual(errors, []);
  console.log('Keyboard only: title, Daily, help, shelf, modes, pause, hunt, victory, retry and timeout passed.');
} finally {
  await browser.close();
}
