// A real play-through with a controlled clock. Keep the lossless 2× captures for review.
import assert from 'node:assert/strict';
import {mkdirSync, readFileSync, readdirSync, writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {openBrowser, localGame} from './browser.mjs';

const names = JSON.parse(readFileSync('shots.json', 'utf8'));
const viewport = {width:1280, height:720};
mkdirSync('out/preview', {recursive:true});
mkdirSync('screenshots', {recursive:true});

function encodePostcard(name, source) {
  const filter = 'scale=1280:720:flags=lanczos,format=yuvj444p';
  for (let q = 2; q <= 16; q++) {
    const jpeg = execFileSync('ffmpeg', [
      '-v','error','-i',source,'-vf',filter,'-frames:v','1','-c:v','mjpeg',
      '-q:v',String(q),'-f','image2pipe','pipe:1'
    ]);
    if (jpeg.length > 235000) continue;
    const size = jpeg.indexOf(Buffer.from([255,192]));
    assert.ok(size > 0);
    const width = jpeg.readUInt16BE(size + 7);
    const height = jpeg.readUInt16BE(size + 5);
    assert.deepEqual([width, height], [1280, 720]);
    writeFileSync('screenshots/' + name, jpeg);
    console.log(name, width, height, jpeg.length, 'bytes, q', q);
    return;
  }
  throw Error('Image too large for submission ' + name);
}

const browser = await openBrowser();
try {
  const page = await browser.newPage({viewport, deviceScaleFactor:2});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('requestfailed', r => errors.push(r.url()));
  page.on('request', r => { if (!/^(file|data):/.test(r.url())) errors.push(r.url()); });
  page.setDefaultTimeout(7000);
  const epoch = new Date('2026-12-15T12:00:00Z');
  await page.clock.install({time:epoch});
  await page.clock.pauseAt(new Date(+epoch + 1000));
  await page.goto(localGame);
  const advance = ms => page.clock.fastForward(ms);
  const press = key => page.keyboard.press(key);
  const click = action => page.click('[data-action="' + action + '"]');
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Animation.enable');

  async function capture(slot) {
    const name = names[slot];
    const path = 'out/preview/' + name.replace('.jpg','.png');
    await cdp.send('Animation.setPlaybackRate', {playbackRate:0});
    const png = await page.screenshot({path});
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [2560, 1440]);
    await cdp.send('Animation.setPlaybackRate', {playbackRate:1});
    encodePostcard(name, path);
  }

  await click('play');
  await click('begin');
  let solved = 0;
  for (let index = 0; index < 12; index++) {
    if (index) await press('n');
    if (index === 10 || index === 11) {
      await click('menu');
      await page.locator('.postcard').nth(index).click();
      await page.click(index === 10 ? '[data-mode="Expert"]' : '[data-mode="Classic"]');
      await click('begin');
    }
    const spots = await page.evaluate(i => OddPair.scenes[i].differences, index);
    const layers = page.locator('.effects');
    const boxes = [await layers.first().boundingBox(), await layers.last().boundingBox()];
    const found = new Set();

    async function find(id) {
      const spot = spots.find(d => d.id === id);
      const box = boxes[found.size % 2];
      await page.mouse.click(box.x + spot.x*box.width/800, box.y + spot.y*box.height/600);
      found.add(id);
      assert.equal(await page.textContent('#left'), String(spots.length - found.size), id);
      await advance(460);
    }

    async function midHunt(ms, ids, slot, magnify) {
      await advance(ms);
      for (const id of ids) await find(id);
      await advance(800);
      await page.mouse.move(8,8);
      if (magnify) {
        const spot = spots.find(d => d.id === magnify);
        const box = boxes[0];
        await page.mouse.move(box.x + spot.x*box.width/800, box.y + spot.y*box.height/600);
        await page.keyboard.down('l');
        await press('h');
        assert.equal(await page.locator('.magnifier:visible').count(), 2);
        assert.equal(await page.locator('.lamp').count(), 2);
        assert.equal(await page.getAttribute('#game', 'data-time'), 'low');
      } else {
        const fraction = await page.locator('#fuse').evaluate(el => parseFloat(el.style.width));
        assert.ok(fraction >= 45 && fraction <= 55);
        assert.equal(await page.textContent('#left'), String(ids.length));
      }
      assert.equal(await page.textContent('#combo'), '×5');
      assert.equal(await page.locator('.marker').count(), 2 * ids.length);
      await page.waitForTimeout(1050);
      await capture(slot);
      if (magnify) await page.keyboard.up('l');
    }

    if (index === 7) await midHunt(69000, ['stripe','shell','pearl','keyhole','tentacle'], 0);
    if (index === 10) {
      await midHunt(57000, ['shade','rung','ribbon','finial','cup'], 1, 'tail');
      // Replay the library without a hint to earn the third star.
      await press('r');
      found.clear();
    }

    for (const {id} of spots) {
      if (found.has(id)) continue;
      await advance(2400 + ((index * 7 + found.size * 3) % 11) * 520);
      await find(id);
    }
    assert.ok(await page.isVisible('dialog.results'));
    assert.equal(await page.locator('.victory .lit').count(), 3);
    assert.equal(await page.locator('.ledger span').count(), spots.length);
    assert.ok(await page.locator('dialog.results').evaluate(el =>
      el.scrollHeight <= el.clientHeight && el.scrollWidth <= el.clientWidth));
    solved += found.size;
    if (index === 11) {
      assert.equal(await page.evaluate(() => OddPair.totalStars()), 36);
      assert.equal(await page.textContent('.victory h2'), 'Cabinet complete');
      await page.mouse.move(6,6);
      await advance(2400);
      await page.waitForTimeout(1300);
      await capture(3);
    }
  }
  assert.equal(solved, 119);
  await click('levels');
  await page.mouse.move(6,6);
  await page.waitForTimeout(350);
  assert.equal(await page.locator('.postcard:enabled').count(), 12);
  assert.equal(await page.locator('.postcard .lit').count(), 36);
  assert.equal(await page.textContent('.statRibbon'), '12 scenes · 119 differences · Daily · 4 modes');
  await capture(2);
  assert.deepEqual(errors, []);
  assert.deepEqual(readdirSync('screenshots').sort(), names);
  console.log('All 119 changes found through the UI, twelve wins, 36 stars, no browser errors.');
} finally {
  await browser.close();
}
