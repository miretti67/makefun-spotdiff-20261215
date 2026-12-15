OddPair.levelSelect = function levelSelect() {
  const {scenes, icon, button, stars, number, store} = OddPair;
  function postcard(scene,i) {
    const best = store.state.best[i];
    const locked = !store.unlocked(i);
    const info = locked ? `Finish ${scenes[i-1].title} to unlock` :
      best ? 'Best '+number(best.score) : scene.differences.length+' differences';
    return `<button class="postcard" data-action="level" data-index="${i}" ${locked?'disabled':''}
      aria-label="${scene.title}, ${info}">
      <div class="preview">
        ${scene.render(undefined, 'level'+i, '0 60 800 440')}
        <b>0${i+1}</b>${locked?icon('lock'):''}
      </div>
      <div class="caption"><strong>${scene.title}</strong>${stars(best?.stars||0)}</div>
      <div class="caption"><span>${info}</span>
      <div class="difficulty">${OddPair.art.repeat(6,k=>`<i class="${k<=i?'lit':''}"></i>`)}</div></div>
    </button>`;
  }
  return `<div class="shelf">
    <div class="shelfTop">
      ${button('home','Back',icon('back')+' Back')}<h2>Choose a scene</h2>
      <strong>${icon('star')} ${OddPair.totalStars()} / 18</strong>
    </div>
    <div class="cards">${scenes.map(postcard).join('')}</div>
  </div>`;
};

OddPair.totalStars = () => Object.values(OddPair.store.state.best).reduce((n,b)=>n+b.stars,0);
