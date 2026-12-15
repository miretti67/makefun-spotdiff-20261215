// Every panel and thumbnail gets its own paint IDs, even on the shelf.
OddPair.register = function register(title, accent, changes, scene) {
  const index = OddPair.scenes.length;
  const differences = changes.map(([id, tier, type, name]) => ({ id, tier, type, name }));
  const after = new Set(differences.map(d => d.id));

  function render(variant = new Set(), prefix = 'art', box = '0 0 800 600') {
    function drawSpot(id, draw) {
      return OddPair.art.group(draw(variant.has(id)), 'data-spot="' + id + '"');
    }
    const layers = scene(variant, drawSpot, OddPair.palettes[index]);
    const svg = (OddPair.paint(index) + layers)
      .replaceAll('id="', 'id="' + prefix)
      .replaceAll('url(#', 'url(#' + prefix);
    return '<svg viewBox="' + box + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      svg + '</svg>';
  }

  OddPair.scenes.push({ title, accent, index, differences, render, after });
};

OddPair.sceneNumber = index => String(index + 1).padStart(2, '0');
OddPair.countDifferences = () => OddPair.scenes.reduce((sum, scene) => sum + scene.differences.length, 0);
