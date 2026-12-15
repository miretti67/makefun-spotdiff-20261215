(() => {
  let ctx, master, noise;
  const prefs = OddPair.store.state;

  function activate() {
    if (!window.AudioContext) return;
    if (!ctx) {
      ctx = new AudioContext();
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      noise = ctx.createBuffer(1, ctx.sampleRate / 3, ctx.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = Math.random()*2 - 1;
    }
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});
    master.gain.setTargetAtTime(prefs.muted ? 0 : prefs.volume, ctx.currentTime, .012);
  }

  function note(hz, delay, duration, level, type = 'sine', end = hz) {
    if (!ctx || prefs.muted) return;
    const start = ctx.currentTime + delay;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(.0001, start);
    gain.gain.exponentialRampToValueAtTime(level, start + .012);
    gain.gain.exponentialRampToValueAtTime(.0001, start + duration);
    gain.connect(master);
    const hiss = type === 'noise';
    const src = hiss ? ctx.createBufferSource() : ctx.createOscillator();
    if (hiss) {
      src.buffer = noise;
      const filter = ctx.createBiquadFilter();
      filter.frequency.value = hz;
      src.connect(filter).connect(gain);
    } else {
      src.type = type;
      src.frequency.setValueAtTime(hz, start);
      src.frequency.exponentialRampToValueAtTime(end, start + duration);
      src.connect(gain);
    }
    src.start(start);
    src.stop(start + duration);
  }
  OddPair.audio = {activate, note};
  for (const event of ['keydown', 'pointerdown']) addEventListener(event, activate, true);
})();
