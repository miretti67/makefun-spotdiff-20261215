(() => {
  OddPair.pin = function pin(layer, className, {x,y}, r, content='', ms=0) {
    const element = document.createElement('div');
    element.className = className;
    Object.assign(element.style, {left:x/8+'%',top:y/6+'%',width:r/4+'%'});
    element.innerHTML = content;
    layer.append(element);
    if (ms) setTimeout(() => element.remove(), ms);
    return element;
  };

  OddPair.mark = function mark(spot, order, missed=false) {
    const radius = Math.max(39, spot.r);
    const decoration = missed ? '?' : order;
    const badge = spot.y < radius + 24 ? ' below' : '';
    const ring = `<svg viewBox="0 0 100 100" aria-hidden="true">
      <circle class="rim" cx="50" cy="50" r="46" pathLength="1"/>
      <circle cx="50" cy="50" r="46" pathLength="1"/></svg>
      <b class="badge${badge}">${decoration}</b>`;
    for (const layer of document.querySelectorAll('.effects')) {
      const mark = OddPair.pin(layer, 'marker'+(missed?' missed':''), spot, radius, ring);
      if (missed || OddPair.store.state.reduced) continue;
      const burst = OddPair.pin(mark, 'burst', {x:400,y:300}, 400,
        OddPair.art.repeat(8,i=>`<i style="--a:${45*i}deg"></i>`), 780);
      burst.setAttribute('aria-hidden','true');
    }
  };

  OddPair.feedback = function feedback(layer, point, result, zen) {
    const {spot,points} = result;
    if (!spot) {
      OddPair.pin(layer,'miss',point,36,'',460);
      if (!OddPair.store.state.reduced) {
        layer.closest('.pair').animate([0,-5,4,-3,0].map(x=>({transform:`translateX(${x}px)`})),200);
      }
    }
    const above = (spot || point).y > 130;
    const position = {
      x:Math.max(75, Math.min(725, (spot || point).x)),
      y:(spot || point).y + (above ? -66 : 100)
    };
    const message = spot ? '+'+points+(zen?'':' · +4s') : '−150'+(zen?'':' · −6s');
    OddPair.pin(layer,'float '+(spot?'':'bad'),position,76,message,1000);
  };
})();
