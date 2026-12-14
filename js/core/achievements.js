/* Achievements. Add new ones to the list: test(state) returns true when it's earned. */
(function () {
  const S = SQ.store;
  const mastered = () => S.masteredCount();
  SQ.ach = {
    list: [
      { id: 'first', icon: '🌱', sl: 'Prvi koraki', en: 'Finish your first round', test: s => s.stats.runs >= 1 },
      { id: 'r25', icon: '⚔️', sl: 'Vztrajnost', en: 'Finish 25 rounds', test: s => s.stats.runs >= 25 },
      { id: 'r100', icon: '🛡️', sl: 'Veteran', en: 'Finish 100 rounds', test: s => s.stats.runs >= 100 },
      { id: 'r365', icon: '🏰', sl: 'Neustavljiv', en: 'Finish 365 rounds', test: s => s.stats.runs >= 365 },
      { id: 'st3', icon: '🔥', sl: 'Ogenj gori', en: '3-day streak', test: s => s.streak.best >= 3 },
      { id: 'st7', icon: '🌋', sl: 'Teden ognja', en: '7-day streak', test: s => s.streak.best >= 7 },
      { id: 'st30', icon: '☄️', sl: 'Mesec zmaja', en: '30-day streak', test: s => s.streak.best >= 30 },
      { id: 'c10', icon: '⚡', sl: 'Kombo x10', en: '10 correct in a row', test: s => s.stats.bestCombo >= 10 },
      { id: 'c25', icon: '🌩️', sl: 'Kombo x25', en: '25 correct in a row', test: s => s.stats.bestCombo >= 25 },
      { id: 'perf', icon: '💎', sl: 'Brezhibno', en: 'A perfect round', test: s => s.stats.perfect >= 1 },
      { id: 'perf10', icon: '👑', sl: 'Kristalno čisto', en: '10 perfect rounds', test: s => s.stats.perfect >= 10 },
      { id: 'm50', icon: '📜', sl: 'Zbiratelj', en: 'Master 50 items', test: () => mastered() >= 50 },
      { id: 'm250', icon: '📚', sl: 'Knjižničar', en: 'Master 250 items', test: () => mastered() >= 250 },
      { id: 'm1000', icon: '🧙', sl: 'Modrec', en: 'Master 1000 items', test: () => mastered() >= 1000 },
      { id: 'xp5k', icon: '🐉', sl: 'Zmajeva moč', en: 'Earn 5,000 XP', test: s => s.xp >= 5000 },
      { id: 'xp25k', icon: '🏔️', sl: 'Na vrhu Triglava', en: 'Earn 25,000 XP', test: s => s.xp >= 25000 },
      { id: 'a1000', icon: '🎯', sl: 'Tisoč odgovorov', en: 'Answer 1,000 questions', test: s => s.stats.ans >= 1000 },
      { id: 'all', icon: '🧭', sl: 'Raziskovalec', en: 'Play every game mode', test: s => ['daily', 'vocab', 'tenses', 'cases', 'phrases'].every(m => s.stats.modes[m]) }
    ],
    check() {
      const s = S.state, out = [];
      for (const a of this.list) if (!s.ach[a.id] && a.test(s)) { s.ach[a.id] = Date.now(); out.push(a); }
      if (out.length) S.save();
      return out;
    }
  };
})();
