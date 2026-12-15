OddPair.keyboardCursor = function keyboardCursor(inspect, loupe) {
  const panels = [...document.querySelectorAll('.panel')];
  let index = 0;
  const point = {x:400,y:300};
  const hide = () => document.querySelector('.cursor')?.remove();
  function draw() {
    hide();
    loupe.move(point);
    OddPair.pin(panels[index].querySelector('.effects'), 'cursor', point, 19);
  }
  panels.forEach((panel,i) => {
    panel.onfocus = () => {
      index = i;
      if (panel.matches(':focus-visible')) draw();
    };
    panel.onblur = hide;
    panel.addEventListener('pointermove', hide);
    panel.onclick = event => {
      hide();
      const layer = panel.querySelector('.effects');
      Object.assign(point, OddPair.scenePoint(layer.getBoundingClientRect(),event.clientX,event.clientY));
      inspect(point, layer);
    };
  });
  return event => {
    const dir = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[event.key];
    if (dir) {
      panels[index].focus();
      const step = event.shiftKey ? 60 : 16;
      point.x = Math.max(0,Math.min(800,point.x + dir[0]*step));
      point.y = Math.max(0,Math.min(600,point.y + dir[1]*step));
      draw();
    } else if ([' ', 'Enter'].includes(event.key) && !event.target.closest('button')) {
      if (!event.repeat) {
        panels[index].focus();
        draw();
        inspect(point,panels[index].querySelector('.effects'));
      }
    } else return;
    event.preventDefault();
  };
};
