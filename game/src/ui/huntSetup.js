// Show exact starting time and penalties before the player commits to a hunt.
OddPair.huntSetup = function huntSetup(scene) {
  const {store, modes, button, icon} = OddPair;
  const daily = scene.day !== undefined;
  const heading = daily ? 'Daily Challenge' : 'Scene ' + OddPair.sceneNumber(scene.index);
  const subtitle = daily ? 'Today’s selection · Resets at midnight UTC' : 'Choose your pace';
  const notes = {
    Chill: 'No miss penalty',
    Classic: 'Miss −6s · −150 pts',
    Expert: 'Miss −10s · −300 pts',
    Zen: 'Miss −150 pts · 2 stars max'
  };

  function choice([name, settings]) {
    const time = OddPair.timeBank(scene, name);
    const allowance = settings.hints === 1 ? '1 hint' : settings.hints + ' hints';
    return `<button data-action="mode" data-mode="${name}" aria-pressed="${name === store.state.mode}">
      <strong>${name}</strong>
      <span>${time ? time + ' sec' : 'No timer'} · ${allowance}</span>
      <span>${notes[name]}</span>
    </button>`;
  }

  return `<small>${heading} · ${scene.differences.length} differences</small>
    <h2>${scene.title}</h2>
    <div>${subtitle}</div>
    <div class="choices">${Object.entries(modes).map(choice).join('')}</div>
    <div class="actions">
      ${button('close','Back', icon('back') + ' Back')}
      ${button('begin','Start hunt', icon('play') + ' Start hunt','primary')}
    </div>`;
};
