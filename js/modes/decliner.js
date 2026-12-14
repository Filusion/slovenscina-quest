/* MODE: Sklanjalnik, type ANY Slovenian noun and get all its cases (singular, dual, plural),
   then practise or test yourself on it. Forms come from the Sloleks 2.0 lexicon
   (data/lexicon/nouns_lex.js, built by tools/build_lexicon.js), loaded only when this mode opens.
   Saved words ("Moje besede") keep their forms in the save game, so they also join the Daily Quest. */
(function () {
  const U = SQ.util, S = SQ.store, UI = SQ.ui, G = SQ.grammar;
  const CS = G.CASES;
  const NUMS = [
    { id: 'sg', sl: 'ednina', en: 'singular' },
    { id: 'du', sl: 'dvojina', en: 'dual' },
    { id: 'pl', sl: 'množina', en: 'plural' }
  ];
  const GEN = { m: 'moški spol', f: 'ženski spol', n: 'srednji spol' };
  const LEX_FILE = 'data/lexicon/nouns_lex.js';

  /* A word: { sl, g: 'm'|'f'|'n', proper: bool, forms: 18 arrays of variants }
     slot = number * 6 + case  (number: 0 sg, 1 du, 2 pl; case: 0 nom … 5 ins) */
  const slot = (numId, ci) => NUMS.findIndex(x => x.id === numId) * 6 + ci;
  const wid = w => `${w.sl}|${w.g}${w.proper ? 'p' : ''}`;
  const key = (w, s) => `d:${wid(w)}:${s}`;
  const norm = s => U.deDia(String(s).toLowerCase().trim());

  function st() {
    const s = S.state;
    if (!Array.isArray(s.myNouns)) s.myNouns = [];
    if (!Array.isArray(s.settings.decNums)) s.settings.decNums = ['sg', 'pl'];
    return s;
  }

  /* ---------------- lexicon (lazy) ---------------- */
  let lex = null, loading = null;
  function loadLex() {
    if (lex) return Promise.resolve(lex);
    if (!loading) loading = SQ.loadScript(LEX_FILE).then(() => {
      const P = SQ.lexicon.P.split('\n').map(p => {
        const parts = p.split('|');
        return { g: parts[0][0], proper: parts[0][1] === 'p', sl: parts.slice(1).map(x => x === '!' ? null : x.split('/')) };
      });
      const W = SQ.lexicon.W.split('\n').map(line => {
        const [stem, pid, lemma] = line.split('\t');
        const p = P[+pid];
        const first = p.sl[0] || p.sl[12];
        return { stem, p, sl: lemma || stem + first[0], n: null, sn: null };
      });
      for (const w of W) { w.n = norm(w.sl); w.sn = norm(w.stem); }
      SQ.lexicon = null; // free the raw strings
      lex = { P, W };
      return lex;
    }).catch(e => { loading = null; throw e; });
    return loading;
  }
  const toWord = e => ({ sl: e.sl, g: e.p.g, proper: e.p.proper, forms: e.p.sl.map(s => s ? s.map(x => e.stem + x) : []) });

  // English meaning, if the word is somewhere in the app's own vocabulary
  let enMap = null;
  function english(sl) {
    if (!enMap) {
      enMap = new Map();
      for (const n of SQ.data.nouns) enMap.set(n.sl, n.en);
      for (const t of SQ.data.topics) for (const w of t.words || []) {
        for (const a of U.alts(w[0])) if (!enMap.has(a)) enMap.set(a, w[1]);
      }
    }
    return enMap.get(sl) || enMap.get(sl.toLowerCase()) || '';
  }

  /* Search: lemma prefix matches (most frequent first); exact lemma first. */
  function suggest(q, limit = 12) {
    const n = norm(q);
    if (!n || !lex) return [];
    const exact = [], pre = [];
    for (const e of lex.W) {
      if (!e.n.startsWith(n)) continue;
      if (e.n === n) exact.push(e); else if (pre.length < limit) pre.push(e);
    }
    exact.sort((a, b) => (b.sl === q.trim()) - (a.sl === q.trim()));
    return [...exact, ...pre].slice(0, limit);
  }
  // An inflected form typed in ("mizo", "psa") -> the nouns it belongs to
  function byForm(q, limit = 12) {
    const n = norm(q), out = [];
    if (!n || !lex) return out;
    for (const e of lex.W) {
      if (!n.startsWith(e.sn)) continue;
      const rest = n.slice(e.sn.length);
      const hits = [];
      e.p.sl.forEach((s, i) => { if (s && s.some(x => norm(x) === rest)) hits.push(i); });
      if (hits.length) { out.push({ e, slots: hits }); if (out.length >= limit) break; }
    }
    return out;
  }
  // [1, 13] -> "2. rodilnik (ednina, množina)"
  const slotNames = slots => {
    const byCase = new Map();
    for (const i of [...slots].sort((a, b) => a % 6 - b % 6 || a - b)) { const c = CS[i % 6]; const k = `${c.n}. ${c.sl}`; byCase.set(k, [...(byCase.get(k) || []), NUMS[i / 6 | 0].sl]); }
    return [...byCase].map(([c, ns]) => `${c} (${ns.join(', ')})`).join(' · ');
  };

  /* ---------------- saved words ---------------- */
  const saved = () => st().myNouns.map(x => ({ sl: x.sl, g: x.g, proper: !!x.p, forms: x.f.map(s => s ? s.split('/') : []) }));
  const isSaved = w => st().myNouns.some(x => `${x.sl}|${x.g}${x.p ? 'p' : ''}` === wid(w));
  function toggleSave(w) {
    const s = st(), id = wid(w);
    const i = s.myNouns.findIndex(x => `${x.sl}|${x.g}${x.p ? 'p' : ''}` === id);
    if (i >= 0) s.myNouns.splice(i, 1);
    else s.myNouns.unshift({ sl: w.sl, g: w.g, p: w.proper ? 1 : 0, f: w.forms.map(v => v.join('/')) });
    S.save();
    return i < 0;
  }

  /* ---------------- questions ---------------- */
  // A short frame that works with any noun, so the case has a reason to be there
  function frame(ci, num, form) {
    const nom = { sg: 'To je ___.', du: 'To sta ___.', pl: 'To so ___.' }[num];
    return [nom, 'brez ___', `${U.kh(form)} ___`, 'Vidim ___.', 'o ___', `${U.sz(form)} ___`][ci];
  }
  const slotsFor = (w, nums) => {
    const out = [];
    for (const num of nums) for (let ci = 0; ci < 6; ci++) {
      const s = slot(num, ci);
      if (w.forms[s].length && !(num === 'sg' && ci === 0)) out.push(s); // nominative singular is the word itself
    }
    return out;
  };

  function makeQ(w, s, { hard = false } = {}) {
    const ci = s % 6, num = NUMS[s / 6 | 0], c = CS[ci];
    const alts = w.forms[s], main = alts[0];
    const t = frame(ci, num.id, main);
    const full = t.replace('___', main);
    const k = key(w, s);
    const tag = `SKLANJALNIK · ${c.n}. ${c.sl.toUpperCase()}`;
    const sub = `(<b>${U.esc(w.sl)}</b> · <i>${num.sl}</i>) <span class="case-chip">${c.n}. ${c.sl}</span>`;
    const prompt = U.esc(t).replace('___', '<span class="blank">___</span>');
    const col = CS.map((cc, i) => {
      const f = w.forms[slot(num.id, i)];
      return `<tr${i === ci ? ' class="hlrow"' : ''}><td>${cc.n}. ${cc.sl}</td><td>${f.length ? U.esc(f.join(' / ')) : '–'}</td></tr>`;
    }).join('');
    const explain = `<div class="sent">${U.esc(full)}</div>
      <div><b>${c.n}. ${c.sl}</b> (${c.q}), ${num.sl}${alts.length > 1 ? ` · tudi / also: <b>${U.esc(alts.slice(1).join(', '))}</b>` : ''}</div>
      <div class="ctip">💡 ${SQ.mode('grammar').caseTip(c.id)}</div>
      <table class="gtable"><tr><th colspan="2">${U.esc(w.sl)} · ${num.sl}</th></tr>${col}</table>
      <div class="chips">${SQ.mode('grammar').caseLink(c.id)} ${SQ.mode('grammar').chooserLink()}</div>`;
    const base = { key: k, tag, prompt, sub, display: alts.join(' / '), sayAfter: full, explain };
    if (!hard && S.box(k) < 2) {
      const opts = [main];
      for (const f of U.shuffle(w.forms.flat())) { if (opts.length >= 4) break; if (!opts.includes(f) && !alts.includes(f)) opts.push(f); }
      if (opts.length >= 3) {
        const sh = U.shuffle(opts);
        return { ...base, kind: 'choice', options: sh, correct: sh.indexOf(main), display: main, xp: 10 };
      }
    }
    return { ...base, kind: 'type', answers: alts, xp: 15 };
  }

  // n questions from the saved words, spaced repetition picks the order
  function build(n, { hard = false, words = saved() } = {}) {
    const nums = st().settings.decNums;
    const items = new Map();
    for (const w of words) for (const s of slotsFor(w, nums)) items.set(key(w, s), [w, s]);
    if (!items.size) return [];
    const ks = hard ? U.sample([...items.keys()], n) : S.pick([...items.keys()], n);
    return ks.map(k => makeQ(...items.get(k), { hard }));
  }

  // Test on one word: every chosen case and number once, all typed
  function testWord(w, back) {
    const nums = st().settings.decNums;
    const qs = U.shuffle(slotsFor(w, nums)).map(s => makeQ(w, s, { hard: true }));
    SQ.quiz.start({ mode: 'decliner', questions: qs, again: () => testWord(w, back), back });
  }
  function practiseWord(w, back) {
    SQ.quiz.start({ mode: 'decliner', questions: build(12, { words: [w] }), again: () => practiseWord(w, back), back });
  }

  /* ---------------- screens ---------------- */
  let backTo = null, lastQuery = '';

  function numChips() {
    const on = st().settings.decNums;
    return `<div class="chips">${NUMS.map(x => `<button class="chip ${on.includes(x.id) ? 'on' : ''}" data-act="num" data-arg="${x.id}">${x.sl}</button>`).join('')}</div>`;
  }

  function wordView(w, back = menu) {
    const nums = NUMS.filter(x => w.forms.slice(NUMS.indexOf(x) * 6, NUMS.indexOf(x) * 6 + 6).some(f => f.length));
    const en = english(w.sl);
    const cell = (f) => f.length
      ? f.map((x, k) => `<span class="${k ? 'dim' : 'form'}" data-say="${U.esc(x)}">${U.esc(x)}</span>`).join('<span class="dim"> / </span>')
      : '<span class="dim">–</span>';
    const sg = w.forms;
    const pp = sg[4].length && sg[3].length;
    const sv = isSaved(w);
    const root = UI.screen(`
      ${UI.header('🔎', U.esc(w.sl), 'Sklanjatev · all the forms')}
      <div class="panel hex">
        <div class="row between wrap"><div><span class="title big">${U.esc(w.sl)}</span> ${UI.speakBtn(w.sl)}</div>
          <div class="dim">${GEN[w.g] || ''}${w.proper ? ' · lastno ime' : ''}${en ? ` · <b class="en">${U.esc(en)}</b>` : ''}</div></div>
        <table class="gtable decl mt">
          <tr><th>sklon</th>${nums.map(x => `<th>${x.sl}</th>`).join('')}</tr>
          ${CS.map((c, ci) => `<tr><td><b class="cg-a" data-note="sklon-${c.id}">${c.n}. ${c.sl}</b><div class="dim small">${c.q}</div></td>${nums.map(x => `<td>${cell(w.forms[slot(x.id, ci)])}</td>`).join('')}</tr>`).join('')}
        </table>
        ${pp ? `<div class="dim small">Primeri: brez <b>${U.esc(sg[1][0] || '')}</b> · ${U.kh(sg[2][0] || '')} <b>${U.esc(sg[2][0] || '')}</b> · vidim <b>${U.esc(sg[3][0])}</b> · o <b>${U.esc(sg[4][0])}</b> · ${U.sz(sg[5][0] || '')} <b>${U.esc(sg[5][0] || '')}</b></div>` : ''}
        <div class="dim small">Klikni obliko, da jo slišiš · tap a form to hear it. Sive oblike so redkejše različice · grey = rarer variants. Klikni ime sklona za razlago · tap a case name to learn when to use it.</div>
        <div class="chips mt">${SQ.mode('grammar').chooserLink()}</div>
      </div>
      <div class="panel">
        <div class="setrow"><div><b>Število</b><div class="dim">which numbers to test</div></div>${numChips()}</div>
        <div class="row center mt">
          <button class="btn pink" data-act="test">⚔ Testiraj me</button>
          <button class="btn primary" data-act="practise">▶ Vadi to besedo</button>
          <button class="btn ${sv ? '' : 'gold'}" data-act="save">${sv ? '✓ V mojih besedah (odstrani)' : '★ Shrani v moje besede'}</button>
        </div>
      </div>
      <div class="row center"><button class="btn" data-act="back">◀ Nazaj</button></div>`);
    UI.bind(root, {
      back,
      num: id => { UI.toggleIn(st().settings.decNums, id); wordView(w, back); },
      test: () => testWord(w, () => wordView(w, back)),
      practise: () => practiseWord(w, () => wordView(w, back)),
      save: () => {
        const on = toggleSave(w);
        UI.toast(on ? `★ <b>${U.esc(w.sl)}</b> shranjena<br><span class="dim">Saved: it now also shows up in the Daily Quest.</span>` : `<b>${U.esc(w.sl)}</b> odstranjena<br><span class="dim">Removed from your words.</span>`);
        wordView(w, back);
      }
    });
  }

  function menu() {
    const s = st(), mine = saved();
    const root = UI.screen(`
      ${UI.header('🔎', 'Sklanjalnik', 'Any noun · all 6 cases · singular, dual, plural')}
      <div class="panel hex">
        <b>Vpiši samostalnik</b> <span class="dim">· type any noun (or a form of it: <i>mizo</i>, <i>psa</i>)</span>
        <input class="ans mt" id="q" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="npr. miza, pes, Ljubljana …" value="${U.esc(lastQuery)}">
        <div class="dia">${['č', 'š', 'ž'].map(c => `<button class="key" data-c="${c}" tabindex="-1">${c}</button>`).join('')}</div>
        <div id="res" class="dres"><div class="dim">Nalagam slovar … <span class="blink">▮</span></div></div>
      </div>
      <div class="panel">
        <div class="row between wrap"><b>★ Moje besede <span class="dim">· ${mine.length}</span></b>
          <div class="dim small">shranjene besede pridejo tudi v ⚡ dnevni izziv</div></div>
        ${mine.length ? `
          <div class="setrow"><div><b>Število</b><div class="dim">singular / dual / plural</div></div>${numChips()}</div>
          <div class="row center mt">
            <button class="btn primary" data-act="play">▶ Vadi moje besede (${s.settings.runLength})</button>
            <button class="btn pink" data-act="testall">⚔ Preizkus (20)</button>
          </div>
          <table class="list mt">
            <tr><th>Beseda</th><th>Spol</th><th>Znanje</th></tr>
            ${mine.map((w, i) => {
              const ks = slotsFor(w, ['sg', 'du', 'pl']).map(x => key(w, x));
              const m = ks.length ? ks.reduce((a, k) => a + S.mastery(k), 0) / ks.length : 0;
              return `<tr class="clickable" data-act="mine" data-arg="${i}"><td class="sl">${U.esc(w.sl)}</td><td class="dim">${w.g === 'm' ? 'm.' : w.g === 'f' ? 'ž.' : 's.'}</td><td>${UI.pips(m)}</td></tr>`;
            }).join('')}
          </table>` : `<div class="dim mt">Še ni shranjenih besed. Poišči besedo zgoraj in pritisni ★ Shrani.<br>No saved words yet: look a word up above and press ★ Save.</div>`}
      </div>
      <div class="dim small center">Oblike: Sloleks 2.0 (CC BY-SA 4.0), Institut Jožef Stefan et al. · 54.000+ samostalnikov</div>`);
    UI.bind(root, {
      back: backTo || SQ.app.hub,
      num: id => { UI.toggleIn(st().settings.decNums, id); menu(); },
      play: () => playMine(false),
      testall: () => playMine(true),
      mine: i => wordView(mine[+i], menu)
    });

    const inp = root.querySelector('#q'), res = root.querySelector('#res');
    root.querySelectorAll('.key').forEach(k => {
      k.onmousedown = e => {
        e.preventDefault();
        const a = inp.selectionStart, b = inp.selectionEnd;
        inp.value = inp.value.slice(0, a) + k.dataset.c + inp.value.slice(b);
        inp.selectionStart = inp.selectionEnd = a + 1;
        inp.focus(); show();
      };
    });
    let current = [];
    const open = e => { lastQuery = inp.value; wordView(toWord(e), menu); };
    function show() {
      if (!lex) return;
      const q = inp.value.trim();
      lastQuery = inp.value;
      if (!q) { res.innerHTML = '<div class="dim">Začni tipkati … · start typing …</div>'; current = []; return; }
      const list = suggest(q);
      const exact = list.some(e => e.n === norm(q));
      const forms = exact ? [] : byForm(q, 6);
      current = [...list, ...forms.map(f => f.e)];
      if (!current.length) { res.innerHTML = `<div class="dim">Ne najdem besede „${U.esc(q)}“. Sklanjalnik pozna samo samostalnike · only nouns are in the dictionary.</div>`; return; }
      res.innerHTML = [
        ...list.map((e, i) => `<button class="dhit" data-i="${i}"><b>${U.esc(e.sl)}</b> <span class="dim">${e.p.g === 'm' ? 'm.' : e.p.g === 'f' ? 'ž.' : 's.'}${e.p.proper ? ' · ime' : ''}${english(e.sl) ? ' · ' + U.esc(english(e.sl)) : ''}</span></button>`),
        ...forms.map((f, k) => `<button class="dhit" data-i="${list.length + k}"><b>${U.esc(q)}</b> <span class="dim">→ ${U.esc(slotNames(f.slots))} od</span> <b>${U.esc(f.e.sl)}</b></button>`)
      ].join('');
      res.querySelectorAll('.dhit').forEach(b => b.addEventListener('click', () => { SQ.audio.play('click'); open(current[+b.dataset.i]); }));
    }
    inp.addEventListener('input', show);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter' && current.length) { e.preventDefault(); open(current[0]); } });
    loadLex().then(() => { show(); if (!lastQuery) inp.focus(); })
      .catch(e => { res.innerHTML = `<div class="error">⚠ ${U.esc(e.message)}</div>`; });
  }

  function playMine(hard) {
    SQ.quiz.start({ mode: 'decliner', questions: build(hard ? 20 : S.state.settings.runLength, { hard }), again: () => playMine(hard), back: menu });
  }

  SQ.registerMode({
    id: 'decliner', icon: '🔎', name: 'Sklanjalnik', en: 'Any noun · all its cases', color: '#2ee6c4', order: 4.5,
    desc: 'Vpiši katerikoli samostalnik: vse oblike + test',
    dailyShare: 3,
    progress() {
      const mine = saved();
      if (!mine.length) return null;
      let sum = 0, total = 0;
      for (const w of mine) for (const s of slotsFor(w, ['sg', 'pl'])) { sum += S.mastery(key(w, s)); total++; }
      return { sum, total };
    },
    build: n => build(n),
    open: (back) => { backTo = typeof back === 'function' ? back : null; menu(); },
    loadLex
  });
})();
