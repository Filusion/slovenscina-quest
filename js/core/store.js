/* Save game (localStorage), XP/levels, streaks and spaced repetition (SRS). */
(function () {
  const U = SQ.util;
  const KEY = 'slovenscina_quest_save_v1';
  const DAY = 864e5;
  // Days until an item is "due" again for each box (0 = learning ... 7 = long term)
  const INTERVALS = [0, 1, 2, 4, 8, 16, 32, 64];
  const MAXBOX = INTERVALS.length - 1;
  const MASTER_BOX = 5; // from this box on, an item counts as "mastered"

  const TITLES = [
    [1, 'Turist', 'Tourist'], [3, 'Popotnik', 'Traveller'], [5, 'Novi sosed', 'New neighbour'],
    [8, 'Kavarniški klepetalec', 'Café chatterbox'], [12, 'Domačin', 'Local'],
    [16, 'Mojster sklonov', 'Case master'], [20, 'Triglavski osvajalec', 'Triglav conqueror'],
    [25, 'Ljubljanski zmaj', 'Ljubljana dragon'], [32, 'Živa legenda', 'Living legend'],
    [45, 'Prešernov naslednik', "Prešeren's heir"]
  ];

  function defaults() {
    return {
      v: 1, xp: 0, created: Date.now(),
      streak: { count: 0, best: 0, last: null },
      days: {},        // 'YYYY-MM-DD' -> { xp, ans, ok, ms }
      items: {},       // item key -> { b: box, due, s: seen, r: right, w: wrong, t: last time }
      dailyDone: {},   // 'YYYY-MM-DD' -> true when the daily bonus was collected
      stats: { ans: 0, ok: 0, runs: 0, bestCombo: 0, perfect: 0, modes: {} },
      ach: {},
      tipIdx: 0,
      settings: {
        levels: ['A1', 'A2'], sound: true, tts: true, autoSpeak: false, ttsRate: 0.9,
        dual: true, runLength: 12, dailyGoal: 150, caseHints: true,
        tenses: ['pres', 'past', 'fut'], cases: ['gen', 'dat', 'acc', 'loc', 'ins'], nums: ['sg']
      }
    };
  }
  function merge(base, src) {
    for (const k in src) {
      const v = src[k];
      if (v && typeof v === 'object' && !Array.isArray(v) && base[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) merge(base[k], v);
      else base[k] = v;
    }
    return base;
  }

  const S = SQ.store = { state: null, MASTER_BOX };

  S.load = () => {
    try { const raw = localStorage.getItem(KEY); S.state = merge(defaults(), raw ? JSON.parse(raw) : {}); }
    catch (e) { console.warn('Save could not be read, starting fresh', e); S.state = defaults(); }
    if (!S.state.settings.levels.length) S.state.settings.levels = ['A1'];
  };
  S.save = () => { try { localStorage.setItem(KEY, JSON.stringify(S.state)); } catch (e) { console.warn('Save failed', e); } };

  /* ---------- Spaced repetition ---------- */
  S.box = k => (S.state.items[k] || {}).b || 0;
  S.seen = k => !!S.state.items[k];
  S.mastery = k => { const it = S.state.items[k]; return it ? Math.min(it.b, MASTER_BOX) / MASTER_BOX : 0; };
  S.grade = (k, ok) => {
    const now = Date.now();
    let it = S.state.items[k];
    const before = it ? it.b : 0;
    if (!it) it = S.state.items[k] = { b: 0, due: now, s: 0, r: 0, w: 0 };
    it.s++; it.t = now;
    if (ok) { it.r++; it.b = Math.min(MAXBOX, it.b + 1); }
    else { it.w++; it.b = Math.max(0, it.b - 2); }
    // small slack so "tomorrow" means tomorrow even if you play a bit earlier
    it.due = now + INTERVALS[it.b] * DAY - (it.b ? 3 * 3600e3 : 0);
    return { before, after: it.b, mastered: before < MASTER_BOX && it.b >= MASTER_BOX };
  };

  /* Pick n item keys for a round: overdue items first, then some new ones,
     then the weakest known items. There's always something to play. */
  S.pick = (keys, n, newRatio = 0.4) => {
    const now = Date.now(), due = [], fresh = [], rest = [];
    for (const k of keys) {
      const it = S.state.items[k];
      if (!it) fresh.push(k); else if (it.due <= now) due.push(k); else rest.push(k);
    }
    const I = S.state.items;
    due.sort((a, b) => (I[a].b - I[b].b) || (I[a].due - I[b].due));
    const maxNew = Math.max(2, Math.round(n * newRatio));
    const out = [];
    const takeDue = Math.min(due.length, n - Math.min(fresh.length, maxNew));
    out.push(...due.slice(0, takeDue));
    // new items: roughly in data order (basics first), lightly shuffled
    const freshWindow = U.shuffle(fresh.slice(0, maxNew * 3));
    out.push(...freshWindow.slice(0, Math.min(maxNew, n - out.length)));
    if (out.length < n) out.push(...due.slice(takeDue, takeDue + n - out.length));
    if (out.length < n) {
      const weak = rest.map(k => [k, I[k].b + Math.random() * 2]).sort((a, b) => a[1] - b[1]).map(x => x[0]);
      out.push(...weak.slice(0, n - out.length));
    }
    if (out.length < n) out.push(...fresh.filter(k => !out.includes(k)).slice(0, n - out.length));
    return U.shuffle(out.slice(0, n));
  };

  /* ---------- XP, levels, days, streak ---------- */
  S.day = (d = U.today()) => S.state.days[d] || (S.state.days[d] = { xp: 0, ans: 0, ok: 0, ms: 0 });
  S.addXP = n => { S.state.xp += n; S.day().xp += n; };
  S.levelInfo = () => {
    let xp = S.state.xp, lvl = 1, need = 100;
    while (xp >= need) { xp -= need; lvl++; need = 100 + (lvl - 1) * 40; }
    return { lvl, into: xp, need };
  };
  S.title = lvl => { let t = TITLES[0]; for (const x of TITLES) if (lvl >= x[0]) t = x; return { sl: t[1], en: t[2] }; };
  S.touchStreak = () => {
    const t = U.today(), st = S.state.streak;
    if (st.last === t) return;
    const diff = st.last ? U.dayDiff(st.last, t) : null;
    st.count = diff === 1 ? st.count + 1 : 1;
    st.last = t;
    st.best = Math.max(st.best, st.count);
  };
  S.streakNow = () => { const st = S.state.streak; if (!st.last) return 0; return U.dayDiff(st.last, U.today()) <= 1 ? st.count : 0; };
  S.masteredCount = () => Object.values(S.state.items).filter(i => i.b >= MASTER_BOX).length;

  /* ---------- Backup ---------- */
  S.exportJSON = () => JSON.stringify(S.state, null, 1);
  S.importJSON = txt => {
    const o = JSON.parse(txt);
    if (!o || typeof o !== 'object' || !o.items) throw new Error('To ni veljavna shranjena igra / not a valid save file');
    S.state = merge(defaults(), o); S.save();
  };
  S.reset = () => { S.state = defaults(); S.save(); };
})();
