/* MODE: Fraze, everyday sentences: understand them, build them from tiles, fill in the missing word. */
(function () {
  const U = SQ.util, S = SQ.store, UI = SQ.ui;
  const key = (g, p) => `p:${g.id}:${U.norm(p[0])}`;
  const groups = () => SQ.data.phraseGroups.filter(g => SQ.levelOk(g));
  const words = s => s.split(/\s+/).map(w => w.replace(/[.,!?;:„“"]/g, '')).filter(Boolean);

  function gprog(g) {
    let sum = 0;
    for (const p of g.items) sum += S.mastery(key(g, p));
    return g.items.length ? sum / g.items.length * 100 : 0;
  }

  function otherPhrases(g, p) {
    const same = g.items.filter(x => x !== p);
    const rest = groups().filter(x => x !== g).flatMap(x => x.items);
    return [...U.shuffle(same), ...U.shuffle(rest)];
  }

  function makeQ(g, p, hard) {
    const k = key(g, p), box = S.box(k);
    const ws = words(p[0]);
    const tag = `FRAZE · ${g.icon} ${g.sl}`;
    const explain = `<div class="sent">${U.esc(p[0])}</div><div class="dim">${U.esc(p[1])}</div>${p[2] ? `<div class="note">${U.esc(p[2])}</div>` : ''}`;
    let kind;
    if (hard) kind = ws.length <= 11 && Math.random() < 0.6 ? 'build' : 'cloze';
    else if (box === 0) kind = 'sl2en';
    else if (box === 1) kind = U.pick(['en2sl', 'build']);
    else if (box <= 3) kind = ws.length <= 11 ? U.pick(['build', 'build', 'cloze']) : 'cloze';
    else kind = U.pick(['cloze', 'build', 'cloze']);
    if (kind === 'build' && ws.length > 11) kind = 'cloze';
    if (kind === 'cloze' && !ws.some(w => w.length >= 3)) kind = 'build';

    if (kind === 'sl2en' || kind === 'en2sl') {
      const idx = kind === 'sl2en' ? 1 : 0;
      const seen = new Set([U.norm(p[idx])]);
      const opts = [p[idx]];
      for (const x of otherPhrases(g, p)) { if (opts.length >= 4) break; if (!seen.has(U.norm(x[idx]))) { seen.add(U.norm(x[idx])); opts.push(x[idx]); } }
      const o = U.shuffle(opts);
      return kind === 'sl2en'
        ? { key: k, kind: 'choice', tag, prompt: U.esc(p[0]), sub: 'Kaj pomeni? · What does it mean?', options: o, correct: o.indexOf(p[1]), display: p[1], say: p[0], sayAfter: p[0], explain, xp: 8 }
        : { key: k, kind: 'choice', tag, prompt: U.esc(p[1]), sub: 'Kako se reče po slovensko?', options: o, correct: o.indexOf(p[0]), display: p[0], sayAfter: p[0], explain, xp: 10 };
    }
    if (kind === 'build') {
      const own = new Set(ws.map(w => U.norm(w)));
      const extra = [];
      for (const x of otherPhrases(g, p)) {
        for (const w of U.shuffle(words(x[0]))) {
          if (extra.length >= 2) break;
          if (!own.has(U.norm(w)) && !extra.some(e => U.norm(e) === U.norm(w))) extra.push(w);
        }
        if (extra.length >= 2) break;
      }
      return { key: k, kind: 'build', tag, prompt: U.esc(p[1]), sub: 'Sestavi stavek · build the sentence', tiles: U.shuffle([...ws, ...extra]), answers: [p[0]], display: p[0], sayAfter: p[0], explain, xp: 15 };
    }
    // cloze: hide one of the longer words
    const cands = ws.map((w, i) => [w, i]).filter(([w]) => w.length >= 3).sort((a, b) => b[0].length - a[0].length).slice(0, 3);
    const [hidden, hi] = U.pick(cands);
    const shown = ws.map((w, i) => i === hi ? '<span class="blank">___</span>' : U.esc(w)).join(' ');
    return { key: k, kind: 'type', tag, prompt: shown, sub: U.esc(p[1]), answers: [hidden], display: hidden, sayAfter: p[0], explain, xp: 15, placeholder: 'manjkajoča beseda …' };
  }

  function build(n, { group = null, hard = false } = {}) {
    const gs = group ? [group] : groups();
    const all = gs.flatMap(g => g.items.map(p => ({ g, p, k: key(g, p) })));
    if (!all.length) return [];
    const byKey = new Map(all.map(e => [e.k, e]));
    const ks = hard ? U.sample(all.map(e => e.k), n) : S.pick(all.map(e => e.k), n);
    return ks.map(k => { const e = byKey.get(k); return makeQ(e.g, e.p, hard); });
  }

  function play(group, hard) {
    SQ.quiz.start({
      mode: 'phrases', questions: build(hard ? 20 : S.state.settings.runLength, { group, hard }),
      again: () => play(group, hard), back: group ? () => groupScreen(group) : menu
    });
  }

  function menu() {
    const gs = groups();
    const root = UI.screen(`
      ${UI.header('💬', 'Fraze', 'Everyday sentences · café, shop, work, friends, chat …')}
      <div class="panel row between wrap">
        ${UI.levelChips()}
        <div class="menu-actions">
          <button class="btn primary" data-act="mix">🎲 Mešano</button>
          <button class="btn pink" data-act="test">⚔ Preizkus (20)</button>
        </div>
      </div>
      <div class="grid">${gs.map(g => `<div class="card panel" data-act="group" data-arg="${g.id}">
        <span class="lvlb">${g.lvl}</span>
        <div class="ic">${g.icon}</div><div class="mname">${g.sl}</div><div class="dim">${g.en}</div>
        ${UI.bar(gprog(g), '', `${g.items.length} stavkov`)}
      </div>`).join('')}</div>`);
    UI.bind(root, {
      back: SQ.app.hub,
      lvl: l => { UI.toggleLevel(l); menu(); },
      mix: () => play(null, false),
      test: () => play(null, true),
      group: id => groupScreen(SQ.data.phraseGroups.find(g => g.id === id))
    });
  }

  function groupScreen(g) {
    const root = UI.screen(`
      ${UI.header(g.icon, g.sl, `${g.en} · ${g.lvl}`)}
      <div class="panel hex">
        ${UI.bar(gprog(g), '', `${gprog(g).toFixed(0)}% obvladano`)}
        <div class="row center mt">
          <button class="btn primary" data-act="play">▶ Vadi (${S.state.settings.runLength})</button>
          <button class="btn pink" data-act="test">⚔ Preizkus (20)</button>
        </div>
      </div>
      <div class="panel"><table class="list">
        ${g.items.map(p => `<tr><td class="sl">${U.esc(p[0])} ${UI.speakBtn(p[0])}</td><td>${U.esc(p[1])}${p[2] ? ` <span class="note">· ${U.esc(p[2])}</span>` : ''}</td><td>${UI.pips(S.mastery(key(g, p)))}</td></tr>`).join('')}
      </table></div>`);
    UI.bind(root, { back: menu, play: () => play(g, false), test: () => play(g, true) });
  }

  SQ.registerMode({
    id: 'phrases', icon: '💬', name: 'Fraze', en: 'Everyday sentences', color: '#7dff6a', order: 5,
    desc: 'Sestavi stavek iz besed, dopolni manjkajočo …',
    progress() {
      let sum = 0, total = 0;
      for (const g of groups()) for (const p of g.items) { total++; sum += S.mastery(key(g, p)); }
      return { sum, total };
    },
    build: n => build(n),
    open: menu
  });
})();
