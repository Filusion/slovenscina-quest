/* MODE: Besede, vocabulary by topic. Adapts to how well each word is known:
   new words = multiple choice, known words = typing, plus a "match pairs" mini-game. */
(function () {
  const U = SQ.util, S = SQ.store, UI = SQ.ui;
  const key = (t, w) => `w:${t.id}:${w[0]}`;
  const topics = () => SQ.data.topics.filter(t => SQ.levelOk(t));
  const primary = w => U.alts(w[0])[0];
  const accepted = w => U.uniq(U.alts(w[0]).flatMap(a => [a, a.replace(/\(.*?\)/g, '').trim(), a.replace(/[()]/g, '')]));

  function tprog(t) {
    let sum = 0, learned = 0;
    for (const w of t.words) { const k = key(t, w); sum += S.mastery(k); if (S.box(k) >= 3) learned++; }
    return { pct: t.words.length ? sum / t.words.length * 100 : 0, learned };
  }

  function distractors(t, w, field, n = 3) {
    const val = x => field === 0 ? primary(x) : x[1];
    const bad = new Set([val(w), w[1], primary(w)]);
    const out = [];
    const take = pool => {
      for (const x of U.shuffle(pool)) {
        if (out.length >= n) break;
        const v = val(x);
        if (!bad.has(v) && !bad.has(x[1])) { out.push(v); bad.add(v); }
      }
    };
    take(t.words);
    if (out.length < n) take(SQ.data.topics.flatMap(tt => tt.words));
    return out;
  }

  function makeQ(t, w, hard) {
    const k = key(t, w), box = S.box(k), sl = primary(w);
    let kind;
    if (hard) kind = 'type';
    else if (box <= 1) kind = Math.random() < 0.5 ? 'sl2en' : 'en2sl';
    else if (box <= 3) kind = U.pick(['type', 'type', 'en2sl', 'sl2en']);
    else kind = U.pick(['type', 'type', 'type', 'sl2en']);
    const tag = `BESEDE · ${t.icon} ${t.sl}`;
    const explain = `<b>${U.esc(w[0])}</b> = ${U.esc(w[1])} ${w[2] ? `<span class="note">· ${U.esc(w[2])}</span>` : ''}`;
    if (kind === 'sl2en') {
      const opts = U.shuffle([w[1], ...distractors(t, w, 1)]);
      return { key: k, kind: 'choice', tag, prompt: U.esc(sl), sub: 'Kaj pomeni? · What does it mean?', options: opts, correct: opts.indexOf(w[1]), display: w[1], say: sl, sayAfter: sl, explain, xp: 8 };
    }
    if (kind === 'en2sl') {
      const opts = U.shuffle([sl, ...distractors(t, w, 0)]);
      return { key: k, kind: 'choice', tag, prompt: U.esc(w[1]), sub: 'Izberi po slovensko · pick the Slovenian', options: opts, correct: opts.indexOf(sl), display: sl, sayAfter: sl, explain, xp: 10 };
    }
    const hint = box <= 2 && !hard ? ` · začne se na <b>${U.esc(sl.charAt(0))}…</b>` : '';
    return { key: k, kind: 'type', tag, prompt: U.esc(w[1]), sub: `Napiši po slovensko${hint}`, answers: accepted(w), display: w[0], sayAfter: sl, explain, xp: 15 };
  }

  function matchQ(entries) {
    return {
      kind: 'match', tag: 'BESEDE · ⚡ POVEŽI PARE', prompt: 'Poveži pare', sub: 'Match Slovenian ↔ English',
      pairs: entries.map(({ t, w }) => ({ a: primary(w), b: w[1], key: key(t, w) })), xp: 20
    };
  }

  function build(n, { topic = null, hard = false } = {}) {
    const ts = topic ? [topic] : topics();
    const all = ts.flatMap(t => t.words.map(w => ({ t, w, k: key(t, w) })));
    if (!all.length) return [];
    const byKey = new Map(all.map(e => [e.k, e]));
    const ks = hard ? U.sample(all.map(e => e.k), n) : S.pick(all.map(e => e.k), n);
    const qs = ks.map(k => { const e = byKey.get(k); return makeQ(e.t, e.w, hard); });
    if (!hard && qs.length >= 8) {
      // one match-pairs round in the middle
      const seen = all.filter(e => S.seen(e.k));
      const src = U.shuffle(seen.length >= 10 ? seen : all);
      const pick = [], A = new Set(), B = new Set();
      for (const e of src) {
        const a = primary(e.w), b = e.w[1];
        if (A.has(a) || B.has(b)) continue;
        A.add(a); B.add(b); pick.push(e);
        if (pick.length === 5) break;
      }
      if (pick.length === 5) qs.splice(Math.floor(qs.length / 2), 1, matchQ(pick));
    }
    return qs;
  }

  function play(topic, hard) {
    const n = hard ? 20 : S.state.settings.runLength;
    SQ.quiz.start({
      mode: 'vocab', questions: build(n, { topic, hard }),
      again: () => play(topic, hard),
      back: topic ? () => topicScreen(topic) : menu
    });
  }

  function menu() {
    const ts = topics();
    const root = UI.screen(`
      ${UI.header('📜', 'Besede', 'Vocabulary by topic · pick a topic or mix them all')}
      <div class="panel row between wrap">
        ${UI.levelChips()}
        <div class="menu-actions">
          <button class="btn primary" data-act="mix">🎲 Mešano</button>
          <button class="btn pink" data-act="test">⚔ Preizkus (20)</button>
        </div>
      </div>
      ${SQ.LEVELS.map(l => {
        const lt = ts.filter(t => (t.lvl || 'A1') === l);
        if (!lt.length) return '';
        return `<div class="lvl-h">${l} <span class="dim">· ${lt.reduce((a, t) => a + t.words.length, 0)} besed</span></div>
          <div class="grid">${lt.map(t => {
            const p = tprog(t);
            return `<div class="card panel" data-act="topic" data-arg="${t.id}">
              <span class="lvlb">${t.lvl}</span>
              <div class="ic">${t.icon}</div><div class="mname">${t.sl}</div><div class="dim">${t.en}</div>
              ${UI.bar(p.pct, '', `${p.learned} / ${t.words.length}`)}
            </div>`;
          }).join('')}</div>`;
      }).join('')}`);
    UI.bind(root, {
      back: SQ.app.hub,
      lvl: l => { UI.toggleLevel(l); menu(); },
      mix: () => play(null, false),
      test: () => play(null, true),
      topic: id => topicScreen(SQ.data.topics.find(t => t.id === id))
    });
  }

  function topicScreen(t) {
    const p = tprog(t);
    const root = UI.screen(`
      ${UI.header(t.icon, t.sl, `${t.en} · ${t.lvl} · ${t.words.length} besed`)}
      <div class="panel hex">
        ${UI.bar(p.pct, '', `${p.pct.toFixed(0)}% obvladano · ${p.learned}/${t.words.length} naučenih`)}
        <div class="row center mt">
          <button class="btn primary" data-act="play">▶ Vadi (${S.state.settings.runLength})</button>
          <button class="btn pink" data-act="test">⚔ Preizkus (20)</button>
        </div>
      </div>
      <div class="panel">
        <table class="list">
          <tr><th>Slovensko</th><th>English</th><th>Znanje</th></tr>
          ${t.words.map(w => `<tr><td class="sl">${U.esc(w[0])} ${UI.speakBtn(primary(w))}</td><td>${U.esc(w[1])}${w[2] ? ` <span class="note">· ${U.esc(w[2])}</span>` : ''}</td><td>${UI.pips(S.mastery(key(t, w)))}</td></tr>`).join('')}
        </table>
      </div>`);
    UI.bind(root, { back: menu, play: () => play(t, false), test: () => play(t, true) });
  }

  SQ.registerMode({
    id: 'vocab', icon: '📜', name: 'Besede', en: 'Words by topic', color: '#3be8ff', order: 2,
    desc: 'Teme iz vsakdana: hrana, služba, sleng …',
    progress() {
      let sum = 0, total = 0;
      for (const t of topics()) for (const w of t.words) { total++; sum += S.mastery(key(t, w)); }
      return { sum, total };
    },
    build: n => build(n),
    open: menu
  });
})();
