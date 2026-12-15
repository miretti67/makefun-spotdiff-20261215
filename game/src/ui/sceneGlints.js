// Reflections on water, glass and polished metal. Both sets enter the document
// in the same render, so their CSS animations share the document timeline.
OddPair.reflections = [
  [[54,73],[653,117],[349,536]],      // Lanterns and wet paving
  [[122,92],[584,91],[372,381]],     // Greenhouse panes and the brass pot
  [[323,356],[598,381],[364,472]],   // Ripples
  [[50,54],[339,368],[687,534]],     // Window, china and pie glaze
  [[471,217],[706,271],[642,481]],   // Telescope, rocket and desk pull
  [[60,38],[332,285],[581,274]],     // Valve, visor and jar
  [[310,144],[211,383],[501,45]],    // Candlelight, embers and string lights
  [[265,27],[495,60],[713,409]],     // Water and chest trim
  [[268,221],[521,231],[657,411]],   // Brass engine fittings
  [[289,152],[672,78],[521,246]],    // Distant stars
  [[303,64],[583,86],[628,419]],     // Window and reading lamps
  [[135,142],[593,323],[582,488]]    // Mill hub, lantern and wheel
];

OddPair.sceneGlints = function sceneGlints(index) {
  return OddPair.reflections[index].map(([x,y],i) =>
    `<i class="glint" aria-hidden="true" style="left:${x/8}%;top:${y/6}%;animation-delay:${-i*2.1}s"></i>`
  ).join('');
};
