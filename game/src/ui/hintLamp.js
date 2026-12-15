OddPair.clearLamp = function clearLamp(id) {
  document.querySelectorAll('.lamp').forEach(el=>{
    if (!id || el.dataset.id === id) el.remove();
  });
};

OddPair.hintLamp = function hintLamp(target) {
  OddPair.clearLamp();
  const position = {
    x: target.x + (target.x > 400 ? -31 : 31),
    y: target.y + (target.y > 300 ? -18 : 18)
  };
  for (const layer of document.querySelectorAll('.effects')) {
    const lamp = OddPair.pin(layer,'lamp',position,96,'<b>✦</b><i>✧</i>',3000);
    lamp.dataset.id = target.id;
    lamp.style.setProperty('--start', (400-position.x)/1.92+'%');
  }
  OddPair.sfx.hint();
};
