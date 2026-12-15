(() => {
  let loop;
  OddPair.playMusic = function musicBox(scene) {
    clearInterval(loop);
    if (!scene) return;
    const root = [196, 220, 175, 247, 165, 147, 185, 262, 208, 233, 156, 294][scene.index];
    const third = scene.index % 2 ? 4 : 3;
    const melody = [0,7,12,third+12,9,7,third,7,12,19,16,14,12,9,7,third];
    let beat = 0;
    loop = setInterval(() => {
      if (!OddPair.store.state.music) return;
      if (beat % 4 === 0) OddPair.audio.note(root/2, 0, 3.2, .05);
      OddPair.audio.note(root * 2 ** (melody[beat]/12), 0, 1.8, .036);
      beat = (beat + 1) % melody.length;
    }, 760 - scene.index*24);
  };
})();
