/* Chiptune sound effects (WebAudio, no files) + Slovenian text-to-speech (if a voice is installed). */
(function () {
  const A = SQ.audio = { voice: null };
  let ctx = null;
  const ac = () => {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  };
  // [frequency, duration, wave, volume, delay, slideTo]
  function tone([f, d, type = 'square', v = 0.05, delay = 0, slide]) {
    const c = ac(), t = c.currentTime + delay;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d);
    o.connect(g).connect(c.destination);
    o.start(t); o.stop(t + d + 0.03);
  }
  const SND = {
    click: [[520, .03, 'square', .025]],
    tick: [[880, .025, 'square', .02]],
    correct: [[660, .07], [880, .07, 'square', .05, .07], [1320, .14, 'triangle', .05, .14]],
    wrong: [[220, .22, 'sawtooth', .05, 0, 110]],
    combo: [[523, .06], [659, .06, 'square', .05, .06], [784, .06, 'square', .05, .12], [1046, .22, 'triangle', .06, .18]],
    match: [[1175, .06, 'triangle', .05]],
    start: [[392, .08], [523, .08, 'square', .05, .08], [659, .14, 'square', .05, .16]],
    levelup: [[523, .1], [659, .1, 'square', .05, .1], [784, .1, 'square', .05, .2], [1046, .1, 'square', .05, .3],
              [784, .1, 'square', .05, .4], [1046, .1, 'square', .05, .5], [1318, .35, 'triangle', .06, .6]],
    achieve: [[880, .08, 'triangle'], [1108, .08, 'triangle', .05, .08], [1318, .2, 'triangle', .05, .16]]
  };
  A.play = name => {
    if (!SQ.store.state.settings.sound || !SND[name]) return;
    try { SND[name].forEach(tone); } catch (e) { /* audio not available */ }
  };

  /* ---------- Text to speech ---------- */
  A.init = () => {
    if (!('speechSynthesis' in window)) return;
    const pick = () => {
      const vs = speechSynthesis.getVoices();
      A.voice = vs.find(v => /^sl/i.test(v.lang) && /natural|online/i.test(v.name)) || vs.find(v => /^sl/i.test(v.lang)) || null;
    };
    pick();
    speechSynthesis.onvoiceschanged = pick;
  };
  A.canSpeak = () => !!A.voice && SQ.store.state.settings.tts;
  A.say = text => {
    if (!A.canSpeak() || !text) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(String(text).replace(/_+/g, ' '));
    u.voice = A.voice; u.lang = A.voice.lang; u.rate = SQ.store.state.settings.ttsRate || 0.9;
    speechSynthesis.speak(u);
  };
})();
