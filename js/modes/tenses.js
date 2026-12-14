/* MODE: Časi, present / past / future in real sentences ("Včeraj ___ kavo." → "sem pil"). */
(function () {
  const U = SQ.util, S = SQ.store, UI = SQ.ui, G = SQ.grammar;
  const TN = G.TENSES, TIDS = ['pres', 'past', 'fut'];
  const ADV = {
    pres: ['Danes', 'Zdaj', 'Vsak dan', 'Ob vikendih', 'Pogosto'],
    past: ['Včeraj', 'Lani', 'Prejšnji teden', 'Včeraj zvečer', 'Pred enim tednom'],
    fut: ['Jutri', 'Naslednji teden', 'Čez eno uro', 'V soboto', 'Drugo leto']
  };
  const key = (v, t) => `t:${G.inf(v)}:${t}`;
  const verbs = () => SQ.data.verbs.filter(v => SQ.levelOk(v));
  const persons = () => S.state.settings.dual ? G.PERSONS : G.PERSONS.filter(p => p.n !== 'du');
  const NUM = { sg: 'ednina', du: 'dvojina', pl: 'množina' };
  const GEN = { m: 'moški', f: 'ženski', n: 'srednji' };

  function explainFor(v, tense, p, full) {
    let h = `<div class="sent">${U.esc(full)}</div>`;
    if (tense === 'pres') {
      const f = G.present(v);
      h += `<b>Sedanjik</b>: ${U.esc(G.inf(v))} → ${f.slice(0, 3).join(', ')} · ${f[3]} · ${f[6]}, ${f[7]}, ${f[8]}`;
    } else if (tense === 'past') {
      h += `<b>Preteklik</b> = biti (sem, si, je, sva, sta, smo, ste, so) + deležnik na -l: <b>${G.part(v, p.n, p.g)}</b> <span class="dim">(${NUM[p.n]}, ${GEN[p.g]} spol)</span>`;
      if (v.refl) h += `<br><span class="dim">Pazi: "se" stoji za sem/si/sva…, a PRED "je": <b>se je</b>.</span>`;
    } else if (v.fut1) {
      h += `<b>Prihodnjik</b> glagola biti: bom, boš, bo, bova, bosta, bomo, boste, bodo (brez deležnika).`;
    } else {
      h += `<b>Prihodnjik</b> = bom, boš, bo, bova, bosta, bomo, boste, bodo + deležnik na -l: <b>${G.part(v, p.n, p.g)}</b>`;
    }
    return h;
  }

  function makeQ(v, tense, hard) {
    const ps = persons(), p = U.pick(ps);
    const ans = G.conj(v, tense, p);
    const adv = U.pick(ADV[tense]);
    const obj = v.o && v.o.length ? U.pick(v.o) : '';
    const sentence = s => `${adv} ${s}${obj ? ' ' + obj : ''}.`;
    const full = sentence(ans);
    const k = key(v, tense), box = S.box(k);
    const tag = `ČASI · ${TN[tense].sl.toUpperCase()}`;
    const hint = `<span class="who">${p.lab}</span> · <b>${U.esc(G.inf(v))}</b> <span class="dim">(${U.esc(v.en)})</span>`;
    const blankPrompt = U.esc(adv) + ' <span class="blank">___</span>' + (obj ? ' ' + U.esc(obj) : '') + '.';
    const explain = explainFor(v, tense, p, full);

    // sometimes: "which tense is this?"
    if (!hard && box >= 2 && Math.random() < 0.15) {
      const opts = TIDS.map(t => `${TN[t].sl} · ${TN[t].en}`);
      const ci = TIDS.indexOf(tense);
      return { key: k, kind: 'choice', tag: 'ČASI · KATERI ČAS?', prompt: U.esc(full), sub: 'Which tense is this sentence in?', options: opts, correct: ci, display: opts[ci], say: full, sayAfter: full, explain, xp: 8 };
    }
    if (!hard && box < 2) {
      const set = new Set([ans]);
      const cand = [
        ...U.shuffle(TIDS.filter(t => t !== tense).map(t => G.conj(v, t, p))).slice(0, 1),
        ...U.shuffle(ps.map(pp => G.conj(v, tense, pp))),
        ...U.shuffle(TIDS.flatMap(t => ps.map(pp => G.conj(v, t, pp))))
      ];
      for (const c of cand) { if (set.size >= 4) break; set.add(c); }
      const opts = U.shuffle([...set]);
      return { key: k, kind: 'choice', tag, prompt: blankPrompt, sub: hint, options: opts, correct: opts.indexOf(ans), display: ans, sayAfter: full, explain, xp: 10 };
    }
    return { key: k, kind: 'type', tag, prompt: blankPrompt, sub: hint, answers: [ans, p.sl + ' ' + ans], display: ans, sayAfter: full, explain, xp: 15, placeholder: 'npr. sem delal / bom šla …' };
  }

  function build(n, { hard = false } = {}) {
    const tset = S.state.settings.tenses;
    const all = [];
    for (const v of verbs()) for (const t of tset) all.push({ v, t, k: key(v, t) });
    if (!all.length) return [];
    const byKey = new Map(all.map(e => [e.k, e]));
    const ks = hard ? U.sample(all.map(e => e.k), n) : S.pick(all.map(e => e.k), n);
    return ks.map(k => { const e = byKey.get(k); return makeQ(e.v, e.t, hard); });
  }

  function play(hard) {
    SQ.quiz.start({ mode: 'tenses', questions: build(hard ? 20 : S.state.settings.runLength, { hard }), again: () => play(hard), back: menu });
  }

  function verbTable(v) {
    const ps = persons();
    const rows = ps.map(p => `<tr><td><b>${p.lab}</b></td><td>${G.conj(v, 'pres', p)}</td><td class="${p.g === 'f' ? 'f' : ''}">${G.conj(v, 'past', p)}</td><td class="${p.g === 'f' ? 'f' : ''}">${G.conj(v, 'fut', p)}</td></tr>`).join('');
    UI.overlay(`
      <div class="title">${U.esc(G.inf(v))} ${UI.speakBtn(G.inf(v))}</div>
      <div class="dim">${U.esc(v.en)} · ${v.lvl}</div>
      <table class="gtable conj mt"><tr><th>oseba</th><th>Sedanjik</th><th>Preteklik</th><th>Prihodnjik</th></tr>${rows}</table>`);
  }

  function menu() {
    const st = S.state.settings;
    const vs = verbs();
    const root = UI.screen(`
      ${UI.header('⏳', 'Časi', 'Tenses · present, past & future in everyday sentences')}
      <div class="panel hex">
        <div class="setrow"><div><b>Časi</b><div class="dim">which tenses to practise</div></div>
          <div class="chips">${TIDS.map(t => `<button class="chip ${st.tenses.includes(t) ? 'on' : ''}" data-act="tense" data-arg="${t}">${TN[t].sl}</button>`).join('')}</div></div>
        <div class="setrow"><div><b>Dvojina</b><div class="dim">midva, vidva, onadva …</div></div>
          <button class="chip ${st.dual ? 'on' : ''}" data-act="dual">${st.dual ? 'VKLOP' : 'IZKLOP'}</button></div>
        <div class="setrow"><div><b>Stopnje</b><div class="dim">${vs.length} glagolov v igri</div></div>${UI.levelChips()}</div>
        <div class="row center mt">
          <button class="btn primary" data-act="play">▶ Vadi (${st.runLength})</button>
          <button class="btn pink" data-act="test">⚔ Preizkus (20)</button>
        </div>
      </div>
      <div class="panel">
        <b>📖 Glagoli</b> <span class="dim">· klikni glagol za celo tabelo · click a verb for its full table</span>
        <table class="list mt">
          <tr><th>Glagol</th><th>English</th><th>Sed.</th><th>Pret.</th><th>Prih.</th></tr>
          ${vs.map((v, i) => `<tr class="clickable" data-act="verb" data-arg="${i}"><td class="sl">${U.esc(G.inf(v))}</td><td>${U.esc(v.en)} <span class="dim small">${v.lvl}</span></td>${TIDS.map(t => `<td>${UI.pips(S.mastery(key(v, t)))}</td>`).join('')}</tr>`).join('')}
        </table>
      </div>`);
    UI.bind(root, {
      back: SQ.app.hub,
      tense: t => { UI.toggleIn(st.tenses, t); menu(); },
      dual: () => { st.dual = !st.dual; S.save(); menu(); },
      lvl: l => { UI.toggleLevel(l); menu(); },
      play: () => play(false),
      test: () => play(true),
      verb: i => verbTable(vs[+i])
    });
  }

  SQ.registerMode({
    id: 'tenses', icon: '⏳', name: 'Časi', en: 'Present · past · future', color: '#ff4fd8', order: 3,
    desc: 'Včeraj sem … · Jutri bom … · z dvojino!',
    progress() {
      let sum = 0, total = 0;
      for (const v of verbs()) for (const t of TIDS) { total++; sum += S.mastery(key(v, t)); }
      return { sum, total };
    },
    build: n => build(n),
    open: menu
  });
})();
