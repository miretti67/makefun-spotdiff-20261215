import assert from 'node:assert/strict';
import {mkdirSync,readFileSync,writeFileSync} from 'node:fs';
import {openBrowser, localGame} from './browser.mjs';

const names = JSON.parse(readFileSync('shots.json','utf8'));
const viewport = {width:1280,height:720};
mkdirSync('out/preview',{recursive:true});
mkdirSync('screenshots',{recursive:true});
const browser = await openBrowser();

try {
  const page = await browser.newPage({viewport});
  const errors = [];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
  page.setDefaultTimeout(4000);

  // Advance the browser clock between real clicks. All scores, unlocks and rings
  // come from normal play. No saved data is injected.
  const epoch = new Date('2026-12-15T12:00:00Z');
  await page.clock.install({time:epoch});
  await page.clock.pauseAt(new Date(+epoch + 1000));
  await page.goto(localGame);
  const advance = ms=>page.clock.fastForward(ms);
  const press = key=>page.keyboard.press(key);
  const click = action=>page.click('[data-action="'+action+'"]');
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Animation.enable');

  async function capture(i) {
    const name = names[i];
    await cdp.send('Animation.setPlaybackRate',{playbackRate:0});
    const png = await page.screenshot({path:'out/preview/'+name.replace('.jpg','.png')});
    assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1280,720]);
    for (let quality=94;quality>=60;quality-=2) {
      const jpeg = await page.screenshot({type:'jpeg',quality});
      if (jpeg.length>245000) continue;
      const size = jpeg.indexOf(Buffer.from([255,192]));
      assert.ok(size>0);
      assert.deepEqual([jpeg.readUInt16BE(size+7),jpeg.readUInt16BE(size+5)],[1280,720]);
      writeFileSync('screenshots/'+name,jpeg);
      console.log(name,'1280×720,',jpeg.length,'bytes, quality',quality);
      await cdp.send('Animation.setPlaybackRate',{playbackRate:1});
      return;
    }
    throw Error('Image too large: '+name);
  }

  await click('play');
  for (let index=0;index<6;index++) {
    if (index) await press('n');
    const spots = await page.evaluate(i=>OddPair.scenes[i].differences,index);
    const layers = page.locator('.effects');
    const boxes = [await layers.first().boundingBox(),await layers.last().boundingBox()];
    const found = new Set();
    async function find(id) {
      const spot = spots.find(d=>d.id===id);
      const box = boxes[found.size%2];
      await page.mouse.click(box.x+spot.x*box.width/800,box.y+spot.y*box.height/600);
      found.add(id);
      assert.equal(await page.textContent('#left'),String(spots.length-found.size),id);
      await advance(460);
    }

    if (index===0) {
      await advance(65200);
      for (const id of ['lantern','orange','comet','fish']) await find(id);
      await advance(750);
      await page.waitForTimeout(700);
      await capture(0);
    }
    if (index===4) {
      await click('menu');
      await capture(2);
      await press('5');
      await advance(106000);
      for (const id of ['saturn','globe','lens','rug']) await find(id);
      await advance(750);
      await press('h');
      await page.waitForTimeout(960);
      await capture(1);
    }
    for (const {id} of spots) if (!found.has(id)) await find(id);
    assert.ok(await page.isVisible('dialog.results'));
    if (index===5) {
      await advance(2400);
      await page.waitForTimeout(1150);
      await capture(3);
    }
  }
  assert.deepEqual(errors,[]);
  console.log('All 52 spots found through the UI, six wins, no browser errors.');
} finally {
  await browser.close();
}
