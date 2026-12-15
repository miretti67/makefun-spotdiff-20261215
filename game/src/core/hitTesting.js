OddPair.scenePoint = function scenePoint(box, clientX, clientY) {
  return {
    x: (clientX - box.left) * 800 / box.width,
    y: (clientY - box.top) * 600 / box.height
  };
};

OddPair.hitTest = function nearestSpot(scene, point) {
  let best, distance = Infinity;
  for (const d of scene.differences) {
    const delta = Math.hypot(d.x - point.x, d.y - point.y);
    const [l,t,r,b] = d.bounds;
    // A long awning extends beyond its circle. Accept the fabric at either end.
    const onObject = point.x >= l && point.x <= r && point.y >= t && point.y <= b;
    if ((delta <= d.r + OddPair.rules.grace || onObject) && delta < distance) {
      best = d;
      distance = delta;
    }
  }
  return best;
};
