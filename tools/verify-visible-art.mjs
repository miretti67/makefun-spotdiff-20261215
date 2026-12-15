// Compare each final panel against a render with just one change removed.
// A difference hidden by a later SVG layer must fail even if its markup is unique.
import assert from 'node:assert/strict';
import {openBrowser, localGame} from './browser.mjs';

const browser = await openBrowser();
try {
  const page = await browser.newPage();
  await page.goto(localGame);
  const measurements = await page.evaluate(async () => {
    const canvas = document.createElement('canvas');
    canvas.width = 800;
    canvas.height = 600;
    const context = canvas.getContext('2d', {willReadFrequently:true});

    async function pixels(svg) {
      const frame = document.createElement('template');
      frame.innerHTML = svg;
      const drawing = frame.content.firstElementChild;
      drawing.setAttribute('width', '800');
      drawing.setAttribute('height', '600');
      const image = new Image();
      const markup = new XMLSerializer().serializeToString(drawing);
      image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(markup);
      await image.decode();
      context.clearRect(0, 0, 800, 600);
      context.drawImage(image, 0, 0);
      return context.getImageData(0, 0, 800, 600).data;
    }

    const results = [];
    for (const scene of OddPair.scenes) {
      const complete = await pixels(scene.render(scene.after));
      // Include changes beyond the hit boxes, such as beams or shadows.
      const before = await pixels(scene.render());
      for (const [cx,cy] of OddPair.reflections[scene.index]) {
        for (let y = cy-13; y <= cy+13; y++) {
          for (let x = cx-13; x <= cx+13; x++) {
            const i = (y*800+x)*4;
            for (let channel = i; channel < i+3; channel++) {
              if (Math.abs(complete[channel]-before[channel]) > 2) {
                throw Error(scene.title + ' glint overlaps changed pixels at ' + x + ',' + y);
              }
            }
          }
        }
      }
      for (const spot of scene.differences) {
        const omitted = new Set(scene.after);
        omitted.delete(spot.id);
        const without = await pixels(scene.render(omitted));
        const [x1, y1, x2, y2] = spot.bounds;
        let count = 0;
        for (let y = y1; y < y2; y++) {
          for (let x = x1; x < x2; x++) {
            const i = (y * 800 + x) * 4;
            const contrast = Math.max(
              Math.abs(complete[i] - without[i]),
              Math.abs(complete[i + 1] - without[i + 1]),
              Math.abs(complete[i + 2] - without[i + 2])
            );
            if (contrast >= 40 && OddPair.hitTest(scene, {x, y}) === spot) count++;
          }
        }
        results.push({title:scene.title, id:spot.id, count});
      }
    }
    return results;
  });

  assert.equal(measurements.length, 119);
  measurements.sort((a,b) => a.count - b.count);
  console.table(measurements.slice(0, 8));
  for (const {title, id, count} of measurements) {
    assert.ok(count >= 80, title + ' / ' + id + ' has only ' + count + ' distinct clickable pixels');
  }
  console.log('119 independently visible changes within their own clickable regions, clear of glints.');
} finally {
  await browser.close();
}
