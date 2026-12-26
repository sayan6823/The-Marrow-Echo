window.MindReader = window.MindReader || {};

window.MindReader.Audio = (() => {
  let ctx = null;
  let enabled = true;
  let ambientStarted = false;
  let rainGain = null;
  let droneGain = null;
  let lastStepAt = 0;

  function ensureCtx() {
    if (!enabled) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function startAmbient() {
    const ac = ensureCtx();
    if (!ac || ambientStarted) return;
    ambientStarted = true;

    // Rain noise buffer
    const bufferSize = ac.sampleRate * 2;
    const noiseBuffer = ac.createBuffer(1, bufferSize, ac.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      output[i] = Math.random() * 2 - 1;
    }

    const rainSrc = ac.createBufferSource();
    rainSrc.buffer = noiseBuffer;
    rainSrc.loop = true;

    const filter = ac.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1100;
    filter.Q.value = 0.7;

    rainGain = ac.createGain();
    rainGain.gain.value = 0.032;

    rainSrc.connect(filter);
    filter.connect(rainGain);
    rainGain.connect(ac.destination);
    rainSrc.start();

    // Low London gaslight drone
    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = 55;
    droneGain = ac.createGain();
    droneGain.gain.value = 0.035;
    osc.connect(droneGain);
    droneGain.connect(ac.destination);
    osc.start();
  }

  function setEnabled(val) {
    enabled = val;
    if (!ctx) return;
    if (rainGain) rainGain.gain.value = enabled ? 0.032 : 0;
    if (droneGain) droneGain.gain.value = enabled ? 0.035 : 0;
  }

  function isEnabled() {
    return enabled;
  }

  function playFootstep() {
    if (!enabled) return;
    const now = performance.now();
    if (now - lastStepAt < 310) return;
    lastStepAt = now;
    const ac = ensureCtx();
    if (!ac) return;

    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(115 + Math.random() * 28, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(42, ac.currentTime + 0.06);
    gain.gain.setValueAtTime(0.035, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.07);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + 0.08);
  }

  function playClueFound() {
    const ac = ensureCtx();
    if (!ac) return;
    const notes = [440, 554.37, 659.25];
    notes.forEach((freq, idx) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      const t = ac.currentTime + idx * 0.075;
      osc.frequency.setValueAtTime(freq, t);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.055, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.36);
    });
  }

  function playMindDive() {
    const ac = ensureCtx();
    if (!ac) return;
    const freqs = [146.83, 219.5, 311.13, 466.16];
    freqs.forEach((f, idx) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = idx % 2 === 0 ? 'sawtooth' : 'sine';
      const t = ac.currentTime + idx * 0.05;
      osc.frequency.setValueAtTime(f, t);
      osc.frequency.linearRampToValueAtTime(f * 0.87, t + 0.9);
      gain.gain.setValueAtTime(0.001, t);
      gain.gain.linearRampToValueAtTime(0.04, t + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 1.0);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 1.02);
    });
  }

  function playHeartbeat() {
    const ac = ensureCtx();
    if (!ac) return;
    [0, 0.22].forEach((offset, idx) => {
      const osc = ac.createOscillator();
      const gain = ac.createGain();
      osc.type = 'sine';
      const t = ac.currentTime + offset;
      osc.frequency.setValueAtTime(idx === 0 ? 64 : 52, t);
      osc.frequency.exponentialRampToValueAtTime(28, t + 0.14);
      gain.gain.setValueAtTime(0.08, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
      osc.connect(gain);
      gain.connect(ac.destination);
      osc.start(t);
      osc.stop(t + 0.18);
    });
  }

  function playUiClick() {
    const ac = ensureCtx();
    if (!ac) return;
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(260, ac.currentTime + 0.04);
    gain.gain.setValueAtTime(0.03, ac.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(ac.destination);
    osc.start();
    osc.stop(ac.currentTime + 0.06);
  }

  return {
    startAmbient,
    setEnabled,
    isEnabled,
    playFootstep,
    playClueFound,
    playMindDive,
    playHeartbeat,
    playUiClick
  };
})();
