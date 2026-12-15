// Postcards display actual scenes, earned stars and saved high scores.
OddPair.totalStars = () => OddPair.scenes.reduce((sum, scene) =>
  sum + (OddPair.store.state.best[scene.index]?.stars || 0), 0);

OddPair.navigateShelf = function navigateShelf(event) {
  const card = event.target.closest('.postcard');
  if (!card) return;
  const grid = card.parentElement;
  const columns = getComputedStyle(grid).gridTemplateColumns.split(' ').length;
  const step = {ArrowRight:1, ArrowLeft:-1, ArrowDown:columns, ArrowUp:-columns}[event.key];
  const cards = grid.querySelectorAll(':enabled');
  if (event.key === 'Home') cards[0].focus();
  else if (event.key === 'End') cards[cards.length - 1].focus();
  else if (step) grid.children[+card.dataset.index + step]?.focus();
  else return;
  event.preventDefault();
};

OddPair.statRibbon = function statRibbon() {
  return '<div class="statRibbon">' + OddPair.scenes.length + ' scenes · ' +
    OddPair.countDifferences() + ' differences · Daily · ' +
    Object.keys(OddPair.modes).length + ' modes</div>';
};

OddPair.levelSelect = function levelSelect() {
  const {scenes, button, icon, store, sceneNumber, number, stars} = OddPair;

  function postcard(scene, i) {
    const best = store.state.best[i];
    const locked = !store.unlocked(i);
    const info = locked ? 'Finish ' + sceneNumber(i - 1) :
      best ? 'Best ' + number(best.score) : scene.differences.length + ' changes';
    const accessible = [scene.title, info, (best?.stars || 0) + ' stars'].join(', ');
    return `<button class="postcard" data-action="level" data-index="${i}"
      aria-label="${accessible}" ${locked ? 'disabled' : ''}>
      <div class="preview">
        ${scene.render(undefined, 'level' + i)}
        <b>${sceneNumber(i)}</b>${locked ? icon('lock') : ''}
      </div>
      <strong>${scene.title}</strong>
      <div class="caption"><span>${info}</span>${stars(best?.stars || 0)}</div>
    </button>`;
  }

  return `<div class="shelf">
    <div class="shelfTop">
      ${button('home', 'Back', icon('back') + ' Back')}
      <h2>Choose a scene</h2>
      <strong>${icon('star')} ${OddPair.totalStars()} / ${scenes.length * 3}</strong>
    </div>
    <div class="cards">${scenes.map(postcard).join('')}</div>
    <div class="shelfBottom">
      ${OddPair.statRibbon()}
      <button data-action="free" aria-pressed="${store.state.freePlay}">
        Play any scene <i class="switch"></i>
      </button>
    </div>
  </div>`;
};
