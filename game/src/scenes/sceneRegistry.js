OddPair.register = function register(title, accent, changes, scene) {
  const index = OddPair.scenes.length;
  const differences = changes.map(([id, tier, type, name]) => ({ id, tier, type, name }));

  function render(variant = new Set(), prefix = 'art', box = '0 0 800 600') {
    const spot = (id, draw) => OddPair.art.group(draw(variant.has(id)), 'data-spot="' + id + '"');
    const shapes = scene(variant, spot, OddPair.palettes[index]);
    const content = (OddPair.paint(index) + shapes).replaceAll('id="', 'id="' + prefix).replaceAll('url(#', 'url(#' + prefix);
    return `<svg viewBox="${box}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${content}</svg>`;
  }
  OddPair.scenes.push({ title, accent, index, differences, render, after: new Set(differences.map(d => d.id)) });
};
