/* MODE: Dnevni izziv (daily quest), a mix from every mode that has build(n).
   New modes automatically join the mix: give them a `dailyShare` (default 3). */
(function () {
  const U = SQ.util, S = SQ.store;
  const SHARE = { vocab: 7, tenses: 5, cases: 4, phrases: 4 };

  function play() {
    let qs = [];
    for (const m of SQ.modes) {
      if (!m.build || m.id === 'daily') continue;
      const n = SHARE[m.id] || m.dailyShare || 3;
      qs.push(...m.build(n));
    }
    qs = U.shuffle(qs);
    // never start with the match mini-game
    const mi = qs.findIndex(q => q.kind !== 'match');
    if (mi > 0) [qs[0], qs[mi]] = [qs[mi], qs[0]];
    SQ.quiz.start({ mode: 'daily', daily: true, questions: qs, again: play });
  }

  SQ.registerMode({
    id: 'daily', icon: '⚡', name: 'Dnevni izziv', en: 'Daily quest · a mix of everything', color: '#f3c35a', order: 1,
    desc: '20 vprašanj iz vseh načinov. Enkrat na dan +50 XP.',
    open: play
  });
})();
