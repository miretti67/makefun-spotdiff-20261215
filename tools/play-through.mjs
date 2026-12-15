import assert from 'node:assert/strict';
import {mkdirSync} from 'node:fs';
import {openBrowser, localGame} from './browser.mjs';

mkdirSync('out',{recursive:true});
const browser = await openBrowser();
try {
  const page = await browser.newPage();
  const errors = [];
  page.setDefaultTimeout(3000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('console',m=>{if(m.type()==='error') errors.push(m.text());});
  page.on('requestfailed',r=>errors.push(r.url()));
  page.on('request',r=>{if(/^https?:/.test(r.url()) && new URL(r.url()).hostname!=='localhost') errors.push(r.url());});
  const press = key=>page.keyboard.press(key);
  const snap = name=>page.screenshot({path:'out/'+name+'.png'});
  const click = action=>page.click('[data-action="'+action+'"]');
  await page.goto(localGame);
  await snap('home');
  await click('play');
  for (const index of [0,1]) {
    if (index) await press('n');
    const spots = await page.evaluate(i=>OddPair.scenes[i].differences,index);
    const layers = page.locator('.effects');
    for (const [i,d] of spots.entries()) {
      const box = await layers.nth(i%2).boundingBox();
      await page.mouse.click(box.x + box.width*d.x/800, box.y + box.height*d.y/600);
      assert.equal(await page.textContent('#left'), String(spots.length-i-1),d.id);
      if (i===2) {
        await page.waitForTimeout(1050);
        await snap('hunt'+index);
      }
    }
    assert.ok(await page.isVisible('dialog.results'));
    assert.equal(await page.evaluate(i=>JSON.parse(localStorage['oddpair.v1']).best[i].stars,index),3);
  }
  await page.waitForTimeout(1200);
  await snap('win');
  await page.reload();
  await click('levels');
  await snap('shelf');
  assert.equal(await page.locator('.postcard:enabled').count(),3);
  if (process.argv[2]) {
    await page.goto(process.argv[2]);
    await click('play');
  }
  assert.deepEqual(errors,[]);
  console.log('File play-through passed, 15 finds on alternating panels, stars and progress saved. No browser errors.');
} finally { await browser.close(); }
