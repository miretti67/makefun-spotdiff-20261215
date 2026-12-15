// Reuse each live illustration in a circular 2× view. Effects stay out of the lens.
OddPair.pairedLoupe = function pairedLoupe() {
  const panels = [...document.querySelectorAll('.panel')];
  const button = document.querySelector('[data-action=loupe]');
  const lenses = panels.map((panel, i) => {
    const source = i ? 'changed' : 'original';
    const art = '<svg><use href="#' + source + '" width="800" height="600"/></svg>';
    return OddPair.pin(panel.querySelector('.effects'), 'magnifier', {x:400, y:300}, 111, art);
  });
  let held = false;
  let pinned = false;

  function move({x, y}) {
    const cx = Math.min(747, Math.max(53, x));
    const cy = Math.min(547, Math.max(53, y));
    const box = [x - 55.5, y - 55.5, 111, 111].join(' ');
    for (const lens of lenses) {
      lens.style.left = cx / 8 + '%';
      lens.style.top = cy / 6 + '%';
      lens.firstChild.setAttribute('viewBox', box);
    }
  }

  function update() {
    for (const lens of lenses) lens.hidden = !(pinned || held);
    button.setAttribute('aria-pressed', pinned || held);
  }

  for (const panel of panels) {
    panel.onpointermove = event => {
      const box = panel.querySelector('.effects').getBoundingClientRect();
      move(OddPair.scenePoint(box, event.clientX, event.clientY));
    };
  }
  move({x:400, y:300});
  update();
  return {
    move,
    toggle() {
      pinned = !pinned;
      update();
    },
    hold(active) {
      held = active;
      update();
    },
    reset() {
      held = pinned = false;
      update();
    }
  };
};
