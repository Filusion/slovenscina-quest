/* MODE: Skloni, the 6 cases in everyday sentences ("Grem z ___." → "mamo"). */
(function () {
  const U = SQ.util, S = SQ.store, UI = SQ.ui, G = SQ.grammar;
  const CS = G.CASES, NUMS = { sg: 'ednina', pl: 'množina' };
  const key = (n, c, num) => `c:${n.sl}:${c}:${num}`;
  const nouns = () => SQ.data.nouns.filter(n => SQ.levelOk(n));

  // All playable (noun, case, number) combinations that have at least one fitting sentence template
  function pool(cases, nums) {
    const tpls = SQ.data.caseTemplates, out = [];
    for (const n of nouns()) for (const c of cases) for (const num of nums) {
      if (num === 'pl' && n.noPl) continue;
      const ts = tpls.filter(t => t.c === c && t.n === num && t.tags.some(tag => n.tags.includes(tag)));
      if (ts.length) out.push({ k: key(n, c, num), n, c, num, ts });
    }
    return out;
  }

  function fill(t, n, form) {
    return t.sl.replace('{S}', U.sz(form)).replace('{K}', U.kh(form))
      .replace('{IN}', n.pp || 'v').replace('{FROM}', n.pp === 'na' ? U.sz(form) : 'iz');
  }
  const enName = (n, num) => num === 'pl' ? (n.enPl || n.en + 's') : n.en;

  function makeQ(e, hard) {
    const ci = G.caseIndex(e.c), info = CS[ci];
    const forms = G.decline(e.n)[e.num];
    const alts = U.alts(forms[ci]), main = alts[0];
    const t = U.pick(e.ts);
    const sl = fill(t, e.n, main);
    const full = sl.replace('___', main);
    const en = t.en.replace('___', enName(e.n, e.num));
    const box = S.box(e.k);
    const tag = `SKLONI · ${info.n}. ${info.sl.toUpperCase()}`;
    const hint = `(<b>${U.esc(e.n.sl)}</b>${e.num === 'pl' ? ' · <i>množina</i>' : ''} · ${U.esc(e.n.en)})` +
      (S.state.settings.caseHints ? ` <span class="case-chip">${info.n}. ${info.sl}</span>` : '');
    const prompt = U.esc(sl).replace('___', '<span class="blank">___</span>');
    const explain = `<div class="sent">${U.esc(full)}</div><div class="dim">${U.esc(en)}</div>
      <div><b>${info.n}. ${info.sl}</b> (${info.q}): ${U.esc(t.why || info.use)}</div>
      <div class="ctip">💡 ${SQ.mode('grammar').caseTip(e.c)}</div>
      <div class="chips mt">${SQ.mode('grammar').caseLink(e.c)} ${SQ.mode('grammar').chooserLink()}</div>`;

    // sometimes: "which case is this?"
    if (!hard && box >= 2 && Math.random() < 0.15) {
      const others = U.sample(CS.filter(c => c.id !== e.c), 3);
      const opts = U.shuffle([info, ...others]).map(c => `${c.n}. ${c.sl}`);
      const correct = opts.indexOf(`${info.n}. ${info.sl}`);
      return { key: e.k, kind: 'choice', tag: 'SKLONI · KATERI SKLON?', prompt: U.esc(sl).replace('___', `<span class="hl">${U.esc(main)}</span>`), sub: 'Which case is the highlighted word in?', options: opts, correct, display: opts[correct], sayAfter: full, explain, xp: 8 };
    }
    if (!hard && box < 2) {
      const set = new Set([main]);
      const d = G.decline(e.n);
      for (const f of U.shuffle(d[e.num].map(x => U.alts(x)[0]))) { if (set.size >= 4) break; set.add(f); }
      for (const f of U.shuffle(d[e.num === 'sg' ? 'pl' : 'sg'].map(x => U.alts(x)[0]))) { if (set.size >= 4) break; set.add(f); }
      const opts = U.shuffle([...set]);
      return { key: e.k, kind: 'choice', tag, prompt, sub: hint, options: opts, correct: opts.indexOf(main), display: main, sayAfter: full, explain, xp: 10 };
    }
    return { key: e.k, kind: 'type', tag, prompt, sub: hint, answers: alts, display: forms[ci], sayAfter: full, explain, xp: 15 };
  }

  function build(n, { hard = false } = {}) {
    const st = S.state.settings;
    const all = pool(st.cases, st.nums);
    if (!all.length) return [];
    const byKey = new Map(all.map(e => [e.k, e]));
    const ks = hard ? U.sample(all.map(e => e.k), n) : S.pick(all.map(e => e.k), n);
    return ks.map(k => makeQ(byKey.get(k), hard));
  }

  function play(hard) {
    SQ.quiz.start({ mode: 'cases', questions: build(hard ? 20 : S.state.settings.runLength, { hard }), again: () => play(hard), back: menu });
  }

  function nounTable(n) {
    const d = G.decline(n);
    UI.overlay(`
      <div class="title">${U.esc(n.sl)} ${UI.speakBtn(n.sl)}</div>
      <div class="dim">${U.esc(n.en)} · ${{ m: 'moški spol', f: 'ženski spol', n: 'srednji spol' }[n.g]}${n.anim ? ' · živo' : ''} · ${n.lvl}</div>
      <table class="gtable mt"><tr><th>sklon</th><th>vprašanje</th><th>ednina</th><th>množina</th></tr>
      ${CS.map((c, i) => `<tr><td><b class="cg-a" data-note="sklon-${c.id}">${c.n}. ${c.sl}</b></td><td class="dim">${c.q}</td><td>${U.esc(d.sg[i])}</td><td>${n.noPl ? '<span class="dim">-</span>' : U.esc(d.pl[i])}</td></tr>`).join('')}
      </table>${n.pp ? `<div class="dim">kje? <b>${n.pp} ${U.esc(d.sg[4])}</b> · kam? <b>${n.pp} ${U.esc(d.sg[3])}</b> · od kod? <b>${n.pp === 'na' ? U.sz(d.sg[1]) : 'iz'} ${U.esc(d.sg[1])}</b></div>` : ''}`);
  }

  function menu() {
    const st = S.state.settings;
    const ns = nouns();
    const root = UI.screen(`
      ${UI.header('🔮', 'Skloni', 'The 6 cases · imenovalnik → orodnik')}
      <div class="panel hex">
        <div class="setrow"><div><b>Skloni</b><div class="dim">which cases to practise</div></div>
          <div class="chips">${CS.map(c => `<button class="chip ${st.cases.includes(c.id) ? 'on' : ''}" data-act="case" data-arg="${c.id}">${c.n}. ${c.sl}</button>`).join('')}</div></div>
        <div class="setrow"><div><b>Število</b><div class="dim">singular / plural</div></div>
          <div class="chips">${Object.keys(NUMS).map(k => `<button class="chip ${st.nums.includes(k) ? 'on' : ''}" data-act="num" data-arg="${k}">${NUMS[k]}</button>`).join('')}</div></div>
        <div class="setrow"><div><b>Namigi</b><div class="dim">show the case name as a hint</div></div>
          <button class="chip ${st.caseHints ? 'on' : ''}" data-act="hints">${st.caseHints ? 'VKLOP' : 'IZKLOP'}</button></div>
        <div class="setrow"><div><b>Stopnje</b><div class="dim">${ns.length} samostalnikov v igri</div></div>${UI.levelChips()}</div>
        <div class="row center mt">
          <button class="btn primary" data-act="play">▶ Vadi (${st.runLength})</button>
          <button class="btn pink" data-act="test">⚔ Preizkus (20)</button>
          <button class="btn gold" data-act="book">📖 Slovnica: skloni</button>
          <button class="btn" data-act="any">🔎 Katerikoli samostalnik</button>
          <button class="btn" data-act="which">🧭 Kateri sklon?</button>
        </div>
      </div>
      <div class="panel">
        <b>📖 Samostalniki</b> <span class="dim">· klikni za vse oblike · click a noun for all its forms</span>
        <table class="list mt">
          <tr><th>Beseda</th><th>English</th>${CS.map(c => `<th>${c.n}.</th>`).join('')}</tr>
          ${ns.map((n, i) => `<tr class="clickable" data-act="noun" data-arg="${i}"><td class="sl">${U.esc(n.sl)}</td><td>${U.esc(n.en)} <span class="dim small">${n.g} · ${n.lvl}</span></td>${CS.map(c => `<td>${UI.pips(S.mastery(key(n, c.id, 'sg')))}</td>`).join('')}</tr>`).join('')}
        </table>
      </div>`);
    UI.bind(root, {
      back: SQ.app.hub,
      case: c => { UI.toggleIn(st.cases, c); menu(); },
      num: k => { UI.toggleIn(st.nums, k); menu(); },
      hints: () => { st.caseHints = !st.caseHints; S.save(); menu(); },
      lvl: l => { UI.toggleLevel(l); menu(); },
      play: () => play(false),
      test: () => play(true),
      book: () => SQ.mode('grammar').openNote('skloni', menu),
      any: () => SQ.mode('decliner').open(menu),
      which: () => SQ.mode('grammar').openNote('kateri-sklon', menu),
      noun: i => nounTable(ns[+i])
    });
  }

  SQ.registerMode({
    id: 'cases', icon: '🔮', name: 'Skloni', en: 'The 6 cases', color: '#8a5cff', order: 4,
    desc: 'z mamo · v službi · brez kave · k zdravniku',
    progress() {
      const all = pool(CS.map(c => c.id), ['sg', 'pl']);
      let sum = 0;
      for (const e of all) sum += S.mastery(e.k);
      return { sum, total: all.length };
    },
    build: n => build(n),
    open: menu
  });
})();
