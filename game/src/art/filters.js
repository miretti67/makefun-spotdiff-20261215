OddPair.paint = function paint(index) {
  const [dark, mid, light, gold, red, teal, brown, paper] = OddPair.palettes[index];

  function wash(id, colors, horizontal = false) {
    return '<linearGradient id="' + id + '" ' + (horizontal ? '' : 'x2="0" y2="1"') + '>' +
      colors.map((color, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="${color}"/>`).join('') + '</linearGradient>';
  }
  return '<defs><filter id="shadow" x="-40%" y="-40%" width="180%" height="200%" color-interpolation-filters="sRGB"><feDropShadow dx="2" dy="6" stdDeviation="3" flood-color="#210c31" flood-opacity=".43"/></filter>' +
    wash('sky', [dark, mid, light]) +
    wash('light', [paper, light, gold]) +
    wash('clay', ['#a13c39', '#f79053', '#d65336'], true) +
    wash('gold', ['#a64b29', gold, paper, gold, '#bd6128'], true) +
    wash('red', [light, red, '#a02949']) +
    wash('teal', [teal, '#165571']) +
    wash('wall', [mid, brown]) +
    wash('deep', [dark, brown]) +
    wash('wood', ['#d9824b', '#853042']) +
    '<radialGradient id="glow"><stop stop-color="#fff6a3"/><stop offset=".4" stop-color="#ffbe4a" stop-opacity=".55"/><stop offset="1" stop-color="#ff9462" stop-opacity="0"/></radialGradient></defs>';
};
